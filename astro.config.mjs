// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://darrenwoodlandjr.com',

  // Echoes of Harmonic Threads moved from Projects to Collaborations on 2026-12-06
  redirects: {
    '/projects/harmonic-threads': '/collaborations/harmonic-threads',
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [mdx()]
});