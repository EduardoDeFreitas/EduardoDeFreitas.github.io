import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` gera caminhos relativos: o mesmo build funciona em
// GitHub Pages (usuario.github.io/repositorio/), Netlify, Vercel ou domínio próprio.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
});
