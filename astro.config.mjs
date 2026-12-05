import { defineConfig } from 'astro/config';
import { remarkWordCount } from './src/plugins/remark-word-count.mjs';

export default defineConfig({
  site: 'https://brianbamboo.github.io',
  markdown: {
    shikiConfig: {
      theme: 'dracula',
      wrap: true, // Wraps long lines automatically instead of scrolling horizontally
    },
    remarkPlugins: [remarkWordCount],
  },
});