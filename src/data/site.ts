// Satu sumber data untuk informasi perusahaan.
// Ubah di sini, maka header, footer, tombol WA, dan data SEO ikut berubah.
// Sumber: form pengumpulan data (diisi HR & Legal, 11 Des 2026). Nilai yang belum
// dikonfirmasi form ditandai "web lama" atau TODO.

// Cloudflare Web Analytics (gratis, tanpa cookie). Dashboard: dash.cloudflare.com → Web Analytics.
// Token ini bukan rahasia: memang tampil di halaman (dikirim ke browser).
// Script hanya dimuat di hostnames berikut, supaya kunjungan saat menguji di
// *.workers.dev atau localhost tidak ikut terhitung (lihat BaseLayout.astro).
// Diekspor terpisah supaya script browser cukup mengimpor bagian ini, bukan seluruh `site`.
export const analytics = {
  cloudflareToken: '0bb555371b5947f5b34c83a649874196',
  hostnames: ['www.adipranasteel.com', 'adipranasteel.com'],
};

export const site = {
  name: 'Adiprana Steel',
  shortName: 'Adiprana Steel',
  legalName: 'PT Adiprana Sentosa Indovesco', // form 2.1 (nama sesuai akta)
  parentCompany: 'Adiprana Indovesco', // form 3.1: "anak perusahaan Adiprana Indovesco"
  foundingYear: 2017, // form 2.5
  nib: '0220109340863', // form 2.7: boleh ditampilkan
  // H1 beranda: sengaja memuat kata kunci utama ("jasa konstruksi baja") untuk SEO.
  tagline: 'Jasa Konstruksi Baja Profesional',
  slogan: 'Bangunan kokoh, estetik, dan tahan lama', // form 2.3
  description:
    'Adiprana Steel adalah penyedia jasa konstruksi baja yang berbasis di Jakarta Utara: desain, fabrikasi, dan pemasangan struktur baja untuk gedung, pabrik, dan gudang di seluruh Indonesia.',
  areaServed: 'Indonesia', // form 6.2: nasional
  certifications: ['ISO 9001', 'ISO 14001', 'ISO 37001', 'ISO 45001'], // form 5.6
  url: 'https://www.adipranasteel.com',
  locale: 'id_ID',

  contact: {
    // TODO konfirmasi: form 7.4 menulis telepon kantor = 0811-8128-5444 (sama dengan WA),
    // sedangkan web lama & company profile memakai (021) 2452 0986.
    phone: '(021) 24520986',
    whatsapp: '6281181285444', // form 7.5 (0811-8128-5444), format internasional tanpa + / spasi
    whatsappMessage: 'Halo Adiprana Steel, saya ingin berkonsultasi mengenai proyek konstruksi baja.',
    email: 'adipranaindovesco@gmail.com', // form 7.6
    hours: '08.00–17.00 WIB', // form 7.7 (TODO: hari kerja belum disebut)
    address: {
      // Disamakan dengan situs utama perusahaan, adipranaindovesco.com/contact (24 Des 2026),
      // dan company profile (Kensington Blok C15).
      street: 'The Kensington Commercial Blok C15, Jl. Boulevard Raya Kelapa Gading',
      city: 'Jakarta Utara',
      postalCode: '14240',
      country: 'ID',
    },
    mapsUrl: 'https://www.google.com/maps?cid=9540762113803135537', // form 7.2 (CID sama dengan link di web lama)
  },

  social: {
    instagram: 'https://www.instagram.com/adipranaindovesco/', // form 7.8
    linkedin: '',
    facebook: '',
    youtube: '',
  },

  analytics,
};

// URL sengaja disamakan dengan web lama (/portofolio/, /blogs/) supaya tidak perlu redirect.
// children = submenu (dropdown di desktop, menjorok di menu HP).
export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: 'Beranda', href: '/' },
  {
    label: 'Tentang Kami',
    href: '/tentang-kami/',
    children: [
      { label: 'Profil Perusahaan', href: '/tentang-kami/' },
      { label: 'Klien', href: '/klien/' },
    ],
  },
  { label: 'Layanan', href: '/layanan/' },
  {
    label: 'Portofolio',
    href: '/portofolio/',
    children: [
      { label: 'Proyek', href: '/portofolio/' },
      { label: 'Galeri Foto', href: '/galeri/' },
    ],
  },
  { label: 'Artikel', href: '/blogs/' },
  { label: 'Kontak', href: '/kontak/' },
];

// Menu versi Inggris (/en/...). Item yang halamannya belum dibuat otomatis
// disembunyikan (lihat navFor di src/i18n/index.ts).
export const navEn: NavItem[] = [
  { label: 'Home', href: '/en/' },
  {
    label: 'About Us',
    href: '/en/about/',
    children: [
      { label: 'Company Profile', href: '/en/about/' },
      { label: 'Clients', href: '/en/clients/' },
    ],
  },
  { label: 'Services', href: '/en/services/' },
  {
    label: 'Portfolio',
    href: '/en/projects/',
    children: [
      { label: 'Projects', href: '/en/projects/' },
      { label: 'Photo Gallery', href: '/en/gallery/' },
    ],
  },
  { label: 'Articles', href: '/en/blog/' },
  { label: 'Contact', href: '/en/contact/' },
];

// Halaman yang hanya ditautkan dari menu footer (tidak ada di header).
// after = sisipkan setelah halaman ini di daftar footer.
export const footerOnly = [{ label: 'Karier', href: '/karier/', after: '/klien/' }];
export const footerOnlyEn = [{ label: 'Careers', href: '/en/careers/', after: '/en/clients/' }];

export function whatsappUrl(message: string = site.contact.whatsappMessage) {
  if (!site.contact.whatsapp) return '';
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

// 6281181285444 -> 0811-8128-5444 (format lokal yang mudah dibaca)
export function whatsappLokal() {
  const n = site.contact.whatsapp;
  return n ? ('0' + n.slice(2)).replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3') : '';
}
