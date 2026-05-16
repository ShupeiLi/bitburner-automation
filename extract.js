const fs = require("fs");
const path = require("path");

const inputFile = process.argv[2] || "backup/bitburnerSave_1778916759_BN1x1.json";
const raw = fs.readFileSync(inputFile, "utf8");
const save = JSON.parse(raw);

const servers = JSON.parse(save.data.AllServersSave);

let count = 0;

for (const [serverName, serverObj] of Object.entries(servers)) {
  const scripts = serverObj?.data?.scripts?.data || [];

  for (const [filename, scriptObj] of scripts) {
    const code = scriptObj?.data?.code;
    if (!code) continue;

    const outPath = path.join("recovered", filename);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, code, "utf8");

    console.log(`Extracted: ${serverName}:${filename}`);
    count++;
  }
}

console.log(`Done. Extracted ${count} scripts.`);