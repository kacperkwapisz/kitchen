// Builds the panel and the cards into custom_components/kitchen/frontend/.
// `node build.mjs` builds once; `node build.mjs --watch` rebuilds on change.
import * as esbuild from "esbuild";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const outdir = fileURLToPath(
  new URL("../custom_components/kitchen/frontend/", import.meta.url),
);

export const options = {
  absWorkingDir: root,
  entryPoints: {
    "kitchen-panel": "src/panel-entry.ts",
    "kitchen-cards": "src/cards-entry.ts",
  },
  bundle: true,
  format: "esm",
  // Safari 15.4 is the first with <dialog>; the Companion app uses the system WebKit.
  target: ["es2021", "safari15.4", "chrome100", "firefox100"],
  minify: true,
  legalComments: "eof",
  outdir,
  logLevel: "info",
};

if (import.meta.url === `file://${process.argv[1]}`) {
  if (process.argv.includes("--watch")) {
    const ctx = await esbuild.context(options);
    await ctx.watch();
  } else {
    await esbuild.build(options);
  }
}
