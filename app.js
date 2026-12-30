/* ==========================================================================
   Portofolio Kece Syahreza | Data & Interactive Controller
   100% Real Data from syahreza-za/Portofolio-Syahreza-Muharman
   (18 3D Packaging + 6 Campaigns/Calendars + 4 Branding/Merch + 12 GitHub Apps = 40 Works, 8 Certificates)
   ========================================================================== */

const I18N = {
  id: {
    skip_to_content: "Loncat ke konten utama",
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_services: "Layanan",
    nav_expertise: "Keahlian",
    nav_experiences: "Pengalaman",
    nav_certifications: "Sertifikat",
    nav_apps: "Aplikasi",
    nav_gallery: "Galeri",
    nav_archive: "Arsip Lengkap (105 Tampilan)",
    nav_contact: "Kontak",
    menu_label: "Menu",
    drawer_bio:
      "Mahasiswa Computer Science Multimedia University (MMU) yang merancang kemasan 3D siap cetak 300 DPI, kampanye brand UMKM, serta aplikasi mobile, desktop, dan web.",
    drawer_contact_label: "KONTAK LANGSUNG",
    hero_kicker: "HALO SAYA",
    hero_cta_about: "Tentang Saya",
    hero_cta_gallery: "Lihat 40 Karya",
    hero_about_heading: "Tentang Saya",
    hero_about_copy:
      "Mahasiswa Computer Science di Multimedia University (MMU) yang mengerjakan desain kemasan 3D siap cetak 300 DPI, kampanye cetak UMKM, identitas visual, serta aplikasi lintas platform.",
    hero_find_me: "Temukan saya di",
    about_stat_works_label: "Karya Terverifikasi di Arsip",
    about_stat_certs_title: "Sertifikat & Kredensial Resmi",
    about_eyebrow: "TENTANG SAYA",
    about_title: "Ketelitian Prepress Cetak Bertemu Rekayasa Perangkat Lunak",
    about_p1:
      "Saya Syahreza Muharman, mahasiswa Bachelor of Computer Science (Honours) di Multimedia University (MMU) sekaligus lulusan SMK Multi Karya jurusan Multimedia yang pernah magang sebagai Graphic Designer di Upper Digital Agency Indonesia.",
    about_p2:
      "Di sisi desain visual, saya merancang 18 lini kemasan kotak 3D dan dieline siap cetak 300 DPI CMYK untuk UMKM bakery serta katering, kalender dinding spiral 2027, katalog 24-30 desain amplop offset, hingga sistem konten media sosial organisasi.",
    about_p3:
      "Di sisi teknologi, saya membangun 12 aplikasi lintas platform di GitHub menggunakan Flutter, Kotlin Jetpack Compose, Electron, React Native Skia, TypeScript ERP, C# WPF (.NET 8), Unity 6 LTS, dan Python offline automation.",
    services_eyebrow: "LAYANAN TERSEDIA",
    services_title: "Solusi Desain Cetak & Produk Digital",
    services_caption_1: "Nurziya Bakery: Kemasan 3D 24x12x6 cm (300 DPI CMYK)",
    services_caption_2: "Serbu Bakery: Dieline & Mockup 3D",
    expertise_title: "Keahlian Utama",
    exp_title: "Pengalaman & Pendidikan",
    filter_all: "Semua",
    filter_experience: "Pengalaman",
    filter_education: "Pendidikan",
    certs_title: "Sertifikasi & Penghargaan",
    cert_view_btn: "Perbesar Sertifikat",
    cert_select_btn: "Tampilkan Pratinjau",
    cert_active_badge: "Ditampilkan",
    copy_id: "Salin ID",
    copied_id: "ID Tersalin",
    apps_eyebrow: "ARSIP REPOSITORI GITHUB",
    apps_title: "Proyek Aplikasi & Perangkat Lunak",
    apps_search_label: "Cari aplikasi GitHub",
    apps_search_placeholder: "Cari aplikasi atau teknologi...",
    open_github: "Buka GitHub",
    tools_eyebrow: "PERANGKAT & PLATFORM",
    tools_title: "Alur Kerja Desain & Pengembangan",
    gallery_eyebrow: "GALERI KARYA VISUAL",
    gallery_title: "Kemasan 3D, Kampanye & Branding",
    gallery_search_label: "Cari karya visual",
    gallery_search_placeholder: "Cari bakery, kalender, dieline...",
    archive_banner_eyebrow: "ARSIP VISUAL PENUH",
    archive_banner_title: "Lihat Seluruh 105 Tampilan Karya & Dieline Ber-Watermark",
    archive_banner_desc:
      "Buka galeri arsip lengkap langsung di website ini untuk melihat semua dieline cetak datar, 10 stiker UMKM satuan, 12 materi RSC, hingga seluruh varian kemasan 3D tanpa keluar situs.",
    archive_banner_cta: "Buka Arsip Lengkap",
    protect_msg: "Pratinjau dilindungi watermark permanen syahreza.com.",
    contact_eyebrow: "DISKUSI PROYEK",
    contact_title: "Punya kebutuhan kemasan 3D, kalender 2027, website, atau aplikasi?",
    contact_lead:
      "Kirimkan spesifikasi ukuran kotak, target cetak, konsep brand, atau ide aplikasi Anda. Saya siap berdiskusi langsung melalui email, Instagram, LinkedIn, maupun GitHub.",
    form_name_label: "Nama Lengkap",
    form_name_placeholder: "Nama lengkap Anda",
    form_email_label: "Alamat Email",
    form_email_placeholder: "email@domain.com",
    form_service_label: "Layanan yang Dibutuhkan",
    form_message_label: "Detail Proyek atau Pesan",
    form_message_placeholder: "Ceritakan ukuran kotak, target cetak, ide website, atau aplikasi Anda...",
    form_submit: "Siapkan Draft Email",
    footer_tagline:
      "Merancang kemasan 3D siap cetak, identitas brand, dan aplikasi lintas platform dari konsep hingga produksi.",
    footer_quick_links: "Tautan Cepat",
    footer_contact: "Kontak",
    footer_rights: "Seluruh hak cipta dilindungi.",
    footer_source: "40 Karya Asli & 8 Sertifikat Terverifikasi",
    lightbox_loading: "Memuat gambar...",
    lightbox_error_text: "Gambar tidak dapat dimuat saat ini.",
    lightbox_retry: "Muat Ulang Gambar",
    modal_overview: "RINGKASAN & KONSEP",
    modal_specs: "SPESIFIKASI & PERANGKAT",
    modal_discuss: "Diskusikan Proyek Serupa",
    showing_apps: (n) => `Menampilkan ${n} dari ${SOFTWARE_WORKS.length} aplikasi`,
    showing_gallery: (n) => `Menampilkan ${n} dari ${VISUAL_WORKS.length} karya visual`,
    empty_apps_title: "Aplikasi tidak ditemukan",
    empty_apps_desc: (q) => `Tidak ada repositori yang cocok dengan "${q}" pada kategori ini.`,
    empty_gallery_title: "Karya visual tidak ditemukan",
    empty_gallery_desc: (q) => `Tidak ada karya yang cocok dengan "${q}" pada kategori ini.`,
    reset_filter: "Reset Filter & Pencarian",
    err_name: "Masukkan nama lengkap minimal 2 karakter.",
    err_email: "Masukkan alamat email yang valid.",
    err_message: "Tuliskan detail proyek minimal 10 karakter.",
    form_ready_title: "Draft email siap dikirim ke syahrezapc@gmail.com",
    form_open_mail: "Buka Aplikasi Email",
    form_copy_msg: "Salin Pesan",
    form_copied_msg: "Pesan Tersalin",
    kind_experience: "PENGALAMAN KERJA",
    kind_education: "PENDIDIKAN",
    view_unit: "tampilan",
    year_label: "Tahun / Tanggal",
  },
  en: {
    skip_to_content: "Skip to main content",
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_expertise: "Expertise",
    nav_experiences: "Experience",
    nav_certifications: "Certificates",
    nav_apps: "Apps",
    nav_gallery: "Gallery",
    nav_archive: "Full Archive (105 Plates)",
    nav_contact: "Contact",
    menu_label: "Menu",
    drawer_bio:
      "Multimedia University (MMU) Computer Science student crafting print-ready 300 DPI 3D packaging, SME brand campaigns, and cross-platform software.",
    drawer_contact_label: "DIRECT CONTACT",
    hero_kicker: "HELLO I AM",
    hero_cta_about: "About Me",
    hero_cta_gallery: "Browse 40 Works",
    hero_about_heading: "About Me",
    hero_about_copy:
      "Computer Science student at Multimedia University (MMU) building 300 DPI print-ready 3D packaging, commercial print campaigns, brand identities, and cross-platform software.",
    hero_find_me: "Find me on",
    about_stat_works_label: "Verified Works in Archive",
    about_stat_certs_title: "Official Certificates & Credentials",
    about_eyebrow: "ABOUT ME",
    about_title: "Print Prepress Precision Meets Software Engineering",
    about_p1:
      "I am Syahreza Muharman, a Bachelor of Computer Science (Honours) student at Multimedia University (MMU) and SMK Multi Karya Multimedia graduate who interned as a Graphic Designer at Upper Digital Agency Indonesia.",
    about_p2:
      "On the visual design side, I have delivered 18 commercial 3D packaging & 300 DPI CMYK dieline series for bakery and catering SMEs, 2027 spiral wall calendars, 24-30 offset envelope print plates, and institutional social media systems.",
    about_p3:
      "On the software side, I build 12 cross-platform applications on GitHub using Flutter, Kotlin Jetpack Compose, Electron, React Native Skia, TypeScript ERP, C# WPF (.NET 8), Unity 6 LTS, and Python offline automation.",
    services_eyebrow: "AVAILABLE SERVICES",
    services_title: "Print Design & Digital Product Solutions",
    services_caption_1: "Nurziya Bakery: 3D Box 24x12x6 cm (300 DPI CMYK)",
    services_caption_2: "Serbu Bakery: Dieline & 3D Mockup",
    expertise_title: "Core Expertise",
    exp_title: "Experience & Education",
    filter_all: "All",
    filter_experience: "Experience",
    filter_education: "Education",
    certs_title: "Certifications & Awards",
    cert_view_btn: "Inspect Full Scan",
    cert_select_btn: "Show Preview",
    cert_active_badge: "Viewing",
    copy_id: "Copy ID",
    copied_id: "ID Copied",
    apps_eyebrow: "GITHUB REPOSITORY ARCHIVE",
    apps_title: "Software & Application Projects",
    apps_search_label: "Search GitHub applications",
    apps_search_placeholder: "Search app name or tech stack...",
    open_github: "Open GitHub",
    tools_eyebrow: "TOOLS & PLATFORMS",
    tools_title: "Design & Engineering Workflow",
    gallery_eyebrow: "VISUAL PORTFOLIO GALLERY",
    gallery_title: "3D Packaging, Campaigns & Branding",
    gallery_search_label: "Search visual works",
    gallery_search_placeholder: "Search bakery, calendar, dieline...",
    archive_banner_eyebrow: "FULL VISUAL ARCHIVE",
    archive_banner_title: "Browse All 105 Watermarked Artworks & Print Dielines",
    archive_banner_desc:
      "Open the full archive right inside this site to inspect every flat print dieline, all 10 SME bakery stickers, 12 RSC brand pieces, and every 3D box variant without leaving syahreza.com.",
    archive_banner_cta: "Open Full Archive",
    protect_msg: "Preview protected by permanent syahreza.com watermark.",
    contact_eyebrow: "PROJECT INQUIRY",
    contact_title: "Need 3D packaging, 2027 calendars, a website, or an app?",
    contact_lead:
      "Share your box dimensions, print schedule, brand concept, or software idea. Reach me directly by email, Instagram, LinkedIn, or GitHub.",
    form_name_label: "Full Name",
    form_name_placeholder: "Your full name",
    form_email_label: "Email Address",
    form_email_placeholder: "email@domain.com",
    form_service_label: "Service Needed",
    form_message_label: "Project Details or Message",
    form_message_placeholder: "Share your box sizes, timeline, website idea, or app requirements...",
    form_submit: "Prepare Email Draft",
    footer_tagline:
      "Crafting print-ready 3D packaging, brand identities, and cross-platform software from concept to production.",
    footer_quick_links: "Quick Links",
    footer_contact: "Contact",
    footer_rights: "All rights reserved.",
    footer_source: "40 Verified Works & 8 Official Certificates",
    lightbox_loading: "Loading image...",
    lightbox_error_text: "Unable to load this image right now.",
    lightbox_retry: "Reload Image",
    modal_overview: "OVERVIEW & CONCEPT",
    modal_specs: "SPECIFICATIONS & TOOLS",
    modal_discuss: "Discuss Similar Project",
    showing_apps: (n) => `Showing ${n} of ${SOFTWARE_WORKS.length} applications`,
    showing_gallery: (n) => `Showing ${n} of ${VISUAL_WORKS.length} visual works`,
    empty_apps_title: "No matching applications",
    empty_apps_desc: (q) => `Nothing matched "${q}" in this category.`,
    empty_gallery_title: "No matching visual works",
    empty_gallery_desc: (q) => `Nothing matched "${q}" in this category.`,
    reset_filter: "Reset Filter & Search",
    err_name: "Please enter at least 2 characters for your name.",
    err_email: "Please enter a valid email address.",
    err_message: "Please write at least 10 characters about your project.",
    form_ready_title: "Email draft ready for syahrezapc@gmail.com",
    form_open_mail: "Open Mail App",
    form_copy_msg: "Copy Message",
    form_copied_msg: "Message Copied",
    kind_experience: "WORK EXPERIENCE",
    kind_education: "EDUCATION",
    view_unit: "views",
    year_label: "Year / Date",
  },
};

