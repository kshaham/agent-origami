import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import webfontDownload from 'vite-plugin-webfont-dl';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'automatic',
    }),
    webfontDownload(),
  ],

  css: {
    postcss: './postcss.config.js',
  },

  root: 'client',

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'client/src'),
      '@components': path.resolve(__dirname, 'client/src/components'),
      '@lib': path.resolve(__dirname, 'client/src/lib'),
      '@hooks': path.resolve(__dirname, 'client/src/hooks'),
      '@pages': path.resolve(__dirname, 'client/src/pages'),
      '@data': path.resolve(__dirname, 'client/src/data'),
      '@shared': path.resolve(__dirname, 'shared'),
      '@assets': path.resolve(__dirname, 'attached_assets'),
    },
  },

  build: {
    outDir: '../dist/public',
    emptyOutDir: true,

    // Production optimizations
    minify: 'esbuild',
    sourcemap: process.env.NODE_ENV === 'development',
    target: 'es2020',

    // Performance optimizations
    cssMinify: 'esbuild',
    cssCodeSplit: true,
    reportCompressedSize: false, // Faster builds

    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks for better caching
          vendor: ['react', 'react-dom'],
          router: ['wouter'],
          ui: [
            '@radix-ui/react-accordion',
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
          ],
          animations: ['framer-motion'],
          query: ['@tanstack/react-query'],
        },
        // Optimize asset handling
        assetFileNames: (assetInfo) => {
          // Keep favicon at root for proper browser recognition
          if (assetInfo.name === 'favicon.png' || assetInfo.name === 'favicon.ico') {
            return '[name][extname]';
          }
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `assets/images/[name]-[hash][extname]`;
          }
          if (/woff2?|eot|ttf|otf/i.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
      },
    },

    chunkSizeWarningLimit: 1000,
  },

  server: {
    strictPort: true,
    host: '0.0.0.0',
    fs: {
      strict: true,
      allow: ['.'],
    },
  },

  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'wouter',
      '@tanstack/react-query',
      'framer-motion',
    ],
  },
});
