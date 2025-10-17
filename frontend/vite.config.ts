import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'public',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        'expense-list': resolve(__dirname, 'src/widgets/expense-list/index.html'),
      },
      output: {
        entryFileNames: 'widgets/[name]-[hash].js',
        chunkFileNames: 'widgets/[name]-[hash].js',
        assetFileNames: 'widgets/[name]-[hash][extname]',
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});

