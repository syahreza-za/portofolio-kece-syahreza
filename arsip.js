/* ==========================================================================
   syahreza.com | Full Visual Archive Controller (/arsip)
   Expands all 28 Visual Works + 8 Certificates into 105 Watermarked Plates
   ========================================================================== */

const ARCHIVE_I18N = {
  id: {
    skip_to_content: "Loncat ke konten utama",
    nav_back_home: "Beranda",
    nav_selected: "Karya Pilihan",
    nav_archive: "Arsip Lengkap",
    nav_apps: "Aplikasi",
    nav_contact: "Kontak",
    back_home_btn: "← Beranda",
    archive_eyebrow: "ARSIP VISUAL TERVERIFIKASI",
    archive_title: "Semua Karya & Dieline dalam Satu Ruang",
    archive_lead:
      "Jelajahi seluruh tampilan individual dari 28 proyek visual dan 8 sertifikat resmi: mulai dari mockup kemasan 3D, pola garis pond cetak datar, koleksi 10 stiker UMKM, kampanye kalender 2027, hingga katalog amplop offset.",
    archive_stat_label: "Tampilan Ber-Watermark",
    protection_note:
      "Seluruh gambar di arsip ini beresolusi pratinjau web dan memiliki watermark permanen syahreza.com. File cetak bersih 300 DPI hanya diserahkan kepada klien resmi.",
    archive_search_label: "Cari di arsip lengkap",
    archive_search_placeholder: "Cari nama klien, ukuran kotak, dieline, stiker...",
    footer_rights: "Seluruh hak cipta dilindungi.",
    archive_contact_cta: "Diskusikan Proyek →",
    lightbox_loading: "Memuat gambar...",
    lightbox_error_text: "Gambar tidak dapat dimuat saat ini.",
    lightbox_retry: "Muat Ulang Gambar",
    modal_overview: "RINGKASAN & KONSEP",
    modal_specs: "SPESIFIKASI & PERANGKAT",
    modal_discuss: "Diskusikan Proyek Serupa →",
    empty_title: "Tampilan tidak ditemukan",
    empty_desc: (q) => `Tidak ada karya yang cocok dengan "${q}" pada kategori ini.`,
    reset_btn: "Reset Filter & Pencarian",
    showing: (n, total) => `Menampilkan ${n} dari ${total} tampilan ber-watermark`,
    protect_msg: "Pratinjau dilindungi watermark permanen syahreza.com.",
    year_label: "Tahun / Tanggal",
  },
  en: {
    skip_to_content: "Skip to main content",
    nav_back_home: "Home",
    nav_selected: "Selected Work",
    nav_archive: "Full Archive",
    nav_apps: "Apps",
    nav_contact: "Contact",
    back_home_btn: "← Home",
    archive_eyebrow: "VERIFIED VISUAL ARCHIVE",
    archive_title: "Every Artwork & Print Dieline in One Space",
    archive_lead:
      "Browse every individual plate from 28 visual projects and 8 official certificates: 3D packaging mockups, flat cut-and-crease dielines, 10 SME bakery stickers, 2027 calendar campaigns, and offset envelope catalogs.",
    archive_stat_label: "Watermarked Plates",
    protection_note:
      "All preview images here are web-resolution and carry a permanent syahreza.com watermark. Clean 300 DPI print files are delivered exclusively to official clients.",
    archive_search_label: "Search full archive",
    archive_search_placeholder: "Search client, box size, dieline, sticker...",
    footer_rights: "All rights reserved.",
    archive_contact_cta: "Discuss a Project →",
    lightbox_loading: "Loading image...",
    lightbox_error_text: "Unable to load this image right now.",
    lightbox_retry: "Reload Image",
    modal_overview: "OVERVIEW & CONCEPT",
    modal_specs: "SPECIFICATIONS & TOOLS",
    modal_discuss: "Discuss Similar Project →",
    empty_title: "No matching plates found",
    empty_desc: (q) => `Nothing matched "${q}" in this category.`,
    reset_btn: "Reset Filter & Search",
    showing: (n, total) => `Showing ${n} of ${total} watermarked plates`,
    protect_msg: "Preview protected by permanent syahreza.com watermark.",
    year_label: "Year / Date",
  },
};

function classifySlide(work, slide) {
  if (slide.src.includes("dieline-")) return "dieline";
  if (work.tab === "packaging") return "packaging3d";
  if (work.tab === "campaigns") return "campaigns";
  return "branding";
}

