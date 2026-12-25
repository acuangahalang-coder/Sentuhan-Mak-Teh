import type {
  AddonService,
  ArtistEndorsement,
  BookingRecord,
  CredentialItem,
  FaqItem,
  TestimonialItem,
  TimeSlotOption,
  TimelineEntry,
  Treatment,
} from '../types/spa';

export const WA_NUMBER = '601123853528';
export const WA_DISPLAY_NUMBER = '011-23853528';
export const STORAGE_KEY = 'sentuhan_mak_teh_bookings_v1';
export const DEPOSIT_PERCENT = 0.2;

export const TREATMENTS: Treatment[] = [
  {
    id: 'urut-tradisional',
    code: '01',
    name: 'Urut Tradisional Penuh',
    shortTag: 'Paling Popular',
    description:
      'Urutan seluruh badan dari hujung kaki ke bahu dan kepala untuk melepaskan angin, ketegangan urat serta lenguh akibat kerja atau kepenatan harian.',
    durationMinutes: 90,
    priceRm: 150,
    detailNote: 'Minyak Herba Hangat',
    categories: ['urut'],
  },
  {
    id: 'aura-reiki',
    code: '02',
    name: 'Terapi Aura Reiki',
    shortTag: 'Tenaga & Emosi',
    description:
      'Penyelarasan pusat tenaga dan pembersihan aura negatif untuk membantu tidur lebih lena, mengurangkan stres fikiran serta mengembalikan seri wajah.',
    durationMinutes: 60,
    priceRm: 180,
    detailNote: 'Master Bersijil UKM',
    categories: ['reiki'],
  },
  {
    id: 'pakej-diraja',
    code: '03',
    name: 'Pakej Diraja: Urut + Aura Reiki',
    shortTag: 'Signature Mak Teh',
    description:
      'Kombinasi lengkap urutan tradisional Melayu yang mendalam bersama terapi penyelarasan Aura Reiki untuk pemulihan menyeluruh jasmani dan rohani.',
    durationMinutes: 120,
    priceRm: 280,
    detailNote: 'Lengkap Fizikal & Aura',
    categories: ['urut', 'reiki'],
    featured: true,
  },
];

export const ICE_BATH_ADDON: AddonService = {
  id: 'mandi-air-batu',
  name: 'Mandi Air Batu & Limau Purut',
  subtitle: 'Add-On Istimewa',
  description:
    'Pelengkap terbaik selepas sesi urutan atau terapi Aura Reiki. Mandian sejuk menyegarkan dengan ais batu, hirisan limau purut dan bunga terpilih untuk menutup liang tenaga dengan aura positif.',
  priceRm: 50,
  durationMinutes: 30,
  benefits: [
    'Menyegarkan kembali saraf dan mengurangkan rasa lesu serta berat badan.',
    'Membantu melancarkan peredaran darah dan menegangkan kulit secara semula jadi.',
    'Menyingkirkan haba berlebihan, tekanan emosi serta aura kusam.',
    'Memberi rasa tenang, fokus baharu dan tidur malam yang lebih berkualiti.',
  ],
};

export const TIME_SLOTS: TimeSlotOption[] = [
  {
    id: 'pagi',
    label: 'Pagi (9:30 AM - 12:00 PM)',
    shortLabel: 'Sesi Pagi',
    window: '9:30 AM – 12:00 PM',
  },
  {
    id: 'petang',
    label: 'Petang (2:00 PM - 5:30 PM)',
    shortLabel: 'Sesi Petang',
    window: '2:00 PM – 5:30 PM',
  },
  {
    id: 'malam',
    label: 'Malam (8:00 PM - 10:00 PM)',
    shortLabel: 'Sesi Malam',
    window: '8:00 PM – 10:00 PM',
  },
];

export const POPULAR_KL_AREAS: string[] = [
  'Bangsar',
  'Mont Kiara',
  'Wangsa Maju',
  'Ampang',
  'Taman Tun Dr Ismail',
  'Setapak',
  'Cheras',
  'Damansara',
];

