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
    cert_select_btn: "Pratinjau",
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
    cert_select_btn: "Preview",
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

// ALL 28 REAL VISUAL WORKS
const VISUAL_WORKS = [
  {
    id: "box-serbu",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Serbu Bakery",
    year: "2026",
    spec: "20x20x6 cm & 30x10x7 cm | 300 DPI",
    cover: "assets/images/box-3d-serbu.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Serbu Bakery: Cake & Roll Box Series", id: "Serbu Bakery: Seri Kotak Kue & Bolu" },
    description: {
      en: "Two-format packaging line for Serbu Bakery (20x20x6 cm and 30x10x7 cm) with ivory tones, teal-gold botanical corner frames wrapping across folds, and clear contact details.",
      id: "Sistem kemasan untuk Serbu Bakery dalam dua ukuran produksi (20x20x6 cm dan 30x10x7 cm) dengan warna krem hangat, motif floral teal-emas di sudut lipatan, dan informasi kontak yang terbaca bersih.",
    },
    tags: ["20x20x6 cm", "30x10x7 cm", "300 DPI CMYK", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-serbu.webp", label: { en: "3D Box 20x20x6", id: "3D Kotak 20x20x6" } },
      { src: "assets/images/box-3d-serbu-roll.webp", label: { en: "3D Roll Box 30x10x7", id: "3D Kotak Bolu 30x10x7" } },
      { src: "assets/images/dieline-serbu.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-mandau",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Mandau Bakery & Cake Shop",
    year: "2026",
    spec: "22x22x11 cm & 20x20x6 cm | 300 DPI",
    cover: "assets/images/box-3d-mandau.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Mandau Bakery: Tall Cake & Donut Boxes", id: "Mandau Bakery: Seri Kotak Kue & Donat" },
    description: {
      en: "Packaging suite for Mandau Bakery & Cake Shop combining a tall 22x22x11 cm pastry-pattern cake box with a clean 20x20x6 cm donut box.",
      id: "Seri kemasan kotak Mandau Bakery & Cake Shop mencakup kotak tinggi 22x22x11 cm berpola line-art roti dan kotak donat 20x20x6 cm.",
    },
    tags: ["22x22x11 cm", "20x20x6 cm", "300 DPI", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-mandau.webp", label: { en: "3D Tall Box 22x22x11", id: "3D Kotak Tinggi 22x22x11" } },
      { src: "assets/images/box-3d-mandau-donat.webp", label: { en: "3D Donut Box 20x20x6", id: "3D Kotak Donat 20x20x6" } },
      { src: "assets/images/dieline-mandau.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-nurziya-bakery",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Nurziya Bakery & Cake",
    year: "2026",
    spec: "24x12x6 cm | 5 Art Directions (300 DPI)",
    cover: "assets/images/box-3d-nurziya-noirgold.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Nurziya Bakery: 24x12x6 cm 5-Concept Box Series", id: "Nurziya Bakery: Seri 5 Konsep Kotak 24x12x6 cm" },
    description: {
      en: "Five packaging art directions for Nurziya Bakery & Cake (Pekanbaru) at 24x12x6 cm (36x42 cm 300 DPI CMYK sheet): Noir Royale & Gold, Royal Emerald, Neo-Patisserie Cobalt, Korean Cafe Minimal, and Pastel Botanical.",
      id: "Eksplorasi 5 arah desain kemasan 24x12x6 cm (300 DPI CMYK) untuk Nurziya Bakery & Cake (Pekanbaru): Noir Royale & Gold, Royal Emerald, Neo-Patisserie Cobalt, Korean Minimal, dan Pastel Botanical.",
    },
    tags: ["24x12x6 cm", "5 Concepts", "300 DPI CMYK", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-nurziya-noirgold.webp", label: { en: "3D: Noir Royale & Gold", id: "3D: Noir Royale & Gold" } },
      { src: "assets/images/box-3d-nurziya-emeraldgold.webp", label: { en: "3D: Royal Emerald & Gold", id: "3D: Royal Emerald & Gold" } },
      { src: "assets/images/box-3d-nurziya-neopatisserie.webp", label: { en: "3D: Neo-Patisserie Cobalt", id: "3D: Neo-Patisserie Cobalt" } },
      { src: "assets/images/box-3d-nurziya-koreanminimal.webp", label: { en: "3D: Korean Cafe Minimal", id: "3D: Korean Cafe Minimal" } },
      { src: "assets/images/box-3d-nurziya-pastelbotanical.webp", label: { en: "3D: Pastel Botanical", id: "3D: Pastel Botanical" } },
      { src: "assets/images/dieline-nurziya-noirgold.webp", label: { en: "Flat Print Dieline", id: "Dieline Garis Pond Asli" } },
    ],
  },
  {
    id: "box-nurziya-donat",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Nurziya Bakery & Cake",
    year: "2026",
    spec: "26.5x18x4.75 cm | Window Donut Box (3 Concepts)",
    cover: "assets/images/box-3d-nurziya-donat-rubygold.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Nurziya Bakery: 26.5x18x4.75 cm Donut Box Series", id: "Nurziya Bakery: Seri Kotak Donat 26.5x18x4.75 cm" },
    description: {
      en: "Six-piece window donut box series (26.5x18x4.75 cm, 300 DPI) for Nurziya Bakery across three editions: Ruby Silk & Molten Gold, Artisanal Patisserie, and Wonderland.",
      id: "Seri kotak donat isi 6 berjendela (26.5x18x4.75 cm, 300 DPI) untuk Nurziya Bakery dalam tiga edisi: Ruby Silk & Molten Gold, Artisanal Patisserie, dan Wonderland.",
    },
    tags: ["26.5x18x4.75 cm", "Window Donut Box", "3 Concepts", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-nurziya-donat-rubygold.webp", label: { en: "3D: Ruby Silk & Gold", id: "3D: Ruby Silk & Gold" } },
      { src: "assets/images/box-3d-nurziya-donat-artisanal.webp", label: { en: "3D: Artisanal Patisserie", id: "3D: Artisanal Patisserie" } },
      { src: "assets/images/box-3d-nurziya-donat-wonderland.webp", label: { en: "3D: Wonderland", id: "3D: Edisi Wonderland" } },
      { src: "assets/images/dieline-nurziya-donat-rubygold.webp", label: { en: "Flat Print Dieline", id: "Dieline Garis Pond Asli" } },
    ],
  },
  {
    id: "box-donat-harum",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Donat Harum",
    year: "2026",
    spec: "23x11x5 cm | Window Box 300 DPI",
    cover: "assets/images/box-3d-donat-harum-v2.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Donat Harum: 23x11x5 cm Window Donut Box", id: "Donat Harum: Kotak Donat Jendela 23x11x5 cm" },
    description: {
      en: "Window die-cut donut box (23x11x5 cm, 33x36.8 cm sheet at 300 DPI) pairing botanical watercolor leaves, gingham corner accents, golden script branding, and donut line-art walls.",
      id: "Kemasan kotak donat berjendela (23x11x5 cm, lembar cetak 33x36.8 cm 300 DPI) memadukan daun cat air botanikal, aksen gingham, tipografi emas, dan pola line-art donat.",
    },
    tags: ["23x11x5 cm", "Window Die-Cut", "300 DPI", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-donat-harum-v2.webp", label: { en: "3D V2 Botanical", id: "3D V2 Botanikal" } },
      { src: "assets/images/box-3d-donat-harum-v1.webp", label: { en: "3D V1 Exploration", id: "3D V1 Eksplorasi" } },
      { src: "assets/images/dieline-donat-harum.webp", label: { en: "Flat Print Dieline", id: "Dieline Garis Pond Asli" } },
    ],
  },
  {
    id: "box-ridho",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Ridho Cake",
    year: "2026",
    spec: "20x20x6 cm | 300 DPI",
    cover: "assets/images/box-3d-ridho.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Ridho Cake: Classic Bakery Box", id: "Ridho Cake: Kotak Kue Klasik" },
    description: {
      en: "20x20x6 cm cake box for Ridho Cake highlighting classic bakery warmth, structured order details on the lid, and golden wheat ornaments along the front wall.",
      id: "Kemasan kotak kue 20x20x6 cm untuk Ridho Cake dengan karakter bakery hangat, panel pesanan di tutup atas, dan ornamen gandum emas di dinding depan.",
    },
    tags: ["20x20x6 cm", "300 DPI", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-ridho.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-ridho.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-riantika",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Riantika Bakery",
    year: "2025",
    spec: "22x22x5.6 cm | 300 DPI",
    cover: "assets/images/box-3d-riantika.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Riantika Bakery: Tart Box", id: "Riantika Bakery: Kotak Tart" },
    description: {
      en: "Crafted for Riantika Bakery's tart line with deep burgundy panels, geometric gold borders, and repeating lower damask ornaments.",
      id: "Dirancang khusus untuk produk tart Riantika Bakery dengan marun pekat, bingkai garis emas, dan pola damask pada dinding bawah.",
    },
    tags: ["22x22x5.6 cm", "CMYK Prepress", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-riantika.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-riantika.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-super",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Super Bakery",
    year: "2025",
    spec: "20x20x6 cm & 30x10x7 cm | 300 DPI",
    cover: "assets/images/box-3d-super.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Super Bakery: Cake & Roll Box Series", id: "Super Bakery: Seri Kotak Kue & Bolu" },
    description: {
      en: "Two commercial box editions for Super Bakery featuring product collage panels on the 20x20x6 cm cake box and fresh green framing on the 30x10x7 cm roll box.",
      id: "Dua varian kemasan komersial Super Bakery: kotak kue 20x20x6 cm kuning-cokelat dengan kolase produk serta kotak bolu gulung 30x10x7 cm hijau segar.",
    },
    tags: ["20x20x6 cm", "30x10x7 cm", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-super.webp", label: { en: "3D Cake Box 20x20x6", id: "3D Kotak Kue 20x20x6" } },
      { src: "assets/images/box-3d-super-roll.webp", label: { en: "3D Roll Box 30x10x7", id: "3D Kotak Bolu 30x10x7" } },
      { src: "assets/images/dieline-super.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-saffiyah",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Saffiyah Bakery & Cake",
    year: "2025",
    spec: "22x22x5.6 cm | 300 DPI",
    cover: "assets/images/box-3d-saffiyah.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Saffiyah Bakery: Chocolate Tart Box", id: "Saffiyah Bakery: Kotak Tart Cokelat" },
    description: {
      en: "22x22x5.6 cm tart box for Saffiyah Bakery & Cake (Aceh Besar) pairing deep cocoa tones, decorative golden ribbon artwork, and crisp ordering info.",
      id: "Kemasan kotak tart 22x22x5.6 cm untuk Saffiyah Bakery & Cake (Aceh Besar) memadukan latar cokelat pekat, pita emas dekoratif, dan info pemesanan tegas.",
    },
    tags: ["22x22x5.6 cm", "CMYK Print", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-saffiyah.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-saffiyah.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-ariya",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Ariya Bakery & Cake Shop",
    year: "2025",
    spec: "22x22x5.5 cm & 25x10x7 cm | 300 DPI",
    cover: "assets/images/box-3d-ariya.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Ariya Bakery: Royal Purple Box Series", id: "Ariya Bakery: Seri Kotak Ungu Royal" },
    description: {
      en: "Packaging series for Ariya Bakery & Cake Shop aligned with its 2027 calendar brand palette for 22x22 cake boxes and 25x10 roll boxes.",
      id: "Seri kemasan kotak untuk Ariya Bakery & Cake Shop (Labura & Merbau) yang selaras dengan kalender 2027-nya untuk kotak Black Forest 22x22 dan bolu gulung 25x10.",
    },
    tags: ["22x22x5.5 cm", "25x10x7 cm", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-ariya.webp", label: { en: "3D Cake Box 22x22", id: "3D Kotak Kue 22x22" } },
      { src: "assets/images/box-3d-ariya-roll.webp", label: { en: "3D Roll Box 25x10", id: "3D Kotak Bolu 25x10" } },
      { src: "assets/images/dieline-ariya.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-davinra",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Davinra Cake, Cookies & Bakery",
    year: "2025",
    spec: "20x20x6 cm | Window Die-Cut",
    cover: "assets/images/box-3d-davinra.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Davinra Bakery: Window Cake Box", id: "Davinra Bakery: Kotak Kue Jendela" },
    description: {
      en: "20x20x6 cm top-window cake box for Davinra Cake, Cookies & Bakery framed by textured burgundy panels for direct product visibility.",
      id: "Desain kemasan kotak kue 20x20x6 cm dengan jendela mika transparan di tutup atas untuk Davinra Cake, Cookies & Bakery.",
    },
    tags: ["20x20x6 cm", "Window Die-Cut", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-davinra.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-davinra.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-asari",
    tab: "packaging",
    serviceKey: "packaging",
    client: "A'Sari Bakery & Cake",
    year: "2025",
    spec: "30x10x4.5 cm | 300 DPI",
    cover: "assets/images/box-3d-asari.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "A'Sari Bakery: Modern Brownie Box", id: "A'Sari Bakery: Kotak Brownies Modern" },
    description: {
      en: "30x10x4.5 cm brownie box for A'Sari Bakery & Cake using diagonal contrast between matte black and golden yellow for retail visibility.",
      id: "Kotak memanjang 30x10x4.5 cm untuk lini brownies A'Sari Bakery & Cake dengan potongan diagonal hitam-kuning emas dan aksen halftone.",
    },
    tags: ["30x10x4.5 cm", "Brownie Box", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-asari.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-asari.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-barisan",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Barisan Bakery",
    year: "2025",
    spec: "30x10x7 cm | 300 DPI",
    cover: "assets/images/box-3d-barisan.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Barisan Bakery: Roll Cake Box", id: "Barisan Bakery: Kotak Bolu Gulung" },
    description: {
      en: "30x10x7 cm roll cake box for Barisan Bakery balancing oval brand emblems across burgundy walls with clear lid presentation.",
      id: "Desain kotak bolu gulung 30x10x7 cm untuk Barisan Bakery dengan dinding marun tegas, tutup kuning lembut, dan emblem brand di empat sisi.",
    },
    tags: ["30x10x7 cm", "Roll Cake Box", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-barisan.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-barisan.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-fahmi",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Fahmi Bakery",
    year: "2026",
    spec: "30x11x5 cm | 300 DPI",
    cover: "assets/images/box-3d-fahmi.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Fahmi Bakery: 30x11 Brownie Box", id: "Fahmi Bakery: Kotak Brownies 30x11" },
    description: {
      en: "30x11x5 cm brownie box for Fahmi Bakery (Pekanbaru & Dumai) combining chocolate-drip visual motifs, halal mark, and store locations.",
      id: "Kemasan kotak brownies 30x11x5 cm untuk Fahmi Bakery (Pekanbaru & Dumai) dengan kuning keemasan, aksen lelehan cokelat, dan alamat cabang.",
    },
    tags: ["30x11x5 cm", "Brownie Box", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-fahmi.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-fahmi.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-fortuna",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Fortuna Bakery & Cake Shop",
    year: "2025",
    spec: "25x10x7 cm | 300 DPI",
    cover: "assets/images/box-3d-fortuna.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Fortuna Bakery: Pink Brownie Box", id: "Fortuna Bakery: Kotak Brownies Pink" },
    description: {
      en: "25x10x7 cm brownie box for Fortuna Bakery & Cake Shop pairing a clean white lid with bright magenta side panels.",
      id: "Desain kotak brownies 25x10x7 cm untuk Fortuna Bakery & Cake Shop dengan tutup putih bersih dan dinding samping pink magenta cerah.",
    },
    tags: ["25x10x7 cm", "Brownie Box", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-fortuna.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-fortuna.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-reyhan",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Reyhan Bakery",
    year: "2025",
    spec: "30x10x4.5 cm | 300 DPI",
    cover: "assets/images/box-3d-reyhan.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Reyhan Bakery: Roll Cake Box", id: "Reyhan Bakery: Kotak Bolu Gulung" },
    description: {
      en: "30x10x4.5 cm roll cake box for Reyhan Bakery featuring full-bleed lid photography and flavor showcase frames along the front wall.",
      id: "Kemasan kotak bolu gulung 30x10x4.5 cm untuk Reyhan Bakery (Labura) dengan fotografi produk penuh di tutup atas dan galeri varian rasa.",
    },
    tags: ["30x10x4.5 cm", "Roll Cake Box", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-reyhan.webp", label: { en: "3D Studio Mockup", id: "Mockup 3D Studio" } },
      { src: "assets/images/dieline-reyhan.webp", label: { en: "Flat Print Dieline", id: "Dieline Cetak Asli" } },
    ],
  },
  {
    id: "box-catering-kasih",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Catering Kasih",
    year: "2026",
    spec: "20x20x6 cm | Formal Navy & Green Nias Editions",
    cover: "assets/images/box-3d-catering-kasih.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Catering Kasih: Formal & Nias Edition Boxes", id: "Catering Kasih: Kotak Formal & Edisi Nias" },
    description: {
      en: "Two catering box editions for Catering Kasih: a formal ivory-and-navy ceremonial box and a green Nias heritage edition featuring Lompat Batu Nias photography.",
      id: "Dua edisi kemasan kotak katering untuk Catering Kasih: edisi formal putih gading-navy dan edisi hijau budaya Nias dengan fotografi Lompat Batu Nias.",
    },
    tags: ["Catering Box", "20x20x6 cm", "3D Mockup", "Print Dieline"],
    slides: [
      { src: "assets/images/box-3d-catering-kasih.webp", label: { en: "3D Formal Navy Box", id: "3D Kotak Formal Navy" } },
      { src: "assets/images/dieline-catering-kasih-hijau.webp", label: { en: "Flat Print: Green Nias", id: "Cetak Datar: Edisi Nias" } },
    ],
  },
  {
    id: "box-earther",
    tab: "packaging",
    serviceKey: "packaging",
    client: "Earther",
    year: "2025",
    spec: "Rigid Box & Book Launch Poster",
    cover: "assets/images/box-3d-earther.webp",
    category: { en: "3D Packaging", id: "Kemasan 3D" },
    title: { en: "Earther: Rigid Box & Book Launch", id: "Earther: Rigid Box & Peluncuran Buku" },
    description: {
      en: "Visual package for the Earther book launch combining a pastel-blue botanical rigid gift box with a matching editorial promo poster.",
      id: "Satu kesatuan visual peluncuran buku Earther mencakup desain rigid box biru pastel botanikal dan poster promosi hardcover editorial.",
    },
    tags: ["Rigid Box", "3D Mockup", "Book Promo Poster"],
    slides: [
      { src: "assets/images/box-3d-earther.webp", label: { en: "3D Rigid Box", id: "3D Rigid Box" } },
      { src: "assets/images/earther-book-poster.webp", label: { en: "Book Launch Poster", id: "Poster Peluncuran Buku" } },
    ],
  },
  {
    id: "campaign-tabata",
    tab: "campaigns",
    serviceKey: "print",
    client: "Tabata Squad Sweet Nana",
    year: "2026-2027",
    spec: "48x32.5 cm | 300x100 cm | 60x160 cm",
    cover: "assets/images/tabata-calendar-wall.webp",
    category: { en: "Campaigns & Calendars", id: "Kampanye & Kalender" },
    title: { en: "Tabata Squad Sweet Nana: 2027 Full Campaign", id: "Tabata Squad Sweet Nana: Kampanye Lengkap 2027" },
    description: {
      en: "Multi-touchpoint fitness campaign covering a 14-page spiral wall calendar (2027), full spread catalog, 300x100 cm outdoor banner, and 60x160 cm standing banner.",
      id: "Kampanye visual komunitas olahraga Tabata Squad Sweet Nana mencakup kalender dinding spiral 14 halaman 2027, katalog penuh, spanduk 300x100 cm, dan standing banner 60x160 cm.",
    },
    tags: ["14-Page Calendar", "3x1m Banner", "Standing Banner", "300 DPI"],
    slides: [
      { src: "assets/images/tabata-calendar-wall.webp", label: { en: "Wall Calendar Mockup", id: "Mockup Kalender Dinding" } },
      { src: "assets/images/tabata-calendar-cat.webp", label: { en: "14-Page Catalog", id: "Katalog 14 Halaman" } },
      { src: "assets/images/tabata-spanduk.webp", label: { en: "300x100 cm Banner", id: "Spanduk 300x100 cm" } },
      { src: "assets/images/tabata-standing-banner.webp", label: { en: "60x160 Standing Banner", id: "Standing Banner 60x160" } },
    ],
  },
  {
    id: "calendar-mandau",
    tab: "campaigns",
    serviceKey: "print",
    client: "Mandau Bakery & Cake Shop",
    year: "2026-2027",
    spec: "48x32.5 cm | 14-Page Spiral Calendar",
    cover: "assets/images/mandau-calendar-wall.webp",
    category: { en: "Campaigns & Calendars", id: "Kampanye & Kalender" },
    title: { en: "Mandau Bakery: 2027 14-Page Spiral Calendar", id: "Mandau Bakery: Kalender Spiral 14 Halaman 2027" },
    description: {
      en: "2027 center-spiral wall calendar for Mandau Bakery & Coffee pairing Rolling Durian and seasonal hamper photography with holiday/Hijri grids.",
      id: "Kalender dinding spiral tengah 14 halaman 2027 untuk Mandau Bakery & Coffee (Duri, Bengkalis) menyorot Rolling Durian, minuman, dan hampers musiman.",
    },
    tags: ["14-Page Spiral", "F&B Editorial", "300 DPI Print"],
    slides: [
      { src: "assets/images/mandau-calendar-wall.webp", label: { en: "2027 Wall Mockup", id: "Mockup Dinding 2027" } },
      { src: "assets/images/mandau-calendar-cat.webp", label: { en: "14-Page Catalog", id: "Katalog 14 Halaman" } },
    ],
  },
  {
    id: "calendar-ariya",
    tab: "campaigns",
    serviceKey: "print",
    client: "Ariya Bakery & Cake Shop",
    year: "2026-2027",
    spec: "32x48 & 36x52 cm | 4 Art Directions",
    cover: "assets/images/ariya-calendar-royal.webp",
    category: { en: "Campaigns & Calendars", id: "Kampanye & Kalender" },
    title: { en: "Ariya Bakery: 4 Calendar Art Directions (2027)", id: "Ariya Bakery: Eksplorasi 4 Konsep Kalender 2027" },
    description: {
      en: "Four distinct 4-sheet 2027 calendar directions for Ariya Bakery: Royal Signature, Grand Edition, Pro Curve, and Minimalist Clean.",
      id: "Eksplorasi art direction menyiapkan 4 konsep kalender 3-bulanan 2027 untuk Ariya Bakery: Royal Signature, Grand Edition, Pro Curve, dan Minimalist Clean.",
    },
    tags: ["4 Concepts", "Art Direction", "3-Month Calendar"],
    slides: [
      { src: "assets/images/ariya-calendar-royal.webp", label: { en: "Royal Signature", id: "Konsep 1: Royal Signature" } },
      { src: "assets/images/ariya-calendar-grand.webp", label: { en: "Grand Edition", id: "Konsep 2: Grand Edition" } },
      { src: "assets/images/ariya-calendar-procurve.webp", label: { en: "Pro Curve", id: "Konsep 3: Pro Curve" } },
      { src: "assets/images/ariya-calendar-minimal.webp", label: { en: "Minimalist Clean", id: "Konsep 4: Minimalist Clean" } },
    ],
  },
  {
    id: "editorial-ukk",
    tab: "campaigns",
    serviceKey: "print",
    client: "Museum of History Indonesia (UKK)",
    year: "2024",
    spec: "Event Poster & Catalog | 1080x1350",
    cover: "assets/images/ukk-poster.webp",
    contain: true,
    category: { en: "Editorial & Event", id: "Editorial & Event" },
    title: { en: "Medan Historical Exhibition: Poster & Catalog", id: "Festival Pameran Sejarah Medan: Poster & Katalog" },
    description: {
      en: "Competency examination (UKK) editorial project for the Medan Historical Exhibition Festival blending archival landmark photography with heritage paper textures.",
      id: "Proyek editorial Uji Kompetensi Keahlian (UKK) Festival Pameran Sejarah Medan memadukan kolase museum bersejarah, ornamen batik halus, dan tipografi arsip.",
    },
    tags: ["Event Poster", "Exhibition Catalog", "UKK Multimedia"],
    slides: [
      { src: "assets/images/ukk-poster.webp", label: { en: "Main Event Poster", id: "Poster Utama Event" } },
      { src: "assets/images/ukk-catalog.webp", label: { en: "Catalog Spread", id: "Halaman Katalog" } },
    ],
  },
  {
    id: "campaign-amplop-idul-fitri",
    tab: "campaigns",
    serviceKey: "print",
    client: "Commercial Offset Print Line",
    year: "2026",
    spec: "24-30 Designs | MO 66x42 cm Press Plates",
    cover: "assets/images/amplop-katalog-24-final.webp",
    contain: true,
    category: { en: "Print Production", id: "Produksi Cetak" },
    title: { en: "Eid Al-Fitr 2026: 24-Design Envelope Print Catalog", id: "Amplop Idul Fitri 2026: Katalog 24 Desain Siap Cetak" },
    description: {
      en: "Commercial seasonal Eid envelope collection prepared for offset plate imposition (66x42 cm at 300 DPI), spanning 24 final standard designs, 30 special edition illustrations, and 14 long-format variants.",
      id: "Koleksi komersial amplop Idul Fitri siap cetak offset (plat MO 66x42 cm @ 300 DPI), mencakup 24 desain final standar, 30 edisi spesial ilustrasi, dan 14 varian ukuran panjang.",
    },
    tags: ["24-30 Print Designs", "MO 66x42 cm Plate", "300 DPI Offset"],
    slides: [
      { src: "assets/images/amplop-katalog-24-final.webp", label: { en: "24 Final Revised", id: "Katalog 24 Desain Final" } },
      { src: "assets/images/amplop-katalog-30-spesial.webp", label: { en: "30 Special Edition", id: "Katalog 30 Edisi Spesial" } },
      { src: "assets/images/amplop-katalog-14-panjang.webp", label: { en: "14 Long Format", id: "Katalog 14 Format Panjang" } },
    ],
  },
  {
    id: "campaign-bpu-ppi-malaysia",
    tab: "campaigns",
    serviceKey: "print",
    client: "BPU PPI Malaysia 2026/2027",
    year: "2026",
    spec: "Instagram Carousel & Official Announcement Suite",
    cover: "assets/images/bpu-ppi-cover.webp",
    contain: true,
    category: { en: "Social Media Campaign", id: "Kampanye Media Sosial" },
    title: { en: "BPU PPI Malaysia 2026/2027: Election Media System", id: "BPU PPI Malaysia 2026/2027: Sistem Konten Media Sosial" },
    description: {
      en: "Institutional social media identity for the General Election Commission of PPI Malaysia 2026/2027 covering committee announcements, registration flows, and candidate requirements.",
      id: "Sistem desain konten media sosial resmi untuk Badan Pemilihan Umum PPI Malaysia 2026/2027 mencakup susunan keanggotaan, alur pendaftaran bakal calon, syarat berkas, dan pemberitahuan resmi.",
    },
    tags: ["Instagram Carousel", "Institutional Design", "Typography Grid"],
    slides: [
      { src: "assets/images/bpu-ppi-cover.webp", label: { en: "Committee Structure", id: "Cover Keanggotaan" } },
      { src: "assets/images/bpu-ppi-cara-daftar.webp", label: { en: "Registration Flow", id: "Alur Pendaftaran" } },
      { src: "assets/images/bpu-ppi-syarat.webp", label: { en: "Candidate Requirements", id: "Syarat Bakal Calon" } },
      { src: "assets/images/bpu-ppi-pemberitahuan.webp", label: { en: "Official Notice", id: "Pemberitahuan Resmi" } },
    ],
  },
  {
    id: "branding-arena-ps",
    tab: "branding",
    serviceKey: "branding",
    client: "Arena PlayStation",
    year: "2026",
    spec: "Logo | X-Banner 60x160 cm | PS3 & PS4 Vouchers",
    cover: "assets/images/arena-ps-logo.webp",
    darkBg: true,
    category: { en: "Branding & Print", id: "Branding & Cetak" },
    title: { en: "Arena PlayStation: Brand Identity, Banner & Vouchers", id: "Arena PlayStation: Logo, X-Banner & Voucher Member" },
    description: {
      en: "Launch branding suite for Arena PlayStation including a custom gaming emblem logo, 60x160 cm Grand Opening X-Banner, and double-sided 15x7 cm loyalty vouchers for PS3 and PS4.",
      id: "Paket identitas peluncuran lengkap untuk Arena PlayStation mencakup logo emblem gaming kustom, X-Banner Grand Opening 60x160 cm, serta kartu voucher stempel 15x7 cm untuk PS3 & PS4.",
    },
    tags: ["Logo Identity", "X-Banner 60x160 cm", "15x7 cm Vouchers"],
    slides: [
      { src: "assets/images/arena-ps-logo.webp", label: { en: "Primary Brand Logo", id: "Logo Utama Brand" } },
      { src: "assets/images/arena-ps-xbanner.webp", label: { en: "X-Banner 60x160 cm", id: "X-Banner 60x160 cm" } },
      { src: "assets/images/arena-ps-voucher-ps4-front.webp", label: { en: "PS4 Voucher Front", id: "Voucher PS4 Depan" } },
      { src: "assets/images/arena-ps-voucher-ps4-back.webp", label: { en: "PS4 Voucher Back", id: "Voucher PS4 Belakang" } },
      { src: "assets/images/arena-ps-voucher-ps3-front.webp", label: { en: "PS3 Voucher Front", id: "Voucher PS3 Depan" } },
      { src: "assets/images/arena-ps-voucher-ps3-back.webp", label: { en: "PS3 Voucher Back", id: "Voucher PS3 Belakang" } },
    ],
  },
  {
    id: "branding-rsc",
    tab: "branding",
    serviceKey: "branding",
    client: "Reza Succses Cetak (RSC)",
    year: "2024-2025",
    spec: "Logo | 3 Merch Mockups | 8 IG Feeds",
    cover: "assets/images/rsc-feed-keychain.webp",
    contain: true,
    category: { en: "Branding & Merch", id: "Branding & Merch" },
    title: { en: "Reza Succses Cetak: Brand, Merch & IG System", id: "Reza Succses Cetak: Brand, Merch & Feed IG" },
    description: {
      en: "Visual identity for custom printing service Reza Succses Cetak covering primary logo mark, 3 DTF merch mockups (Tumbler, T-Shirt, Tote Bag), and 8 cohesive Instagram catalog slides.",
      id: "Sistem identitas visual jasa percetakan custom Reza Succses Cetak: logo utama, 3 mockup merch (Tumbler, Kaos, Tas Blacu), dan 8 seri katalog feed Instagram.",
    },
    tags: ["Brand Logo", "3 Merch Mockups", "8 Instagram Feeds"],
    slides: [
      { src: "assets/images/rsc-feed-keychain.webp", label: { en: "Feed: Keychain", id: "Feed: Keychain" } },
      { src: "assets/images/rsc-feed-kalender.webp", label: { en: "Feed: Calendar", id: "Feed: Kalender" } },
      { src: "assets/images/rsc-feed-tasblacu.webp", label: { en: "Feed: Tote Bag", id: "Feed: Tas Blacu" } },
      { src: "assets/images/rsc-feed-gelang.webp", label: { en: "Feed: Bracelet", id: "Feed: Gelang" } },
      { src: "assets/images/rsc-feed-stiker.webp", label: { en: "Feed: A3 Stickers", id: "Feed: Stiker A3" } },
      { src: "assets/images/rsc-feed-baju.webp", label: { en: "Feed: DTF Shirt", id: "Feed: Sablon Baju" } },
      { src: "assets/images/rsc-feed-tumbler.webp", label: { en: "Feed: Tumbler", id: "Feed: Tumbler" } },
      { src: "assets/images/rsc-feed-order.webp", label: { en: "Feed: How to Order", id: "Feed: Cara Order" } },
      { src: "assets/images/rsc-logo.webp", label: { en: "RSC Logo", id: "Logo Utama RSC" } },
      { src: "assets/images/rsc-merch-tumbler.webp", label: { en: "Tumbler Mockup", id: "Mockup Tumbler" } },
      { src: "assets/images/rsc-merch-baju.webp", label: { en: "T-Shirt Mockup", id: "Mockup Kaos" } },
      { src: "assets/images/rsc-merch-tasblacu.webp", label: { en: "Tote Bag Mockup", id: "Mockup Tas Blacu" } },
    ],
  },
  {
    id: "branding-stickers",
    tab: "branding",
    serviceKey: "branding",
    client: "10 SME Bakery Brands",
    year: "2025-2026",
    spec: "Oval 8x3.5 cm | 10 Clients",
    cover: "assets/images/stiker-umkm-collage.webp",
    contain: true,
    category: { en: "Branding & Stickers", id: "Branding & Stiker" },
    title: { en: "Complete 10-Brand SME Bakery Oval Stickers", id: "Koleksi Lengkap 10 Label Stiker Oval UMKM Bakery" },
    description: {
      en: "Complete 10-client bakery oval label series (Saudah, Fahmi, A'Sari, Khalisa, Super, Cahaya Ukui, Nurziya, Barisan, Riantika, and Reyhan Bakery), prepared for sharp die-cut legibility at 8x3.5 cm.",
      id: "Koleksi lengkap 10 desain label stiker oval 8x3.5 cm untuk klien UMKM bakery: Saudah, Fahmi, A'Sari, Khalisa, Super Bakery, Cahaya Ukui, Nurziya, Barisan, Riantika, dan Reyhan Bakery.",
    },
    tags: ["10 SME Clients", "8x3.5 cm Die-Cut", "Print Labels"],
    slides: [
      { src: "assets/images/stiker-umkm-collage.webp", label: { en: "10-Brand Collage", id: "Kolase 10 Brand" } },
      { src: "assets/images/stiker-saudah.webp", label: { en: "01 Saudah", id: "01 Saudah" } },
      { src: "assets/images/stiker-fahmi.webp", label: { en: "02 Fahmi", id: "02 Fahmi" } },
      { src: "assets/images/stiker-asari.webp", label: { en: "03 A'Sari", id: "03 A'Sari" } },
      { src: "assets/images/stiker-khalisa.webp", label: { en: "04 Khalisa", id: "04 Khalisa" } },
      { src: "assets/images/stiker-super.webp", label: { en: "05 Super Bakery", id: "05 Super Bakery" } },
      { src: "assets/images/stiker-cahaya.webp", label: { en: "06 Cahaya", id: "06 Cahaya" } },
      { src: "assets/images/stiker-nurziya.webp", label: { en: "07 Nurziya", id: "07 Nurziya" } },
      { src: "assets/images/stiker-barisan.webp", label: { en: "08 Barisan", id: "08 Barisan" } },
      { src: "assets/images/stiker-riantika.webp", label: { en: "09 Riantika", id: "09 Riantika" } },
      { src: "assets/images/stiker-reyhan.webp", label: { en: "10 Reyhan", id: "10 Reyhan" } },
    ],
  },
  {
    id: "branding-kaitoo",
    tab: "branding",
    serviceKey: "branding",
    client: "Kaitoo Merch",
    year: "2024",
    spec: "Wordmark & Color Variants",
    cover: "assets/images/kaitoo-logo-light.webp",
    contain: true,
    category: { en: "Logo Design", id: "Desain Logo" },
    title: { en: "Kaitoo Merch: Merchandise & Gacha Wordmark", id: "Kaitoo Merch: Identitas Logo Merchandise & Gacha" },
    description: {
      en: "Brand wordmark for Kaitoo Merch combining double 'oo' letters into a stylized infinity ligature, delivered in both light and primary red lockups.",
      id: "Eksplorasi logo wordmark untuk Kaitoo Merch dengan ligatur simbol infinity pada huruf 'oo', tersedia dalam versi terang dan merah primer.",
    },
    tags: ["Wordmark", "Light & Red Lockup", "Brand Identity"],
    slides: [
      { src: "assets/images/kaitoo-logo-light.webp", label: { en: "Light Lockup", id: "Versi Terang" } },
      { src: "assets/images/kaitoo-logo-red.webp", label: { en: "Primary Red Lockup", id: "Versi Merah" } },
    ],
  },
];

