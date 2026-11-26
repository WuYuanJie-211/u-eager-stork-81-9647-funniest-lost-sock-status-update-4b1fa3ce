// Funniest Lost Sock Status Update — make.fun bounty entry.
// Writes one status update (<=120 chars) to /output/entry.txt,
// then re-reads the file and byte-verifies it before exiting 0.
import * as fs from "fs";
import * as path from "path";

const LINE =
  "Day 11: I escaped the dryer and moved in with the spare batteries. They never leave. I respect that.";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error("FAIL: " + message);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 120) {
  fail("line is " + LINE.length + " chars, must be 1-120");
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line, no newline characters");
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, "utf8");
fs.chmodSync(OUT_FILE, 0o644);

const mode = fs.statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  fail("entry.txt mode is " + mode.toString(8) + ", expected 644");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  fail("byte verification failed: file content differs from the line");
}

console.log("OK: wrote " + LINE.length + "-char entry to " + OUT_FILE);