export const HERO_STATS = [
  { value: '12+', label: 'Tahun Pengalaman Urut & Terapi' },
  { value: '100%', label: 'Privasi Wanita Sahaja' },
  { value: "UKM '18", label: 'Master Aura Reiki Bersijil' },
  { value: 'KL', label: 'Kuala Lumpur & Lembah Klang' },
];

export const MARQUEE_ITEMS = [
  'Urut Tradisional Melayu',
  'Terapi Aura Reiki',
  'Mandi Air Batu & Limau',
  'Pulih Urat & Angin',
  'Wanita Sahaja',
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: '2014 — Permulaan',
    title: 'Seni Urut Tradisional Melayu',
    description:
      'Memulakan langkah sebagai pengamal urut tradisional warisan — fokus kepada urutan melancarkan darah, buang angin, melegakan lenguh sendi dan membetulkan urat saraf wanita.',
  },
  {
    year: '2018 — Pengiktirafan Akademik',
    title: 'Master Aura Reiki (UKM 2018)',
    description:
      'Menamatkan pengajian pensijilan Master Aura Reiki di Universiti Kebangsaan Malaysia (UKM) bagi menggabungkan sentuhan fizikal bersama penyelarasan tenaga dalaman.',
  },
  {
    year: 'Keahlian Profesional',
    title: 'Pengamal Berdaftar AAMC & PPARM',
    description:
      'Berdaftar secara rasmi di bawah Academy of Alternative Medicines Centre (AAMC) dan Persatuan Perubatan Aura Reiki Malaysia (PPARM) demi mengekalkan etika rawatan yang selamat dan berintegriti.',
  },
  {
    year: 'Kini — 2026/2027',
    title: 'Sentuhan Mak Teh Kuala Lumpur',
    description:
      'Menyediakan khidmat urutan eksklusif wanita sahaja di sekitar Kuala Lumpur, menjadi pilihan para ibu, wanita bekerjaya serta selebriti ternama tanah air.',
    highlighted: true,
  },
];

export const PHILOSOPHY_VALUES = [
  {
    title: 'Privasi Wanita Sepenuhnya',
    description: 'Sesi dikendalikan 100% oleh perawat wanita dalam suasana tenang dan selesa.',
  },
  {
    title: 'Urutan Mendalam & Lembut',
    description: 'Tekanan diselaraskan mengikut keperluan otot, saraf dan tahap keletihan anda.',
  },
  {
    title: 'Rawatan Dengan Niat & Doa',
    description: 'Setiap sesi dimulakan dengan niat penyembuhan, ketenangan emosi dan keikhlasan.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    code: '2018',
    title: 'Master Aura Reiki (Sijil Universiti Kebangsaan Malaysia)',
    issuer: 'UKM — Program Profesional Terapi Tenaga',
    description:
      'Pengiktirafan tahap Master dalam teknik penyaluran tenaga Aura Reiki untuk pemulihan stres, emosi dan kesegaran tubuh.',
    primary: true,
  },
  {
    code: 'AAMC',
    title: 'Academy of Alternative Medicines Centre (AAMC)',
    issuer: 'Akademi Pembangunan Aura & Perubatan Alternatif',
    description:
      'Pensijilan rasmi daripada Academy of Alternative Medicines Centre dalam pengurusan aura dan keseimbangan tenaga holistik.',
  },
  {
    code: 'PPARM',
    title: 'Persatuan Perubatan Aura Reiki Malaysia (PPARM)',
    issuer: 'Pengamal Berdaftar Kebangsaan',
    description:
      'Mematuhi kod etika pengamal terapi komplementari yang mengutamakan keselamatan, privasi dan adab perubatan.',
  },
  {
    code: '12+ Thn',
    title: 'Pengalaman Praktikal Urut Tradisional Melayu',
    issuer: 'Kuala Lumpur & Lembah Klang',
    description:
      'Berpengalaman merawat ribuan sesi wanita termasuk ibu bersalin, warga emas, pekerja korporat dan penggiat seni.',
  },
];

