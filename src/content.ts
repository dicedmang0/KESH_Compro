import { notFound } from "next/navigation";

export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export type LocaleParams = Promise<{ lang: string }>;

export async function getLocale(params: LocaleParams): Promise<Locale> {
  const { lang } = await params;
  const locale = locales.find((candidate) => candidate === lang);
  if (!locale) notFound();
  return locale;
}

const id = {
  metadata: {
    title: "KESH | Transfer Dana Mudah & Aman",
    description: "Kirim dan terima uang di seluruh Indonesia dengan KESH. Transfer mudah dan cepat dengan biaya terjangkau untuk perorangan, UMKM, dan koperasi.",
  },
  skip: "Lewati ke konten utama",
  nav: {
    label: "Navigasi utama",
    home: "Beranda",
    about: "Tentang Kami",
    services: "Layanan",
    why: "Mengapa KESH",
    contact: "Kontak",
    language: "Pilih bahasa",
    open: "Buka menu",
    close: "Tutup menu",
  },
  hero: {
    title: "Transfer Dana",
    accent: "Mudah & Aman",
    description: "Layanan keuangan PJP 3 untuk masyarakat, UMKM, dan koperasi di Yogyakarta.",
    servicesAction: "Lihat Layanan",
    status: "Transfer berhasil",
  },
  about: {
    tagline: "Membangun jembatan keuangan untuk",
    accent: "masyarakat Indonesia",
    missionTitle: "Misi Kami",
    commitment: "KESH Indonesia berkomitmen menghadirkan layanan keuangan yang inklusif, mudah diakses, dan terpercaya bagi seluruh lapisan masyarakat di Daerah Istimewa Yogyakarta.",
    community: "KESH Indonesia hadir sebagai solusi keuangan lokal yang membantu masyarakat melakukan transfer dana tanpa kerumitan sistem perbankan tradisional. Kami fokus membangun jaringan yang kuat bersama komunitas, koperasi, dan pelaku UMKM agar layanan kami benar-benar bermanfaat bagi ekonomi daerah.",
  },
  services: {
    title: "Layanan Kami",
    description: "Transfer dana tanpa sistem perbankan tradisional",
    domestic: {
      title: "Transfer Domestik",
      description: "Kirim dan terima dana antar wilayah di seluruh Indonesia dengan mudah, cepat, dan biaya terjangkau.",
    },
    business: {
      title: "Dukungan UMKM",
      description: "Solusi pembayaran khusus untuk UMKM dan koperasi, membantu transaksi bisnis dengan sistem yang fleksibel dan mudah dipahami.",
    },
  },
  why: {
    title: "Mengapa Memilih KESH?",
    description: "Kepercayaan adalah fondasi utama layanan kami",
    easy: { title: "Mudah Digunakan", description: "Proses cepat tanpa perlu rekening bank." },
    safe: { title: "Aman & Terpercaya", description: "Setiap transaksi diverifikasi oleh tim KESH." },
    local: { title: "Dekat dengan Masyarakat", description: "Fokus di Yogyakarta, memahami kebutuhan lokal." },
    growth: { title: "Berkomitmen untuk Tumbuh", description: "Kami berkembang bersama pengguna dan mitra setiap hari." },
  },
  contact: {
    title: "Hubungi Kami",
    description: "Siap melayani kebutuhan transfer dana Anda",
    details: "Informasi Kontak",
    address: "Alamat Kantor",
    email: "Email",
    phone: "Telepon",
    mapTitle: "Peta lokasi kantor KESH Indonesia",
    mapsAction: "Buka di Google Maps",
  },
  footer: {
    label: "Navigasi footer",
    description: "Layanan keuangan PJP 3 terpercaya yang mendukung masyarakat lokal, UMKM, dan koperasi di Yogyakarta untuk melakukan transfer dana dengan mudah dan aman.",
    rights: "Semua hak dilindungi undang-undang.",
  },
};

export type SiteCopy = typeof id;

const en: SiteCopy = {
  metadata: {
    title: "KESH | Easy and Secure Money Transfers",
    description: "Send and receive money across Indonesia with KESH. Easy, fast, and affordable transfers for individuals, small businesses, and cooperatives.",
  },
  skip: "Skip to main content",
  nav: {
    label: "Main navigation",
    home: "Home",
    about: "About Us",
    services: "Services",
    why: "Why KESH",
    contact: "Contact",
    language: "Choose language",
    open: "Open menu",
    close: "Close menu",
  },
  hero: {
    title: "Money Transfers",
    accent: "Easy & Secure",
    description: "PJP 3 financial services for individuals, small businesses, and cooperatives in Yogyakarta.",
    servicesAction: "Explore Services",
    status: "Transfer successful",
  },
  about: {
    tagline: "Bringing financial services closer to",
    accent: "communities across Indonesia",
    missionTitle: "Our Mission",
    commitment: "KESH Indonesia is committed to making inclusive, accessible, and reliable financial services available to all communities in the Special Region of Yogyakarta.",
    community: "KESH Indonesia helps local communities transfer money without the complexity of traditional banking. We build strong networks with communities, cooperatives, and small businesses so our services benefit the local economy.",
  },
  services: {
    title: "Our Services",
    description: "Money transfers without traditional banking",
    domestic: {
      title: "Domestic Transfers",
      description: "Send and receive money across Indonesia easily, quickly, and affordably.",
    },
    business: {
      title: "Small Business Support",
      description: "Payment services for small businesses and cooperatives, with a flexible system that makes business transactions easy to manage.",
    },
  },
  why: {
    title: "Why Choose KESH?",
    description: "Trust is at the heart of our services",
    easy: { title: "Easy to Use", description: "Quick transfers without a bank account." },
    safe: { title: "Safe & Reliable", description: "Our team verifies every transaction." },
    local: { title: "Close to Our Communities", description: "Based in Yogyakarta, we understand local needs." },
    growth: { title: "Committed to Growth", description: "We grow alongside our customers and partners every day." },
  },
  contact: {
    title: "Contact Us",
    description: "We’re here to help with your money transfers",
    details: "Contact Information",
    address: "Office Address",
    email: "Email",
    phone: "Phone",
    mapTitle: "Map of the KESH Indonesia office",
    mapsAction: "Open in Google Maps",
  },
  footer: {
    label: "Footer navigation",
    description: "Trusted PJP 3 financial services that help local communities, small businesses, and cooperatives in Yogyakarta transfer money easily and securely.",
    rights: "All rights reserved.",
  },
};

export const content = { id, en };