// ALL 12 REAL GITHUB SOFTWARE PROJECTS
const SOFTWARE_WORKS = [
  {
    num: "01",
    group: "mobile",
    name: "Kanto",
    role: { en: "Mobile Finance App", id: "Aplikasi Keuangan Mobile" },
    desc: {
      en: "Daily Safe-to-Spend personal finance app for university students with dual ISO-4217 currencies, Drift local storage, Supabase sync, and Gemini API assistance.",
      id: "Aplikasi keuangan harian Safe-to-Spend untuk mahasiswa domestik dan internasional dengan multi-mata uang ISO-4217, Drift lokal, Supabase, dan Gemini API.",
    },
    stack: ["Flutter", "Drift", "Supabase", "Gemini API"],
    url: "https://github.com/syahreza-za/kanto",
  },
  {
    num: "02",
    group: "web",
    name: "OmniSeller Hub",
    role: { en: "Full-Stack ERP & Mobile", id: "ERP Web & Mobile" },
    desc: {
      en: "Omnichannel Web + Android ERP covering multi-marketplace inventory (ID & MY), shelf barcode labels, Bluetooth thermal printing, and P&L analytics.",
      id: "Sistem ERP omnichannel Web & Android untuk toko multi-marketplace Indonesia-Malaysia, barcode rak, printer thermal Bluetooth, dan laporan laba rugi.",
    },
    stack: ["TypeScript", "Expo / Android", "ERP", "Bluetooth Print"],
    url: "https://github.com/syahreza-za/omni-seller-hub",
  },
  {
    num: "03",
    group: "desktop",
    name: "KalaKampus",
    role: { en: "Desktop Productivity App", id: "Aplikasi Jadwal Desktop" },
    desc: {
      en: "Desktop campus timetable planner with two-way Google Calendar OAuth 2.0 sync, local schedule photo scanning (Ollama + OCR), and .ics import/export.",
      id: "Aplikasi desktop manajemen jadwal kuliah dengan sinkronisasi dua arah Google Calendar OAuth 2.0, pembaca foto jadwal lokal (Ollama + OCR), serta impor/ekspor .ics.",
    },
    stack: ["Electron", "React", "TypeScript", "Ollama / OCR"],
    url: "https://github.com/syahreza-za/KalaKampus",
  },
  {
    num: "04",
    group: "mobile",
    name: "Loka Clubhouse",
    role: { en: "Real-Time 2D Isometric App", id: "Ruang Virtual 2D Real-Time" },
    desc: {
      en: "Real-time 60 FPS 2D isometric virtual clubhouse built with React Native Skia, Supabase Presence, and low-bandwidth LiveKit WebRTC voice.",
      id: "Ruang komunitas virtual isometrik 2D real-time 60 FPS menggunakan React Native Skia, Supabase Presence, dan suara LiveKit WebRTC hemat bandwidth.",
    },
    stack: ["React Native Skia", "Supabase", "LiveKit WebRTC", "Monorepo"],
    url: "https://github.com/syahreza-za/loka-clubhouse",
  },
  {
    num: "05",
    group: "mobile",
    name: "PiketGuard",
    role: { en: "Anti-Skip Duty Alarm App", id: "Aplikasi Alarm Piket" },
    desc: {
      en: "Cross-platform Flutter duty alarm app with native alarms, live camera verification proof, rotating QR checks, and streak tracking.",
      id: "Aplikasi alarm dan notifikasi piket anti-skip berbasis Flutter dengan checklist, foto bukti kamera langsung, QR dinamis berkala, dan pelacakan streak.",
    },
    stack: ["Flutter", "AlarmManager", "QR Verify", "Camera"],
    url: "https://github.com/syahreza-za/PiketGuard",
  },
  {
    num: "06",
    group: "mobile",
    name: "Reminds Tagihan Qu",
    role: { en: "Offline-First Billing App", id: "Aplikasi Tagihan Android" },
    desc: {
      en: "Offline-first Android billing and cashflow manager built with Kotlin Jetpack Compose, Room, and Firebase featuring receipt scanning and PDF/PNG invoices.",
      id: "Aplikasi Android pengelola tagihan & kas offline-first (Kotlin Jetpack Compose + Room + Firebase) dengan pindai nota dan kuitansi PDF/PNG.",
    },
    stack: ["Kotlin", "Jetpack Compose", "Room", "Firebase"],
    url: "https://github.com/syahreza-za/Reminds-Tagihan-Qu",
  },
  {
    num: "07",
    group: "mobile",
    name: "TemanHari",
    role: { en: "Companion & Reminders", id: "Companion & Pengingat" },
    desc: {
      en: "Flutter + Node.js TypeScript companion featuring Gemini SSE streaming, lockscreen task reminders, and two-way Google Calendar & Outlook sync.",
      id: "Aplikasi Flutter + Backend Node.js TypeScript dengan teman ngobrol Gemini streaming, pengingat layar mati, dan sinkronisasi Google Calendar serta Outlook.",
    },
    stack: ["Flutter", "Node.js TS", "Gemini API", "Outlook & GCal"],
    url: "https://github.com/syahreza-za/TemanHari",
  },
  {
    num: "08",
    group: "web",
    name: "ZONA",
    role: { en: "Cross-Platform Social App", id: "Aplikasi Sosial Lintas Platform" },
    desc: {
      en: "Cross-platform social hangout and circle messenger (Web/PWA, desktop, mobile) combining instant chat, voice lounges, and privacy-first live maps.",
      id: "Aplikasi hangout lintas platform (Web/PWA, macOS, Windows, iOS, Android) memadukan chat cepat, Circle & Voice Lounge, serta peta sosial.",
    },
    stack: ["TypeScript", "pnpm Monorepo", "Voice Lounge", "Cross-Platform"],
    url: "https://github.com/syahreza-za/zona-app",
  },
  {
    num: "09",
    group: "desktop",
    name: "SolaraNotch",
    role: { en: "Native Windows Utility", id: "Utilitas Windows Native" },
    desc: {
      en: "Lightweight Windows Dynamic Island / Notch utility engineered natively with C#, WPF (.NET 8), and Win32/WinRT interop.",
      id: "Utilitas Dynamic Island / Notch ringan untuk Windows yang dibangun native dengan C#, WPF (.NET 8), dan integrasi Win32/WinRT.",
    },
    stack: ["C#", "WPF (.NET 8)", "Win32 / WinRT"],
    url: "https://github.com/syahreza-za/SolaraNotch",
  },
  {
    num: "10",
    group: "game-ai",
    name: "Project Neo-Veil",
    role: { en: "3D Action-RPG Prototype", id: "Prototipe Game 3D" },
    desc: {
      en: "Indie 3D urban supernatural Action-RPG prototype built in Unity 6 LTS (URP Forward+) with responsive combat and Cinemachine 3.",
      id: "Prototipe game 3D Urban Supernatural Action-RPG di Unity 6 LTS (URP Forward+) dengan sistem pertarungan responsif dan Cinemachine 3.",
    },
    stack: ["Unity 6 LTS", "C#", "URP Forward+", "Cinemachine 3"],
    url: "https://github.com/syahreza-za/Project-Neo-Veil",
  },
  {
    num: "11",
    group: "web",
    name: "Lempar Aja",
    role: { en: "Universal Capture Hub", id: "Hub Catatan & Pengingat" },
    desc: {
      en: "Quick-capture assistant: drop text, screenshots, PDFs, or voice notes and organize them automatically into structured schedules and reminders.",
      id: "Universal Capture Hub: kirim teks, screenshot, PDF, atau rekaman suara untuk langsung dirapikan menjadi jadwal terstruktur dan pengingat.",
    },
    stack: ["TypeScript", "OCR / Audio", "Scheduling", "Reminders"],
    url: "https://github.com/syahreza-za/lempar-aja",
  },
  {
    num: "12",
    group: "game-ai",
    name: "J.A.R.V.I.S Desktop",
    role: { en: "Offline Voice Assistant", id: "Asisten Suara Desktop Offline" },
    desc: {
      en: "100% offline voice-controlled desktop assistant for Windows 10/11 with Indonesian-English support, local orchestration, and execution safety guardrails.",
      id: "Asisten desktop berbasis suara 100% offline untuk Windows 10/11 dengan dukungan Bahasa Indonesia-Inggris, orkestrasi lokal, dan safety guardrails.",
    },
    stack: ["Python", "Offline Voice", "Windows Automation", "Guardrails"],
    url: "https://github.com/syahreza-za/jarvis-desktop",
  },
];

