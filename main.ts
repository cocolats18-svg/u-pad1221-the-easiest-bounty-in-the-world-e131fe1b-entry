import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Syzygy — three celestial bodies falling into perfect alignment.
// Strange to the eye, musical to the ear, and it means a rare moment
// when everything lines up at once. One word, no explanation needed.
const word = "syzygy";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
