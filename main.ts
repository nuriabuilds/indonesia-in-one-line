import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At dawn on Bromo, you stand above a sea of clouds while the volcano breathes below — and suddenly the flight home feels like the wrong direction.";

// The gate only accepts 1–280 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
