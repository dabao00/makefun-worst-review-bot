import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You named it final_final_v2, so I checked: there are eleven finals, and this one deletes the other ten.";

if (!ENTRY.trim()) {
  throw new Error("ENTRY must not be empty");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
