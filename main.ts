import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR;
const output = process.env.MAKEFUN_OUTPUT_DIR;
const file = readdirSync(input)[0];
writeFileSync(output + '/' + file.replace('in', 'out'), readFileSync(input + '/' + file, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
