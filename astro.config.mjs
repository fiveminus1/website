// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';

import mdx from '@astrojs/mdx';

import { satteri } from '@astrojs/markdown-satteri';

// open external links in new tab 
const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href === 'string' && /^(https?:)?\/\//.test(href)) {
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(node, 'rel', 'noopener noreferrer');
      }
    },
  },
};

export default defineConfig({
  integrations: [svelte(), mdx()],
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
});
