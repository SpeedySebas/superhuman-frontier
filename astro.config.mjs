import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://speedysebas.github.io',
  base: '/superhuman-frontier',
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()]
  }
});
