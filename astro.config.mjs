// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.new/config
export default defineConfig({
  site: 'https://resizepngonline.com',
  integrations: [tailwind(), sitemap()],
});
