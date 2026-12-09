import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("../", import.meta.url)));
const outputDirectory = resolve(projectRoot, "dist");

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(resolve(projectRoot, "index.html"), resolve(outputDirectory, "index.html"));
await cp(resolve(projectRoot, "pages"), resolve(outputDirectory, "pages"), {
  recursive: true,
});
await cp(resolve(projectRoot, "src"), resolve(outputDirectory, "src"), {
  recursive: true,
});
await cp(
  resolve(projectRoot, "public", "assets"),
  resolve(outputDirectory, "assets"),
  { recursive: true },
);
const kuromojiRoot = resolve(projectRoot, "node_modules", "kuromoji");
const kuromojiOutput = resolve(
  outputDirectory,
  "assets",
  "vendor",
  "kuromoji",
  "0.1.2",
);
await mkdir(kuromojiOutput, { recursive: true });
await cp(
  resolve(kuromojiRoot, "build", "kuromoji.js"),
  resolve(kuromojiOutput, "kuromoji.js"),
);
await cp(resolve(kuromojiRoot, "dict"), resolve(kuromojiOutput, "dict"), {
  recursive: true,
});
await cp(
  resolve(kuromojiRoot, "LICENSE-2.0.txt"),
  resolve(kuromojiOutput, "LICENSE-2.0.txt"),
);

console.log(`Production site built in ${outputDirectory}`);
