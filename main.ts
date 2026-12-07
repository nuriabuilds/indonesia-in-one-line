import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At dawn on Bromo, you stand above a sea of clouds while the volcano breathes below — and suddenly the flight home feels like the wrong direction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
