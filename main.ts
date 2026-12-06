// Gold or Bitcoin: One Line, One Year Out
// Writes the entry line to <output>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR (unset -> ./out; absolute -> as-is;
// relative -> resolved against this file's directory). Never deletes anything.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

const ENTRY =
  "Bitcoin: issuance now runs below gold's ~1.5% mine growth while ETF demand compounds, though a liquidity shock still hits it hardest first.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);
