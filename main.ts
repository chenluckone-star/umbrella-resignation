import { writeFileSync } from "node:fs";

const excuse =
  "I didn't snap, I quit: after years of unpaid overtime holding your whole sky together, one sideways gust offered me early retirement in a puddle, face-first, outside your 9 a.m. meeting.";

writeFileSync("/output/entry.txt", excuse);
