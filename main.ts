import * as fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n") || text === "") {
  lines.pop();
}
const answer = lines.map((line) => [...line].reverse().join("")).join("\n");
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", lines.length ? answer + "\n" : "");
