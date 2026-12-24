// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { rename, rmdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { satteri } from '@astrojs/markdown-satteri';
import rapikanHeading from './src/lib/rapikan-heading.mjs';

// Astro menulis src/pages/en/404.astro sebagai en/404/index.html, padahal Cloudflare
// mencari "404.html terdekat" (en/404.html untuk URL /en/...). Integrasi kecil ini
// memindahkan file itu setelah build selesai.
const pindah404En = {
  name: 'pindah-404-en',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const asal = fileURLToPath(new URL('en/404/index.html', dir));
      await rename(asal, fileURLToPath(new URL('en/404.html', dir)));
      await rmdir(fileURLToPath(new URL('en/404/', dir)));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // URL final website. Dipakai untuk canonical URL, Open Graph, dan sitemap.
  site: 'https://www.adipranasteel.com',

  // WordPress lama memakai garis miring di akhir URL (/kontak/).
  // Kita samakan supaya URL artikel lama tetap identik (penting untuk SEO).
  trailingSlash: 'always',
  build: { format: 'directory' },

  // Siap dua bahasa: Indonesia tanpa prefix (/tentang-kami/),
  // Inggris di /en/... (teks antarmuka & peta halaman ada di src/i18n/index.ts).
  i18n: {
    locales: ['id', 'en'],
    defaultLocale: 'id',
    routing: { prefixDefaultLocale: false },
  },

  // Font Poppins (sama dengan web lama). Diunduh saat build lalu di-host sendiri:
  // lebih cepat dan tidak mengirim data pengunjung ke Google Fonts.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: [400, 500, 600, 700, 800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],

  // Isi artikel: rapikan urutan heading (h3 tanpa h2 -> h2, dst.). Penjelasan di file plugin-nya.
  // satteri() = pemroses Markdown bawaan Astro 7; dipanggil di sini hanya untuk menambah plugin.
  markdown: {
    processor: satteri({ hastPlugins: [rapikanHeading] }),
  },

  // Halaman 404 tidak dimasukkan ke sitemap.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') }), pindah404En],

  vite: {
    plugins: [tailwindcss()],
    // 0 = jangan pernah menyisipkan script ke dalam HTML; selalu jadikan file .js terpisah.
    // Wajib untuk Content-Security-Policy di public/_headers ("script-src 'self'"),
    // yang menolak semua script inline.
    build: { assetsInlineLimit: 0 },
  },
});
