#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Find all .jsx files
const files = glob.sync('client/src/**/*.jsx', { cwd: __dirname });

console.log(`Removing type declarations from ${files.length} files...`);

files.forEach((file) => {
  const fullPath = path.join(__dirname, file);
  let content = fs.readFileSync(fullPath, 'utf8');
  const original = content;

  // Remove all type declarations:
  // type Name = ...
  // Multi-line type declarations ending with }
  content = content.replace(/^type\s+\w+\s*=\s*\{[^}]*\}/gm, '');
  content = content.replace(/^type\s+\w+\s*<[^>]*>\s*=\s*\{[^}]*\}/gm, '');

  // Single line type declarations
  content = content.replace(/^type\s+\w+\s*=\s*[^\n]+$/gm, '');
  content = content.replace(/^type\s+\w+\s*<[^>]*>\s*=\s*[^\n]+$/gm, '');

  // Clean up multiple empty lines
  content = content.replace(/\n\s*\n\s*\n+/g, '\n\n');

  if (content !== original) {
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`✓ Fixed: ${file}`);
  }
});

console.log(`\nFinished removing type declarations!`);
