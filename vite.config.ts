import { defineConfig } from 'vite';

// Relative base so the built site works on GitHub Pages project URLs
// (https://<user>.github.io/<repo>/) as well as root domains.
export default defineConfig({
  base: './',
});
