import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + name, "utf8");
let result = "";
if (text !== "") {
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  result = lines.map((line) => [...line].reverse().join("") + "\n").join("");
}
writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", result);
