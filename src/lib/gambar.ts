// Preset ukuran gambar untuk komponen <Image> Astro: { widths, sizes }.
//
// - widths = ukuran file yang dibuat saat build (dalam piksel), misalnya 360, 540, 720.
// - sizes  = lebar gambar saat tampil di layar, per ukuran layar.
// Dari dua informasi itu browser memilih file TERKECIL yang masih tajam, termasuk untuk
// layar retina (lebar tampil x kepadatan piksel). Tanpa `sizes`, HP ikut mengunduh file
// besar untuk kotak kecil (ditandai Lighthouse: "Properly size images").
//
// Angka sizes mengikuti tata letak situs: kontainer max-w-6xl (1152px) dengan px-4,
// jadi lebar isi maksimum 1120px; gap grid 16–32px.
// Cara pakai:  <Image src={foto} alt="..." {...gambar.kartu3} class="..." />
// Bila tata letak grid diubah (jumlah kolom/breakpoint), sesuaikan preset di sini.

export const gambar = {
  // Grid 1 kolom di HP, 3 kolom mulai md (768px). Kartu layanan & proyek di beranda, "proyek lainnya".
  kartu3: {
    widths: [360, 540, 720],
    sizes: '(min-width: 1152px) 360px, (min-width: 768px) 31vw, calc(100vw - 2rem)',
  },
  // 1 kolom, 2 kolom mulai sm (640px), 3 kolom mulai lg (1024px). Daftar portofolio.
  kartu2ke3Sm: {
    widths: [360, 540, 720],
    sizes: '(min-width: 1152px) 352px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, calc(100vw - 2rem)',
  },
  // 1 kolom, 2 kolom mulai md (768px), 3 kolom mulai lg (1024px). Kartu artikel.
  kartu2ke3Md: {
    widths: [360, 540, 720],
    sizes: '(min-width: 1152px) 352px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, calc(100vw - 2rem)',
  },
  // Setengah lebar mulai lg (teks di satu sisi, foto di sisi lain). Layanan, Tentang Kami.
  setengah: {
    widths: [480, 720, 1080],
    sizes: '(min-width: 1152px) 536px, (min-width: 1024px) 46vw, calc(100vw - 2rem)',
  },
  // Galeri "masonry": 2 kolom di HP, 3 kolom mulai md.
  galeri: {
    widths: [240, 360, 540, 720],
    sizes: '(min-width: 1152px) 360px, (min-width: 768px) 31vw, calc(50vw - 1.5rem)',
  },
  // Foto tambahan di halaman detail proyek: 2 kolom, 3 kolom mulai sm, di kolom isi (2/3 lebar) mulai lg.
  galeriProyek: {
    widths: [240, 360, 540],
    sizes: '(min-width: 1152px) 235px, (min-width: 1024px) 20vw, (min-width: 640px) 30vw, calc(50vw - 1.5rem)',
  },
} satisfies Record<string, { widths: number[]; sizes: string }>;
