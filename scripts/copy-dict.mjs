import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const srcDir = resolve(root, 'node_modules', 'dictionary-en');
const outDir = resolve(root, 'public', 'dict');

const pairs = [
  ['index.aff', 'en.aff'],
  ['index.dic', 'en.dic'],
];

if (!existsSync(srcDir)) {
  console.error(`[copy-dict] dictionary-en not installed at ${srcDir}`);
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });
for (const [src, dest] of pairs) {
  copyFileSync(resolve(srcDir, src), resolve(outDir, dest));
}
console.log(`[copy-dict] copied dictionary files to ${outDir}`);
