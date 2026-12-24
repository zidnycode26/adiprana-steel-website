// Migrasi artikel WordPress (adipranasteel.com) -> file Markdown untuk Astro.
//
// Cara pakai:
//   node scripts/migrate-wp.mjs           -> hanya membuat artikel yang belum ada
//   node scripts/migrate-wp.mjs --force   -> timpa semua (HATI-HATI: suntingan manual hilang)
//
// Alur:
//   1. Ambil semua post lewat WordPress REST API (/wp-json/wp/v2/posts), seperti GET di Postman.
//   2. Ambil meta description SEO dari HTML halaman aslinya (tidak tersedia di API).
//   3. Unduh gambar (cover + gambar di dalam artikel), kompres ke WebP dengan sharp.
//   4. Ubah HTML -> Markdown dengan Turndown, bersihkan sisa format WordPress/Google Docs.
//   5. Tulis src/content/artikel/<slug>.md dengan frontmatter sesuai schema di src/content.config.ts.
//
// Yang dipindah hanya KONTEN (teks + gambar), bukan kode WordPress.

import fs from 'node:fs/promises';
import path from 'node:path';
import TurndownService from 'turndown';
import { tables } from 'turndown-plugin-gfm';
import { get, downloadImage, stats, OUT_IMG } from './lib/wp-images.mjs';

const BASE = 'https://www.adipranasteel.com';
const OUT_MD = 'src/content/artikel';
const IMG_REL = '../../assets/wp'; // path relatif dari file .md ke folder gambar
const FORCE = process.argv.includes('--force');
const CONCURRENCY = 4;

const report = { written: 0, skipped: 0, noSeoDesc: [], droppedLinks: [] };

