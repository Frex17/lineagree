import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lineagree.com',
  output: 'static',
  build: { format: 'file' },
});
