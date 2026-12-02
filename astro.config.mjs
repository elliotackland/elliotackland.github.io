import { defineConfig } from 'astro/config';

// PREVIEW=1 builds .html files with explicit links (for static previews).
// The normal build uses clean URLs for Vercel or GitHub Pages.
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://elliotackland.github.io',
  build: { format: preview ? 'file' : 'directory' },
  trailingSlash: 'ignore',
});
