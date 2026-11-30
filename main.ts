import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I locked everyone out by rotating the passwords, including mine. The reset link expires Monday, which feels thematically correct.";

function assertEntry(text: string): void {
  if (text.length !== 129) throw new Error("entry length changed");
  if (text.endsWith("\n")) throw new Error("entry must not end with a newline");
}

assertEntry(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
