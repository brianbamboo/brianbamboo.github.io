import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { remarkWordCount } from './src/plugins/remark-word-count.mjs';

export default defineConfig({
  site: 'https://brianbamboo.github.io',
  markdown: {
    processor: unified({
      shikiConfig: {
        theme: 'dracula',
        wrap: true,
      },
      remarkPlugins: [remarkWordCount],
    }),
  },
});