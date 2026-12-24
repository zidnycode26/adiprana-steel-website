// Definisi "content collections": konten disimpan sebagai file Markdown,
// lalu divalidasi dengan schema (seperti PropTypes/TypeScript untuk konten).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Artikel blog, berita perusahaan, dan landing page SEO.
// Semua tampil di root URL (/judul-artikel/) agar sama persis dengan URL WordPress lama.
// Nama file = URL. Contoh: src/content/artikel/kontraktor-baja-industri.md -> /kontraktor-baja-industri/
// Kecuali ada field `slug` di frontmatter (dipakai untuk URL dengan karakter khusus, contoh m²).
// Artikel hasil migrasi dibuat oleh scripts/migrate-wp.mjs.
//
// schema berbentuk fungsi agar bisa memakai helper image(): path gambar di frontmatter
// dicek saat build dan gambarnya dioptimasi otomatis (WebP, ukuran sesuai layar).
const artikel = defineCollection({
  loader: glob({ base: './src/content/artikel', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    kategori: z.enum(['artikel', 'berita', 'landing']).default('artikel'),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    wpId: z.number().optional(), // ID post di WordPress lama, untuk penelusuran
    draft: z.boolean().default(false),
  }),
});

// Versi Inggris artikel -> /en/<nama-file>/. Nama file (dan `slug`, bila ada) SAMA dengan
// file di src/content/artikel/. Tanggal, kategori, dan cover diambil dari file Indonesia.
// Artikel tanpa file di sini tidak punya halaman Inggris (tidak tampil di /en/blog/).
const artikelEn = defineCollection({
  loader: glob({ base: './src/content/artikel-en', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    coverAlt: z.string().optional(),
  }),
});

// Portofolio proyek -> /portofolio/<nama-file>/
const proyek = defineCollection({
  loader: glob({ base: './src/content/proyek', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      ringkasan: z.string(),
      kategori: z.enum(['gedung', 'gudang', 'pabrik', 'komersial', 'residensial', 'lainnya']),
      klien: z.string().optional(),
      lokasi: z.string().optional(),
      tahun: z.number().optional(),
      luas: z.string().optional(), // contoh: '3.839 m²'
      durasi: z.string().optional(),
      material: z.string().optional(),
      cover: image(),
      galeri: z.array(image()).default([]),
      // Anchor di halaman /portofolio/ web lama (contoh: Proyek-Mess-Pama). Banyak artikel menautkannya.
      anchorLama: z.string().optional(),
      urutan: z.number().default(99), // urutan tampil, kecil = lebih dulu
      perluKonfirmasi: z.boolean().default(false), // data dari web lama yang diragukan, tunggu konfirmasi kantor
      draft: z.boolean().default(false),
    }),
});

// Versi Inggris proyek -> /en/projects/<nama-file>/. Nama file SAMA dengan file di
// src/content/proyek/. Hanya teks; foto, kategori, urutan, dll. diambil dari file Indonesia.
// Isi (body) kosong = halaman Inggris tampil tanpa uraian.
const proyekEn = defineCollection({
  loader: glob({ base: './src/content/proyek-en', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    ringkasan: z.string(),
    lokasi: z.string().optional(),
    luas: z.string().optional(),
    durasi: z.string().optional(),
    material: z.string().optional(),
  }),
});

// Lowongan kerja -> tampil di /karier/. Satu file .md = satu lowongan.
// Lowongan hilang otomatis setelah tanggalTutup lewat (pada build berikutnya).
const lowongan = defineCollection({
  loader: glob({ base: './src/content/lowongan', pattern: '**/*.md' }),
  schema: z.object({
    posisi: z.string(),
    divisi: z.string().optional(),
    lokasi: z.string().default('Jakarta Utara'),
    tipe: z.enum(['Penuh waktu', 'Kontrak', 'Magang', 'Paruh waktu']).default('Penuh waktu'),
    ringkasan: z.string(),
    tanggalTutup: z.coerce.date().optional(), // format: 2027-01-31
    draft: z.boolean().default(false),
  }),
});

export const collections = { artikel, artikelEn, proyek, lowongan, proyekEn };
