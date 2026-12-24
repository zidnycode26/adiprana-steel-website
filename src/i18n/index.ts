// Fondasi dua bahasa (Indonesia + Inggris).
//
// Cara kerja singkat:
// - Bahasa Indonesia tanpa awalan (/kontak/), Inggris di bawah /en/ (/en/contact/).
//   Diatur di astro.config.mjs (i18n). Astro.currentLocale memberi 'id' atau 'en'.
// - Teks antarmuka (menu, tombol, label) ada di kamus `ui` di bawah. Komponen memanggil
//   t(lang) lalu memakai kuncinya, mirip i18next/react-intl di React.
// - `pasangan` = peta halaman Indonesia ke halaman Inggrisnya. Dipakai tombol ganti
//   bahasa dan tag hreflang (memberi tahu Google bahwa dua halaman itu terjemahan).
// - Halaman Inggris dibuat bertahap. Selama file src/pages/en/... belum ada, menu dan
//   tautan ke halaman itu otomatis disembunyikan di versi Inggris (lihat `adaEn`).

import { site, nav, navEn, footerOnly, footerOnlyEn, type NavItem } from '../data/site';

export const bahasa = { id: 'Bahasa Indonesia', en: 'English' } as const;
export type Lang = keyof typeof bahasa;

// Astro.currentLocale bisa undefined (misalnya di halaman 404); anggap Indonesia.
export const langDari = (locale: string | undefined): Lang => (locale === 'en' ? 'en' : 'id');

// Halaman Indonesia -> halaman Inggris. URL Inggris memakai kata Inggris supaya mudah
// dibaca pengunjung asing (lebih baik untuk SEO bahasa Inggris).
const pasangan: Record<string, string> = {
  '/': '/en/',
  '/tentang-kami/': '/en/about/',
  '/layanan/': '/en/services/',
  '/portofolio/': '/en/projects/',
  '/galeri/': '/en/gallery/',
  '/klien/': '/en/clients/',
  '/karier/': '/en/careers/',
  '/kontak/': '/en/contact/',
  '/blogs/': '/en/blog/',
};
const pasanganBalik = Object.fromEntries(Object.entries(pasangan).map(([id, en]) => [en, id]));

// Daftar halaman Inggris yang benar-benar ada, dibaca dari folder src/pages/en/ saat build.
// '/src/pages/en/contact.astro' -> '/en/contact/', '/src/pages/en/index.astro' -> '/en/'.
const berkasEn = Object.keys(import.meta.glob('/src/pages/en/**/*.astro'));
const halamanEn = new Set(
  berkasEn
    .filter((f) => !f.includes('['))
    .map((f) => f.replace('/src/pages', '').replace(/(index)?\.astro$/, '').replace(/\/?$/, '/')),
);

// Artikel yang sudah punya versi Inggris (nama file, atau `slug` di frontmatter bila ada).
const artikelEn = new Set(
  Object.entries(import.meta.glob<string>('/src/content/artikel-en/*.md', { query: '?raw', import: 'default', eager: true })).map(
    ([f, isi]) => isi.match(/^slug:\s*"?([^"\n]+)"?\s*$/m)?.[1] ?? f.split('/').pop()!.replace(/\.md$/, ''),
  ),
);

// Halaman dinamis (satu file untuk banyak URL): detail proyek, halaman daftar artikel, artikel.
// berkas = file halaman Inggrisnya; pasangan hanya berlaku bila file itu ada.
// cocok = syarat tambahan untuk bagian URL yang ditangkap ($1).
const polaPasangan = [
  { id: /^\/portofolio\/([^/]+)\/$/, en: /^\/en\/projects\/([^/]+)\/$/, keEn: '/en/projects/$1/', keId: '/portofolio/$1/', berkas: '/src/pages/en/projects/[slug].astro' },
  // Nomor halaman opsional: /en/blog/ (halaman 1) juga dibuat oleh [...page].astro.
  // Halaman 1 sendiri dipasangkan lewat `pasangan` di atas, yang dicek lebih dulu.
  { id: /^\/blogs\/(?:(\d+)\/)?$/, en: /^\/en\/blog\/(?:(\d+)\/)?$/, keEn: '/en/blog/$1/', keId: '/blogs/$1/', berkas: '/src/pages/en/blog/[...page].astro' },
  { id: /^\/([^/]+)\/$/, en: /^\/en\/([^/]+)\/$/, keEn: '/en/$1/', keId: '/$1/', berkas: '/src/pages/en/[slug].astro', cocok: (slug: string) => artikelEn.has(slug) },
]
  .filter((p) => berkasEn.includes(p.berkas))
  .map((p) => ({ cocok: (_: string) => true, ...p }));