export const ARTIST_ENDORSEMENTS: ArtistEndorsement[] = [
  {
    initials: 'EF',
    name: 'Erma Fatima',
    role: 'Pengarah & Pelakon Ikonik',
    quote:
      'Sentuhan yang sangat memahami keletihan tubuh di balik kesibukan kerja seni dan pengarahan.',
  },
  {
    initials: 'UA',
    name: 'Ummi Aida',
    role: 'Pelakon & Primadona Layar',
    quote:
      'Mengembalikan kesegaran badan serta ketenangan aura selepas hari yang panjang di set penggambaran.',
  },
  {
    initials: 'EZ',
    name: 'Erra Fazira',
    role: 'Bintang Filem & Penyanyi',
    quote:
      'Urutan tradisional yang kemas bersama terapi aura untuk kekal bertenaga dan berseri.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'NS',
    name: 'Nadia Syahirah',
    role: 'Eksekutif Korporat',
    location: 'Bangsar',
    rating: 5,
    quote:
      'Lepas Mak Teh urut dan buat Aura Reiki, malam tu saya tidur paling lena sepanjang tahun. Sakit pinggang dan rasa serabut di dada terus berkurang ketara.',
  },
  {
    initials: 'FZ',
    name: 'Fatin Zahra',
    role: 'Usahawan Wanita',
    location: 'Mont Kiara',
    rating: 5,
    quote:
      'Wajib ambil sekali add-on mandi air batu! Badan rasa ringan macam baru lepas bercuti, dan Mak Teh sangat lembut tapi tepat pada urat yang tersimpul.',
  },
  {
    initials: 'AR',
    name: 'Aina Rasyidah',
    role: 'Ibu Bekerjaya',
    location: 'Ampang',
    rating: 5,
    quote:
      'Mak Teh datang terus ke rumah, sangat menepati masa dan menjaga aurat serta privasi. Aura positif Mak Teh sendiri buat kita rasa tenang dari minit pertama.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'women-only',
    question: 'Adakah rawatan ini hanya untuk wanita?',
    answer:
      'Ya. Sentuhan Mak Teh dikhususkan 100% untuk wanita sahaja bagi menjaga adab, aurat dan keselesaan penuh pelanggan.',
  },
  {
    id: 'coverage',
    question: 'Di manakah lokasi liputan rawatan Mak Teh?',
    answer:
      'Perkhidmatan tertumpu di seluruh kawasan Kuala Lumpur dan Lembah Klang berhampiran secara kunjungan ke rumah (home service).',
  },
  {
    id: 'difference',
    question: 'Apakah perbezaan urut biasa dengan Terapi Aura Reiki?',
    answer:
      'Urut tradisional memfokuskan otot, urat dan peredaran darah fizikal, manakala Aura Reiki menyelaraskan tenaga dalaman, emosi dan keletihan mental supaya tubuh dan jiwa pulih serentak.',
  },
  {
    id: 'ice-bath-prep',
    question: 'Apa yang perlu disediakan untuk add-on Mandi Air Batu?',
    answer:
      'Anda hanya perlu menyediakan baldi dan bilik air yang selesa. Bahan mandian terpilih serta panduan ringkas akan disediakan semasa sesi berlangsung.',
  },
];

/**
 * Deterministic initial booked slot so customers immediately see real slot
 * availability logic in action when browsing dates.
 */
export function createSeedBookings(tomorrowIso: string): BookingRecord[] {
  return [
    {
      id: 'seed-1',
      reference: `SMT-${tomorrowIso.replace(/-/g, '')}-01`,
      customerName: 'Puan Nurul Huda',
      phone: '019-8234410',
      area: 'Taman Tun Dr Ismail',
      date: tomorrowIso,
      timeSlotId: 'pagi',
      timeSlotLabel: 'Pagi (9:30 AM - 12:00 PM)',
      treatmentId: 'pakej-diraja',
      treatmentName: 'Pakej Diraja: Urut + Aura Reiki',
      includeIceBath: true,
      totalPriceRm: 330,
      depositRm: 66,
      balanceRm: 264,
      totalDurationMinutes: 150,
      notes: 'Mohon fokus bahagian bahu dan belikat.',
      status: 'Disahkan',
      createdAt: '2026-12-24T09:15:00.000Z',
    },
  ];
}
