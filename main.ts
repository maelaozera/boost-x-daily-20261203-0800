// main.ts — program entry untuk bounty boost-x-daily-20261203-0800.
//
// Entrinya sendiri adalah daftar postingan X di POSTS.json. Program ini
// tidak berbuat lebih dari menyerahkan daftar itu: ia menyalin POSTS.json
// dari direktori bot ke direktori output, byte demi byte, supaya grader
// bisa membacanya kembali tanpa perubahan. Program ini tidak menyentuh
// jaringan dan tidak membaca apa pun di luar repositori ini.

import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

async function main(): Promise<void> {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    await mkdir(outDir, { recursive: true });
    await copyFile(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
  } catch (err) {
    console.error(`failed to copy POSTS.json: ${err}`);
    process.exit(1);
  }
}

void main();
