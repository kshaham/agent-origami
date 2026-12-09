#!/bin/bash

# Script to generate a 128x128 favicon with green color (#34d399)
# from the origami crane image

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

INPUT_IMAGE="$ROOT_DIR/client/public/attached_assets/generated_images/animated-origami-crane-transparent.png"
OUTPUT_FAVICON="$ROOT_DIR/client/public/favicon.png"

# Check if ImageMagick is available
if command -v convert &> /dev/null; then
    echo "Using ImageMagick to generate favicon..."
    
    # Resize to 128x128 and apply green color (#34d399 = RGB 52,211,153)
    convert "$INPUT_IMAGE" \
        -resize 128x128 \
        -background transparent \
        -gravity center \
        -extent 128x128 \
        -fill "#34d399" \
        -colorize 100% \
        -alpha set \
        -channel A -evaluate multiply 0.9 +channel \
        "$OUTPUT_FAVICON"
    
    echo "✅ Favicon generated: $OUTPUT_FAVICON"
    echo "   Size: 128x128 pixels"
    echo "   Color: #34d399 (green)"
elif command -v magick &> /dev/null; then
    echo "Using ImageMagick (magick) to generate favicon..."
    
    magick "$INPUT_IMAGE" \
        -resize 128x128 \
        -background transparent \
        -gravity center \
        -extent 128x128 \
        -fill "#34d399" \
        -colorize 100% \
        -alpha set \
        -channel A -evaluate multiply 0.9 +channel \
        "$OUTPUT_FAVICON"
    
    echo "✅ Favicon generated: $OUTPUT_FAVICON"
    echo "   Size: 128x128 pixels"
    echo "   Color: #34d399 (green)"
else
    echo "❌ ImageMagick not found. Please install it:"
    echo "   macOS: brew install imagemagick"
    echo "   Linux: sudo apt-get install imagemagick"
    echo ""
    echo "Alternatively, you can manually create a 128x128 PNG favicon"
    echo "with green color #34d399 from the crane image."
    exit 1
fi

