import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(input)[0];
const data = readFileSync(input + "/" + name);
const answer = Buffer.alloc(data.length + 1);
let write = 0, begin = 0;
while (begin < data.length) {
  let end = data.indexOf(10, begin);
  if (end < 0) end = data.length;
  let position = end;
  while (position > begin) {
    let start = position - 1;
    while ((data[start] & 192) == 128) start--;
    for (let index = start; index < position; index++) answer[write++] = data[index];
    position = start;
  }
  answer[write++] = 10;
  begin = end + 1;
}
writeFileSync(output + "/" + name.slice(0, -2) + "out", answer.subarray(0, write));
