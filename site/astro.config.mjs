import { defineConfig } from 'astro/config';

// Static site for GitHub Pages (user site, served at the domain root).
export default defineConfig({
  site: 'https://jacksangster03.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
