export interface CapabilityItem {
  index: string;
  titleLead: string;
  titleMuted: string;
  description: string;
  tags: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export const PROFILE = {
  brand: "Satria Arimbawa",
  initials: "SA.",
  role: "Fullstack Developer",
  availability: "Tersedia untuk proyek freelance",
  headline:
    "Membantu klien membangun web dan sistem teknis yang mempermudah cara kerja tim.",
  subheadline:
    "Dari aplikasi pelaporan real-time hingga otomasi alur kerja, setiap sistem dirancang agar rapi, cepat, dan siap dipakai operasional sehari-hari.",
  contact: {
    email: "satriaarimbawa22@gmail.com",
    whatsappDisplay: "087854188559",
    whatsappUrl: "https://wa.me/6287854188559",
    githubDisplay: "github.com/satriaarimbawa",
    githubUrl: "https://github.com/satriaarimbawa",
  },
};

export const FEATURED_PROJECT = {
  index: "01",
  name: "Sedetik",
  category: "SYSTEM & REALTIME REPORTING",
  tagline: "Sistem Pelaporan Real-Time & Validasi Operator",
  problem:
    "Penyusunan dokumen laporan operasional memakan waktu lama dan rawan kesalahan format karena aturan input operator belum terstandarisasi.",
  solution:
    "Membangun sistem pelaporan real-time dengan aturan validasi otomatis untuk operator serta generator dokumen laporan instan.",
  impact:
    "Memangkas waktu penyusunan dokumen laporan secara drastis dan memastikan data yang masuk selalu mematuhi aturan operasional.",
  // Ganti array stack ini sesuai tech stack aktual proyek Sedetik
  techStack: ["Fullstack Web", "Realtime Sync", "Rule Engine", "Auto-Document"],
};

export const SARI_DHARMA_PROJECT = {
  index: "02",
  name: "Sari Dharma Katalog",
  category: "UMKM COMMERCE & SMART STOCK ML",
  tagline: "Katalog Digital, Lacak Pesanan WA & Pengingat Stok Hari Raya",
  problem:
    "Pesanan WhatsApp menumpuk tanpa kode lacak & nota resmi, sementara stok barang sering habis mendadak saat hari raya Bali (Purnama, Tilem, Galungan).",
  solution:
    "Membangun katalog web Laravel terintegrasi WhatsApp dengan kode pesanan unik, nota digital pop-up, info Rahinan terdekat, serta microservice Python FastAPI untuk rekomendasi produk & prediksi stok.",
  impact:
    "Pembeli bisa melacak pesanan secara mandiri, admin punya pengingat belanja stok sebelum hari raya dengan bahasa non-teknis, dan alur transaksi tercatat rapi.",
  techStack: ["Laravel 13", "Python FastAPI", "Hybrid ML", "Tailwind CSS"],
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    titleLead: "Web App",
    titleMuted: "& Sistem Internal",
    description:
      "Dashboard operasional, sistem pelaporan real-time, dan manajemen data terstruktur dengan aturan validasi yang jelas untuk tim Anda.",
    tags: ["Dashboard", "Pelaporan", "Role & Rules", "Database"],
  },
  {
    index: "02",
    titleLead: "Landing Page",
    titleMuted: "& Company Profile",
    description:
      "Website profil bisnis dan halaman penawaran yang cepat, responsif di semua perangkat, dan terstruktur untuk meyakinkan calon klien.",
    tags: ["Next.js", "Tailwind CSS", "SEO Ready", "Responsive"],
  },
  {
    index: "03",
    titleLead: "Integrasi API",
    titleMuted: "& Otomasi Alur Kerja",
    description:
      "Menghubungkan sistem yang terpisah, sinkronisasi data otomatis, dan memangkas pekerjaan input berulang agar tim fokus ke hal penting.",
    tags: ["REST API", "Webhook", "Auto-Report", "Workflow"],
  },
  {
    index: "04",
    titleLead: "Perbaikan, Optimasi",
    titleMuted: "& Redesign Web",
    description:
      "Merapikan kode atau sistem web yang sudah ada, mempercepat waktu muat halaman, dan memperbarui antarmuka agar lebih modern.",
    tags: ["Refactoring", "Performance", "UI Polish", "Bug Fixing"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Fullstack Developer / IT Staff",
    organization: "Dishub Klungkung",
    period: "2026",
    summary:
      "Mengembangkan sistem web internal, mengelola alur pelaporan digital, serta mendukung kebutuhan teknis operasional instansi.",
  },
  {
    role: "Freelance Web Developer",
    organization: "Independen",
    period: "Aktif",
    summary:
      "Membantu klien merancang dan membangun aplikasi web, landing page, serta otomasi sistem teknis yang mudah digunakan oleh tim non-teknis.",
  },
];

export const ESTIMATOR_PROJECT_TYPES = [
  "Web App / Sistem Internal",
  "Landing Page & Company Profile",
  "Integrasi API & Otomasi",
  "Perbaikan / Redesign Web",
];

export const ESTIMATOR_TIMELINES = ["2–4 Minggu", "1–2 Bulan", "Fleksibel"];
