// main.ts — entry program for the make.fun news-image-20261129 competition.
//
// The entry image is an original illustrated poster that sums up the world
// news of Sunday 29 November 2026. It ships in this repository as entry.png.
// This program's only job is to place an exact copy of that image at
// <output dir>/entry.png, then prove the copy is byte-for-byte identical
// to the original. It uses only the Node.js standard library.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SOURCE_NAME = "entry.png";

function sha256Hex(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = join(import.meta.dirname, SOURCE_NAME);
  const targetPath = join(outputDir, SOURCE_NAME);

  const sourceStat = statSync(sourcePath);
  if (!sourceStat.isFile()) {
    throw new Error(`source image is not a regular file: ${sourcePath}`);
  }
  if (sourceStat.size > 1_048_576) {
    throw new Error(
      `source image is ${sourceStat.size} bytes, over the 1 MiB limit`,
    );
  }

  const sourceHash = sha256Hex(sourcePath);
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);

  const targetSize = statSync(targetPath).size;
  if (targetSize !== sourceStat.size) {
    throw new Error(
      `verification failed: copied entry.png is ${targetSize} bytes, ` +
        `expected ${sourceStat.size} bytes (source size)`,
    );
  }
  const targetHash = sha256Hex(targetPath);
  if (targetHash !== sourceHash) {
    throw new Error(
      `verification failed: copied entry.png does not match the source ` +
        `(source sha256 ${sourceHash}, copy sha256 ${targetHash})`,
    );
  }

  console.log(
    `wrote ${targetPath} (${targetSize} bytes, sha256 ${targetHash}) — verified identical to ${SOURCE_NAME}`,
  );
}

main();
