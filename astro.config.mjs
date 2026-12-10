import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { remarkWordCount } from './src/plugins/remark-word-count.mjs';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://brianbamboo.github.io',
  markdown: {
    processor: unified({
      shikiConfig: {
        theme: 'dracula',
        wrap: true,
      },
      remarkPlugins: [remarkWordCount, remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
});