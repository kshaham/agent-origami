/* eslint-disable no-console */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sourceDir = path.join(__dirname, 'attached_assets/generated_images');
const targetDir = path.join(__dirname, 'client/public/attached_assets/generated_images');

// Ensure target directory exists
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Process all *_ai.png files
const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('_ai.png'));

console.log(`Found ${files.length} AI-generated image files to convert`);

for (const file of files) {
  const sourcePath = path.join(sourceDir, file);
  const targetPath = path.join(targetDir, file);

  try {
    // Read the JSON file
    const content = fs.readFileSync(sourcePath, 'utf8');
    const json = JSON.parse(content);

    // Extract base64 image data
    if (json.image) {
      // Decode base64 to binary
      const buffer = Buffer.from(json.image, 'base64');

      // Write as actual PNG file
      fs.writeFileSync(targetPath, buffer);
      console.log(`✓ Converted ${file} (${buffer.length} bytes)`);
    } else {
      console.log(`✗ No image data in ${file}`);
    }
  } catch (error) {
    console.error(`✗ Error converting ${file}:`, error.message);
  }
}

console.log('\nConversion complete!');
