// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Zero-dependency Node program: writes one funny line to entry.txt.
//
// Step 1: The entry line itself, in the router's own voice. The joke stacks
// three specific grievances a router would actually have: the neighbour's
// microwave polluting the 2.4 GHz channel, far too many devices elbowing
// for bandwidth, and a deadpan emotional twist at the end — the router
// did not fail, it took a deliberate minute alone with its blinking lights.
const LINE =
  "Sorry I dropped you mid-Zoom: your neighbour's microwave is screaming on my channel, 43 devices are elbowing for bandwidth, and frankly I needed a minute alone with my blinking lights.";

// Step 2: Gate limits from the competition rules. The line must be a single
// line of at most 200 characters, in English, with no links. We validate
// before writing anything so a bad edit fails loudly instead of silently
// producing an entry the gate would reject.
const MAX_CHARS = 200;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry length ${line.length} outside 1..${MAX_CHARS}`);
  }
  if (/https?:\/\//.test(line)) {
    throw new Error("entry must not contain links");
  }
}

import { chmodSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

// Step 3: Pick the output directory the grader expects. MAKEFUN_OUTPUT_DIR
// wins when set; otherwise prefer /output when it is writable (the grader
// sandbox mounts it there); otherwise fall back to ./output for local runs.
// We only ever create directories — never delete or chmod the output
// directory itself, which may be a read-only-owned mount point.
function pickOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  try {
    accessSync("/output", constants.W_OK);
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

// Step 4: Write entry.txt deterministically. The content is a fixed string
// plus a trailing newline, so repeated runs produce byte-identical output
// regardless of working directory, clock, or environment.
function main(): void {
  validate(LINE);
  const outDir = pickOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Step 5: Write the file, then set mode 0644 so the grader (which may
  // run as a different user, e.g. nobody) can always read it back.
  writeFileSync(outPath, LINE + "\n", "utf8");
  chmodSync(outPath, 0o644);

  // Step 6: Report what was written, including the character count, so a
  // human running this locally can sanity-check the gate limit at a glance.
  console.log(`wrote ${outPath} (${LINE.length}/${MAX_CHARS} chars)`);
  console.log(LINE);
}

main();
