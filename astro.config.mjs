// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://facelessmgr.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Keep the space between inline elements that sit on separate lines (Astro 7's default drops it).
  compressHTML: true,
  vite: { plugins: [tailwindcss()] },
});
