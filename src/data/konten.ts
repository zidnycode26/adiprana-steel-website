// Teks yang dipakai di beberapa halaman (Beranda, Layanan, Tentang Kami).
// Sumber: web lama adipranasteel.com (Des 2026), dicocokkan dengan form pengumpulan data (11 Des 2026).
// Ubah di sini, semua halaman ikut berubah.

export const layanan = [
  {
    judul: 'Jasa Konstruksi Baja',
    teks: 'Desain, fabrikasi, dan pemasangan struktur baja untuk gedung, jembatan, hingga konstruksi komersial.',
    href: '/jasa-konstruksi-baja/',
    anchor: 'Konstruksi-Baja', // anchor lama di /layanan/, dipakai banyak artikel
  },
  {
    judul: 'Jasa Konstruksi Pabrik',
    teks: 'Pembangunan pabrik baja dengan perencanaan efisien, struktur kokoh, dan sesuai standar industri manufaktur.',
    href: '/konstruksi-baja-pabrik/',
    anchor: 'Konstruksi-Pabrik',
  },
  {
    judul: 'Jasa Konstruksi Gudang',
    teks: 'Gudang baja modern dengan desain optimal, hemat, dan pemasangan cepat.',
    href: '/jasa-konstruksi-baja-gudang-jakarta/',
    anchor: 'Konstruksi-Gudang',
  },
];

// Form 5.1 (sama persis dengan web lama).
// TODO konfirmasi: "lebih dari 10 tahun" vs tahun berdiri 2017 (form 2.5) = 9 tahun.
export const keunggulan = [
  {
    judul: 'Berpengalaman & Terpercaya',
    teks: 'Lebih dari 10 tahun melayani proyek konstruksi baja dengan hasil yang terbukti kokoh dan tepat waktu.',
  },
  {
    judul: 'Tim Ahli Profesional',
    teks: 'Didukung insinyur dan tenaga teknis berpengalaman yang memahami standar industri dan regulasi.',
  },
  {
    judul: 'Desain & Perhitungan Akurat',
    teks: 'Menggunakan software perhitungan struktur dan gambar teknis detail untuk meminimalkan kesalahan.',
  },
  {
    judul: 'Material Standar SNI',
    teks: 'Seluruh material baja mengikuti standar mutu SNI untuk memastikan keamanan dan daya tahan jangka panjang.',
  },
  {
    judul: 'Proses Cepat & Transparan',
    teks: 'Timeline kerja jelas, biaya transparan, dan update rutin agar klien selalu tahu progres proyek.',
  },
  {
    judul: 'Layanan Lengkap',
    teks: 'Mulai dari konsultasi, desain, fabrikasi, pemasangan, hingga after-sales service tersedia dalam satu tempat.',
  },
];

export const nilai = [
  'Komitmen menjaga kepercayaan klien lewat proyek-proyek yang berkualitas dan aman.',
  'Menggunakan teknologi mesin modern untuk setiap proses produksi, demi efisiensi dan presisi.',
  'Bahan baku berkualitas tinggi dan pengawasan proses produksi yang ketat demi produk baja yang kokoh dan tahan lama.',
  'Terus berinovasi dalam manajemen proyek untuk meningkatkan efisiensi dan kepuasan pelanggan.',
];

// Hanya klien yang SUDAH MENGIZINKAN nama/logonya tampil (form 5.3).
// Danantara & PAMA (ada di web lama) tidak disebut di form, jadi logonya diturunkan.
// Logo tanpa file di src/assets/klien/ otomatis tidak tampil di deretan logo
// (di halaman /klien/ diganti dengan nama).
// proyek = nama file di src/content/proyek/ (tanpa .md) yang dikerjakan untuk klien ini.
export const klien: { nama: string; logo: string; sektor: string; proyek: string[] }[] = [
  { nama: 'Jasa Raharja', logo: 'jasa-raharja', sektor: 'BUMN', proyek: ['ballroom-jasa-raharja'] },
  { nama: 'PT Kalimantan Industrial Park Indonesia (KIPI)', logo: 'kipi', sektor: 'Kawasan industri', proyek: ['gedung-pt-kipi'] },
  // Proyek dikonfirmasi PIC (13 Des 2026). Logo dari kantor (13 Des 2026).
  { nama: 'PT Jakarta Industrial Estate Pulogadung (JIEP)', logo: 'jiep', sektor: 'Kawasan industri', proyek: ['renovasi-gudang-nawasena-bpsp'] },
  // Company profile: Showroom DSO Indramayu dikerjakan untuk Daihatsu.
  { nama: 'PT Astra International Tbk – Daihatsu', logo: 'astra-daihatsu', sektor: 'Otomotif', proyek: ['showroom-mobil-dso-indramayu'] },
];

// Target pelanggan (form 6.1).
export const sektorPelanggan = [
  { judul: 'Perusahaan Manufaktur', teks: 'Pabrik, gudang, dan fasilitas produksi dengan struktur baja berbentang lebar.' },
  { judul: 'UMKM', teks: 'Gudang, workshop, dan ruang usaha dengan biaya efisien dan pengerjaan cepat.' },
  { judul: 'Instansi Pemerintah', teks: 'Gedung dan fasilitas publik yang memenuhi standar mutu dan keselamatan.' },
  { judul: 'Perorangan', teks: 'Garasi, rumah, dan bangunan pribadi dengan rangka baja yang kokoh.' },
];

