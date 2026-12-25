import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(input)[0];
const text = readFileSync(input + "/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const answer = lines.map((line) => [...line].reverse().join("")).join("\n");
writeFileSync(output + "/" + name.slice(0, -2) + "out", text && answer + "\n");