const cariPola = (path: string, arah: 'id' | 'en') =>
  polaPasangan.find((p) => {
    const m = path.match(p[arah]);
    return m && p.cocok(m[1]);
  });

export const adaEn = (path: string) => halamanEn.has(path) || !!cariPola(path, 'en');

// URL Inggris dari URL Indonesia (atau null), dan sebaliknya.
const keEn = (path: string) => {
  if (pasangan[path]) return pasangan[path];
  const pola = cariPola(path, 'id');
  return pola ? path.replace(pola.id, pola.keEn) : null;
};
const keId = (path: string) => {
  if (pasanganBalik[path]) return pasanganBalik[path];
  const pola = cariPola(path, 'en');
  return pola ? path.replace(pola.en, pola.keId) : null;
};

// Versi halaman ini dalam dua bahasa. null = belum ada terjemahannya.
export function padanan(pathname: string): Record<Lang, string | null> {
  // URL dengan karakter khusus (contoh m²) datang dalam bentuk %C2%B2.
  try {
    pathname = decodeURI(pathname);
  } catch {
    /* biarkan apa adanya */
  }
  if (pathname.startsWith('/en/')) return { id: keId(pathname), en: pathname };
  const en = keEn(pathname);
  return { id: pathname, en: en && adaEn(en) ? en : null };
}

// Tautan ke halaman (ditulis dengan URL Indonesia) dalam bahasa `lang`.
// Untuk Inggris: null bila halaman Inggrisnya belum ada, supaya tautan tidak dipasang.
export function tautan(lang: Lang, pathId: string): string | null {
  if (lang === 'id') return pathId;
  const [path, hash = ''] = pathId.split('#');
  const en = keEn(path);
  return en && adaEn(en) ? en + (hash && `#${hash}`) : null;
}

export const beranda = (lang: Lang) => (lang === 'en' ? '/en/' : '/');

// Label kategori proyek (nilai `kategori` di src/content/proyek/*.md).
const kategori = {
  id: { gedung: 'Gedung', gudang: 'Gudang', pabrik: 'Pabrik', komersial: 'Komersial', residensial: 'Residensial', lainnya: 'Lainnya' },
  en: { gedung: 'Building', gudang: 'Warehouse', pabrik: 'Factory', komersial: 'Commercial', residensial: 'Residential', lainnya: 'Other' },
};
export const labelKategori = (lang: Lang, k: keyof (typeof kategori)['id']) => kategori[lang][k];

// Menu header per bahasa. Menu Inggris hanya memuat halaman yang sudah ada.
export function navFor(lang: Lang): NavItem[] {
  if (lang === 'id') return nav;
  return navEn
    .filter((item) => adaEn(item.href))
    .map((item) => {
      const children = item.children?.filter((c) => adaEn(c.href));
      // Submenu dengan satu isi (hanya halaman induk itu sendiri) tidak perlu dropdown.
      return { ...item, children: children && children.length > 1 ? children : undefined };
    });
}

// Halaman yang hanya ada di menu footer (contoh: Karier).
export const footerOnlyFor = (lang: Lang) => (lang === 'id' ? footerOnly : footerOnlyEn.filter((f) => adaEn(f.href)));

