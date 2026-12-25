import { readdirSync, readFileSync, writeFileSync } from 'fs';
const [name] = readdirSync('/input');
const input = readFileSync('/input/' + name, 'utf-8');
const output = [...input].reverse().join('').split('\n').reverse().join('\n');
writeFileSync('/output/' + name.slice(0, -2) + 'out', !input || input.endsWith('\n') ? output : output + '\n');