function buildArchivePlates() {
  const plates = [];
  VISUAL_WORKS.forEach((work) => {
    work.slides.forEach((slide, idx) => {
      const isDark = work.darkBg || slide.src.includes("arena-ps-logo");
      const isContain =
        work.contain ||
        slide.src.includes("dieline-") ||
        slide.src.includes("stiker-") ||
        slide.src.includes("rsc-") ||
        slide.src.includes("kaitoo-") ||
        slide.src.includes("bpu-") ||
        slide.src.includes("amplop-") ||
        slide.src.includes("ukk-");
      plates.push({
        id: `${work.id}-s${idx + 1}`,
        group: classifySlide(work, slide),
        src: slide.src,
        darkBg: isDark,
        contain: isContain,
        slideLabel: slide.label,
        projectTitle: work.title,
        category: work.category,
        client: work.client,
        year: work.year,
        spec: work.spec,
        description: work.description,
        tags: work.tags,
      });
    });
  });

  CERTIFICATES.forEach((cert) => {
    plates.push({
      id: cert.id,
      group: "certificates",
      src: cert.cover,
      darkBg: false,
      contain: true,
      slideLabel: cert.slides[0].label,
      projectTitle: cert.title,
      category: cert.category,
      client: cert.issuer,
      year: cert.date,
      spec: `ID: ${cert.code}`,
      description: cert.description,
      tags: cert.tags,
    });
  });

  return plates;
}

const ARCHIVE_PLATES = buildArchivePlates();

function countPlateGroup(key) {
  return key === "all" ? ARCHIVE_PLATES.length : ARCHIVE_PLATES.filter((p) => p.group === key).length;
}

const ARCHIVE_TABS = [
  { key: "all", id: "Semua", en: "All", count: countPlateGroup("all") },
  { key: "packaging3d", id: "Mockup Kemasan 3D", en: "3D Packaging", count: countPlateGroup("packaging3d") },
  { key: "dieline", id: "Dieline Cetak", en: "Print Dielines", count: countPlateGroup("dieline") },
  { key: "campaigns", id: "Kampanye & Kalender", en: "Campaigns & Calendars", count: countPlateGroup("campaigns") },
  { key: "branding", id: "Branding, Merch & Stiker", en: "Branding & Stickers", count: countPlateGroup("branding") },
  { key: "certificates", id: "Sertifikat Resmi", en: "Certificates", count: countPlateGroup("certificates") },
];

let lang = "id";
let activeGroup = "all";
let searchQuery = "";
let filteredPlates = [...ARCHIVE_PLATES];
let activeModalIdx = -1;
let lastTrigger = null;
let toastTimer = null;

const langToggle = document.getElementById("lang-toggle");
const archiveTotalNum = document.getElementById("archive-total-num");
const archiveFilterBar = document.getElementById("archive-filter-bar");
const archiveSearch = document.getElementById("archive-search");
const archiveCount = document.getElementById("archive-count");
const archiveGrid = document.getElementById("archive-grid");
const protectToast = document.getElementById("protect-toast");

const lightbox = document.getElementById("archive-lightbox");
const alCounter = document.getElementById("al-counter");
const alClose = document.getElementById("al-close");
const alLoader = document.getElementById("al-loader");
const alError = document.getElementById("al-error");
const alRetry = document.getElementById("al-retry");
const alImg = document.getElementById("al-img");
const alPrev = document.getElementById("al-prev");
const alNext = document.getElementById("al-next");
const alCat = document.getElementById("al-cat");
const alTitle = document.getElementById("al-title");
const alSubtitle = document.getElementById("al-subtitle");
const alDesc = document.getElementById("al-desc");
const alTags = document.getElementById("al-tags");
const alYear = document.getElementById("al-year");

function t(key) {
  return ARCHIVE_I18N[lang][key];
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showProtectNotice() {
  protectToast.textContent = t("protect_msg");
  protectToast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    protectToast.hidden = true;
  }, 2400);
}

function applyTranslations() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = ARCHIVE_I18N[lang][el.getAttribute("data-i18n")];
    if (typeof val === "string") el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const val = ARCHIVE_I18N[lang][el.getAttribute("data-i18n-placeholder")];
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });
  langToggle.querySelectorAll("span").forEach((s) => {
    s.classList.toggle("is-active", s.dataset.lang === lang);
  });
  archiveTotalNum.textContent = String(ARCHIVE_PLATES.length);
}

function renderFilters() {
  archiveFilterBar.innerHTML = ARCHIVE_TABS.map((tab) => {
    const active = tab.key === activeGroup;
    return `
      <button type="button" class="filter-tab ${active ? "is-active" : ""}" data-archive-tab="${tab.key}" role="tab" aria-selected="${String(active)}">
        <span>${escapeHtml(tab[lang])}</span>
        <span class="tab-count">${tab.count}</span>
      </button>
    `;
  }).join("");
}

