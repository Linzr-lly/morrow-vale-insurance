import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// 三页独立入口，相对 base，便于任意静态目录托管
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        quote: resolve(__dirname, 'quote.html'),
        claims: resolve(__dirname, 'claims.html'),
      },
    },
  },
});