// ---------------------------------------------------------------------------
// Kamus teks antarmuka. Tambah kunci di `id` dulu; TypeScript akan menandai bila
// kunci yang sama belum ada di `en`.
const id = {
  'skip': 'Langsung ke konten',
  'nav.main': 'Navigasi utama',
  'nav.mobile': 'Navigasi mobile',
  'nav.footer': 'Navigasi footer',
  'nav.homeLabel': 'Adiprana Steel, ke beranda',
  'menu.open': 'Buka menu',
  'menu.close': 'Tutup menu',
  'lang.label': 'Pilih bahasa',
  'crumb.home': 'Beranda',
  'footer.menu': 'Menu',
  'footer.contact': 'Kontak',
  'footer.rights': 'Seluruh hak cipta dilindungi.',
  'contact.address': 'Alamat',
  'contact.whatsapp': 'WhatsApp',
  'contact.phone': 'Telepon',
  'contact.email': 'Email',
  'contact.hours': 'Jam operasional',
  'contact.instagram': 'Instagram',
  'cta.title': 'Konsultasikan Kebutuhan Proyek Anda',
  'cta.text': 'Butuh kontraktor baja yang kokoh dan tahan lama? Hubungi tim ahli Adiprana Steel untuk konsultasi gratis.',
  'cta.whatsapp': 'Chat WhatsApp',
  'cta.contact': 'Kontak Kami',
  'faq.title': 'Pertanyaan yang Sering Diajukan',
  'faq.more': 'Lihat {n} pertanyaan lainnya',
  'faq.less': 'Tampilkan lebih sedikit',
  'clients.trusted': 'Dipercaya oleh',
  'subnav.label': 'Halaman dalam {induk}',
  // Data perusahaan yang berbeda per bahasa (nilai Indonesia ada di src/data/site.ts).
  'site.tagline': site.tagline,
  'site.slogan': site.slogan,
  'site.description': site.description,
  'site.waMessage': site.contact.whatsappMessage,
};

const en: Record<keyof typeof id, string> = {
  'skip': 'Skip to content',
  'nav.main': 'Main navigation',
  'nav.mobile': 'Mobile navigation',
  'nav.footer': 'Footer navigation',
  'nav.homeLabel': 'Adiprana Steel, go to home page',
  'menu.open': 'Open menu',
  'menu.close': 'Close menu',
  'lang.label': 'Choose language',
  'crumb.home': 'Home',
  'footer.menu': 'Menu',
  'footer.contact': 'Contact',
  'footer.rights': 'All rights reserved.',
  'contact.address': 'Address',
  'contact.whatsapp': 'WhatsApp',
  'contact.phone': 'Phone',
  'contact.email': 'Email',
  'contact.hours': 'Office hours',
  'contact.instagram': 'Instagram',
  'cta.title': 'Discuss Your Project With Us',
  'cta.text': 'Looking for a steel contractor that builds strong, long-lasting structures? Talk to the Adiprana Steel team for a free consultation.',
  'cta.whatsapp': 'Chat on WhatsApp',
  'cta.contact': 'Contact Us',
  'faq.title': 'Frequently Asked Questions',
  'faq.more': 'Show {n} more questions',
  'faq.less': 'Show fewer',
  'clients.trusted': 'Trusted by',
  'subnav.label': 'Pages in {induk}',
  'site.tagline': 'Professional Steel Construction Services',
  'site.slogan': 'Strong, aesthetic, and long-lasting buildings',
  'site.description':
    'Adiprana Steel is a steel construction company based in North Jakarta, Indonesia: design, fabrication, and erection of steel structures for buildings, factories, and warehouses across Indonesia.',
  'site.waMessage': 'Hello Adiprana Steel, I would like to discuss a steel construction project.',
};

const ui = { id, en };
export type Kunci = keyof typeof id;

// Pemakaian: const tr = t(lang); tr('cta.title'); tr('faq.more', { n: 12 })
export const t =
  (lang: Lang) =>
  (kunci: Kunci, isi: Record<string, string | number> = {}) =>
    ui[lang][kunci].replace(/\{(\w+)\}/g, (_, k) => String(isi[k] ?? `{${k}}`));
