/**
 * Bundles the UI of the app (electron/ui) for the browser of the window: the only build step of TypeScript in
 * this repository. The main process (electron/main, electron/express ...) is NOT built - electron executes
 * those *.ts files directly (native type stripping of node). A browser can't do that: it knows neither tsx, nor
 * imports of css from modules, nor packages from node_modules - so the UI goes through esbuild.
 *
 * Entries -> output (loaded by electron/ui/index.html and settings.html as /dist/...):
 *   electron/ui/agents_md.entry.tsx  ->  electron/ui/dist/agents_md.entry.bundle.js + .css
 *   electron/ui/settings.entry.tsx   ->  electron/ui/dist/settings.entry.bundle.js + .css
 *   electron/ui/notfound.entry.tsx   ->  electron/ui/dist/notfound.entry.bundle.js + .css   (screen "404")
 *
 * Usage (pwd doesn't matter):
 *   node scripts/build.ts            # one build, exit code 1 when esbuild reports errors
 *   node scripts/build.ts --watch    # rebuilds on every change of a source file, until Ctrl+C
 *   xx build                         # compiles matcher too, then this
 *
 * Besides the bundles: files of npm packages loaded at runtime are copied to electron/ui/dist/npm (copyNpmAssets()
 * below), so the app loads nothing from the internet.
 *
 * And release/README.txt (writeDmgReadme() below): the file shown in the window of the .dmg, and
 * release/background.png + background@2x.png (writeDmgBackground() below): the background of that window.
 *
 * Types are not checked here (esbuild only removes them): xx type.
 */
import { execFileSync } from "node:child_process";

import fs from "node:fs";

import path from "node:path";

import { fileURLToPath } from "node:url";

import * as esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const ui = path.join(root, "electron", "ui");

const watch = process.argv.includes("--watch");

const options: esbuild.BuildOptions = {
  entryPoints: [
    path.join(ui, "agents_md.entry.tsx"),
    path.join(ui, "settings.entry.tsx"),
    path.join(ui, "notfound.entry.tsx"),
  ],
  outdir: path.join(ui, "dist"),
  entryNames: "[name].bundle",
  bundle: true,
  format: "iife",
  platform: "browser",
  // the same as "jsx": "react-jsx" of tsconfig.json: components don't have to import React only for jsx
  jsx: "automatic",
  target: "chrome140",
  // import of an svg: its content as a data url (illustration of the screen "404", NotFound.tsx)
  loader: { ".svg": "dataurl" },
  sourcemap: true,
  logLevel: "info",
  define: {
    "process.env.NODE_ENV": JSON.stringify(watch ? "development" : "production"),
  },
};

/**
 * Files of npm packages the UI loads at runtime by url (too big, or made of many lazy chunks, to be a part of the
 * bundle) -> electron/ui/dist/npm/<name>/..., served by the app as /dist/npm/<name>/...
 * The app loads nothing from the internet: before this, monaco and the libraries of the markdown preview came
 * from a cdn. The packages are devDependencies: only these copies are packaged with the app.
 *
 *   monaco-editor        min/vs                          editor of diffs (composite-monaco-diff, agents_md.entry.tsx)
 *   mermaid              esm build + its chunks          diagrams in the markdown preview, loaded with the first one
 *   katex                katex.mjs, css, fonts           math in the markdown preview
 *   github-markdown-css  one css                         look of the markdown preview
 *   highlight.js         two css                         colours of code blocks (the library itself is bundled)
 * (who loads them: electron/ui/bridge/MarkdownBridge.ts)
 *
 * Copied again only when the version of the package changed (file .version next to the copy).
 */