const CORE_SKILLS = [
  "3D Packaging & Dieline",
  "UI/UX Design",
  "HTML & Web Development",
  "Graphic & Print Design",
  "Branding & Identity",
  "Video Editing",
  "Cross-Platform Apps",
  "Database & Linux Basics",
];

const SERVICES = [
  {
    num: "1.",
    targetSection: "section_gallery",
    targetTab: "packaging",
    title: { en: "3D Packaging & Print Dielines", id: "Kemasan 3D & Dieline Cetak" },
    desc: {
      en: "Commercial cake, tart, brownie, roll cake, catering, and rigid box dielines engineered at 300 DPI CMYK with 3D studio mockups.",
      id: "Perancangan kotak kue, tart, brownies, bolu gulung, katering, dan rigid box 300 DPI CMYK lengkap dengan mockup 3D studio.",
    },
  },
  {
    num: "2.",
    targetSection: "section_gallery",
    targetTab: "campaigns",
    title: { en: "Calendars & Print Campaigns", id: "Kalender 2027 & Kampanye Cetak" },
    desc: {
      en: "14-page spiral and 3-month 2027 wall calendars, 24-30 offset envelope plates, outdoor banners, standing banners, and editorial print suites.",
      id: "Kalender spiral 14 halaman & 3-bulanan 2027, plat cetak offset 24-30 amplop, spanduk outdoor, standing banner, dan sistem media sosial.",
    },
  },
  {
    num: "3.",
    targetSection: "section_gallery",
    targetTab: "branding",
    title: { en: "Brand Identity, Merch & Labels", id: "Identitas Brand, Merch & Stiker UMKM" },
    desc: {
      en: "SME brand identities, wordmark logos, consistent Instagram catalog grids, 8x3.5 cm die-cut oval labels, and DTF apparel graphics.",
      id: "Identitas visual UMKM, logo wordmark, katalog feed Instagram konsisten, stiker oval cutting 8x3.5 cm, dan grafis merchandise DTF.",
    },
  },
  {
    num: "4.",
    targetSection: "section_portfolios",
    targetTab: "all",
    title: { en: "UI/UX, Websites & Cross-Platform Apps", id: "UI/UX, Website & Aplikasi Lintas Platform" },
    desc: {
      en: "Figma interfaces, responsive websites, Flutter and Kotlin mobile apps, Electron and WPF desktop utilities, TypeScript ERP, and Unity 3D.",
      id: "Antarmuka Figma, website responsif, aplikasi Flutter dan Kotlin, utilitas desktop Electron & WPF, ERP TypeScript, serta Unity 3D.",
    },
  },
];

