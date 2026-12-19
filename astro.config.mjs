import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: process.env.SITE_URL || 'https://diskforge-web.pages.dev',
  output: 'static',
  integrations: [mdx()],
  build: {
    assets: '_astro',
    inlineStylesheets: 'never',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },
});
