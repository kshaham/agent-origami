import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, 'client/src/pages/FoldingTutorial.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Find each shape section and fix stepNumber within it
const shapes = [
  { name: 'crane', startLine: 13 },
  { name: 'box', startLine: 174 },
  { name: 'turtle', startLine: 301 },
  { name: 'boat', startLine: 459 },
  { name: 'flower', startLine: 588 },
  { name: 'dragon', startLine: 839 },
];

// Split into lines
const lines = content.split('\n');

// Process each shape
for (let shapeIndex = 0; shapeIndex < shapes.length; shapeIndex++) {
  const shape = shapes[shapeIndex];
  const nextShape = shapes[shapeIndex + 1];
  const startIdx = shape.startLine - 1;
  const endIdx = nextShape ? nextShape.startLine - 1 : lines.length;

  let stepNumber = 1;

  // Fix stepNumber, within this shape's range
  for (let i = startIdx; i < endIdx; i++) {
    if (lines[i].trim() === 'stepNumber,') {
      lines[i] = lines[i].replace('stepNumber,', `stepNumber: ${stepNumber},`);
      stepNumber++;
    }
  }
}

// Join lines back
content = lines.join('\n');

// Also fix icon references
content = content.replace(
  /box: \{\s+name: "Storage Box",\s+icon,/,
  'box: {\n    name: "Storage Box",\n    icon: boxIcon,'
);
content = content.replace(
  /turtle: \{\s+name: "Swimming Turtle",\s+icon,/,
  'turtle: {\n    name: "Swimming Turtle",\n    icon: robotIcon,'
);
content = content.replace(
  /boat: \{\s+name: "Paper Boat",\s+icon,/,
  'boat: {\n    name: "Paper Boat",\n    icon: robotIcon,'
);
content = content.replace(
  /flower: \{\s+name: "Lotus Flower",\s+icon,/,
  'flower: {\n    name: "Lotus Flower",\n    icon: robotIcon,'
);
content = content.replace(
  /dragon: \{\s+name: "Dragon",\s+icon,/,
  'dragon: {\n    name: "Dragon",\n    icon: robotIcon,'
);

// Fix window.scrollTo
content = content.replace(
  'window.scrollTo({ top, behavior: "smooth" });',
  'window.scrollTo({ top: 0, behavior: "smooth" });'
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✓ Fixed FoldingTutorial.jsx');
