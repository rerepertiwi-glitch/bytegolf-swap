import { readdirSync, readFileSync, writeFileSync } from 'fs';
const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(input)[0];
const result = readFileSync(input + '/' + name, 'utf8')
  .replace(/[^\n]{2}/gu, pair => [...pair].reverse().join(''));
writeFileSync(output + '/' + name.replace('in', 'out'), result);
