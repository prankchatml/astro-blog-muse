// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Domain blog. Ganti di sini (dan di src/consts.ts) kalau domain berubah,
  // karena URL ini dipakai untuk canonical, sitemap, RSS, dan Open Graph.
  site: 'https://blog.prankchatml.my.id',
  integrations: [mdx(), sitemap()],
  build: {
    // CSS blog ini kecil (~3,6 KiB terkompresi), jadi di-inline ke HTML
    // supaya tidak ada request stylesheet yang memblokir render pertama.
    // Kalau CSS nanti membesar jauh, pertimbangkan kembali ke 'auto'.
    inlineStylesheets: 'always',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
