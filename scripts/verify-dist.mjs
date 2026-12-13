import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("..", import.meta.url)).replace(/[/\\]$/, "");
const distDir = resolve(rootDir, "dist");
const required = ["module.mjs", "runtime/components/Tour.vue", "runtime/composables/useTour.js"];

const problems = required
  .filter((file) => !existsSync(join(distDir, file)))
  .map((file) => `dist/${file} is missing`);

if (existsSync(distDir)) {
  for (const file of readdirSync(distDir, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue;
    const path = join(file.parentPath, file.name);
    if (readFileSync(path, "utf8").includes(rootDir)) {
      problems.push(`${path.slice(rootDir.length + 1)} references ${rootDir}`);
    }
  }
}

if (problems.length) {
  console.error(`dist is not publishable (was it built with --stub?):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
