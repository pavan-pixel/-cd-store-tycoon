import { defineConfig } from 'vite';
export default defineConfig({ base:'./', build:{ outDir:'dist', emptyOutDir:true, assetsDir:'assets', sourcemap:false, rollupOptions:{input:'index.template.html',output:{manualChunks:{three:['three'],physics:['@dimforge/rapier3d-compat'],postfx:['postprocessing']}}} }, server:{host:'0.0.0.0'} });
