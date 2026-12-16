// Twin Lanterns: Grand Tour — hand-in program (Node 22, standard library only).
//
// The game itself is game/index.html: twelve canvas-painted scenes, 120
// data-driven differences, three difficulties, hints, a magnifier, keyboard
// play and synthesised WebAudio chimes, all offline with no external files.
// This program copies game/ and screenshots/ from beside itself to /output
// (MAKEFUN_OUTPUT_DIR stands in outside the grader) and writes
// /output/dossier.json with buildDossier from the vendored make.fun library,
// so the dossier is byte for byte the one the gate rebuilds.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps: dossier text, at most 4 screenshots of 256 KiB, and the
// game tree beside /output's own entry and size limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(name: string): void {
  const from = join(repoRoot, name);
  if (!existsSync(from)) {
    console.error(`main.ts: ${name}/ is missing beside main.ts`);
    process.exitCode = 1;
    return;
  }
  cpSync(from, join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyIntoOutput("game");
copyIntoOutput("screenshots");

if (!process.exitCode) {
  try {
    writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, caps));
    console.log("main.ts: game/, screenshots/ and dossier.json written to " + outputDir);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error("main.ts: no dossier.json written: " + err.message);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