// Factual scope progress bars (zero fabricated years or invented percentages)
const EXPERTISE_TRACKS = [
  {
    name: { id: "Desain Kemasan 3D & Dieline Cetak", en: "3D Packaging & Print Dielines" },
    scope: { id: "18 PROYEK · 300 DPI", en: "18 PROJECTS · 300 DPI" },
    width: 96,
  },
  {
    name: { id: "Pengembangan Aplikasi Lintas Platform", en: "Cross-Platform App Engineering" },
    scope: { id: "12 REPO GITHUB", en: "12 GITHUB REPOS" },
    width: 90,
  },
  {
    name: { id: "Kampanye Cetak, Kalender & Editorial", en: "Print Campaigns, Calendars & Editorial" },
    scope: { id: "6 STUDI KASUS", en: "6 CASE STUDIES" },
    width: 84,
  },
  {
    name: { id: "Identitas Brand, Merch & Stiker UMKM", en: "Brand Identity, Merch & SME Labels" },
    scope: { id: "4 PAKET · 10 STIKER", en: "4 SUITES · 10 LABELS" },
    width: 82,
  },
  {
    name: { id: "UI/UX, Web & Produksi Konten Agensi", en: "UI/UX, Web & Agency Media Production" },
    scope: { id: "GDG MMU · PKL 6 BLN", en: "GDG MMU · 6-MO INTERN" },
    width: 80,
  },
  {
    name: { id: "Sistem Operasi Linux & Basis Data SQL", en: "Linux OS & Relational Database" },
    scope: { id: "HUAWEI HCIA V1.0", en: "HUAWEI HCIA V1.0" },
    width: 76,
  },
];

const TIMELINE_ITEMS = [
  {
    type: "experience",
    title: { id: "Graphic Designer (Magang)", en: "Graphic Designer (Internship)" },
    org: "Upper Digital Agency Indonesia",
    period: { id: "Juli 2022 - Desember 2022 (6 Bulan)", en: "July 2022 - December 2022 (6 Months)" },
    desc: {
      id: "Menangani manajemen media sosial, desain grafis promosi, produksi video untuk platform digital, serta materi konten website sesuai brief klien agensi.",
      en: "Delivered social media management, promotional graphic design, digital video production, and website content assets based on client briefs.",
    },
    tags: ["Social Media", "Video Production", "Website Content", "Visual Branding"],
  },
  {
    type: "education",
    title: { id: "Bachelor of Computer Science (Honours)", en: "Bachelor of Computer Science (Honours)" },
    org: "Multimedia University (MMU)",
    period: { id: "Nov 2025 - Target Des 2028", en: "Nov 2025 - Expected Dec 2028" },
    desc: {
      id: "Fokus pada fundamental ilmu komputer, teknologi web, algoritma, basis data, dan perancangan antarmuka manusia-komputer.",
      en: "Focusing on computer science foundations, web technologies, algorithms, databases, and human-computer interface design.",
    },
    tags: ["Computer Science", "Web Tech", "UI/UX", "GDG on Campus"],
  },
  {
    type: "education",
    title: { id: "SMK Jurusan Multimedia (Kompeten UKK)", en: "Vocational High School in Multimedia" },
    org: "SMK Multi Karya",
    period: { id: "Juli 2021 - April 2024", en: "July 2021 - April 2024" },
    desc: {
      id: "Mempelajari multimedia digital, desain grafis siap cetak, fotografi, produksi video, komunikasi visual, dan web responsif dengan predikat Kompeten pada UKK.",
      en: "Studied digital multimedia, print-ready graphic design, photography, video production, visual communication, and responsive web basics.",
    },
    tags: ["Multimedia", "Print Design", "Photography", "UKK Competent"],
  },
  {
    type: "education",
    title: { id: "Pendidikan Dasar & Menengah Pertama", en: "Primary & Junior High School" },
    org: "WR Supratman 2",
    period: { id: "Juli 2011 - April 2021", en: "July 2011 - April 2021" },
    desc: {
      id: "Membangun fondasi akademik serta ketertarikan awal pada komputasi, kompetisi robotika tingkat USU, dan desain kreatif.",
      en: "Built strong academic foundations alongside early involvement in computing, USU robotics competitions, and creative design.",
    },
    tags: ["STEM", "Robotics USU 2018-2019", "Creative Design"],
  },
];

const SOFTWARE_ICONS = [
  { name: "Figma", src: "assets/icons/figma.webp" },
  { name: "Adobe Photoshop", src: "assets/icons/photoshop.webp" },
  { name: "Adobe Illustrator", src: "assets/icons/illustrator.webp" },
  { name: "CorelDRAW", src: "assets/icons/coreldraw.webp" },
  { name: "Adobe Premiere Pro", src: "assets/icons/premiere.webp" },
  { name: "Adobe After Effects", src: "assets/icons/aftereffects.webp" },
  { name: "CapCut", src: "assets/icons/capcut.svg" },
  { name: "Visual Studio Code", src: "assets/icons/vscode.webp" },
  { name: "Android Studio", src: "assets/icons/androidstudio.webp" },
  { name: "Git & GitHub", src: "assets/icons/github.webp" },
];

const FORM_SERVICES = [
  { key: "packaging", id: "Kemasan 3D", en: "3D Packaging" },
  { key: "print", id: "Kalender & Cetak", en: "Calendars & Print" },
  { key: "branding", id: "Identitas Brand", en: "Brand Identity" },
  { key: "uiux", id: "UI/UX & Web", en: "UI/UX & Web" },
  { key: "software", id: "Aplikasi / Software", en: "Software / App" },
];