function decodeEntities(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

// Jalankan fn untuk setiap item, maksimal CONCURRENCY sekaligus (sopan ke server lama).
async function mapLimit(items, fn) {
  const results = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (i < items.length) {
        const idx = i++;
        results[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return results;
}

// ---------- HTML -> Markdown ----------
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*', codeBlockStyle: 'fenced' });
td.use(tables);

function hasAncestor(node, re) {
  for (let n = node.parentNode; n; n = n.parentNode) if (re.test(n.nodeName)) return true;
  return false;
}

// Tebal di dalam heading/header tabel tidak perlu (heading sudah tebal).
td.addRule('boldInHeading', {
  filter: (node) => ['B', 'STRONG'].includes(node.nodeName) && hasAncestor(node, /^(H[1-6]|TH)$/),
  replacement: (content) => content,
});

// Emoji WordPress (gambar SVG dari s.w.org) -> karakter emoji aslinya.
td.addRule('wpEmoji', {
  filter: (node) => node.nodeName === 'IMG' && /(^|\s)(emoji|wp-smiley)(\s|$)/.test(node.getAttribute('class') || ''),
  replacement: (_, node) => node.getAttribute('alt') || '',
});

// Gambar -> path lokal (sudah diunduh sebelumnya, disimpan di atribut data-local).
td.addRule('localImage', {
  filter: (node) => node.nodeName === 'IMG' && node.getAttribute('data-local'),
  replacement: (_, node) => {
    const alt = (node.getAttribute('alt') || '').replace(/[[\]]/g, '');
    return `\n\n![${alt}](${IMG_REL}/${node.getAttribute('data-local')})\n\n`;
  },
});

// Link: domain lama -> relatif; link rusak/mencurigakan -> teks saja.
td.addRule('links', {
  filter: (node) => node.nodeName === 'A' && node.getAttribute('href'),
  replacement: (content, node) => {
    let href = node.getAttribute('href').trim();
    if (!content.trim()) return content;
    if (/^https?:\/\/(www\.)?adipranasteel\.com/i.test(href)) {
      href = href.replace(/^https?:\/\/(www\.)?adipranasteel\.com/i, '') || '/';
    } else if (!/^(https?:|mailto:|tel:|\/|#)/.test(href) || /_runner\.com/.test(href)) {
      report.droppedLinks.push(href);
      return content;
    }
    return `[${content}](${href})`;
  },
});

async function convert(html, slug) {
  let h = html;
  // Baris pertama tabel (ditulis tebal di WordPress) dijadikan header tabel Markdown.
  h = h.replace(/<table([^>]*)>\s*(<tbody>)?\s*<tr>([\s\S]*?)<\/tr>/g, (_, attrs, tbody, row) => {
    if (/<th[\s>]/.test(row)) return _;
    return `<table${attrs}><thead><tr>${row.replace(/<td([^>]*)>/g, '<th$1>').replace(/<\/td>/g, '</th>')}</tr></thead>${tbody || ''}`;
  });
  // Unduh gambar, tandai dengan data-local agar rule Turndown bisa memakai path lokal.
  const srcs = [...h.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]).filter((s) => s.includes('/wp-content/uploads/'));
  for (const src of new Set(srcs)) {
    const name = await downloadImage(decodeEntities(src));
    if (name) h = h.split(`src="${src}"`).join(`src="${src}" data-local="${name}"`);
  }
  h = h.replace(/<p>(\s|&nbsp;)*<\/p>/g, '');
  let md = td.turndown(h);
  md = md.replace(/ /g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return md + '\n';
}

// ---------- meta description SEO dari halaman asli ----------
async function seoDescription(link, excerpt) {
  const html = await get(link, 'text');
  if (!html) return null;
  const all = [...html.matchAll(/<meta name="description" content="([^"]*)"/g)].map((m) => decodeEntities(m[1]).trim());
  // Ada 2 plugin SEO aktif: satu memotong paragraf pertama (berakhiran "…"), satu ditulis khusus (ThinkRank).
  return all.find((d) => d && !d.endsWith('…') && !excerpt.startsWith(d.slice(0, 40))) ?? null;
}

function plain(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function shorten(text, max = 160) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[,.;:]$/, '') + '…';
}

// ---------- utama ----------
const yaml = (s) => JSON.stringify(s); // string JSON = string YAML yang valid

async function main() {
  await fs.mkdir(OUT_MD, { recursive: true });
  await fs.mkdir(OUT_IMG, { recursive: true });

  const posts = [];
  for (let page = 1; ; page++) {
    const batch = await get(
      `${BASE}/wp-json/wp/v2/posts?per_page=100&page=${page}&status=publish&_fields=id,date,modified,slug,link,title,content,excerpt,featured_media`,
    );
    if (!batch?.length) break;
    posts.push(...batch);
    if (batch.length < 100) break;
  }
  console.log(`Ditemukan ${posts.length} artikel.`);

  const mediaIds = [...new Set(posts.map((p) => p.featured_media).filter(Boolean))];
  const media = new Map();
  for (let i = 0; i < mediaIds.length; i += 100) {
    const ids = mediaIds.slice(i, i + 100).join(',');
    const batch = await get(`${BASE}/wp-json/wp/v2/media?include=${ids}&per_page=100&_fields=id,source_url,alt_text`);
    for (const m of batch) media.set(m.id, m);
  }

  await mapLimit(posts, async (p, idx) => {
    const slug = decodeURIComponent(p.slug); // contoh: ...per-m%c2%b2... -> ...per-m²...
    // Nama file hanya huruf/angka/tanda hubung. NFKD mengubah '²' menjadi '2'.
    const fileSlug = slug.normalize('NFKD').replace(/[^a-z0-9-]/g, '') || `post-${p.id}`;
    const file = path.join(OUT_MD, `${fileSlug}.md`);
    if (!FORCE) {
      try {
        await fs.access(file);
        report.skipped++;
        return;
      } catch {}
    }

    const title = plain(p.title.rendered);
    const excerpt = plain(p.excerpt.rendered);
    let description = await seoDescription(p.link, excerpt);
    if (!description) {
      report.noSeoDesc.push(slug);
      description = shorten(excerpt);
    }

    const fm = [
      `title: ${yaml(title)}`,
      `description: ${yaml(description)}`,
      `pubDate: ${p.date.slice(0, 10)}`,
    ];
    if (p.modified.slice(0, 10) > p.date.slice(0, 10)) fm.push(`updatedDate: ${p.modified.slice(0, 10)}`);
    fm.push('kategori: artikel');
    const m = media.get(p.featured_media);
    if (m) {
      const name = await downloadImage(m.source_url);
      if (name) {
        fm.push(`cover: ${yaml(`${IMG_REL}/${name}`)}`);
        fm.push(`coverAlt: ${yaml(plain(m.alt_text || '') || title)}`);
      }
    }
    // Slug dengan karakter khusus (m²) disimpan eksplisit agar URL sama persis dengan web lama.
    if (slug !== fileSlug) fm.push(`slug: ${yaml(slug)}`);
    fm.push(`wpId: ${p.id}`);

    const body = await convert(p.content.rendered, slug);
    await fs.writeFile(file, `---\n${fm.join('\n')}\n---\n\n${body}`, 'utf8');
    report.written++;
    if ((idx + 1) % 25 === 0) console.log(`  ${idx + 1}/${posts.length}`);
  });

  console.log('\nSelesai:', {
    ditulis: report.written,
    dilewati: report.skipped,
    gambarBaru: stats.images,
  });
  if (report.noSeoDesc.length) console.log('Tanpa meta description SEO (pakai ringkasan):', report.noSeoDesc);
  if (stats.imageFallback.length) console.log('Gambar resolusi penuh tidak ada, pakai thumbnail:', stats.imageFallback);
  if (stats.imageFailed.length) console.log('Gambar gagal diunduh:', stats.imageFailed);
  if (report.droppedLinks.length) console.log('Link dibuang (rusak/mencurigakan):', [...new Set(report.droppedLinks)]);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
