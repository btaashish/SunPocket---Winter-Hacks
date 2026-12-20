// Fallback for machines with Node and no Python. All planner work runs in the browser.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname, join, sep } from "node:path";
import { spawn } from "node:child_process";

const root = fileURLToPath(new URL("../frontend/dist-browser/", import.meta.url));
const mime = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2",
  ".wasm": "application/wasm", ".zip": "application/zip", ".svg": "image/svg+xml",
};
await stat(join(root, "index.html"));
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://127.0.0.1");
    const name = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    if (!["GET", "HEAD"].includes(req.method) || !/^[a-zA-Z0-9._/-]+$/.test(name)) throw Error();
    const file = join(root, name);
    if (!file.startsWith(root) || file.endsWith(sep) || !mime[extname(file)]) throw Error();
    const content = await readFile(file);
    res.writeHead(200, { "Content-Type": mime[extname(file)], "Cache-Control": "no-store" });
    res.end(content);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(8787, "127.0.0.1", () => {
  const url = "http://127.0.0.1:8787/";
  console.log("SunPocket | Browser-only demo | " + url + " | Ctrl+C to stop");
  console.log("Python runs in your browser. This mode skips the SAM package and server metrics.");
  if (process.platform === "win32" && !process.argv.includes("--no-open")) {
    spawn("explorer.exe", [url], { stdio: "ignore" }).on("error", () => console.log("Open " + url));
  }
});