function countGalleryTab(key) {
  return key === "all" ? VISUAL_WORKS.length : VISUAL_WORKS.filter((w) => w.tab === key).length;
}

function countAppGroup(key) {
  return key === "all" ? SOFTWARE_WORKS.length : SOFTWARE_WORKS.filter((s) => s.group === key).length;
}

function countCertGroup(key) {
  return key === "all" ? CERTIFICATES.length : CERTIFICATES.filter((c) => c.group === key).length;
}

const HIGHLIGHTS = [
  {
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    title: {
      id: `${countGalleryTab("packaging")} Lini Kemasan 3D & Dieline`,
      en: `${countGalleryTab("packaging")} 3D Packaging & Dieline Lines`,
    },
    desc: {
      id: "Kotak kue, tart, donat, bolu gulung, katering, dan rigid box 300 DPI CMYK siap masuk mesin pond.",
      en: "Commercial cake, tart, donut, roll cake, catering, and rigid boxes engineered at 300 DPI CMYK.",
    },
  },
  {
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    title: {
      id: `${countGalleryTab("campaigns") + countGalleryTab("branding")} Kampanye Cetak & Brand`,
      en: `${countGalleryTab("campaigns") + countGalleryTab("branding")} Print Campaigns & Brand Kits`,
    },
    desc: {
      id: "Kalender 2027 14 halaman, plat cetak 24-30 amplop offset, sistem feed IG, X-Banner, hingga 10 stiker UMKM.",
      en: "14-page 2027 calendars, 24-30 offset envelope plates, Instagram grids, X-Banners, and 10 SME bakery stickers.",
    },
  },
  {
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    title: {
      id: `${SOFTWARE_WORKS.length} Aplikasi & Repo GitHub`,
      en: `${SOFTWARE_WORKS.length} GitHub Software Apps`,
    },
    desc: {
      id: "Aplikasi nyata di Flutter, Kotlin Compose, Electron, React Native Skia, TypeScript ERP, C# WPF, dan Unity 6.",
      en: "Shipped repositories across Flutter, Kotlin Compose, Electron, React Native Skia, TypeScript ERP, WPF, and Unity 6.",
    },
  },
  {
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    title: {
      id: `0${CERTIFICATES.length} Sertifikat Resmi Terverifikasi`,
      en: `0${CERTIFICATES.length} Verified Official Certificates`,
    },
    desc: {
      id: "Huawei ICT Academy (openEuler & openGauss), GDG on Campus MMU, UKK Multimedia, PKL Agensi, dan Robotika USU.",
      en: "Huawei ICT Academy (openEuler & openGauss), GDG on Campus MMU, UKK Multimedia, Agency PKL, and USU Robotics.",
    },
  },
  {
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    title: {
      id: `${VISUAL_WORKS.length + SOFTWARE_WORKS.length} Total Karya Asli dalam Satu Arsip`,
      en: `${VISUAL_WORKS.length + SOFTWARE_WORKS.length} Real Works in One Archive`,
    },
    desc: {
      id: "Menjembatani ketelitian produksi percetakan komersial dengan rekayasa antarmuka dan perangkat lunak modern.",
      en: "Bridging commercial offset prepress craft with interface design and cross-platform software engineering.",
    },
  },
];

const GALLERY_TABS = [
  { key: "packaging", id: "Kemasan 3D", en: "3D Packaging", count: countGalleryTab("packaging") },
  { key: "campaigns", id: "Kampanye & Kalender", en: "Campaigns & Calendars", count: countGalleryTab("campaigns") },
  { key: "branding", id: "Branding & Merch", en: "Branding & Merch", count: countGalleryTab("branding") },
  { key: "all", id: "Semua", en: "All", count: countGalleryTab("all") },
];

const APP_TABS = [
  { key: "all", id: "Semua", en: "All", count: countAppGroup("all") },
  { key: "mobile", id: "Mobile", en: "Mobile", count: countAppGroup("mobile") },
  { key: "web", id: "Web & ERP", en: "Web & ERP", count: countAppGroup("web") },
  { key: "desktop", id: "Desktop", en: "Desktop", count: countAppGroup("desktop") },
  { key: "game-ai", id: "Game & Offline AI", en: "Game & Offline AI", count: countAppGroup("game-ai") },
];

const CERT_TABS = [
  { key: "all", id: "Semua", en: "All", count: countCertGroup("all") },
  { key: "multimedia", id: "Multimedia", en: "Multimedia", count: countCertGroup("multimedia") },
  { key: "industry", id: "Magang Industri", en: "Internship", count: countCertGroup("industry") },
  { key: "systems", id: "Sistem Operasi", en: "OS", count: countCertGroup("systems") },
  { key: "database", id: "Basis Data", en: "Database", count: countCertGroup("database") },
  { key: "mobile-uiux", id: "UI/UX & Mobile", en: "UI/UX & Mobile", count: countCertGroup("mobile-uiux") },
  { key: "robotics", id: "Robotika", en: "Robotics", count: countCertGroup("robotics") },
];

const MODAL_MAP = new Map();
[...VISUAL_WORKS, ...CERTIFICATES].forEach((item) => MODAL_MAP.set(item.id, item));

// State
let currentLang = "id";
let currentTimelineFilter = "all";
let currentCertFilter = "all";
let selectedCertId = CERTIFICATES[0].id;
let currentAppFilter = "all";
let currentAppQuery = "";
let currentGalleryTab = "packaging";
let currentGalleryQuery = "";
let selectedServiceKey = "packaging";
let activeModalItem = null;
let activeSlideIndex = 0;
let lastFocusEl = null;

// DOM References
const siteHeader = document.getElementById("site-header");
const langToggle = document.getElementById("lang-toggle");
const drawerToggle = document.getElementById("drawer-toggle");
const drawerClose = document.getElementById("drawer-close");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const offcanvasDrawer = document.getElementById("offcanvas-drawer");

const highlightsGrid = document.getElementById("highlights-grid");
const aboutTotalWorks = document.getElementById("about-total-works");
const aboutTotalCerts = document.getElementById("about-total-certs");
const coreSkillTags = document.getElementById("core-skill-tags");
const servicesList = document.getElementById("services-list");
const expertiseGrid = document.getElementById("expertise-grid");
const timelineFilterBar = document.getElementById("timeline-filter-bar");
const experienceCardsGrid = document.getElementById("experience-cards-grid");

const certFilterBar = document.getElementById("cert-filter-bar");
const certSpotlight = document.getElementById("cert-spotlight");
const certList = document.getElementById("cert-list");

const softwareSearch = document.getElementById("software-search");
const softwareFilterBar = document.getElementById("software-filter-bar");
const softwareCount = document.getElementById("software-count");
const softwareGrid = document.getElementById("software-grid");

const toolsMatrix = document.getElementById("tools-matrix");

const gallerySearch = document.getElementById("gallery-search");
const galleryFilterBar = document.getElementById("gallery-filter-bar");
const galleryCount = document.getElementById("gallery-count");
const galleryGrid = document.getElementById("gallery-grid");

const formServiceChoices = document.getElementById("form-service-choices");
const contactForm = document.getElementById("contact-form");
const contactResult = document.getElementById("contact-result");

const scrollTopBtn = document.getElementById("scroll-top-btn");
const scrollProgressCircle = document.getElementById("scroll-progress-circle");

