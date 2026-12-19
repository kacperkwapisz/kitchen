// Actions that rows on the panel and the cards share.
import { consumePackage, editPackage, errorCode, undoEvent } from "./api";
import { toast } from "./components/toast";
import { isPieces } from "./format";
import type { PackageGroup } from "./group";
import { haptic } from "./ha";
import type { HomeAssistant } from "./types";

export const undoable = (hass: HomeAssistant, eventId: string) => ({
  text: "Undo",
  run: () =>
    undoEvent(hass, eventId).then(
      () => undefined,
      (err) =>
        toast({
          message:
            errorCode(err) === "undo_conflict"
              ? "Can't undo: it changed since"
              : "Couldn't undo. Try again.",
        }),
    ),
});

/** Whether the quick action takes one piece rather than the whole package. */
export const quickUsesOne = (group: PackageGroup) =>
  isPieces(group.product) && group.packages[0].quantity > 1;

/** The row's quick action: use one piece, or use up the first package. */
export const quickUse = async (hass: HomeAssistant, group: PackageGroup) => {
  const pkg = group.packages[0];
  const name = group.product?.name ?? "it";
  const one = quickUsesOne(group);
  try {
    const { event_id } = await consumePackage(hass, pkg.id, one ? 1 : undefined);
    haptic("success");
    toast({ message: one ? `Used one ${name}` : `Used up ${name}`, action: undoable(hass, event_id) });
  } catch {
    haptic("failure");
    toast({ message: `Couldn't use ${name}. Try again.` });
  }
};

/** One more piece in the first package (the location card's + button). */
export const addOne = async (hass: HomeAssistant, group: PackageGroup) => {
  const pkg = group.packages[0];
  const name = group.product?.name ?? "it";
  try {
    const { event_id } = await editPackage(hass, pkg.id, { quantity: pkg.quantity + 1 });
    toast({ message: `${name}: ${pkg.quantity + 1} now`, action: undoable(hass, event_id) });
  } catch {
    toast({ message: `Couldn't change ${name}. Try again.` });
  }
};
