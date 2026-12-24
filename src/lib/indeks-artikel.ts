// Indeks pencarian artikel: satu file JSON per bahasa, dibuat saat build.
//   /blogs/indeks.json    (Indonesia)  -> src/pages/blogs/indeks.json.ts
//   /en/blog/indeks.json  (Inggris)    -> src/pages/en/blog/indeks.json.ts
// Dipakai oleh kotak cari di halaman daftar artikel (src/components/CariArtikel.astro), yang baru
// mengunduhnya saat kotak cari dipakai.
//
// Isinya sengaja hanya judul, ringkasan, tanggal, dan sub-judul H2, bukan seluruh isi artikel:
// seluruh isi 153 artikel lebih dari 1 MB, sedangkan indeks ini sekitar 200 KB (±50 KB setelah dikompres
// Cloudflare), dan baru diunduh saat kotak cari dipakai.
import { render } from 'astro:content';
import { getArtikelLokal, formatTanggal } from './content';
import { tautan } from '../i18n';

export interface ItemIndeks {
  u: string; // URL artikel
  j: string; // judul
  r: string; // ringkasan (description)
  t: string; // tanggal terbit, sudah diformat sesuai bahasa
  h: [string, string][]; // sub-judul H2: [teks, id heading untuk link #id]
}

export async function buatIndeks(lang: 'id' | 'en'): Promise<Response> {
  // Sama dengan daftar artikel: landing page layanan tidak ikut. Urutan: terbaru dulu.
  const artikel = (await getArtikelLokal(lang)).filter((a) => a.data.kategori !== 'landing');
  const items: ItemIndeks[] = await Promise.all(
    artikel.map(async (a) => {
      const { headings } = await render(a.isi);
      return {
        u: tautan(lang, `/${a.id}/`) ?? `/${a.id}/`,
        j: a.data.title,
        r: a.data.description,
        t: formatTanggal(a.data.pubDate, lang),
        h: headings.filter((h) => h.depth === 2 && h.slug).map((h) => [h.text, h.slug] as [string, string]),
      };
    }),
  );
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
