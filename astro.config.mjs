// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://michaelhunglj.github.io',
  // Emit /about.html and /2026/01/13/slug.html so the old Jekyll post links keep working.
  build: { format: 'file' },
  redirects: {
    '/posts': '/',
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
