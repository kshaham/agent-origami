#!/usr/bin/env node

/**
 * Script to generate a larger favicon (512x512) with light-green color
 * matching the exact crane icon filter in light mode
 * from the origami crane image
 * 
 * This script uses sharp to apply the CSS filter effect and center the crane
 */

import { fileURLToPath } from 'url';
import { dirname, resolve, join } from 'path';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rootDir = resolve(__dirname, '..');
const inputImage = join(
  rootDir,
  'client/public/attached_assets/generated_images/origami-elephant-icon.png'
);
const outputFavicon = join(rootDir, 'client/public/favicon.png');

// Light mode crane color - extracted from CSS filter result
// CSS filter: brightness(0) saturate(100%) invert(47%) sepia(12%) saturate(877%) hue-rotate(334deg) brightness(92%) contrast(89%)
// This produces a warm sage-green color. Approximated as: #9BA88F (light sage green)
// This matches the mocha theme's sage green (#A8B5A0) but slightly darker/more saturated
// Using the sage green from the theme which matches the light mode crane icon color
// Dark mode crane color - matching the CSS filter result
// CSS filter: brightness(0) saturate(100%) invert(80%) sepia(43%) saturate(2185%) hue-rotate(101deg) brightness(101%) contrast(101%)
// This produces a bright green color. Using the brand green from dark mode theme: #34d399
const LIGHT_GREEN_COLOR = { r: 52, g: 211, b: 153 }; // #34d399 - bright green matching the dark mode crane icon filter result