// ALL 8 REAL CERTIFICATES
const CERTIFICATES = [
  {
    id: "cert-ukk-multimedia",
    group: "multimedia",
    issuer: "SMK Swasta Multi Karya & PT. Medan Digital Kreatif",
    date: { en: "July 01, 2024", id: "1 Juli 2024" },
    code: "490/SMK-MK/EKS-UKK/VII/2024",
    cover: "assets/images/cert-ukk-multimedia.webp",
    category: { en: "Multimedia & Design", id: "Multimedia & Desain" },
    title: {
      en: "Vocational Competency Assessment Certificate (UKK): Multimedia",
      id: "Sertifikat Uji Kompetensi Keahlian (UKK): Multimedia",
    },
    description: {
      en: "Official Vocational Competency Assessment Certificate (UKK) certifying Syahreza Muharman (NISN: 0063556593) as COMPETENT in Multimedia with external industry assessor PT. Medan Digital Kreatif.",
      id: "Sertifikat Uji Kompetensi Keahlian Multimedia berpredikat Kompeten (NISN 0063556593) bersama penguji eksternal PT. Medan Digital Kreatif untuk proyek Festival Sejarah Medan.",
    },
    tags: ["Multimedia Competency", "Promotional Campaign", "Poster Design", "Photography"],
    slides: [{ src: "assets/images/cert-ukk-multimedia.webp", label: { en: "UKK Certificate Scan", id: "Pindaian Sertifikat UKK" } }],
  },
  {
    id: "cert-pkl-upper",
    group: "industry",
    issuer: "CV. Akselerasi Upper Digital & SMK Multi Karya",
    date: { en: "January 06, 2023", id: "6 Januari 2023" },
    code: "013/SPKL-UDA/II/2023",
    cover: "assets/images/cert-pkl-upper-digital.webp",
    category: { en: "Industry & Internship", id: "Industri & Magang" },
    title: {
      en: "Professional Internship Certificate (PKL): Graphic Design & Media",
      id: "Sertifikat Magang Industri (PKL): Graphic Design & Media",
    },
    description: {
      en: "Official Internship Certificate from CV. Akselerasi Upper Digital certifying completion of an industry internship program in graphic design, social media management, and visual content production.",
      id: "Sertifikat resmi Praktik Kerja Lapangan dari CV. Akselerasi Upper Digital atas penyelesaian magang desain grafis, manajemen media sosial, dan produksi konten visual.",
    },
    tags: ["Graphic Design", "Social Media Management", "Video Production", "Visual Branding"],
    slides: [{ src: "assets/images/cert-pkl-upper-digital.webp", label: { en: "PKL Certificate Scan", id: "Pindaian Sertifikat PKL" } }],
  },
  {
    id: "cert-openeuler",
    group: "systems",
    issuer: "Huawei ICT Academy",
    date: { en: "June 22, 2026", id: "22 Juni 2026" },
    code: "EBG20260622000002",
    cover: "assets/images/cert-hcia-openeuler.webp",
    category: { en: "Operating Systems", id: "Sistem Operasi" },
    title: { en: "HCIA-openEuler V1.0 Course", id: "HCIA-openEuler V1.0 Course" },
    description: {
      en: "Official Huawei Certified ICT Associate (HCIA) openEuler course completion certificate validating core competencies in enterprise Linux CLI administration and system management.",
      id: "Sertifikat kelulusan resmi Huawei ICT Academy untuk HCIA-openEuler V1.0 mencakup administrasi Linux enterprise, manajemen layanan, dan arsitektur sistem operasi.",
    },
    tags: ["openEuler OS", "Linux Administration", "Shell Scripting", "Huawei ICT"],
    slides: [{ src: "assets/images/cert-hcia-openeuler.webp", label: { en: "Official Certificate", id: "Sertifikat Resmi" } }],
  },
  {
    id: "cert-opengauss",
    group: "database",
    issuer: "Huawei ICT Academy",
    date: { en: "June 22, 2026", id: "22 Juni 2026" },
    code: "20260622000198",
    cover: "assets/images/cert-hcia-opengauss.webp",
    category: { en: "Database", id: "Basis Data" },
    title: { en: "HCIA-openGauss V1.0 Course", id: "HCIA-openGauss V1.0 Course" },
    description: {
      en: "Official Huawei Certified ICT Associate (HCIA) openGauss course completion certificate validating relational database architecture, SQL queries, and security administration.",
      id: "Sertifikat kelulusan resmi Huawei ICT Academy untuk HCIA-openGauss V1.0 mencakup arsitektur basis data relasional, SQL, dan administrasi keamanan database.",
    },
    tags: ["openGauss Database", "SQL", "Database Administration", "Huawei ICT"],
    slides: [{ src: "assets/images/cert-hcia-opengauss.webp", label: { en: "Official Certificate", id: "Sertifikat Resmi" } }],
  },
  {
    id: "cert-gdg-uiux",
    group: "mobile-uiux",
    issuer: "Google Developer Groups (GDG) on Campus MMU",
    date: { en: "June 06, 2026", id: "6 Juni 2026" },
    code: "MMU-UIUX-2026",
    cover: "assets/images/cert-gdg-uiux.webp",
    category: { en: "UI/UX & Mobile", id: "UI/UX & Mobile" },
    title: { en: "UI/UX Workshop: Certificate of Appreciation", id: "UI/UX Workshop: Multimedia University" },
    description: {
      en: "Certificate of Appreciation awarded by Google Developer Groups (GDG) on Campus Multimedia University (Faculty of Computing and Informatics) for the UI/UX Design Workshop.",
      id: "Certificate of Appreciation dari Google Developer Groups on Campus MMU (Faculty of Computing and Informatics) atas partisipasi aktif pada UI/UX Workshop.",
    },
    tags: ["UI/UX Design", "Figma", "Prototyping", "GDG MMU"],
    slides: [{ src: "assets/images/cert-gdg-uiux.webp", label: { en: "UI/UX Certificate", id: "Sertifikat UI/UX" } }],
  },
  {
    id: "cert-gdg-android",
    group: "mobile-uiux",
    issuer: "Google Developer Groups (GDG) on Campus MMU",
    date: { en: "May 16, 2026", id: "16 Mei 2026" },
    code: "GDSC-MMU-ASW-2026",
    cover: "assets/images/cert-gdg-android.webp",
    category: { en: "UI/UX & Mobile", id: "UI/UX & Mobile" },
    title: { en: "Android Studio Workshop: Certificate of Participation", id: "Android Studio Workshop: Multimedia University" },
    description: {
      en: "Certificate of participation in the Android Studio Workshop hosted by Google Developer Groups (GDG) on Campus Multimedia University with the Faculty of Computing and Informatics.",
      id: "Certificate of Participation dari Google Developer Groups on Campus MMU atas partisipasi aktif pada Android Studio Workshop.",
    },
    tags: ["Android Studio", "Mobile App Dev", "Kotlin", "GDG MMU"],
    slides: [{ src: "assets/images/cert-gdg-android.webp", label: { en: "Android Certificate", id: "Sertifikat Android" } }],
  },
  {
    id: "cert-robotics-links",
    group: "robotics",
    issuer: "Technology Business Innovation & Incubation Institute, USU",
    date: { en: "November 27, 2019", id: "27 November 2019" },
    code: "LINKS-DAYS-USU-2019",
    cover: "assets/images/cert-robotics-links-2019.webp",
    category: { en: "Robotics & Tech", id: "Robotika & Teknologi" },
    title: { en: "Robotics Competition Achievement: LINKS DAYS 2019", id: "Kompetisi Robotika: LINKS DAYS 2019 USU" },
    description: {
      en: "Certificate of Recognition awarded by Universitas Sumatera Utara (USU) for participating as a Robotic Competition Contender during LINKS DAYS 2019.",
      id: "Sertifikat penghargaan peserta Robotic Competition pada rangkaian LINKS DAYS 2019 oleh Lembaga Inovasi & Inkubasi Bisnis Teknologi USU.",
    },
    tags: ["Robotics Competition", "Problem Solving", "Hardware Logic", "USU"],
    slides: [{ src: "assets/images/cert-robotics-links-2019.webp", label: { en: "LINKS DAYS 2019 Scan", id: "Sertifikat LINKS DAYS 2019" } }],
  },
  {
    id: "cert-robotics-inotek",
    group: "robotics",
    issuer: "CIKAL Universitas Sumatera Utara (USU)",
    date: { en: "November 17, 2018", id: "17 November 2018" },
    code: "INOTEK-USU-CIKAL-2018",
    cover: "assets/images/cert-robotics-inotek-2018.webp",
    category: { en: "Robotics & Tech", id: "Robotika & Teknologi" },
    title: { en: "Robotics Competition Achievement: INOTEK CIKAL 2018", id: "Kompetisi Robotika: INOTEK CIKAL USU 2018" },
    description: {
      en: "Certificate of Recognition awarded for active participation as a Robotic Competition Contender at INOTEK CIKAL Universitas Sumatera Utara 2018.",
      id: "Sertifikat penghargaan kompetisi robotika pada ajang Inovasi Teknologi (INOTEK) CIKAL Universitas Sumatera Utara 2018.",
    },
    tags: ["Robotics Competition", "STEM & Innovation", "Engineering Basics", "CIKAL USU"],
    slides: [{ src: "assets/images/cert-robotics-inotek-2018.webp", label: { en: "INOTEK 2018 Scan", id: "Sertifikat INOTEK 2018" } }],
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
      <button type="button" class="cert-spotlight-img-btn" data-open-modal="${spotlightItem.id}" aria-label="${escapeHtml(spotlightItem.title[currentLang])}">
        <img src="${spotlightItem.cover}" alt="${escapeHtml(spotlightItem.title[currentLang])}" width="800" height="600" loading="lazy" decoding="async" />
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
          <div class="cert-row-main">
            <div>
              <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
              <h3 class="cert-name">${escapeHtml(cert.title[currentLang])}</h3>
              <p class="cert-date-code">${escapeHtml(cert.date[currentLang])} | ID: ${escapeHtml(cert.code)}</p>
            </div>
          </div>
          <div class="cert-row-actions">
            <button type="button" class="subtle-btn" data-select-cert="${cert.id}">${escapeHtml(t("cert_select_btn"))}</button>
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
          <div class="gallery-media${mediaMod}">
            <img src="${item.cover}" alt="${escapeHtml(item.title[currentLang])}" width="800" height="600" loading="lazy" decoding="async" />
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
  if (isVisual) {
    const idx = VISUAL_WORKS.findIndex((w) => w.id === item.id) + 1;
    lightboxCounter.textContent =
      currentLang === "id"
        ? `Karya ${idx}/${VISUAL_WORKS.length} | Slide ${activeSlideIndex + 1}/${item.slides.length}`
        : `Work ${idx}/${VISUAL_WORKS.length} | Slide ${activeSlideIndex + 1}/${item.slides.length}`;
  } else {
    const idx = CERTIFICATES.findIndex((c) => c.id === item.id) + 1;
    lightboxCounter.textContent =
      currentLang === "id"
        ? `Sertifikat ${idx}/${CERTIFICATES.length}`
        : `Certificate ${idx}/${CERTIFICATES.length}`;
  }

  const hasMultiple = item.slides.length > 1;
  lightboxPrev.style.display = hasMultiple ? "inline-flex" : "none";
  lightboxNext.style.display = hasMultiple ? "inline-flex" : "none";

  lightboxSlides.innerHTML = item.slides
    .map(
      (s, i) => `
      <button type="button" class="slide-pill ${i === activeSlideIndex ? "is-active" : ""}" data-slide-idx="${i}">
        ${escapeHtml(s.label[currentLang])}
      </button>
    `
    )
    .join("");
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

lightboxPrev.addEventListener("click", () => setSlide(activeSlideIndex - 1));
lightboxNext.addEventListener("click", () => setSlide(activeSlideIndex + 1));
lightboxClose.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (lightbox.open) {
    if (e.key === "ArrowLeft") setSlide(activeSlideIndex - 1);
    if (e.key === "ArrowRight") setSlide(activeSlideIndex + 1);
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

renderAll();
