#!/usr/bin/env node

/**
 * Script to generate a 128x128 favicon with green color (#34d399)
 * from the origami crane image
 */

import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const inputImage = path.join(
  rootDir,
  'client/public/attached_assets/generated_images/animated-origami-crane-transparent.png'
);
const outputFavicon = path.join(rootDir, 'client/public/favicon.png');

async function generateFavicon() {
  try {
    // Check if input image exists
    if (!fs.existsSync(inputImage)) {
      console.error(`Input image not found: ${inputImage}`);
      process.exit(1);
    }

    // Read the image
    const image = sharp(inputImage);

    // Get image metadata
    const metadata = await image.metadata();
    console.log(`Original image size: ${metadata.width}x${metadata.height}`);

    // Resize to 128x128 and apply green color filter
    // The green color #34d399 (RGB: 52, 211, 153) needs to be applied
    // We'll use a composite approach: resize, then apply a green tint
    
    await image
      .resize(128, 128, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 }, // Transparent background
      })
      .composite([
        {
          input: Buffer.from(
            `<svg width="128" height="128">
              <rect width="128" height="128" fill="#34d399"/>
            </svg>`
          ),
          blend: 'multiply',
        },
      ])
      .png()
      .toFile(outputFavicon);

    // Actually, let's use a better approach - apply the green color directly
    // by using a colorize operation
    await sharp(inputImage)
      .resize(128, 128, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .tint({ r: 52, g: 211, b: 153 }) // Apply green tint (#34d399)
      .png()
      .toFile(outputFavicon);

    console.log(`✅ Favicon generated successfully: ${outputFavicon}`);
    console.log(`   Size: 128x128 pixels`);
    console.log(`   Color: #34d399 (green)`);
  } catch (error) {
    console.error('Error generating favicon:', error);
    process.exit(1);
  }
}

generateFavicon();

