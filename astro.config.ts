import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import { SITE } from './src/config/site';

/** A Latin font read from its installed `@fontsource` package, so that the build needs no network. */
const font = (name: string, cssVariable: `--${string}`, weights: [number, ...number[]]) => ({
  provider: fontProviders.npm({ remote: false }),
  name,
  cssVariable,
  weights,
  styles: ['normal'] as ['normal'],
  subsets: ['latin'] as ['latin'],
  formats: ['woff2'] as ['woff2'],
  fallbacks: ['system-ui', 'sans-serif']
});

export default defineConfig({
  site: SITE.url,
  base: new URL(SITE.url).pathname,
  trailingSlash: 'always',
  outDir: './docs',
  // The default follows JSX rules and drops the space where a line breaks next to a link
  compressHTML: true,
  fonts: [font('Roboto', '--font-roboto', [400, 500, 700]), font('Ubuntu', '--font-ubuntu', [500, 700])],
  integrations: [sitemap()]
});
