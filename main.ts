import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I locked everyone out by rotating the passwords, including mine. The reset link expires Monday, which feels thematically correct.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
