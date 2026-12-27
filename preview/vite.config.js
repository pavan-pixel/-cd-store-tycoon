import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist', emptyOutDir: true, assetsDir: 'assets', sourcemap: false,
    rollupOptions: { input: 'index.template.html', external: ['three','@dimforge/rapier3d-compat','postprocessing','meshoptimizer'] }
  },
  server: { host: '0.0.0.0' }
});
