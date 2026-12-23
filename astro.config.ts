import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { SITE } from './src/config/site';

export default defineConfig({
  site: SITE.url,
  base: new URL(SITE.url).pathname,
  trailingSlash: 'always',
  outDir: './docs',
  integrations: [sitemap()]
});
