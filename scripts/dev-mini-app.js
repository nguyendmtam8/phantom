#!/usr/bin/env node
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptsDir, "..");
const miniAppRoot = path.join(projectRoot, "mini-app");

function miniAppModule(relativePath) {
  return pathToFileURL(path.join(miniAppRoot, "node_modules", relativePath)).href;
}

function readPort() {
  const raw = process.env.PORT || "5173";
  const port = Number.parseInt(raw, 10);
  return Number.isInteger(port) && port > 0 && port < 65536 ? port : 5173;
}

const [{ createServer }, react] = await Promise.all([
  import(miniAppModule(path.join("vite", "dist", "node", "index.js"))),
  import(miniAppModule(path.join("@vitejs", "plugin-react", "dist", "index.js"))),
]);

const host = process.env.HOST || "127.0.0.1";
const port = readPort();

const server = await createServer({
  root: miniAppRoot,
  configFile: false,
  envDir: miniAppRoot,
  mode: "development",
  plugins: [react.default()],
  cacheDir: path.join(miniAppRoot, "node_modules", ".vite"),
  resolve: {
    preserveSymlinks: true,
    alias: [
      {
        find: "react/jsx-dev-runtime",
        replacement: path.join(miniAppRoot, "node_modules", "react", "cjs", "react-jsx-dev-runtime.development.js"),
      },
      {
        find: "react/jsx-runtime",
        replacement: path.join(miniAppRoot, "node_modules", "react", "cjs", "react-jsx-runtime.development.js"),
      },
      {
        find: "react-dom/client",
        replacement: path.join(miniAppRoot, "node_modules", "react-dom", "cjs", "react-dom-client.development.js"),
      },
      {
        find: "react-dom",
        replacement: path.join(miniAppRoot, "node_modules", "react-dom", "cjs", "react-dom.development.js"),
      },
      {
        find: "react",
        replacement: path.join(miniAppRoot, "node_modules", "react", "cjs", "react.development.js"),
      },
      {
        find: "scheduler",
        replacement: path.join(miniAppRoot, "node_modules", "scheduler", "cjs", "scheduler.development.js"),
      },
    ],
  },
  optimizeDeps: {
    entries: [path.join(miniAppRoot, "index.html")],
  },
  server: {
    host,
    port,
    strictPort: false,
  },
});

await server.listen();
server.printUrls();
