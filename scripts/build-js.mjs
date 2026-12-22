import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sources = [
  "src/data/projects.js",
  "src/data/translations.en.js",
  "src/scripts/i18n.js",
  "src/scripts/theme.js",
  "src/scripts/ui.js",
  "src/scripts/projects.js",
  "src/scripts/motion.js",
  "src/scripts/app.js",
];

const outPath = path.join(root, "dist", "app.bundle.js");
const chunks = sources.map((rel) => {
  const content = fs.readFileSync(path.join(root, rel), "utf8").trim();
  return `/* ${rel} */\n${content}`;
});

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, `${chunks.join("\n;\n")}\n`, "utf8");
console.log(`Built ${outPath} (${Buffer.byteLength(chunks.join("\n;\n") + "\n", "utf8")} bytes)`);
