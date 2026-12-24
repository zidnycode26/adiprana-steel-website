// Cek semua URL web lama (docs/old-site-urls.csv) terhadap web baru.
// Tujuan: memastikan TIDAK ADA URL lama yang 404 setelah migrasi (penting untuk SEO).
//
// Cara pakai:
//   node scripts/check-old-urls.mjs                                   -> cek alamat workers.dev
//   node scripts/check-old-urls.mjs https://www.adipranasteel.com     -> cek domain asli (setelah launch)
//
// Aturan: baris "pertahankan" harus 200, baris "301 ..." harus 301.

import fs from 'node:fs/promises';

const BASE = (process.argv[2] || 'https://adiprana-web.zidny-code26.workers.dev').replace(/\/$/, '');
const csv = await fs.readFile(new URL('../docs/old-site-urls.csv', import.meta.url), 'utf8');

const rows = csv
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) => {
    const [p, kategori, ...aksi] = line.split(',');
    return { path: p, kategori, aksi: aksi.join(',').replace(/^"|"$/g, '') };
  })
  // Hanya URL konkret (baris contoh seperti "/2025/*  /2026/*" dilewati).
  .filter((r) => r.path.startsWith('/') && !/[\s*<]/.test(r.path));

const failures = [];
let i = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (i < rows.length) {
      const r = rows[i++];
      let res = await fetch(BASE + r.path, { redirect: 'manual' });
      // Cloudflare menormalkan kode persen huruf kecil (%c2%b2) ke huruf besar (%C2%B2) dengan 307.
      // Keduanya URL yang sama menurut standar (RFC 3986), jadi ikuti dan cek hasil akhirnya.
      const loc = res.headers.get('location');
      if (res.status === 307 && loc && loc.toLowerCase() === r.path.toLowerCase()) {
        res = await fetch(BASE + loc, { redirect: 'manual' });
      }
      const expected = r.aksi.startsWith('301') ? 301 : 200;
      if (res.status !== expected) failures.push(`${res.status} (harusnya ${expected})  ${r.path}`);
    }
  }),
);

console.log(`Dicek ${rows.length} URL di ${BASE}`);
if (failures.length) {
  console.log(`\n${failures.length} URL bermasalah:\n` + failures.join('\n'));
  process.exit(1);
}
console.log('Semua URL lama aman ✓');
