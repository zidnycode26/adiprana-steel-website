// Plugin Markdown: merapikan tingkat heading di isi artikel saat build.
//
// Masalahnya: halaman artikel sudah punya <h1> (judul), tetapi banyak artikel hasil migrasi
// WordPress langsung memakai ### (h3) tanpa ## (h2), atau melompat dari h2 ke h4.
// Struktur yang melompat menyulitkan pembaca layar (yang menavigasi per heading) dan
// ditandai Lighthouse ("heading-order").
//
// Solusinya: urutan heading dipetakan ulang secara relatif, file Markdown-nya tidak diubah.
// - heading tingkat teratas di isi artikel menjadi h2 (h1 dipakai judul halaman);
// - tiap heading paling banyak satu tingkat di bawah heading induknya.
// Contoh: h3, h3, h4, h3  ->  h2, h2, h3, h2      h2, h4, h2  ->  h2, h3, h2
//
// Astro 7 memakai pemroses Markdown "Sätteri". Plugin-nya berbentuk visitor: fungsi `visit`
// dipanggil untuk setiap elemen yang cocok dengan `filter`, berurutan dari atas dokumen.
// Plugin ini berupa factory (fungsi) supaya tumpukan heading dibuat baru untuk setiap artikel.
// Didaftarkan di astro.config.mjs: markdown.processor = satteri({ hastPlugins: [...] }).
// Berlaku otomatis untuk artikel baru juga.

export default function rapikanHeading() {
  // Tumpukan induk: [tingkat asli, tingkat baru].
  const induk = [];
  return {
    name: 'rapikan-heading',
    element: {
      filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        const asli = Number(node.tagName[1]);
        while (induk.length && induk.at(-1)[0] >= asli) induk.pop();
        const baru = Math.min(6, induk.length ? induk.at(-1)[1] + 1 : 2);
        induk.push([asli, baru]);
        if (baru !== asli) ctx.setField(node, 'tagName', `h${baru}`);
      },
    },
  };
}
