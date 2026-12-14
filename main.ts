import { mkdirSync, writeFileSync } from "node:fs";

const joke = 'I asked my AI to make my resignation letter sound more like me. It added, "I can still cover Saturday."';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
