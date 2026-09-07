// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://yc-works-v2.vercel.app',  // ⚠️ STEP 12 배포 확정 시 실제 URL로 교체
  integrations: [
    react(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-09-07'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
