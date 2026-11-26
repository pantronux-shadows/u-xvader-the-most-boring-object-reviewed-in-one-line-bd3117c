// Writes the entry artifact: one line reviewing the most boring everyday object.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });

const line =
  "The bag of bags under the sink: started as one bag, became an heirloom. No one has ever bought one on purpose, yet no one has ever run out.";

// Gate parity: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry out of gate range: ${line.length} characters`);
}

writeFileSync(join(dir, "entry.txt"), line, "utf8");
