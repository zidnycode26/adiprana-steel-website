// Mengubah tautan internal di artikel Inggris (src/content/artikel-en/*.md) ke halaman Inggrisnya.
// Contoh: /kontak/ -> /en/contact/, /layanan/#Konstruksi-Baja -> /en/services/#Konstruksi-Baja,
//         /jasa-konstruksi-baja/ -> /en/jasa-konstruksi-baja/ (bila artikel itu sudah diterjemahkan).
// Jalankan setelah menambah/mengubah terjemahan:  npm run tautan:en
// Aman dijalankan berulang kali: tautan yang sudah /en/... tidak diubah lagi.
import { readdir, readFile, writeFile } from 'node:fs/promises';

const DIR = new URL('../src/content/artikel-en/', import.meta.url);

// Sama dengan `pasangan` di src/i18n/index.ts.
const halaman = {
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

const files = (await readdir(DIR)).filter((f) => f.endsWith('.md'));
const slugDari = (isi, f) => isi.match(/^slug:\s*"?([^"\n]+)"?\s*$/m)?.[1] ?? f.replace(/\.md$/, '');
const isiSemua = await Promise.all(files.map((f) => readFile(new URL(f, DIR), 'utf8')));
const artikelEn = new Set(files.map((f, i) => slugDari(isiSemua[i], f)));

const keEn = (url) => {
  const m = url.match(/^(\/[^?#]*)([?#].*)?$/);
  if (!m) return url;
  let [, path, akhir = ''] = m;
  if (path.startsWith('/en/') || path === '/en') return url;
  if (!path.endsWith('/') && !path.includes('.')) path += '/';
  if (halaman[path]) return halaman[path] + akhir;
  const proyek = path.match(/^\/portofolio\/([^/]+)\/$/);
  if (proyek) return `/en/projects/${proyek[1]}/${akhir}`;
  const artikel = path.match(/^\/([^/]+)\/$/);
  if (artikel && artikelEn.has(decodeURIComponent(artikel[1]))) return `/en/${artikel[1]}/${akhir}`;
  return url; // halaman tanpa versi Inggris: biarkan
};

let total = 0;
for (const [i, f] of files.entries()) {
  const asli = isiSemua[i];
  // Pisahkan frontmatter supaya hanya isi artikel yang diubah.
  const [, fm, body] = asli.match(/^(---\n[\s\S]*?\n---\n)([\s\S]*)$/) ?? [null, '', asli];
  let n = 0;
  const ganti = (url) => {
    const baru = keEn(url);
    if (baru !== url) n++;
    return baru;
  };
  const hasil = body
    // Tautan absolut ke domain sendiri -> jadikan relatif dulu.
    .replace(/\]\(https?:\/\/(?:www\.)?adipranasteel\.com(\/[^)\s]*)?\)/g, (_, p = '/') => `](${ganti(p)})`)
    .replace(/href="https?:\/\/(?:www\.)?adipranasteel\.com(\/[^"]*)?"/g, (_, p = '/') => `href="${ganti(p)}"`)
    // Tautan relatif Markdown dan HTML.
    .replace(/\]\((\/[^)\s]*)\)/g, (_, p) => `](${ganti(p)})`)
    .replace(/href="(\/[^"]*)"/g, (_, p) => `href="${ganti(p)}"`);
  if (n > 0) {
    await writeFile(new URL(f, DIR), fm + hasil);
    total += n;
  }
}
console.log(`Diperiksa ${files.length} artikel Inggris, ${total} tautan diubah ke versi /en/.`);
