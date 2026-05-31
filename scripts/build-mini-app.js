#!/usr/bin/env node
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptsDir, "..");
const miniAppRoot = path.join(projectRoot, "mini-app");

function miniAppModule(relativePath) {
  return pathToFileURL(path.join(miniAppRoot, "node_modules", relativePath)).href;
}

function subresourceIntegrity() {
  return {
    name: "phantom-sri",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const hashes = new Map();

      for (const [name, asset] of Object.entries(bundle)) {
        if (asset.type !== "asset" && asset.type !== "chunk") continue;

        const source = asset.type === "asset" ? asset.source : asset.code;
        const buffer = typeof source === "string" ? Buffer.from(source) : Buffer.from(source);
        const digest = createHash("sha384").update(buffer).digest("base64");
        hashes.set(name, `sha384-${digest}`);
      }

      const indexEntry = bundle["index.html"];
      if (!indexEntry || indexEntry.type !== "asset") return;

      let html = indexEntry.source.toString();
      html = html.replace(
        /<(script|link)\b([^>]*?)(src|href)="\/([^"]+)"([^>]*)>/g,
        (full, tag, before, attr, urlPath, after) => {
          if (/\binteg(rity)?\s*=/.test(before + after)) return full;

          const hash = hashes.get(urlPath);
          if (!hash) return full;

          const crossorigin = /\bcrossorigin\b/i.test(before + after) ? "" : ' crossorigin="anonymous"';
          return `<${tag}${before}${attr}="/${urlPath}"${after} integrity="${hash}"${crossorigin}>`;
        },
      );

      indexEntry.source = html;
    },
  };
}

const [{ build }, react] = await Promise.all([
  import(miniAppModule(path.join("vite", "dist", "node", "index.js"))),
  import(miniAppModule(path.join("@vitejs", "plugin-react", "dist", "index.js"))),
]);

await build({
  root: miniAppRoot,
  configFile: false,
  mode: "production",
  plugins: [react.default(), subresourceIntegrity()],
  esbuild: {
    drop: ["console", "debugger"],
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
