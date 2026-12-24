// Versi Inggris dari src/data/konten.ts, dipakai halaman /en/.
// Isinya terjemahan langsung teks Indonesia, tanpa klaim baru. Bila isi konten.ts
// berubah, ubah juga item yang sama di sini (urutan dan jumlah sama).
// TODO: minta kantor (PIC form) memeriksa teks Inggris sebelum launching.

// hrefId = halaman Indonesia yang dituju kartu. tautan() mengubahnya ke halaman Inggris
// bila halaman itu sudah ada; sebelum itu kartu tampil tanpa tautan.
export const layananEn = [
  {
    judul: 'Steel Construction',
    teks: 'Design, fabrication, and erection of steel structures for buildings, bridges, and commercial projects.',
    hrefId: '/layanan/#Konstruksi-Baja',
  },
  {
    judul: 'Factory Construction',
    teks: 'Steel factory buildings with efficient planning, robust structures, and compliance with manufacturing industry standards.',
    hrefId: '/layanan/#Konstruksi-Pabrik',
  },
  {
    judul: 'Warehouse Construction',
    teks: 'Modern steel warehouses with optimal design, cost efficiency, and fast erection.',
    hrefId: '/layanan/#Konstruksi-Gudang',
  },
];

// TODO (sama dengan konten.ts): konfirmasi "lebih dari 10 tahun" vs tahun berdiri 2017.
export const keunggulanEn = [
  {
    judul: 'Experienced & Trusted',
    teks: 'More than 10 years of steel construction projects delivered strong, durable, and on schedule.',
  },
  {
    judul: 'Professional Team',
    teks: 'Engineers and technical staff who understand industry standards and building regulations.',
  },
  {
    judul: 'Accurate Design & Calculation',
    teks: 'Structural analysis software and detailed shop drawings to minimise errors.',
  },
  {
    judul: 'SNI-Standard Materials',
    teks: 'All steel materials meet the Indonesian National Standard (SNI) for long-term safety and durability.',
  },
  {
    judul: 'Fast & Transparent Process',
    teks: 'Clear timelines, transparent costs, and regular updates so clients always know how the project is progressing.',
  },
  {
    judul: 'Complete Service',
    teks: 'Consultation, design, fabrication, erection, and after-sales service, all in one place.',
  },
];

export const faqBerandaEn = [
  {
    q: 'Who is Adiprana Steel?',
    a: 'Adiprana Steel is a professional steel contractor based in North Jakarta that fabricates and erects steel structures across Indonesia.',
  },
  {
    q: 'What services does Adiprana Steel offer?',
    a: 'We provide consultation, design, fabrication, and erection for all types of steel construction, from warehouses and factories to commercial buildings.',
  },
  {
    q: 'Why choose Adiprana Steel as your steel construction company?',
    a: 'We put material quality and on-time delivery first, backed by an experienced team of specialists.',
  },
  {
    q: 'What kind of projects has Adiprana Steel completed?',
    a: 'We have handled warehouses, factories, hangars, and a range of commercial buildings in Jakarta and the surrounding area.',
  },
  {
    q: 'Does Adiprana Steel only work in Jakarta?',
    a: 'No. Our office is in North Jakarta, but we serve projects throughout Indonesia, for example in Balikpapan, North Kalimantan, and Indramayu.',
  },
  {
    q: 'How do I order steel construction services from Adiprana Steel?',
    a: 'Contact us for a consultation. We then carry out a site survey, prepare the design, and draw up a cost estimate (RAB).',
  },
  {
    q: 'What are the advantages of steel over concrete or timber?',
    a: 'Steel structures are faster to erect, flexible in design, strong, lightweight, and durable.',
  },
  {
    q: 'Does Adiprana Steel provide a warranty for its steel construction work?',
    a: 'Every project we deliver comes with a quality guarantee on materials and workmanship in line with industry standards.',
  },
  {
    q: 'What types of steel does Adiprana Steel use?',
    a: 'We use WF, H-beam, T-beam, and other steel sections according to the needs of each project.',
  },
  {
    q: 'Do you handle renovations as well as new builds?',
    a: 'Yes. We take on new construction as well as renovation of existing steel structures, including changing the use of an existing steel building.',
  },
  {
    q: 'What consultation do you provide before a project starts?',
    a: 'We offer a free consultation covering a site survey, analysis of structural requirements, and recommendations on design and materials.',
  },
  {
    q: 'Can clients request a custom steel structure design?',
    a: 'Of course. We accept custom designs to suit each client’s needs and specifications to achieve an optimal steel structure.',
  },
  {
    q: 'Do your services include building permits?',
    a: 'Yes. We can help clients with permits related to steel construction so the project complies with regulations.',
  },
  {
    q: 'How does payment work? Can it be paid in stages?',
    a: 'Payment terms are flexible and are usually made in stages according to the agreed project progress.',
  },
  {
    q: 'Do you handle both heavy and light industrial projects?',
    a: 'Yes. Our services cover projects of all sizes, from heavy industrial buildings to light steel construction.',
  },
  {
    q: 'What quality assurance or certificates do you provide for each project?',
    a: 'We provide a quality guarantee and use certified materials that meet national and international standards.',
  },
  {
    q: 'Do you offer after-sales service for steel structure maintenance?',
    a: 'Yes. We provide after-sales service for the maintenance of steel structures so the building stays durable and safe.',
  },
  {
    q: 'Can Adiprana Steel help choose the right steel material?',
    a: 'Yes. We help select the most suitable type of steel for each project and its site conditions.',
  },
];

export const nilaiEn = [
  'A commitment to keeping our clients’ trust through high-quality, safe projects.',
  'Modern machinery in every production process for efficiency and precision.',
  'High-quality raw materials and strict production supervision for strong, durable steel products.',
  'Continuous innovation in project management to improve efficiency and customer satisfaction.',
];

// Sama urutan dengan sektorPelanggan di konten.ts.
export const sektorPelangganEn = [
  { judul: 'Manufacturers', teks: 'Factories, warehouses, and production facilities with wide-span steel structures.' },
  { judul: 'Small & Medium Businesses', teks: 'Warehouses, workshops, and business premises built cost-efficiently and quickly.' },
  { judul: 'Government Agencies', teks: 'Public buildings and facilities that meet quality and safety standards.' },
  { judul: 'Private Clients', teks: 'Garages, homes, and private buildings with strong steel frames.' },
];

// Terjemahan nilai `sektor` pada daftar klien di konten.ts.
export const sektorKlienEn: Record<string, string> = {
  BUMN: 'State-owned enterprise',
  'Kawasan industri': 'Industrial estate',
  Otomotif: 'Automotive',
};
