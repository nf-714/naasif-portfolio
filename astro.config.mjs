// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // The v2 design is now the homepage, so old /v2 links go there.
  redirects: { '/v2': '/' },

  vite: {
    plugins: [tailwindcss()]
  }
});