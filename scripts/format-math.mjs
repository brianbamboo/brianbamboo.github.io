import fs from 'node:fs';
import path from 'node:path';

const files = process.argv.slice(2);
const fenceRegex = /^(```|~~~)/;
const blockMathRegex = /\$\$([\s\S]*?)\$\$/g;

for (const file of files) {
  const fullPath = path.resolve(file);
  if (!fs.existsSync(fullPath)) continue;

  const original = fs.readFileSync(fullPath, 'utf8');
  const lines = original.split(/\r?\n/);
  const chunks = [];
  let inFence = false;
  let proseBuf = [];

  const flushProse = () => {
    if (proseBuf.length === 0) return;
    let text = proseBuf.join('\n');

    text = text.replace(blockMathRegex, (match, inner) => {
      const cleaned = inner.trim();
      return `\n\n$$\n${cleaned}\n$$\n\n`;
    });

    // Collapse 3+ consecutive newlines created by replacements into at most two
    text = text.replace(/\n{3,}/g, '\n\n').trim();
    chunks.push(text);
    proseBuf = [];
  };

  for (const line of lines) {
    if (fenceRegex.test(line.trim())) {
      flushProse();
      inFence = !inFence;
      chunks.push(line);
    } else if (inFence) {
      chunks.push(line);
    } else {
      proseBuf.push(line);
    }
  }
  flushProse();

  const updated = chunks.join('\n').replace(/\n{3,}/g, '\n\n') + (original.endsWith('\n') ? '\n' : '');
  if (updated !== original) {
    fs.writeFileSync(fullPath, updated, 'utf8');
  }
}