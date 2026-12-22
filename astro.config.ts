import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { SITE } from './src/config/site';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  integrations: [sitemap()]
});
