import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Your live site address (used for the sitemap and canonical links).
// Change this if you ever move to a different domain.
export default defineConfig({
  site: 'https://imeshudayanga.pages.dev',
  integrations: [sitemap()],
});
