# Adiprana Steel — Website Perusahaan

[English](README.md) · **Bahasa Indonesia**

Website company profile dua bahasa untuk **Adiprana Steel** (PT Adiprana Sentosa Indovesco), kontraktor dan fabrikator konstruksi baja di Jakarta Utara. Website ini menggantikan situs WordPress lama milik perusahaan. Konten dan URL lamanya tetap dipertahankan, tetapi dipindah ke teknologi yang cepat, statis, dan aman.

**Situs:** https://www.adipranasteel.com

> Ini proyek klien sungguhan yang dipublikasikan di sini sebagai portofolio **dengan izin perusahaan**. Lihat [Konten dan lisensi](#konten-dan-lisensi).

---

## Sorotan

- **Situs statis di edge:** dibangun dengan Astro 7 dan dilayani dari Cloudflare Workers (static assets). Tidak ada server atau database yang perlu dirawat.
- **Dua bahasa (ID / EN):** bahasa Indonesia di root dan bahasa Inggris di `/en/`. Halaman, artikel, dan teks antarmuka diterjemahkan, dan tautan `hreflang` menghubungkan kedua versi.
- **Migrasi dari WordPress tanpa kehilangan SEO:**
  - 150 artikel blog dan 3 landing page layanan dipindah sebagai Markdown (hanya konten, tanpa kode WordPress).
  - URL lama dibuat sama persis. URL yang terpaksa berubah dialihkan 301 lewat `public/_redirects`.
  - Sebuah skrip memeriksa setiap URL lama (total 191) terhadap situs baru.
- **Pencarian artikel di browser:**
  - Indeks JSON dibuat saat build dan baru dimuat saat kolom pencarian pertama kali diklik. Tanpa layanan pencarian atau backend.
  - Pencocokan awal kata, tidak peka diakritik, dengan peringkat berbobot (judul, deskripsi, judul bagian).
  - Kata yang cocok disorot, hasil bisa langsung menuju bagian artikel yang relevan, dan kata kunci tersimpan di URL.
- **Header keamanan:**
  - Content Security Policy ketat tanpa script inline (`script-src 'self'`). Semua script dibundel Vite menjadi file terpisah.
  - HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, dan `nosniff`, semuanya diatur di `public/_headers`.
- **Performa dan aksesibilitas:**
  - Lighthouse: Accessibility, Best Practices, dan SEO **100**; Performance **96–100** (Desember 2026).
  - Gambar responsif (WebP, `srcset`) lewat `astro:assets`.
  - Font di-host sendiri.
  - Tanpa pergeseran layout (CLS 0).
- **Animasi, dengan `prefers-reduced-motion` dihormati di semua tempat:**
  - View Transitions antarhalaman, dan efek muncul saat scroll.
  - Dropdown header beranimasi dan menu laci untuk HP.
  - Buka-tutup `<details>` yang halus memakai `::details-content` dan `interpolate-size`, sebagai progressive enhancement.
- **Kenyamanan membaca artikel:** daftar isi otomatis untuk artikel panjang, tombol kembali ke atas, artikel terkait, dan level judul yang dirapikan lewat plugin hast kecil.
- **SEO:**
  - Data terstruktur JSON-LD (GeneralContractor, Article, Service).
  - URL canonical, gambar Open Graph, dan sitemap.
  - `noindex` di domain staging.
- **Analytics yang ramah privasi:** Cloudflare Web Analytics, tanpa cookie. Hanya dimuat di domain produksi.

## Teknologi

| Bagian | Alat |
| :-- | :-- |
| Framework | [Astro 7](https://astro.build) (output statis, content collections, routing i18n) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) + `@tailwindcss/typography` |
| Markdown | Pemroses Markdown Sätteri + plugin hast buatan sendiri (`src/lib/rapikan-heading.mjs`) |
| Hosting | Cloudflare Workers static assets, deploy otomatis dari GitHub |
| Perkakas | Wrangler (pratinjau lokal dengan header dan redirect produksi), Lighthouse |
| Migrasi | Skrip Node.js dengan Turndown (HTML WordPress ke Markdown) |

## Struktur proyek

```text
src/
├─ components/        komponen UI; halaman/ berisi isi halaman yang dipakai versi ID dan EN
├─ content/           content collections berformat Markdown
│  ├─ artikel/        artikel bahasa Indonesia (URL = nama file)
│  ├─ artikel-en/     terjemahan bahasa Inggris
│  ├─ proyek/, proyek-en/   proyek portofolio
│  └─ lowongan/       lowongan kerja
├─ data/              satu sumber data untuk info perusahaan dan isi halaman
├─ i18n/              teks terjemahan dan helper bahasa
├─ layouts/           layout dasar (meta tag, pemuat analytics)
├─ lib/               indeks pencarian artikel, plugin markdown
├─ pages/             routing: ID di root, EN di /en/
└─ styles/            CSS global (font, animasi, transisi details)
public/
├─ _headers           header keamanan dan aturan cache
└─ _redirects         redirect 301 dari URL WordPress lama
scripts/              migrasi WordPress, pengecekan URL lama, helper tautan EN
docs/old-site-urls.csv  peta semua URL lama dan penanganannya
```

## Menjalankan secara lokal

Butuh Node.js 22 atau yang lebih baru.

```sh
npm install
npm run dev          # server pengembangan di http://localhost:4321
npm run build        # build produksi ke dist/
npm run preview:cf   # build, lalu pratinjau dengan header dan redirect Cloudflare
npm run check:urls -- http://127.0.0.1:8787   # cek semua URL lama terhadap pratinjau yang sedang jalan
```

## Konten dan lisensi

- Nama perusahaan, logo, logo klien, foto, dan semua konten tulisan (artikel, deskripsi proyek, teks halaman) adalah milik **PT Adiprana Sentosa Indovesco** dan kliennya. Semuanya ditampilkan di sini dengan izin dan **tidak boleh dipakai ulang**.
- Repo ini tidak memberikan lisensi open source apa pun. Kode sumber dipublikasikan untuk dilihat sebagai contoh portofolio; seluruh hak dilindungi.

## Kredit

Desain dan pengembangan: **Zidny Ilma** ([GitHub](https://github.com/zidnycode26))