export const faqBeranda = [
  {
    q: 'Apa itu Adiprana Steel sebagai kontraktor baja Jakarta?',
    a: 'Adiprana Steel adalah perusahaan kontraktor baja profesional yang berbasis di Jakarta Utara dan melayani pembuatan serta pemasangan struktur baja di berbagai wilayah Indonesia.',
  },
  {
    q: 'Layanan apa saja yang ditawarkan Adiprana Steel sebagai jasa konstruksi baja?',
    a: 'Kami menyediakan konsultasi, desain, fabrikasi, dan pemasangan semua jenis konstruksi baja untuk gudang, pabrik, hingga bangunan komersial.',
  },
  {
    q: 'Mengapa memilih Adiprana Steel sebagai perusahaan konstruksi baja Anda?',
    a: 'Kami mengutamakan kualitas material, ketepatan waktu pengerjaan, dan memiliki tim ahli yang berpengalaman.',
  },
  {
    q: 'Proyek apa saja yang pernah dikerjakan kontraktor baja Jakarta Adiprana Steel?',
    a: 'Kami telah menangani proyek gudang, pabrik, hanggar, dan berbagai bangunan komersial di Jakarta dan sekitarnya.',
  },
  {
    q: 'Apakah Adiprana Steel hanya melayani proyek di Jakarta?',
    a: 'Tidak. Kantor kami di Jakarta Utara, tetapi kami melayani proyek di seluruh Indonesia, misalnya di Balikpapan, Kalimantan Utara, dan Indramayu.',
  },
  {
    q: 'Bagaimana proses pemesanan jasa konstruksi baja di Adiprana Steel?',
    a: 'Silakan hubungi kami untuk konsultasi, survei lokasi, penyusunan desain, hingga pembuatan RAB (Rencana Anggaran Biaya).',
  },
  {
    q: 'Apa keunggulan struktur baja dibandingkan beton atau kayu?',
    a: 'Struktur baja lebih cepat pemasangannya, fleksibel desainnya, kuat, ringan, dan tahan lama.',
  },
  {
    q: 'Apakah Adiprana Steel memberikan garansi untuk proyek jasa konstruksi baja?',
    a: 'Setiap proyek yang kami kerjakan mendapatkan jaminan kualitas material dan pengerjaan sesuai standar industri.',
  },
  {
    q: 'Jenis baja apa saja yang digunakan Adiprana Steel?',
    a: 'Kami menggunakan baja WF, H-Beam, T-Beam, dan berbagai profil sesuai kebutuhan proyek.',
  },
  {
    q: 'Apakah Adiprana Steel melayani renovasi maupun pembangunan baru?',
    a: 'Kami siap melayani proyek pembangunan baru maupun renovasi konstruksi baja existing, termasuk perubahan fungsi bangunan baja yang sudah ada.',
  },
  {
    q: 'Layanan konsultasi apa saja yang diberikan sebelum memulai proyek?',
    a: 'Kami menyediakan konsultasi gratis mulai dari survei lokasi, analisis kebutuhan struktur, hingga rekomendasi desain dan penggunaan material yang tepat.',
  },
  {
    q: 'Dapatkah klien meminta desain struktur baja secara custom?',
    a: 'Tentu saja, kami menerima desain custom sesuai kebutuhan dan spesifikasi klien untuk menghasilkan struktur baja yang optimal.',
  },
  {
    q: 'Apakah jasa kontraktor baja Adiprana Steel termasuk pengurusan perizinan bangunan?',
    a: 'Ya, kami dapat membantu klien dalam pengurusan perizinan terkait konstruksi baja untuk memastikan proyek berjalan sesuai regulasi.',
  },
  {
    q: 'Bagaimana sistem pembayaran proyek, apakah bisa bertahap sesuai progres?',
    a: 'Sistem pembayaran fleksibel, biasanya dilakukan bertahap sesuai progres pengerjaan proyek yang disepakati bersama.',
  },
  {
    q: 'Apakah Adiprana Steel melayani proyek skala industri berat dan ringan?',
    a: 'Ya, layanan kami mencakup berbagai skala proyek, mulai dari bangunan industri berat hingga konstruksi baja skala ringan.',
  },
  {
    q: 'Jaminan mutu atau sertifikat apa yang diberikan untuk setiap proyek?',
    a: 'Kami memberikan jaminan mutu dan menggunakan material yang bersertifikat sesuai standar nasional dan internasional.',
  },
  {
    q: 'Apakah tersedia layanan after sales untuk perawatan struktur baja?',
    a: 'Kami menyediakan layanan after sales untuk pemeliharaan dan perawatan struktur baja agar daya tahan dan keamanan bangunan tetap terjaga.',
  },
  {
    q: 'Dapatkah Adiprana Steel membantu menentukan material baja yang paling tepat?',
    a: 'Kami membantu menentukan jenis material baja terbaik sesuai kebutuhan proyek dan lingkungan lokasi bangunan.',
  },
];
