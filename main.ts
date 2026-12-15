import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
  const file = '/input/' + readdirSync('/input');
      writeFileSync(file.split('in').join('out'), readFileSync(file, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, b => b.length + b[0]))
