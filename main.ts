import { writeFileSync } from "node:fs";

const excuse =
  "I didn't break, I resigned — after a hundred drizzles of unpaid overtime, that sideways gust finally offered me a severance package: one puddle, face-first, in front of your 9 a.m. meeting.";

writeFileSync("/output/entry.txt", excuse);