function renderGrid() {
  const q = searchQuery.trim().toLowerCase();
  filteredPlates = ARCHIVE_PLATES.filter((p) => {
    if (activeGroup !== "all" && p.group !== activeGroup) return false;
    if (!q) return true;
    const hay = [
      p.client,
      p.spec,
      p.projectTitle[lang],
      p.slideLabel[lang],
      p.category[lang],
      p.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  archiveCount.textContent = ARCHIVE_I18N[lang].showing(filteredPlates.length, ARCHIVE_PLATES.length);

  if (filteredPlates.length === 0) {
    archiveGrid.innerHTML = `
      <div class="empty-state" role="status">
        <h3>${escapeHtml(t("empty_title"))}</h3>
        <p>${ARCHIVE_I18N[lang].empty_desc(escapeHtml(searchQuery.trim()))}</p>
        <button type="button" class="cream-btn cream-btn--sm" id="archive-reset-btn">${escapeHtml(t("reset_btn"))}</button>
      </div>
    `;
    return;
  }

  archiveGrid.innerHTML = filteredPlates
    .map((plate, i) => {
      const mediaMod = plate.darkBg ? " gallery-media--dark" : plate.contain ? " gallery-media--contain" : "";
      return `
        <button type="button" class="gallery-card archive-card" data-plate-idx="${i}">
          <div class="gallery-media protected-media${mediaMod}">
            <img src="${plate.src}" alt="${escapeHtml(plate.projectTitle[lang])} - ${escapeHtml(plate.slideLabel[lang])}" width="800" height="600" loading="lazy" decoding="async" draggable="false" />
          </div>
          <div class="gallery-body">
            <div class="gallery-meta">
              <span class="gallery-cat">${escapeHtml(plate.category[lang])}</span>
              <span class="gallery-views">${escapeHtml(plate.slideLabel[lang])}</span>
            </div>
            <h2 class="gallery-title">${escapeHtml(plate.projectTitle[lang])}</h2>
            <p class="gallery-spec">${escapeHtml(plate.client)} | ${escapeHtml(plate.spec)}</p>
          </div>
        </button>
      `;
    })
    .join("");
}

function loadLightboxImg(src, alt) {
  alError.hidden = true;
  alLoader.hidden = false;
  alImg.style.visibility = "hidden";
  alImg.alt = alt;
  alImg.src = src;
  if (alImg.complete && alImg.naturalWidth > 0) {
    alLoader.hidden = true;
    alImg.style.visibility = "visible";
  }
}

alImg.addEventListener("load", () => {
  alLoader.hidden = true;
  alError.hidden = true;
  alImg.style.visibility = "visible";
});

alImg.addEventListener("error", () => {
  alLoader.hidden = true;
  alImg.style.visibility = "hidden";
  alError.hidden = false;
});

function renderLightbox() {
  const plate = filteredPlates[activeModalIdx];
  if (!plate) return;
  alCounter.textContent = `${activeModalIdx + 1} / ${filteredPlates.length}`;
  alCat.textContent = plate.category[lang];
  alTitle.textContent = plate.projectTitle[lang];
  alSubtitle.textContent = `${plate.slideLabel[lang]} | ${plate.client}`;
  alDesc.textContent = plate.description[lang];
  alTags.innerHTML = plate.tags.map((tag) => `<span class="mini-chip">${escapeHtml(tag)}</span>`).join("");
  const yr = typeof plate.year === "string" ? plate.year : plate.year[lang];
  alYear.textContent = `${t("year_label")}: ${yr}`;

  const hasMulti = filteredPlates.length > 1;
  alPrev.style.display = hasMulti ? "inline-flex" : "none";
  alNext.style.display = hasMulti ? "inline-flex" : "none";

  loadLightboxImg(plate.src, `${plate.projectTitle[lang]} - ${plate.slideLabel[lang]}`);
}

function openLightbox(idx, trigger) {
  if (idx < 0 || idx >= filteredPlates.length) return;
  lastTrigger = trigger || document.activeElement;
  activeModalIdx = idx;
  renderLightbox();
  if (!lightbox.open) lightbox.showModal();
  alClose.focus();
}

function closeLightbox() {
  if (lightbox.open) lightbox.close();
}

function stepLightbox(delta) {
  if (filteredPlates.length <= 1) return;
  activeModalIdx = (activeModalIdx + delta + filteredPlates.length) % filteredPlates.length;
  renderLightbox();
}

lightbox.addEventListener("close", () => {
  activeModalIdx = -1;
  if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
});

alClose.addEventListener("click", closeLightbox);
alPrev.addEventListener("click", () => stepLightbox(-1));
alNext.addEventListener("click", () => stepLightbox(1));
alRetry.addEventListener("click", () => {
  const plate = filteredPlates[activeModalIdx];
  if (!plate) return;
  loadLightboxImg(`${plate.src}?retry=${Date.now()}`, plate.projectTitle[lang]);
});

document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest("[data-archive-tab]");
  if (tabBtn) {
    activeGroup = tabBtn.getAttribute("data-archive-tab");
    renderFilters();
    renderGrid();
    return;
  }

  const card = e.target.closest("[data-plate-idx]");
  if (card) {
    openLightbox(Number(card.getAttribute("data-plate-idx")), card);
    return;
  }

  if (e.target.closest("#archive-reset-btn")) {
    activeGroup = "all";
    searchQuery = "";
    archiveSearch.value = "";
    renderFilters();
    renderGrid();
    archiveSearch.focus();
    return;
  }

  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.open) return;
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

// Anti-copy friction only on protected artwork media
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

langToggle.addEventListener("click", () => {
  lang = lang === "id" ? "en" : "id";
  applyTranslations();
  renderFilters();
  renderGrid();
  if (lightbox.open && activeModalIdx >= 0) renderLightbox();
});

archiveSearch.addEventListener("input", () => {
  searchQuery = archiveSearch.value;
  renderGrid();
});

applyTranslations();
renderFilters();
renderGrid();