const NPM_ASSETS: { name: string; files: { from: string; to?: string }[] }[] = [
  { name: "monaco-editor", files: [{ from: "min/vs", to: "vs" }] },
  {
    name: "mermaid",
    files: [
      { from: "dist/mermaid.esm.min.mjs", to: "mermaid.esm.min.mjs" },
      { from: "dist/chunks/mermaid.esm.min", to: "chunks/mermaid.esm.min" },
    ],
  },
  {
    name: "katex",
    files: [
      { from: "dist/katex.mjs", to: "katex.mjs" },
      { from: "dist/katex.min.css", to: "katex.min.css" },
      { from: "dist/fonts", to: "fonts" },
    ],
  },
  { name: "github-markdown-css", files: [{ from: "github-markdown.css" }] },
  {
    name: "highlight.js",
    files: [
      { from: "styles/github.min.css", to: "github.min.css" },
      { from: "styles/github-dark.min.css", to: "github-dark.min.css" },
    ],
  },
];

function copyNpmAssets() {
  for (const { name, files } of NPM_ASSETS) {
    const source = path.join(root, "node_modules", name);

    const target = path.join(ui, "dist", "npm", name);

    const versionFile = path.join(target, ".version");

    const version: string = JSON.parse(fs.readFileSync(path.join(source, "package.json"), "utf8")).version;

    if (fs.existsSync(versionFile) && fs.readFileSync(versionFile, "utf8") === version) {
      continue;
    }

    fs.rmSync(target, { recursive: true, force: true });

    for (const { from, to } of files) {
      fs.cpSync(path.join(source, from), path.join(target, to ?? from), {
        recursive: true,
        // source maps: megabytes nobody reads
        filter: (file) => !file.endsWith(".map"),
      });
    }

    fs.writeFileSync(versionFile, version);

    console.log(`build.ts: copied ${name}@${version} -> electron/ui/dist/npm/${name}`);
  }
}

/**
 * The app is not signed by Apple, and somebody who has only the .dmg sees neither the release page nor the
 * repository: the instruction how to unblock the app travels inside the image (electron-builder.yml,
 * dmg.contents). Generated, so that the version is the one of this build (RELEASE.md, "The .dmg must contain
 * a README").
 */
function writeDmgReadme() {
  const { productName, version } = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

  const text = `${productName} ${version}

1. Drag ${productName} to Applications.

2. Run this once in Terminal, otherwise macOS refuses to open the app
   (it is not signed with an Apple certificate):

   xattr -cr "/Applications/${productName}.app"

3. Open ${productName}. The first start shows the Setup screen: fill it and press Save.

After every update repeat step 2.

https://github.com/stopsopaorg/agentsmd-studio
`;

  fs.mkdirSync(path.join(root, "release"), { recursive: true });

  fs.writeFileSync(path.join(root, "release", "README.txt"), text);
}

/**
 * Background of the window of the .dmg (electron-builder.yml, dmg.background): plain color with a dashed arrow
 * pointing from the app (x 130) to Applications (x 410), both at y 130.
 * The size of this picture is the size of the window, see the comment in electron-builder.yml.
 * Drawn as svg and converted with sips (tool of macOS, the same as in scripts/icon.sh): @2x straight from the
 * svg, 1x scaled down from it. electron-builder finds the @2x file by its name and joins both into one tiff.
 */
function writeDmgBackground() {
  const width = 540;

  const height = 500;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 2}" height="${height * 2}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#ececec"/>
  <path d="M 242 118 H 272 V 100 L 302 130 L 272 160 V 142 H 242 Z" fill="none" stroke="#555555" stroke-width="1.5" stroke-dasharray="5 4" stroke-linejoin="round"/>
</svg>
`;

  const release = path.join(root, "release");

  const svgFile = path.join(release, "background.svg");

  const retinaFile = path.join(release, "background@2x.png");

  fs.mkdirSync(release, { recursive: true });

  fs.writeFileSync(svgFile, svg);

  execFileSync("sips", ["-s", "format", "png", svgFile, "--out", retinaFile], { stdio: "ignore" });

  execFileSync("sips", ["-z", String(height), String(width), retinaFile, "--out", path.join(release, "background.png")], {
    stdio: "ignore",
  });
}

copyNpmAssets();

writeDmgReadme();

writeDmgBackground();

if (watch) {
  const context = await esbuild.context(options);

  await context.watch();

  console.log("build.ts: watching ...");
} else {
  await esbuild.build(options);
}
