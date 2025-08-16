import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: 'index.html',
    },
    minify: 'esbuild',
    cssCodeSplit: false,
    // sourcemap: true,
  },
  server: {
    port: 3002,
    strictPort: true,
    open: true,
    historyApiFallback: true,
  },
});
