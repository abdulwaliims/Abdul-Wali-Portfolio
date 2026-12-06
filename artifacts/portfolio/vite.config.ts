import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Managed environments (Replit) provide PORT and BASE_PATH.
// Standalone usage falls back to Vite defaults: port 5173, base "/".
const port = Number(process.env.PORT) || 5173;
const basePath = process.env.BASE_PATH || '/';

export default defineConfig({
  base: basePath,
  plugins: [react()],
  // Workspace esbuild is newer than Vite 6's bundled defaults. All target
  // browsers support destructuring; retain it rather than requesting lowering.
  esbuild: { supported: { destructuring: true } },
  optimizeDeps: { esbuildOptions: { supported: { destructuring: true } } },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: { port, host: '0.0.0.0', allowedHosts: true },
  preview: { port, host: '0.0.0.0', allowedHosts: true },
});
