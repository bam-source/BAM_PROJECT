// ============================================================
// BAM DIGITAL — Konfigurasi Global
// File ini hanya berisi data global yang dibutuhkan semua halaman.
// Daftar project dibaca dari /projects.json (fetch async).
// ============================================================

window.BAM_CONFIG = {
  // Brand
  brand: {
    name: "BAM DIGITAL",
  },

  // Social Media — link DIKELUA dari sini.
  // Semua URL kontak/sosial diedit di: config/social.json (satu tempat).
  // Field di bawah hanya fallback bila social.json gagal dimuat.
  social: {},

  // Tampilan ikon sosial
  socialLinks: [
    { id: "whatsapp", icon: "fa-whatsapp", label: "WhatsApp", color: "#25d366" },
    { id: "discord",  icon: "fa-discord",  label: "Discord",  color: "#5865f2" },
    { id: "tiktok",   icon: "fa-tiktok",   label: "TikTok",   color: "#111827" },
    { id: "youtube",  icon: "fa-youtube",  label: "YouTube",  color: "#ff0000" }
  ],

  // Navigasi global — dipakai otomatis di semua halaman (homepage & project)
  nav: {
    logoHref: "/index.html",
    links: [
      { label: "Home", href: "/index.html" }
    ],
    cta: { label: "Chat WhatsApp" }
  },

  // Layout produk — jumlah card per kolom (baris ke bawah) sebelum pindah kolom.
  // Produk tambahan otomatis mengalir ke kolom berikutnya (scroll ke samping).
  productLayout: {
    rowsPerColumn: { mobile: 2, desktop: 3 }
  },

  // Sumber data testimoni dari GitHub
  testimonialSource: {
    githubUser:   "bam-source",
    githubRepo:   "BAM_DIGITAL_Web",
    githubFolder: "testi"
  }
};