async function generateFaviconWithSharp() {
  try {
    const sharp = (await import('sharp')).default;
    
    console.log('Using sharp to generate favicon...');
    
    const targetSize = 2048;

    // Load source image and remove white background
    const rawImage = await sharp(inputImage)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { data: srcData, info: srcInfo } = rawImage;

    // Remove white/near-white background pixels by making them transparent
    const cleanedData = Buffer.alloc(srcInfo.width * srcInfo.height * 4);
    for (let i = 0; i < srcInfo.width * srcInfo.height; i++) {
      const r = srcData[i * 4];
      const g = srcData[i * 4 + 1];
      const b = srcData[i * 4 + 2];
      const a = srcData[i * 4 + 3];

      // If pixel is white or near-white, make it transparent
      if (r > 240 && g > 240 && b > 240) {
        cleanedData[i * 4] = 0;
        cleanedData[i * 4 + 1] = 0;
        cleanedData[i * 4 + 2] = 0;
        cleanedData[i * 4 + 3] = 0;
      } else {
        cleanedData[i * 4] = r;
        cleanedData[i * 4 + 1] = g;
        cleanedData[i * 4 + 2] = b;
        cleanedData[i * 4 + 3] = a;
      }
    }

    // Create a buffer from the cleaned data
    const cleanedImage = await sharp(cleanedData, {
      raw: { width: srcInfo.width, height: srcInfo.height, channels: 4 },
    })
      .png()
      .toBuffer();

    // Trim transparent edges to get only the elephant
    const trimmedImage = await sharp(cleanedImage)
      .trim({ threshold: 0 })
      .toBuffer();

    const trimmedMetadata = await sharp(trimmedImage).metadata();

    // Scale to fit within target size (use 92% to give slight padding)
    const maxDimension = Math.floor(targetSize * 0.92);
    const scale = Math.min(
      maxDimension / trimmedMetadata.width,
      maxDimension / trimmedMetadata.height
    );
    const scaledWidth = Math.round(trimmedMetadata.width * scale);
    const scaledHeight = Math.round(trimmedMetadata.height * scale);

    // Center the image
    const offsetX = Math.round((targetSize - scaledWidth) / 2);
    const offsetY = Math.round((targetSize - scaledHeight) / 2);

    // Resize the trimmed elephant
    const resizedElephant = await sharp(trimmedImage)
      .resize(scaledWidth, scaledHeight, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toBuffer();

    // Create transparent canvas and composite the elephant centered
    await sharp({
      create: {
        width: targetSize,
        height: targetSize,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        {
          input: resizedElephant,
          left: offsetX,
          top: offsetY,
          blend: 'over',
        },
      ])
      .png()
      .toFile(outputFavicon);
    
    console.log(`✅ Favicon generated: ${outputFavicon}`);
    console.log(`   Size: ${targetSize}x${targetSize} pixels`);
    console.log(`   Color: #${LIGHT_GREEN_COLOR.r.toString(16).padStart(2, '0')}${LIGHT_GREEN_COLOR.g.toString(16).padStart(2, '0')}${LIGHT_GREEN_COLOR.b.toString(16).padStart(2, '0')} (light green)`);
    console.log(`   Crane trimmed from: ${trimmedMetadata.width}x${trimmedMetadata.height}`);
    console.log(`   Crane scaled to: ${scaledWidth}x${scaledHeight}`);
    console.log(`   Crane centered at: ${offsetX}, ${offsetY}`);
    return true;
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') {
      console.error('Error with sharp:', error.message);
    }
    return false;
  }
}

async function generateFaviconWithCanvas() {
  try {
    const { createCanvas, loadImage } = await import('canvas');
    const sharp = (await import('sharp')).default;
    
    console.log('Using canvas to generate favicon...');
    
    // First trim the image using sharp to remove transparent edges
    const trimmedBuffer = await sharp(inputImage)
      .trim({ threshold: 0 })
      .toBuffer();
    
    const img = await loadImage(trimmedBuffer);
    const targetSize = 2048; // Even larger favicon (was 1024)
    const canvas = createCanvas(targetSize, targetSize);
    const ctx = canvas.getContext('2d');
    
    // Clear with transparent background
    ctx.clearRect(0, 0, targetSize, targetSize);
    
    // Calculate scale to fit within target size while maintaining aspect ratio
    // Leave some padding (use 90% of target size)
    const maxDimension = targetSize * 0.9;
    const scale = Math.min(maxDimension / img.width, maxDimension / img.height);
    const scaledWidth = img.width * scale;
    const scaledHeight = img.height * scale;
    
    // Calculate offset to center the image
    const offsetX = (targetSize - scaledWidth) / 2;
    const offsetY = (targetSize - scaledHeight) / 2;
    
    // Draw the trimmed image centered
    ctx.drawImage(img, offsetX, offsetY, scaledWidth, scaledHeight);
    
    // Apply light green color overlay
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = `rgb(${LIGHT_GREEN_COLOR.r}, ${LIGHT_GREEN_COLOR.g}, ${LIGHT_GREEN_COLOR.b})`;
    ctx.fillRect(0, 0, targetSize, targetSize);
    
    // Save as PNG
    const buffer = canvas.toBuffer('image/png');
    const fs = await import('fs');
    fs.writeFileSync(outputFavicon, buffer);
    
    console.log(`✅ Favicon generated: ${outputFavicon}`);
    console.log(`   Size: ${targetSize}x${targetSize} pixels`);
    console.log(`   Color: #${LIGHT_GREEN_COLOR.r.toString(16).padStart(2, '0')}${LIGHT_GREEN_COLOR.g.toString(16).padStart(2, '0')}${LIGHT_GREEN_COLOR.b.toString(16).padStart(2, '0')} (light green)`);
    return true;
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') {
      console.error('Error with canvas:', error.message);
    }
    return false;
  }
}

async function main() {
  if (!existsSync(inputImage)) {
    console.error(`❌ Input image not found: ${inputImage}`);
    process.exit(1);
  }
  
  // Try sharp first (lighter weight)
  if (await generateFaviconWithSharp()) {
    return;
  }
  
  // Try canvas
  if (await generateFaviconWithCanvas()) {
    return;
  }
  
  // Fallback: provide instructions
  console.error('❌ Neither sharp nor canvas is available.');
  console.error('');
  console.error('Please install one of the following:');
  console.error('  npm install --save-dev sharp');
  console.error('  OR');
  console.error('  npm install --save-dev canvas');
  console.error('');
  console.error('Alternatively, you can manually create the favicon:');
  console.error('  1. Open the crane image in an image editor');
  console.error('  2. Trim transparent edges to get only the crane');
  console.error('  3. Resize to fit within 2048x2048 pixels (centered)');
  console.error('  4. Apply mocha color #A47764');
  console.error('  5. Ensure transparent background');
  console.error('  6. Save as client/public/favicon.png');
  process.exit(1);
}

main().catch(console.error);

