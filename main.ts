// Node 22: copies game/, screenshots/ and dossier.json to /output
import { cpSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
cpSync(new URL("./game", import.meta.url), "/output/game", { recursive: true });
cpSync(new URL("./screenshots", import.meta.url), "/output/screenshots", { recursive: true });
cpSync(new URL("./dossier.json", import.meta.url), "/output/dossier.json");
console.log("BotArena written to /output");
