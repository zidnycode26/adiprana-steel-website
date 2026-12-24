import { getCollection } from 'astro:content';

// Draft tampil saat development (npm run dev), tapi tidak ikut di-build untuk production.
const visible = ({ data }: { data: { draft: boolean } }) => (import.meta.env.PROD ? !data.draft : true);

export async function getArtikel() {
  const entries = await getCollection('artikel', visible);
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProyek() {
  const entries = await getCollection('proyek', visible);
  return entries.sort((a, b) => a.data.urutan - b.data.urutan || (b.data.tahun ?? 0) - (a.data.tahun ?? 0));
}

// Artikel dalam bahasa `lang`. Untuk Inggris hanya artikel yang sudah diterjemahkan
// (ada filenya di src/content/artikel-en/); judul, deskripsi, dan alt cover dari file itu.
// `isi` = entri yang uraiannya ditampilkan (untuk render()).
export async function getArtikelLokal(lang: 'id' | 'en') {
  const artikel = await getArtikel();
  if (lang === 'id') return artikel.map((a) => ({ ...a, isi: a }));
  const en = new Map((await getCollection('artikelEn')).map((e) => [e.id, e]));
  return artikel.flatMap((a) => {
    const e = en.get(a.id);
    return e ? [{ ...a, data: { ...a.data, ...e.data }, isi: e }] : [];
  });
}
export type ArtikelLokal = Awaited<ReturnType<typeof getArtikelLokal>>[number];

// Proyek dalam bahasa `lang`. Untuk Inggris, teks (judul, ringkasan, lokasi, luas, durasi,
// material) diambil dari src/content/proyek-en/<nama-file>.md; foto, kategori, klien, dan urutan
// tetap dari file Indonesia. `isi` = entri yang uraiannya ditampilkan (untuk render()).
export async function getProyekLokal(lang: 'id' | 'en') {
  const proyek = await getProyek();
  if (lang === 'id') return proyek.map((p) => ({ ...p, isi: p }));
  const en = new Map((await getCollection('proyekEn')).map((e) => [e.id, e]));
  return proyek.map((p) => {
    const e = en.get(p.id);
    return { ...p, data: { ...p.data, ...(e?.data ?? {}) }, isi: e ?? null };
  });
}
export type ProyekLokal = Awaited<ReturnType<typeof getProyekLokal>>[number];

// Lowongan yang masih dibuka: bukan draft dan tanggal tutupnya belum lewat (dicek saat build).
export async function getLowongan() {
  const now = Date.now();
  const entries = await getCollection('lowongan', (e) => visible(e) && (!e.data.tanggalTutup || e.data.tanggalTutup.valueOf() >= now));
  return entries.sort((a, b) => a.data.posisi.localeCompare(b.data.posisi, 'id'));
}

// Artikel terkait: `jumlah` artikel yang paling mirip dengan artikel `id`, dipilih saat build.
//
// Kemiripan dihitung dari kata-kata di slug (URL), bukan judul, karena slug versi Indonesia
// dan Inggris sama, sehingga artikel terkaitnya konsisten di dua bahasa.
// Tiap kata diberi bobot IDF (inverse document frequency): makin jarang kata itu muncul di
// semua artikel, makin besar bobotnya. "baja" ada di semua slug, jadi bobotnya 0;
// "loading", "dock", atau "anchor" jarang, jadi artikel yang sama-sama memuatnya sangat mirip.
// Skor = jumlah bobot kata yang sama. Skor seri: artikel yang lebih baru didahulukan.
// Landing page layanan tidak ikut disarankan (bukan artikel).
const kataUmum = new Set(['dan', 'di', 'ke', 'dari', 'untuk', 'yang', 'dengan', 'dalam', 'pada', 'oleh', 'ini', 'itu', 'apa', 'bagi', 'agar', 'atau', 'vs', 'cara', 'tips', 'ciri']);
const kataSlug = (slug: string) => new Set(slug.split('-').filter((k) => k.length > 1 && !/^\d+$/.test(k) && !kataUmum.has(k)));

export function artikelTerkait(semua: ArtikelLokal[], id: string, jumlah = 3) {
  const kandidat = semua.filter((a) => a.data.kategori !== 'landing' && !a.data.draft);
  const kata = new Map(kandidat.map((a) => [a.id, kataSlug(a.id)]));
  // df = di berapa artikel sebuah kata muncul.
  const df = new Map<string, number>();
  for (const set of kata.values()) for (const k of set) df.set(k, (df.get(k) ?? 0) + 1);
  const idf = (k: string) => Math.log(kandidat.length / (df.get(k) ?? kandidat.length));

  const milikSendiri = kataSlug(id);
  return kandidat
    .filter((a) => a.id !== id)
    .map((a) => ({ a, skor: [...kata.get(a.id)!].filter((k) => milikSendiri.has(k)).reduce((s, k) => s + idf(k), 0) }))
    .sort((x, y) => y.skor - x.skor || y.a.data.pubDate.valueOf() - x.a.data.pubDate.valueOf())
    .slice(0, jumlah)
    .map((x) => x.a);
}

export const formatTanggal = (date: Date, lang: 'id' | 'en' = 'id') =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'id-ID', { dateStyle: 'long' }).format(date);
