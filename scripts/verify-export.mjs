import { access, readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const { categories } = require(
  "../.test-build/content/shortcuts/index.js"
);

const { ASSET_BASE_URL } = require(
  "../.test-build/config/assets.config.js"
);

const routes = [
  "",
  "introduction/",
  "videos/",
  ...categories.map(
    category => `shortcuts/${category.id}/`
  ),
];

// Verify static HTML pages
for (const route of routes) {
  const file = `out/${route}index.html`;

  await access(file);

  const html = await readFile(file, "utf8");

  assert.ok(html.includes("vscode"));
}

await access("out/404.html");
await access("out/.nojekyll");

const home = await readFile("out/index.html", "utf8");
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

assert.ok(
  home.includes(`${base}/_next/`),
  "Wrong asset base path"
);

// Verify asset configuration
if (ASSET_BASE_URL) {
  assert.ok(
    home.includes(`${ASSET_BASE_URL}/icons/favicon.svg`),
    "CDN favicon URL is missing"
  );

  console.log("CDN asset configuration verified.");
} else {
  await access("out/icons/favicon.svg");

  for (const category of categories) {
    for (const shortcut of category.shortcuts) {
      if (shortcut.gif?.startsWith("/gifs/")) {
        await access("out" + shortcut.gif);
      }
    }
  }

  console.log("Local assets verified.");
}

console.log("Static export verification passed.");