// Unduh gambar dari WordPress lama, kompres ke WebP, simpan di src/assets/wp/.
// Dipakai oleh scripts/migrate-wp.mjs (artikel) dan scripts/migrate-pages.mjs (halaman & portofolio).

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

export const OUT_IMG = 'src/assets/wp';
const UA = { 'user-agent': 'Mozilla/5.0 (site migration)' };

export const stats = { images: 0, imageFallback: [], imageFailed: [] };

export async function get(url, type = 'json') {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) return type === 'json' ? res.json() : type === 'text' ? res.text() : Buffer.from(await res.arrayBuffer());
    if (res.status === 404) return null;
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }
  throw new Error(`Gagal mengambil ${url}`);
}

// /wp-content/uploads/2025/01/Proyek-KIPI-3.jpg -> 2025-01-proyek-kipi-3.webp
export function localName(url) {
  const m = url.match(/uploads\/(\d{4})\/(\d{2})\/([^?#]+)$/);
  const base = m ? `${m[1]}-${m[2]}-${m[3]}` : path.basename(url.split(/[?#]/)[0]);
  return base.replace(/\.[a-z0-9]+$/i, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-') + '.webp';
}

// Simpan buffer gambar sebagai WebP (maks. lebar 1600px). Tidak menimpa file yang sudah ada.
export async function saveWebp(buf, name) {
  await fs.mkdir(OUT_IMG, { recursive: true });
  const file = path.join(OUT_IMG, name);
  try {
    await fs.access(file);
  } catch {
    await sharp(buf).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file);
    stats.images++;
  }
  return name;
}

const cache = new Map(); // url -> Promise<nama file | null>

export function downloadImage(url) {
  if (!cache.has(url)) {
    cache.set(
      url,
      (async () => {
        // Thumbnail WordPress (contoh: foto-300x225.jpg) -> coba versi resolusi penuh dulu.
        const original = url.replace(/-\d+x\d+(\.[a-z]+)$/i, '$1');
        let buf = original !== url ? await get(original, 'buffer') : null;
        if (original !== url && !buf) stats.imageFallback.push(url);
        buf ??= await get(url, 'buffer');
        if (!buf) {
          stats.imageFailed.push(url);
          return null;
        }
        return saveWebp(buf, localName(original));
      })(),
    );
  }
  return cache.get(url);
}
