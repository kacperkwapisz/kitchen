// Dev server: rebuilds the panel, the cards and the harness on change and
// serves them on http://localhost:5173 (/kitchen for the panel, /cards for the cards).
import * as esbuild from "esbuild";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.env.PORT ?? 5173);

const ctx = await esbuild.context({
  absWorkingDir: root,
  entryPoints: {
    "kitchen-panel": "src/panel-entry.ts",
    "kitchen-cards": "src/cards-entry.ts",
    harness: "dev/harness.ts",
  },
  bundle: true,
  format: "esm",
  target: ["es2021", "safari15.4"],
  sourcemap: true,
  outdir: "dev/build",
  logLevel: "info",
});
await ctx.watch();
const { hosts } = await ctx.serve({
  servedir: "dev",
  port,
  host: process.env.HOST ?? "127.0.0.1",
  fallback: "dev/index.html",
});
console.log(`Kitchen dev harness on http://${hosts[0]}:${port}/kitchen and /cards`);
