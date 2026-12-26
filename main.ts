import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const inputs = process.env.MAKEFUN_INPUT_DIR;
const outputs = process.env.MAKEFUN_OUTPUT_DIR;
const file = readdirSync(inputs)[0];
writeFileSync(outputs + '/' + file.replace('in', 'out'), readFileSync(inputs + '/' + file, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
