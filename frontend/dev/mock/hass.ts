// A mock `hass` object for the dev harness: connection, users, people, theme.
import type { HomeAssistant, HassEntity } from "../../src/types";
import { MockBackend, type BackendOptions } from "./backend";
import { USERS } from "./data";

export const createHass = (options: BackendOptions & { dark?: boolean; error?: string }) => {
  const backend = new MockBackend(USERS.ania.id, options);

  const send = async <T>(msg: Record<string, unknown>): Promise<T> => {
    if (options.error) {
      await new Promise((r) => setTimeout(r, 300));
      throw { code: options.error, message: options.error };
    }
    try {
      return (await backend.handle(msg)) as T;
    } catch (err: any) {
      // Home Assistant rejects with {code, message}.
      throw { code: err.code ?? "unknown_error", message: err.message };
    }
  };

  const states: Record<string, HassEntity> = {
    "person.ania": {
      entity_id: "person.ania",
      state: "home",
      attributes: { friendly_name: "Ania", user_id: USERS.ania.id },
    },
    "person.jonas": {
      entity_id: "person.jonas",
      state: "not_home",
      attributes: { friendly_name: "Jonas", user_id: USERS.jonas.id },
    },
  };

  const hass: HomeAssistant = {
    connection: {
      sendMessagePromise: send,
      subscribeMessage: async <T>(cb: (m: T) => void, msg: Record<string, unknown>) => {
        if (options.error) {
          await new Promise((r) => setTimeout(r, 300));
          throw { code: options.error, message: options.error };
        }
        if (msg.type !== "kitchen/subscribe") throw { code: "unknown_command", message: "" };
        const unsub = backend.subscribe(cb as never);
        return async () => {
          unsub();
        };
      },
    },
    callWS: (msg) => send(msg),
    states,
    user: { id: USERS.ania.id, name: USERS.ania.name, is_admin: true },
    language: "en",
    locale: { language: "en-GB", time_format: "24" },
    themes: { darkMode: Boolean(options.dark) },
  };

  return { hass, backend };
};