// Modal DOM
const lightbox = document.getElementById("lightbox");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxLoader = document.getElementById("lightbox-loader");
const lightboxError = document.getElementById("lightbox-error");
const lightboxRetry = document.getElementById("lightbox-retry");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxSlides = document.getElementById("lightbox-slides");
const lightboxCat = document.getElementById("lightbox-cat");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxTags = document.getElementById("lightbox-tags");
const lightboxYear = document.getElementById("lightbox-year");
const lightboxDiscussBtn = document.getElementById("lightbox-discuss-btn");

function t(key) {
  return I18N[currentLang][key];
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = I18N[currentLang][el.getAttribute("data-i18n")];
    if (typeof val === "string") {
      el.textContent = val;
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const val = I18N[currentLang][el.getAttribute("data-i18n-placeholder")];
    if (typeof val === "string") {
      el.setAttribute("placeholder", val);
    }
  });
  langToggle.querySelectorAll("span").forEach((span) => {
    span.classList.toggle("is-active", span.dataset.lang === currentLang);
  });
}

function renderHighlights() {
  aboutTotalWorks.textContent = String(VISUAL_WORKS.length + SOFTWARE_WORKS.length);
  aboutTotalCerts.textContent = String(CERTIFICATES.length).padStart(2, "0");

  highlightsGrid.innerHTML = HIGHLIGHTS.map(
    (item) => `
      <article class="highlight-card">
        <span class="highlight-icon" aria-hidden="true">${item.icon}</span>
        <h3 class="highlight-metric">${escapeHtml(item.title[currentLang])}</h3>
        <p class="highlight-desc">${escapeHtml(item.desc[currentLang])}</p>
      </article>
    `
  ).join("");

  coreSkillTags.innerHTML = CORE_SKILLS.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("");
}

function renderServices() {
  servicesList.innerHTML = SERVICES.map(
    (svc) => `
      <button type="button" class="service-item-btn" data-jump-section="${svc.targetSection}" data-jump-tab="${svc.targetTab}">
        <span class="service-item-num">${svc.num}</span>
        <span class="service-item-copy">
          <span class="service-item-title">${escapeHtml(svc.title[currentLang])}</span>
          <span class="service-item-desc">${escapeHtml(svc.desc[currentLang])}</span>
        </span>
        <span class="service-item-arrow" aria-hidden="true">↗</span>
      </button>
    `
  ).join("");
}

function renderExpertise() {
  expertiseGrid.innerHTML = EXPERTISE_TRACKS.map(
    (track) => `
      <div class="skill-bar-item">
        <div class="skill-bar-top">
          <h3 class="skill-bar-name">${escapeHtml(track.name[currentLang])}</h3>
          <span class="skill-bar-scope">${escapeHtml(track.scope[currentLang])}</span>
        </div>
        <div class="skill-bar-track" role="img" aria-label="${escapeHtml(track.name[currentLang])}: ${escapeHtml(track.scope[currentLang])}">
          <div class="skill-bar-fill" style="width: ${track.width}%"></div>
        </div>
      </div>
    `
  ).join("");
}

function renderTimeline() {
  const items =
    currentTimelineFilter === "all"
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.type === currentTimelineFilter);

  experienceCardsGrid.innerHTML = items
    .map((item) => {
      const kindLabel = item.type === "experience" ? t("kind_experience") : t("kind_education");
      const chips = item.tags.map((tag) => `<span class="mini-chip">${escapeHtml(tag)}</span>`).join("");
      return `
        <article class="exp-card">
          <div class="exp-top-row">
            <span class="exp-kind">${escapeHtml(kindLabel)}</span>
            <span class="exp-period">${escapeHtml(item.period[currentLang])}</span>
          </div>
          <h3 class="exp-title">${escapeHtml(item.title[currentLang])}</h3>
          <p class="exp-org">${escapeHtml(item.org)}</p>
          <p class="exp-desc">${escapeHtml(item.desc[currentLang])}</p>
          <div class="chip-row">${chips}</div>
        </article>
      `;
    })
    .join("");
}

