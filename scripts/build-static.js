const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const out = path.join(root, "dist");
const entries = ["index.html", "css", "js", "assets", "fonts"];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const entry of entries) {
  const from = path.join(root, entry);
  if (!fs.existsSync(from)) {
    throw new Error(`Falta ${entry} para publicar el sitio.`);
  }
  fs.cpSync(from, path.join(out, entry), { recursive: true });
}

console.log("Sitio estatico listo en dist/");