function renderCertificates() {
  certFilterBar.innerHTML = CERT_TABS.map((tab) => {
    const active = tab.key === currentCertFilter;
    return `
      <button type="button" class="filter-tab ${active ? "is-active" : ""}" data-cert-filter="${tab.key}" role="tab" aria-selected="${String(active)}">
        <span>${escapeHtml(tab[currentLang])}</span>
        <span class="tab-count">${tab.count}</span>
      </button>
    `;
  }).join("");

  const filtered =
    currentCertFilter === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.group === currentCertFilter);

  if (!filtered.some((c) => c.id === selectedCertId) && filtered.length > 0) {
    selectedCertId = filtered[0].id;
  }

  const spotlightItem = filtered.find((c) => c.id === selectedCertId) || CERTIFICATES[0];
  const spotTags = spotlightItem.tags.map((tag) => `<span class="mini-chip">${escapeHtml(tag)}</span>`).join("");

  certSpotlight.innerHTML = `
    <article class="cert-spotlight-card">
      <button type="button" class="cert-spotlight-img-btn protected-media" data-open-modal="${spotlightItem.id}" aria-label="${escapeHtml(spotlightItem.title[currentLang])}">
        <img src="${spotlightItem.cover}" alt="${escapeHtml(spotlightItem.title[currentLang])}" width="800" height="600" loading="eager" decoding="async" draggable="false" />
      </button>
      <div class="cert-spotlight-body">
        <span class="coral-eyebrow">${escapeHtml(spotlightItem.issuer)}</span>
        <h3 class="cert-spotlight-title">${escapeHtml(spotlightItem.title[currentLang])}</h3>
        <p class="cert-date-code">${escapeHtml(spotlightItem.date[currentLang])} | ID: ${escapeHtml(spotlightItem.code)}</p>
        <p class="body-text">${escapeHtml(spotlightItem.description[currentLang])}</p>
        <div class="chip-row">${spotTags}</div>
        <div class="cert-spotlight-actions">
          <button type="button" class="cream-btn cream-btn--sm" data-open-modal="${spotlightItem.id}">${escapeHtml(t("cert_view_btn"))}</button>
          <button type="button" class="subtle-btn" data-copy-cert="${escapeHtml(spotlightItem.code)}">
            <span>${escapeHtml(t("copy_id"))}</span>
          </button>
        </div>
      </div>
    </article>
  `;

  certList.innerHTML = filtered
    .map((cert) => {
      const selected = cert.id === spotlightItem.id;
      return `
        <article class="cert-row-card ${selected ? "is-selected" : ""}">
          <button type="button" class="cert-row-trigger" data-select-cert="${cert.id}" aria-pressed="${String(selected)}">
            <div>
              <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
              <h3 class="cert-name">${escapeHtml(cert.title[currentLang])}</h3>
              <p class="cert-date-code">${escapeHtml(cert.date[currentLang])} | ID: ${escapeHtml(cert.code)}</p>
            </div>
            ${selected ? `<span class="cert-active-badge">${escapeHtml(t("cert_active_badge"))}</span>` : ""}
          </button>
          <div class="cert-row-actions">
            <button type="button" class="subtle-btn" data-select-cert="${cert.id}" aria-pressed="${String(selected)}">${escapeHtml(selected ? t("cert_active_badge") : t("cert_select_btn"))}</button>
            <button type="button" class="subtle-btn" data-open-modal="${cert.id}">${escapeHtml(t("cert_view_btn"))}</button>
            <button type="button" class="subtle-btn" data-copy-cert="${escapeHtml(cert.code)}">
              <span>${escapeHtml(t("copy_id"))}</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSoftware() {
  softwareFilterBar.innerHTML = APP_TABS.map((tab) => {
    const active = tab.key === currentAppFilter;
    return `
      <button type="button" class="filter-tab ${active ? "is-active" : ""}" data-app-filter="${tab.key}" role="tab" aria-selected="${String(active)}">
        <span>${escapeHtml(tab[currentLang])}</span>
        <span class="tab-count">${tab.count}</span>
      </button>
    `;
  }).join("");

  const q = currentAppQuery.trim().toLowerCase();
  const filtered = SOFTWARE_WORKS.filter((proj) => {
    const groupMatch = currentAppFilter === "all" || proj.group === currentAppFilter;
    if (!groupMatch) return false;
    if (!q) return true;
    const hay = [proj.name, proj.role[currentLang], proj.desc[currentLang], proj.stack.join(" ")].join(" ").toLowerCase();
    return hay.includes(q);
  });

  softwareCount.textContent = I18N[currentLang].showing_apps(filtered.length);

  if (filtered.length === 0) {
    softwareGrid.innerHTML = `
      <div class="empty-state" role="status">
        <h3>${escapeHtml(t("empty_apps_title"))}</h3>
        <p>${I18N[currentLang].empty_apps_desc(escapeHtml(currentAppQuery.trim()))}</p>
        <button type="button" class="cream-btn cream-btn--sm" id="reset-apps-btn">${escapeHtml(t("reset_filter"))}</button>
      </div>
    `;
    return;
  }

  softwareGrid.innerHTML = filtered
    .map((proj) => {
      const chips = proj.stack.map((s) => `<span class="mini-chip">${escapeHtml(s)}</span>`).join("");
      return `
        <article class="software-card">
          <div class="software-card-head">
            <span class="software-role-tag">
              <span class="role-ring-dot" aria-hidden="true"></span>
              <span>${escapeHtml(proj.role[currentLang])}</span>
            </span>
            <span class="software-num">#${proj.num}</span>
          </div>
          <h3 class="software-name">${escapeHtml(proj.name)}</h3>
          <p class="software-desc">${escapeHtml(proj.desc[currentLang])}</p>
          <div class="software-foot">
            <div class="chip-row">${chips}</div>
            <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="repo-link-btn">
              <span>${escapeHtml(t("open_github"))}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTools() {
  toolsMatrix.innerHTML = SOFTWARE_ICONS.map(
    (tool) => `
      <li class="tool-cell">
        <img src="${tool.src}" alt="${escapeHtml(tool.name)}" width="44" height="44" loading="lazy" decoding="async" />
        <span>${escapeHtml(tool.name)}</span>
      </li>
    `
  ).join("");
}

function renderGallery() {
  galleryFilterBar.innerHTML = GALLERY_TABS.map((tab) => {
    const active = tab.key === currentGalleryTab;
    return `
      <button type="button" class="filter-tab ${active ? "is-active" : ""}" data-gallery-tab="${tab.key}" role="tab" aria-selected="${String(active)}">
        <span>${escapeHtml(tab[currentLang])}</span>
        <span class="tab-count">${tab.count}</span>
      </button>
    `;
  }).join("");

  const q = currentGalleryQuery.trim().toLowerCase();
  const filtered = VISUAL_WORKS.filter((item) => {
    const tabMatch = currentGalleryTab === "all" || item.tab === currentGalleryTab;
    if (!tabMatch) return false;
    if (!q) return true;
    const hay = [
      item.client,
      item.spec,
      item.year,
      item.title[currentLang],
      item.category[currentLang],
      item.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  galleryCount.textContent = I18N[currentLang].showing_gallery(filtered.length);

  if (filtered.length === 0) {
    galleryGrid.innerHTML = `
      <div class="empty-state" role="status">
        <h3>${escapeHtml(t("empty_gallery_title"))}</h3>
        <p>${I18N[currentLang].empty_gallery_desc(escapeHtml(currentGalleryQuery.trim()))}</p>
        <button type="button" class="cream-btn cream-btn--sm" id="reset-gallery-btn">${escapeHtml(t("reset_filter"))}</button>
      </div>
    `;
    return;
  }

  galleryGrid.innerHTML = filtered
    .map((item) => {
      const mediaMod = item.darkBg ? " gallery-media--dark" : item.contain ? " gallery-media--contain" : "";
      const viewText = `${item.slides.length} ${t("view_unit")}`;
      return `
        <button type="button" class="gallery-card" data-open-modal="${item.id}">
          <div class="gallery-media protected-media${mediaMod}">
            <img src="${item.cover}" alt="${escapeHtml(item.title[currentLang])}" width="800" height="600" loading="lazy" decoding="async" draggable="false" />
          </div>
          <div class="gallery-body">
            <div class="gallery-meta">
              <span class="gallery-cat">${escapeHtml(item.category[currentLang])}</span>
              <span class="gallery-views">${escapeHtml(viewText)}</span>
            </div>
            <h3 class="gallery-title">${escapeHtml(item.title[currentLang])}</h3>
            <p class="gallery-spec">${escapeHtml(item.spec)}</p>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderFormServices() {
  formServiceChoices.innerHTML = FORM_SERVICES.map(
    (svc) => `
      <button
        type="button"
        class="service-choice-btn ${svc.key === selectedServiceKey ? "is-selected" : ""}"
        data-service-choice="${svc.key}"
        aria-pressed="${String(svc.key === selectedServiceKey)}"
      >
        ${escapeHtml(svc[currentLang])}
      </button>
    `
  ).join("");
}

function renderAll() {
  applyTranslations();
  renderHighlights();
  renderServices();
  renderExpertise();
  renderTimeline();
  renderCertificates();
  renderSoftware();
  renderTools();
  renderGallery();
  renderFormServices();
  if (activeModalItem && lightbox.open) {
    renderModalContent();
  }
}

/* ==========================================================================
   Offcanvas Drawer Controls
   ========================================================================== */

function openDrawer() {
  drawerBackdrop.hidden = false;
  offcanvasDrawer.hidden = false;
  drawerToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  drawerClose.focus();
}

function closeDrawer(restoreFocus = true) {
  drawerBackdrop.hidden = true;
  offcanvasDrawer.hidden = true;
  drawerToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  if (restoreFocus) {
    drawerToggle.focus();
  }
}

drawerToggle.addEventListener("click", () => {
  if (offcanvasDrawer.hidden) {
    openDrawer();
  } else {
    closeDrawer();
  }
});

drawerClose.addEventListener("click", () => closeDrawer());
drawerBackdrop.addEventListener("click", () => closeDrawer());

offcanvasDrawer.addEventListener("click", (e) => {
  if (e.target.closest(".drawer-nav-link")) {
    closeDrawer(false);
  }
});

/* ==========================================================================
   Case Study & Certificate Lightbox Modal (<dialog>)
   ========================================================================== */

function openModal(itemId, triggerEl) {
  const item = MODAL_MAP.get(itemId);
  if (!item) return;
  lastFocusEl = triggerEl || document.activeElement;
  activeModalItem = item;
  activeSlideIndex = 0;
  renderModalContent();
  if (!lightbox.open) {
    lightbox.showModal();
  }
  lightboxClose.focus();
}

function closeModal() {
  if (lightbox.open) {
    lightbox.close();
  }
}

lightbox.addEventListener("close", () => {
  activeModalItem = null;
  if (lastFocusEl && typeof lastFocusEl.focus === "function") {
    lastFocusEl.focus();
  }
});

function loadModalImage(src, alt) {
  lightboxError.hidden = true;
  lightboxLoader.hidden = false;
  lightboxImg.style.visibility = "hidden";
  lightboxImg.alt = alt;
  lightboxImg.src = src;

  if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
    lightboxLoader.hidden = true;
    lightboxImg.style.visibility = "visible";
  }
}

lightboxImg.addEventListener("load", () => {
  lightboxLoader.hidden = true;
  lightboxError.hidden = true;
  lightboxImg.style.visibility = "visible";
});

lightboxImg.addEventListener("error", () => {
  lightboxLoader.hidden = true;
  lightboxImg.style.visibility = "hidden";
  lightboxError.hidden = false;
});

lightboxRetry.addEventListener("click", () => {
  if (!activeModalItem) return;
  const slide = activeModalItem.slides[activeSlideIndex];
  const retrySrc = `${slide.src}${slide.src.includes("?") ? "&" : "?"}retry=${Date.now()}`;
  loadModalImage(retrySrc, `${activeModalItem.title[currentLang]} | ${slide.label[currentLang]}`);
});

function isActiveCertificate() {
  return activeModalItem && CERTIFICATES.some((c) => c.id === activeModalItem.id);
}

function stepCertificateModal(delta) {
  const pool =
    currentCertFilter === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.group === currentCertFilter);
  if (pool.length <= 1) return;
  const curIdx = pool.findIndex((c) => c.id === activeModalItem.id);
  const nextCert = pool[(curIdx + delta + pool.length) % pool.length];
  activeModalItem = nextCert;
  selectedCertId = nextCert.id;
  activeSlideIndex = 0;
  renderCertificates();
  renderModalContent();
}

function setSlide(idx) {
  if (!activeModalItem) return;
  const total = activeModalItem.slides.length;
  activeSlideIndex = ((idx % total) + total) % total;
  renderModalSlide();
}

function renderModalSlide() {
  const item = activeModalItem;
  const slide = item.slides[activeSlideIndex];
  loadModalImage(slide.src, `${item.title[currentLang]} | ${slide.label[currentLang]}`);

  const isVisual = VISUAL_WORKS.some((w) => w.id === item.id);
  let hasNav = false;
  if (isVisual) {
    const idx = VISUAL_WORKS.findIndex((w) => w.id === item.id) + 1;
    lightboxCounter.textContent =
      currentLang === "id"
        ? `Karya ${idx}/${VISUAL_WORKS.length} | Slide ${activeSlideIndex + 1}/${item.slides.length}`
        : `Work ${idx}/${VISUAL_WORKS.length} | Slide ${activeSlideIndex + 1}/${item.slides.length}`;
    hasNav = item.slides.length > 1;
    lightboxSlides.innerHTML = item.slides
      .map(
        (s, i) => `
        <button type="button" class="slide-pill ${i === activeSlideIndex ? "is-active" : ""}" data-slide-idx="${i}">
          ${escapeHtml(s.label[currentLang])}
        </button>
      `
      )
      .join("");
  } else {
    const pool =
      currentCertFilter === "all"
        ? CERTIFICATES
        : CERTIFICATES.filter((c) => c.group === currentCertFilter);
    const idx = pool.findIndex((c) => c.id === item.id) + 1;
    lightboxCounter.textContent =
      currentLang === "id"
        ? `Sertifikat ${idx}/${pool.length}`
        : `Certificate ${idx}/${pool.length}`;
    hasNav = pool.length > 1;
    lightboxSlides.innerHTML = pool
      .map(
        (c, i) => `
        <button type="button" class="slide-pill ${c.id === item.id ? "is-active" : ""}" data-modal-cert-id="${c.id}">
          ${i + 1}. ${escapeHtml(c.category[currentLang])}
        </button>
      `
      )
      .join("");
  }

  lightboxPrev.style.display = hasNav ? "inline-flex" : "none";
  lightboxNext.style.display = hasNav ? "inline-flex" : "none";
}

function renderModalContent() {
  const item = activeModalItem;
  lightboxCat.textContent = item.category[currentLang];
  lightboxTitle.textContent = item.title[currentLang];
  lightboxDesc.textContent = item.description[currentLang];

  const chips = [...(item.tags || [])];
  if (item.client) chips.unshift(item.client);
  if (item.issuer) chips.unshift(item.issuer);
  if (item.code) chips.push(`ID: ${item.code}`);

  lightboxTags.innerHTML = chips.map((c) => `<span class="mini-chip">${escapeHtml(c)}</span>`).join("");

  const yr = item.year || (item.date ? item.date[currentLang] : "");
  lightboxYear.textContent = `${t("year_label")}: ${yr}`;
  lightboxDiscussBtn.dataset.serviceTarget = item.serviceKey || "packaging";
  renderModalSlide();
}

/* ==========================================================================
   Clipboard & Contact Form
   ========================================================================== */

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } finally {
    document.body.removeChild(ta);
  }
  return ok;
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errorId);
  errEl.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameVal = document.getElementById("contact-name").value.trim();
  const emailVal = document.getElementById("contact-email").value.trim();
  const msgVal = document.getElementById("contact-message").value.trim();

  let valid = true;
  if (nameVal.length < 2) {
    setFieldError("contact-name", "error-name", t("err_name"));
    valid = false;
  } else {
    setFieldError("contact-name", "error-name", "");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    setFieldError("contact-email", "error-email", t("err_email"));
    valid = false;
  } else {
    setFieldError("contact-email", "error-email", "");
  }

  if (msgVal.length < 10) {
    setFieldError("contact-message", "error-message", t("err_message"));
    valid = false;
  } else {
    setFieldError("contact-message", "error-message", "");
  }

  if (!valid) {
    contactResult.hidden = true;
    return;
  }

  const svc = FORM_SERVICES.find((s) => s.key === selectedServiceKey) || FORM_SERVICES[0];
  const serviceLabel = svc[currentLang];
  const subject = `[Portfolio Inquiry] ${serviceLabel} - ${nameVal}`;
  const body = `Name: ${nameVal}\nEmail: ${emailVal}\nService: ${serviceLabel}\n\nMessage:\n${msgVal}`;
  const mailtoHref = `mailto:syahrezapc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  contactResult.hidden = false;
  contactResult.innerHTML = `
    <p class="form-result-title">${escapeHtml(t("form_ready_title"))}</p>
    <pre class="form-result-preview">${escapeHtml(body)}</pre>
    <div class="form-result-actions">
      <a href="${mailtoHref}" class="cream-btn cream-btn--sm" id="mailto-launch-link">${escapeHtml(t("form_open_mail"))}</a>
      <button type="button" class="subtle-btn" id="copy-inquiry-btn">${escapeHtml(t("form_copy_msg"))}</button>
    </div>
  `;

  const copyBtn = document.getElementById("copy-inquiry-btn");
  copyBtn.addEventListener("click", async () => {
    await copyText(`To: syahrezapc@gmail.com\nSubject: ${subject}\n\n${body}`);
    copyBtn.textContent = t("form_copied_msg");
    setTimeout(() => {
      copyBtn.textContent = t("form_copy_msg");
    }, 2200);
  });
});

/* ==========================================================================
   Global Event Delegation & Scroll Behavior
   ========================================================================== */

document.addEventListener("click", async (e) => {
  const modalTrigger = e.target.closest("[data-open-modal]");
  if (modalTrigger) {
    openModal(modalTrigger.getAttribute("data-open-modal"), modalTrigger);
    return;
  }

  const slidePill = e.target.closest("[data-slide-idx]");
  if (slidePill) {
    setSlide(Number(slidePill.getAttribute("data-slide-idx")));
    return;
  }

  const modalCertPill = e.target.closest("[data-modal-cert-id]");
  if (modalCertPill) {
    const nextId = modalCertPill.getAttribute("data-modal-cert-id");
    const nextCert = CERTIFICATES.find((c) => c.id === nextId);
    if (nextCert) {
      activeModalItem = nextCert;
      selectedCertId = nextCert.id;
      activeSlideIndex = 0;
      renderCertificates();
      renderModalContent();
    }
    return;
  }

  const jumpBtn = e.target.closest("[data-jump-section]");
  if (jumpBtn) {
    const secId = jumpBtn.getAttribute("data-jump-section");
    const tab = jumpBtn.getAttribute("data-jump-tab");
    if (secId === "section_gallery") {
      currentGalleryTab = tab;
      currentGalleryQuery = "";
      gallerySearch.value = "";
      renderGallery();
    } else if (secId === "section_portfolios") {
      currentAppFilter = tab;
      currentAppQuery = "";
      softwareSearch.value = "";
      renderSoftware();
    }
    const targetEl = document.getElementById(secId);
    if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const timelineBtn = e.target.closest("[data-timeline-filter]");
  if (timelineBtn) {
    currentTimelineFilter = timelineBtn.getAttribute("data-timeline-filter");
    timelineFilterBar.querySelectorAll("[data-timeline-filter]").forEach((btn) => {
      const active = btn === timelineBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderTimeline();
    return;
  }

  const certFilterBtn = e.target.closest("[data-cert-filter]");
  if (certFilterBtn) {
    currentCertFilter = certFilterBtn.getAttribute("data-cert-filter");
    renderCertificates();
    return;
  }

  const selectCertBtn = e.target.closest("[data-select-cert]");
  if (selectCertBtn) {
    selectedCertId = selectCertBtn.getAttribute("data-select-cert");
    renderCertificates();
    if (window.innerWidth < 1024) {
      certSpotlight.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    return;
  }

  const copyCertBtn = e.target.closest("[data-copy-cert]");
  if (copyCertBtn) {
    const code = copyCertBtn.getAttribute("data-copy-cert");
    const span = copyCertBtn.querySelector("span");
    await copyText(code);
    if (span) {
      span.textContent = t("copied_id");
      setTimeout(() => {
        span.textContent = t("copy_id");
      }, 2000);
    }
    return;
  }

  const appFilterBtn = e.target.closest("[data-app-filter]");
  if (appFilterBtn) {
    currentAppFilter = appFilterBtn.getAttribute("data-app-filter");
    renderSoftware();
    return;
  }

  const resetAppsBtn = e.target.closest("#reset-apps-btn");
  if (resetAppsBtn) {
    currentAppFilter = "all";
    currentAppQuery = "";
    softwareSearch.value = "";
    renderSoftware();
    softwareSearch.focus();
    return;
  }

  const galleryTabBtn = e.target.closest("[data-gallery-tab]");
  if (galleryTabBtn) {
    currentGalleryTab = galleryTabBtn.getAttribute("data-gallery-tab");
    renderGallery();
    return;
  }

  const resetGalleryBtn = e.target.closest("#reset-gallery-btn");
  if (resetGalleryBtn) {
    currentGalleryTab = "all";
    currentGalleryQuery = "";
    gallerySearch.value = "";
    renderGallery();
    gallerySearch.focus();
    return;
  }

  const serviceChoiceBtn = e.target.closest("[data-service-choice]");
  if (serviceChoiceBtn) {
    selectedServiceKey = serviceChoiceBtn.getAttribute("data-service-choice");
    renderFormServices();
    return;
  }

  if (e.target === lightbox) {
    closeModal();
  }
});

lightboxDiscussBtn.addEventListener("click", () => {
  selectedServiceKey = lightboxDiscussBtn.dataset.serviceTarget || "packaging";
  renderFormServices();
  closeModal();
  document.getElementById("section_contact").scrollIntoView({ behavior: "smooth" });
});

lightboxPrev.addEventListener("click", () => {
  if (isActiveCertificate()) {
    stepCertificateModal(-1);
  } else {
    setSlide(activeSlideIndex - 1);
  }
});
lightboxNext.addEventListener("click", () => {
  if (isActiveCertificate()) {
    stepCertificateModal(1);
  } else {
    setSlide(activeSlideIndex + 1);
  }
});
lightboxClose.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (lightbox.open) {
    if (e.key === "ArrowLeft") {
      if (isActiveCertificate()) stepCertificateModal(-1);
      else setSlide(activeSlideIndex - 1);
    }
    if (e.key === "ArrowRight") {
      if (isActiveCertificate()) stepCertificateModal(1);
      else setSlide(activeSlideIndex + 1);
    }
    return;
  }
  if (e.key === "Escape" && !offcanvasDrawer.hidden) {
    closeDrawer();
  }
});

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "id" ? "en" : "id";
  renderAll();
});

softwareSearch.addEventListener("input", () => {
  currentAppQuery = softwareSearch.value;
  renderSoftware();
});

gallerySearch.addEventListener("input", () => {
  currentGalleryQuery = gallerySearch.value;
  renderGallery();
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateScrollUI() {
  const y = window.scrollY || document.documentElement.scrollTop;
  siteHeader.classList.toggle("is-sticky", y > 24);

  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.min(1, Math.max(0, y / maxScroll));
  const circumference = 2 * Math.PI * 23;
  scrollProgressCircle.style.strokeDashoffset = String(circumference * (1 - ratio));
  scrollTopBtn.hidden = y < 320;
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// Scroll Spy for Desktop Nav
const spySections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".desktop-nav .nav-link[data-nav]");
if ("IntersectionObserver" in window) {
  const spyIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-nav") === id);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px" }
  );
  spySections.forEach((sec) => spyIO.observe(sec));

  // Scroll Reveal Observer (MOTION 2)
  const revealItems = document.querySelectorAll(".reveal-item");
  const revealIO = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => revealIO.observe(item));
} else {
  document.querySelectorAll(".reveal-item").forEach((el) => el.classList.add("is-visible"));
}

// Anti-copy friction only on protected artwork previews
const protectToast = document.getElementById("protect-toast");
let protectToastTimer = null;

function showProtectNotice() {
  if (!protectToast) return;
  protectToast.textContent = t("protect_msg");
  protectToast.hidden = false;
  clearTimeout(protectToastTimer);
  protectToastTimer = setTimeout(() => {
    protectToast.hidden = true;
  }, 2400);
}

document.addEventListener("contextmenu", (e) => {
  if (e.target.closest(".protected-media")) {
    e.preventDefault();
    showProtectNotice();
  }
});

document.addEventListener("dragstart", (e) => {
  if (e.target.closest(".protected-media")) {
    e.preventDefault();
  }
});

renderAll();
