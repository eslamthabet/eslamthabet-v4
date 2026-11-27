import {
  SITE_CONFIG,
  SELECTED_WORKS,
  BRAND_CAMPAIGNS,
  SERVICES,
  WORKFLOW_STEPS,
  PACKAGES,
  CLIENTS,
  TESTIMONIALS,
  FAQS,
  TECH_ARSENAL
} from "./data.js";
import { I18N } from "./i18n.js";

/* ==========================================================================
   PHOSPHOR SVG ICON SYSTEM (B6 Approved Icon Set — Zero Material Icons)
   ========================================================================== */
const ICONS = {
  sun: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><circle cx="128" cy="128" r="56"/><path d="M128 36V16M62.95 62.95 48.81 48.81M36 128H16M62.95 193.05l-14.14 14.14M128 220v20M193.05 193.05l14.14 14.14M220 128h20M193.05 62.95l14.14-14.14"/></svg>`,
  moon: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M210.69 158.18A96.78 96.78 0 0 1 192 160 96.08 96.08 0 0 1 97.82 45.31 88 88 0 1 0 210.69 158.18Z"/></svg>`,
  play: `<svg viewBox="0 0 256 256" fill="currentColor"><path d="M232.4 114.49 88.32 26.35a16 16 0 0 0-24.32 13.65v176a16 16 0 0 0 24.32 13.65l144.08-88.14a16 16 0 0 0 0-27.02Z"/></svg>`,
  pause: `<svg viewBox="0 0 256 256" fill="currentColor"><path d="M200 32h-32a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h32a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16Zm-112 0H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h32a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16Z"/></svg>`,
  sparkle: `<svg viewBox="0 0 256 256" fill="currentColor"><path d="m208 144-49.72-18.19L140.09 76a8 8 0 0 0-15 0l-18.19 49.72L57.18 144a8 8 0 0 0 0 15l49.72 18.19L125.09 227a8 8 0 0 0 15 0l18.19-49.72L208 159a8 8 0 0 0 0-15Zm-56-88 10.62-26.55L189.17 18.8a4 4 0 0 0 0-7.43l-26.55-10.62L152-25.8"/></svg>`,
  check: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"><path d="M216 72 104 184l-56-56"/></svg>`,
  plus: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round"><path d="M40 128h176M128 40v176"/></svg>`,
  arrowUpRight: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><path d="M64 192 192 64M88 64h104v104"/></svg>`,
  clock: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><circle cx="128" cy="128" r="96"/><path d="M128 72v56h56"/></svg>`,
  star: `<svg viewBox="0 0 256 256" fill="currentColor"><path d="m234.29 114.85-45 38.83L203 211.75a16.4 16.4 0 0 1-24.5 17.82L128 198.49l-50.53 31.08A16.4 16.4 0 0 1 53 211.75l13.76-58.07-45-38.83A16.46 16.46 0 0 1 31.08 86l59-4.76 22.76-55.08a16.36 16.36 0 0 1 30.27 0l22.75 55.08 59 4.76a16.46 16.46 0 0 1 9.43 28.85Z"/></svg>`,
  services: [
    `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="m223.68 66.15-88-48.15a15.88 15.88 0 0 0-15.36 0l-88 48.17a16 16 0 0 0-8.32 14v95.64a16 16 0 0 0 8.32 14l88 48.17a15.88 15.88 0 0 0 15.36 0l88-48.17a16 16 0 0 0 8.32-14V80.18a16 16 0 0 0-8.32-14.03ZM128 128 33.65 76.38M128 128l94.35-51.62M128 128v104"/></svg>`,
    `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><circle cx="128" cy="120" r="40"/><rect x="40" y="40" width="176" height="176" rx="24"/><path d="M72 216a64 64 0 0 1 112 0"/></svg>`,
    `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><rect x="32" y="48" width="192" height="160" rx="16"/><path d="M32 96h192M88 48 64 96M144 48l-24 48M200 48l-24 48"/></svg>`,
    `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M160 16 64 136h64l-16 104 96-120h-64l16-104Z"/></svg>`,
    `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M92.69 216H48a8 8 0 0 1-8-8v-44.69a8 8 0 0 1 2.34-5.65L165.66 34.34a8 8 0 0 1 11.31 0L221.66 79a8 8 0 0 1 0 11.31L98.34 213.66a8 8 0 0 1-5.65 2.34ZM136 64l56 56"/></svg>`,
    `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M80 168V56l128-32v112"/><circle cx="56" cy="168" r="24"/><circle cx="184" cy="136" r="24"/></svg>`
  ]
};

function resolveMediaUrl(itemPath, fallbackUrl) {
  return itemPath || fallbackUrl;
}

const state = {
  lang: localStorage.getItem("eslamtgd_lang") || "ar",
  theme: localStorage.getItem("eslamtgd_theme") || "dark",
  vaultFilter: "all",
  vaultQuery: "",
  clientFilter: "all",
  reelPlaying: true,
  reelIndex: 0,
  activeModalItem: null
};

let reelInterval = null;
let taglineActive = false;
let scrollTicking = false;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "ar" || urlLang === "en") {
    state.lang = urlLang;
  }

  applyTheme(state.theme);
  bindGlobalEvents();
  applyLanguage(state.lang);
  startReelAutoplay();
  initScrollReveals();
  initSectionScrollSpy();
  initTaglineObserver();
  updateScrollProgress();
});

/* ==========================================================================
   THEME & LANGUAGE ENGINE
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("eslamtgd_theme", theme);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "dark" ? "#000000" : "#FFFFFF");
  }
  const iconEl = document.getElementById("theme-icon");
  if (iconEl) {
    iconEl.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
  }
}

function applyLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("eslamtgd_lang", lang);
  const dict = I18N[lang];
  const isAr = lang === "ar";

  document.documentElement.lang = lang;
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.title = dict.metaTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    const active = btn.dataset.langSwitch === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key] !== undefined) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  const portraitImg = document.getElementById("hero-portrait-img");
  if (portraitImg) {
    portraitImg.src = "assets/portrait.jpg";
    portraitImg.onerror = () => {
      portraitImg.onerror = null;
      portraitImg.src = "https://eslamtgd.top/assets/portrait.jpg";
    };
  }

  const afterImg = document.getElementById("compare-after-img");
  const beforeImg = document.getElementById("compare-before-img");
  [afterImg, beforeImg].forEach((img) => {
    if (!img) return;
    img.src = "assets/ad-11.jpg";
    img.onerror = () => {
      img.onerror = null;
      img.src = "https://eslamtgd.top/assets/ad-11.jpg";
    };
  });

  renderDisciplines(dict);
  renderTicker(dict);
  renderTaglineReveal(dict);
  renderTransformationLists(dict);
  renderVault();
  renderCampaignReel();
  renderServices();
  renderClients();
  renderWorkflow();
  renderTechArsenal();
  renderPackages(dict);
  renderTestimonials();
  renderFaqs();
  renderSocials();
  updateDirectWhatsAppLinks(dict);
  updateBriefPreview();
  updateReelPauseA11y();
  updateTaglineProgress();
}

/* ==========================================================================
   RENDERERS
   ========================================================================== */
function renderDisciplines(dict) {
  const wrap = document.getElementById("hero-disciplines");
  if (!wrap) return;
  wrap.innerHTML = dict.heroDisciplines
    .map((d) => `<div class="discipline-chip">${ICONS.sparkle} <span>${d}</span></div>`)
    .join("");
}

function renderTicker(dict) {
  const track = document.getElementById("ticker-track");
  if (!track) return;
  const repeated = [...dict.tickerItems, ...dict.tickerItems, ...dict.tickerItems];
  track.innerHTML = repeated
    .map(
      (txt) =>
        `<span class="ticker-item">${txt} <span class="ticker-star">${ICONS.sparkle}</span></span>`
    )
    .join("");
}

/* B11 Mandatory Word-by-Word Tagline Reveal using Eslam's exact existing copy */
function renderTaglineReveal(dict) {
  const el = document.getElementById("tagline-statement");
  if (!el || !Array.isArray(dict.tickerItems)) return;

  const lines = [dict.tickerItems[0], dict.tickerItems[1], dict.tickerItems[3]].filter(Boolean);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  el.innerHTML = lines
    .map((line) =>
      line
        .trim()
        .split(/\s+/)
        .map(
          (word) =>
            `<span class="tagline-word${reducedMotion ? " is-lit" : ""}">${word}</span>`
        )
        .join(" ")
    )
    .join('<span class="tagline-line-break" aria-hidden="true"></span>');
}

function renderTransformationLists(dict) {
  const beforeList = document.getElementById("before-card-list");
  const afterList = document.getElementById("after-card-list");
  if (beforeList) {
    beforeList.innerHTML = dict.beforeCardList
      .map((i) => `<li>${ICONS.check}<span>${i}</span></li>`)
      .join("");
  }
  if (afterList) {
    afterList.innerHTML = dict.afterCardList
      .map((i) => `<li>${ICONS.check}<span>${i}</span></li>`)
      .join("");
  }
}

function getAllVaultItems() {
  const films = SELECTED_WORKS.map((w) => ({
    ...w,
    sourceType: "film"
  }));
  const ads = BRAND_CAMPAIGNS.map((a, idx) => ({
    id: a.id,
    index: String(idx + 7).padStart(2, "0"),
    category: "ads",
    platform: a.platform,
    platformLabelAr: a.platformLabelAr,
    platformLabelEn: a.platformLabelEn,
    aspect: "vertical",
    duration: "00:35",
    viewsBadgeAr: a.clientAr,
    viewsBadgeEn: a.clientEn,
    image: a.image,
    fallbackUrl: a.fallbackUrl,
    url: a.url,
    youtubeId: null,
    titleAr: a.titleAr,
    titleEn: a.titleEn,
    descAr: a.descAr,
    descEn: a.descEn,
    tagsAr: [a.clientAr, a.marketAr, "إعلان AI"],
    tagsEn: [a.clientEn, a.marketEn, "AI Commercial"],
    sourceType: "ad"
  }));
  return [...films, ...ads];
}

function renderVault() {
  const grid = document.getElementById("vault-grid");
  if (!grid) return;
  const isAr = state.lang === "ar";
  const q = state.vaultQuery.trim().toLowerCase();

  const items = getAllVaultItems().filter((item) => {
    if (state.vaultFilter === "films" && item.category !== "films") return false;
    if (state.vaultFilter === "ads" && item.category !== "ads") return false;
    if (
      ["youtube", "tiktok", "instagram"].includes(state.vaultFilter) &&
      item.platform !== state.vaultFilter
    ) {
      return false;
    }
    if (q) {
      const hay = [
        item.titleAr,
        item.titleEn,
        item.descAr,
        item.descEn,
        ...(item.tagsAr || []),
        ...(item.tagsEn || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  /* B9 Composed Empty State when search/filter matches zero items */
  if (!items.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <p class="title-2">${isAr ? "لا توجد أعمال مطابقة لبحثك الحالي." : "No portfolio pieces match your current filter."}</p>
        <p class="body-6 text-secondary">${isAr ? "جرّب كلمة بحث أخرى أو استعرض كل الأعمال المختارة." : "Try a different keyword or reset the filter to browse all 17 works."}</p>
        <button type="button" class="btn btn-outline btn-sm" id="reset-vault-btn">${isAr ? "إظهار كل الأعمال" : "Reset Filters"}</button>
      </div>
    `;
    document.getElementById("reset-vault-btn")?.addEventListener("click", () => {
      state.vaultFilter = "all";
      state.vaultQuery = "";
      const searchInput = document.getElementById("vault-search-input");
      if (searchInput) searchInput.value = "";
      document.querySelectorAll("[data-vault-filter]").forEach((b) =>
        b.classList.toggle("active", b.dataset.vaultFilter === "all")
      );
      renderVault();
    });
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const imgSrc = resolveMediaUrl(item.image, item.fallbackUrl);
      const title = isAr ? item.titleAr : item.titleEn;
      const desc = isAr ? item.descAr : item.descEn;
      const platform = isAr ? item.platformLabelAr : item.platformLabelEn;
      const badge = isAr ? item.viewsBadgeAr : item.viewsBadgeEn;
      const tags = isAr ? item.tagsAr : item.tagsEn;

      return `
        <article class="work-card" data-aspect="${item.aspect}" data-open-item="${item.id}" tabindex="0" role="button" aria-label="${title}">
          <div class="work-media skeleton-pulse">
            <div class="work-media-blur" style="background-image:url('${imgSrc}')"></div>
            <img class="work-media-img" src="${imgSrc}" alt="${title}" loading="lazy" onload="this.parentElement.classList.remove('skeleton-pulse')" onerror="this.parentElement.classList.remove('skeleton-pulse');this.onerror=null;this.src='${item.fallbackUrl || imgSrc}'" />
            <div class="work-badges-top">
              <span class="platform-pill">${item.index} · ${platform}</span>
              <span class="highlight-pill">${badge}</span>
            </div>
            <div class="work-play-btn" aria-hidden="true">${ICONS.play}</div>
          </div>
          <div class="work-body">
            <div class="work-meta-row">
              <span>${item.youtubeId ? (isAr ? "تشغيل مباشر داخل الموقع" : "In-Site Cinema Stream") : (isAr ? "معاينة سينمائية" : "Cinema Preview")}</span>
              <span>${item.duration}</span>
            </div>
            <h3 class="work-title">${title}</h3>
            <p class="work-desc">${desc}</p>
            <div class="work-tags">
              ${tags.map((t) => `<span class="work-tag">${t}</span>`).join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function getFilteredCampaigns() {
  if (state.clientFilter === "all") return BRAND_CAMPAIGNS;
  return BRAND_CAMPAIGNS.filter((c) => c.clientKey === state.clientFilter);
}

function renderCampaignReel() {
  const track = document.getElementById("campaigns-track");
  if (!track) return;
  const isAr = state.lang === "ar";
  const list = getFilteredCampaigns();

  track.innerHTML = list
    .map((ad, idx) => {
      const imgSrc = resolveMediaUrl(ad.image, ad.fallbackUrl);
      const title = isAr ? ad.titleAr : ad.titleEn;
      const client = isAr ? `${ad.clientAr} · ${ad.marketAr}` : `${ad.clientEn} · ${ad.marketEn}`;
      const desc = isAr ? ad.descAr : ad.descEn;
      const platform = isAr ? ad.platformLabelAr : ad.platformLabelEn;
      const num = String(idx + 1).padStart(2, "0");

      return `
        <article class="campaign-card" data-open-item="${ad.id}" tabindex="0" role="button" aria-label="${title}">
          <div class="campaign-poster skeleton-pulse">
            <img src="${imgSrc}" alt="${title}" loading="lazy" onload="this.parentElement.classList.remove('skeleton-pulse')" onerror="this.parentElement.classList.remove('skeleton-pulse');this.onerror=null;this.src='${ad.fallbackUrl}'" />
            <div class="campaign-top-row">
              <span class="platform-pill">${num} · ${platform}</span>
            </div>
            <div class="campaign-play-single" aria-hidden="true">${ICONS.play}</div>
          </div>
          <div class="campaign-bottom-info">
            <div class="campaign-client">${client}</div>
            <h3 class="campaign-title">${title}</h3>
            <p class="campaign-desc">${desc}</p>
          </div>
        </article>
      `;
    })
    .join("");

  state.reelIndex = 0;
  updateReelCounter(list.length);
}

function updateReelCounter(totalCount) {
  const total = totalCount || getFilteredCampaigns().length || 1;
  const current = Math.min(state.reelIndex + 1, total);
  const counterEl = document.getElementById("reel-counter");
  const fillEl = document.getElementById("reel-progress-fill");
  if (counterEl) {
    counterEl.textContent = `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }
  if (fillEl) {
    const ratio = Math.max(0.12, current / total);
    fillEl.style.transform = `scaleX(${ratio})`;
  }
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  const isAr = state.lang === "ar";

  grid.innerHTML = SERVICES.map((s, idx) => {
    const title = isAr ? s.titleAr : s.titleEn;
    const desc = isAr ? s.descAr : s.descEn;
    const list = isAr ? s.deliverablesAr : s.deliverablesEn;
    const svgIcon = ICONS.services[idx % ICONS.services.length];
    return `
      <article class="service-card">
        <div class="service-top">
          <span class="service-num">${s.num}</span>
          <div class="service-icon" aria-hidden="true">${svgIcon}</div>
        </div>
        <div class="service-code">${s.code}</div>
        <h3 class="service-title">${title}</h3>
        <p class="service-desc">${desc}</p>
        <div class="service-deliverables">
          ${list.map((d) => `<span>${ICONS.check}<span>${d}</span></span>`).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderClients() {
  const grid = document.getElementById("clients-grid");
  if (!grid) return;
  const isAr = state.lang === "ar";
  grid.innerHTML = CLIENTS.map(
    (c) => `
      <div class="client-tile">
        <span class="client-region">${isAr ? c.regionAr : c.regionEn} · ${isAr ? c.countAr : c.countEn}</span>
        <strong class="client-name">${isAr ? c.nameAr : c.nameEn}</strong>
        <span class="client-sector">${isAr ? c.sectorAr : c.sectorEn}</span>
      </div>
    `
  ).join("");
}

function renderWorkflow() {
  const grid = document.getElementById("workflow-grid");
  if (!grid) return;
  const isAr = state.lang === "ar";
  grid.innerHTML = WORKFLOW_STEPS.map(
    (w) => `
      <article class="workflow-step">
        <div class="workflow-top">
          <span class="workflow-num">${w.step}</span>
          <span class="workflow-day">${isAr ? w.durationAr : w.durationEn}</span>
        </div>
        <h3>${isAr ? w.titleAr : w.titleEn}</h3>
        <p>${isAr ? w.descAr : w.descEn}</p>
      </article>
    `
  ).join("");
}

function renderTechArsenal() {
  const wrap = document.getElementById("arsenal-bar");
  if (!wrap) return;
  wrap.innerHTML = TECH_ARSENAL.map(
    (item) => `<span class="arsenal-chip">${ICONS.sparkle} <span>${item}</span></span>`
  ).join("");
}

function renderPackages(dict) {
  const grid = document.getElementById("packages-grid");
  if (!grid) return;
  const isAr = state.lang === "ar";

  grid.innerHTML = PACKAGES.map((p) => {
    const name = isAr ? p.nameAr : p.nameEn;
    const sub = isAr ? p.subtitleAr : p.subtitleEn;
    const badge = isAr ? p.badgeAr : p.badgeEn;
    const turnaround = isAr ? `مدة التنفيذ: ${p.durationAr}` : `Turnaround: ${p.durationEn}`;
    const features = isAr ? p.featuresAr : p.featuresEn;

    return `
      <article class="package-card ${p.featured ? "featured" : ""}">
        <span class="package-badge">${badge}</span>
        <h3 class="package-name">${name}</h3>
        <p class="package-sub">${sub}</p>
        <div class="package-turnaround">${ICONS.clock}<span>${turnaround}</span></div>
        <ul class="package-features">
          ${features.map((f) => `<li>${ICONS.check}<span>${f}</span></li>`).join("")}
        </ul>
        <button type="button" class="btn ${p.featured ? "btn-primary" : "btn-outline"} button-md" data-select-package="${p.id}">
          ${dict.selectPackageBtn}
        </button>
      </article>
    `;
  }).join("");
}

function renderTestimonials() {
  const grid = document.getElementById("testimonials-grid");
  if (!grid) return;
  const isAr = state.lang === "ar";
  const fiveStars = Array(5).fill(ICONS.star).join("");
  grid.innerHTML = TESTIMONIALS.map(
    (t) => `
      <article class="testimonial-card">
        <div>
          <div class="testimonial-stars" aria-label="5 stars">${fiveStars}</div>
          <p class="testimonial-quote">“${isAr ? t.quoteAr : t.quoteEn}”</p>
        </div>
        <div class="testimonial-author">
          <strong>${isAr ? t.authorAr : t.authorEn}</strong>
          <span>${isAr ? t.roleAr : t.roleEn}</span>
        </div>
      </article>
    `
  ).join("");
}

function renderFaqs() {
  const wrap = document.getElementById("faq-list");
  if (!wrap) return;
  const isAr = state.lang === "ar";
  wrap.innerHTML = FAQS.map(
    (f, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${isAr ? f.qAr : f.qEn}</span>
          <span class="faq-icon" aria-hidden="true">${ICONS.plus}</span>
        </button>
        <div class="faq-answer">${isAr ? f.aAr : f.aEn}</div>
      </div>
    `
  ).join("");
}

function renderSocials() {
  const grid = document.getElementById("social-grid");
  if (!grid) return;
  const isAr = state.lang === "ar";
  grid.innerHTML = SITE_CONFIG.socials
    .map(
      (s) => `
      <a class="social-card" href="${s.url}" target="_blank" rel="noopener noreferrer">
        <div class="social-top">
          <span>${isAr ? s.nameAr : s.nameEn}</span>
          <span aria-hidden="true">${ICONS.arrowUpRight}</span>
        </div>
        <div class="social-count">${s.count}</div>
        <div class="social-unit">${isAr ? s.unitAr : s.unitEn} · ${s.handle}</div>
      </a>
    `
    )
    .join("");
}

function updateDirectWhatsAppLinks(dict) {
  const encoded = encodeURIComponent(dict.whatsappDefaultMsg);
  const href = `https://wa.me/${SITE_CONFIG.phone}?text=${encoded}`;
  document.querySelectorAll("[data-direct-wa]").forEach((a) => {
    a.setAttribute("href", href);
  });
}

/* ==========================================================================
   INTERACTIVE BRIEF BUILDER
   ========================================================================== */
function buildBriefText() {
  const isAr = state.lang === "ar";
  const typeSel = document.getElementById("brief-type");
  const countSel = document.getElementById("brief-count");
  const formatSel = document.getElementById("brief-format");
  const dialectSel = document.getElementById("brief-dialect");
  const brandInp = document.getElementById("brief-brand");
  const notesInp = document.getElementById("brief-notes");

  if (!typeSel) return "";

  const typeTxt = typeSel.options[typeSel.selectedIndex]?.text || "";
  const countTxt = countSel.options[countSel.selectedIndex]?.text || "";
  const formatTxt = formatSel.options[formatSel.selectedIndex]?.text || "";
  const dialectTxt = dialectSel.options[dialectSel.selectedIndex]?.text || "";
  const brand = brandInp.value.trim();
  const notes = notesInp.value.trim();

  if (isAr) {
    const lines = [
      "أهلاً يا إسلام، حابب أبدأ مشروع فيديو بالذكاء الاصطناعي بهذه التفاصيل:",
      `• نوع المشروع: ${typeTxt}`,
      `• العدد المطلوب: ${countTxt}`,
      `• المقاسات: ${formatTxt}`,
      `• الصوت / اللهجة: ${dialectTxt}`
    ];
    if (brand) lines.push(`• اسم البراند: ${brand}`);
    if (notes) lines.push(`• فكرة المشروع: ${notes}`);
    return lines.join("\n");
  } else {
    const lines = [
      "Hi Eslam! I'd love to commission an AI video project with the following specs:",
      `• Production Type: ${typeTxt}`,
      `• Volume: ${countTxt}`,
      `• Aspect Ratios: ${formatTxt}`,
      `• Voiceover / Audio: ${dialectTxt}`
    ];
    if (brand) lines.push(`• Brand Name: ${brand}`);
    if (notes) lines.push(`• Concept / Goal: ${notes}`);
    return lines.join("\n");
  }
}

function updateBriefPreview() {
  const box = document.getElementById("brief-live-box");
  const waBtn = document.getElementById("brief-wa-btn");
  const emailBtn = document.getElementById("brief-email-btn");
  if (!box) return;

  const text = buildBriefText();
  box.textContent = text;

  if (waBtn) {
    waBtn.href = `https://wa.me/${SITE_CONFIG.phone}?text=${encodeURIComponent(text)}`;
  }
  if (emailBtn) {
    const subject =
      state.lang === "ar"
        ? "طلب مشروع فيديو بالذكاء الاصطناعي — eslamtgd"
        : "AI Video Production Inquiry — eslamtgd";
    emailBtn.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }
}

/* ==========================================================================
   IN-SITE CINEMA THEATRE MODAL
   ========================================================================== */
function openCinemaModal(itemId) {
  const item = getAllVaultItems().find((i) => i.id === itemId);
  if (!item) return;

  state.activeModalItem = item;
  const isAr = state.lang === "ar";
  const dict = I18N[state.lang];
  const modal = document.getElementById("cinema-modal");
  const stage = document.getElementById("cinema-stage");
  const titleEl = document.getElementById("cinema-title");
  const descEl = document.getElementById("cinema-desc");
  const platformLink = document.getElementById("cinema-platform-link");
  const similarBtn = document.getElementById("cinema-similar-btn");

  const title = isAr ? item.titleAr : item.titleEn;
  const desc = isAr ? item.descAr : item.descEn;
  const imgSrc = resolveMediaUrl(item.image, item.fallbackUrl);

  titleEl.textContent = title;
  descEl.textContent = desc;
  platformLink.href = item.url;

  const similarMsg = isAr
    ? `أهلاً يا إسلام، أعجبني عمل "${item.titleAr}" وحابب أنفذ فيديو بنفس المستوى لبراند خاص بي.`
    : `Hi Eslam! I loved your piece "${item.titleEn}" and would like to create a similar AI video for my brand.`;
  similarBtn.href = `https://wa.me/${SITE_CONFIG.phone}?text=${encodeURIComponent(similarMsg)}`;

  if (item.youtubeId) {
    stage.innerHTML = `
      <iframe
        src="https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0"
        title="${title}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `;
  } else {
    stage.innerHTML = `
      <div class="cinema-poster-preview">
        <div class="work-media-blur" style="background-image:url('${imgSrc}')"></div>
        <img src="${imgSrc}" alt="${title}" onerror="this.onerror=null;this.src='${item.fallbackUrl || imgSrc}'" />
      </div>
    `;
    descEl.textContent = `${desc} — ${dict.modalExternalHint}`;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCinemaModal() {
  const modal = document.getElementById("cinema-modal");
  const stage = document.getElementById("cinema-stage");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  stage.innerHTML = "";
  document.body.style.overflow = "";
  state.activeModalItem = null;
}

/* ==========================================================================
   CAMPAIGN REEL AUTOPLAY & CONTROLS
   ========================================================================== */
function stepReel(delta) {
  const track = document.getElementById("campaigns-track");
  const list = getFilteredCampaigns();
  if (!track || !list.length) return;

  state.reelIndex = (state.reelIndex + delta + list.length) % list.length;
  const card = track.children[state.reelIndex];
  if (card) {
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: "smooth"
    });
  }
  updateReelCounter(list.length);
}

function startReelAutoplay() {
  stopReelAutoplay();
  if (!state.reelPlaying) return;
  reelInterval = setInterval(() => {
    stepReel(1);
  }, 4400);
}

function stopReelAutoplay() {
  if (reelInterval) {
    clearInterval(reelInterval);
    reelInterval = null;
  }
}

function updateReelPauseA11y() {
  const pauseBtn = document.getElementById("reel-pause-btn");
  if (!pauseBtn) return;
  const dict = I18N[state.lang];
  pauseBtn.innerHTML = state.reelPlaying ? ICONS.pause : ICONS.play;
  pauseBtn.setAttribute("aria-pressed", String(!state.reelPlaying));
  pauseBtn.setAttribute(
    "aria-label",
    state.reelPlaying ? dict.reelPause : dict.reelPlay
  );
}

/* ==========================================================================
   B7 & B11 MOTION OBSERVERS (IntersectionObserver + rAF Throttling)
   ========================================================================== */
function initScrollReveals() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target); /* Reveal once only per B7 */
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initSectionScrollSpy() {
  const navLinks = [...document.querySelectorAll("[data-nav-section]")];
  if (!navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const active = link.dataset.navSection === id;
          link.classList.toggle("active", active);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  navLinks.forEach((link) => {
    const sec = document.getElementById(link.dataset.navSection);
    if (sec) observer.observe(sec);
  });
}

function initTaglineObserver() {
  const section = document.getElementById("tagline-section");
  if (!section) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        taglineActive = entry.isIntersecting;
        if (taglineActive) updateTaglineProgress();
      });
    },
    { rootMargin: "100px 0px 100px 0px" }
  );

  observer.observe(section);
}

function updateTaglineProgress() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const statement = document.getElementById("tagline-statement");
  if (!statement) return;
  const words = statement.querySelectorAll(".tagline-word");
  if (!words.length) return;

  const rect = statement.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  /* Trigger window: starts activating as section enters 82% of viewport, completes by 36% */
  const startY = vh * 0.82;
  const endY = vh * 0.36;
  const rawProgress = (startY - rect.top) / Math.max(1, startY - endY);
  const progress = Math.max(0, Math.min(1, rawProgress));
  const activeCount = Math.round(progress * words.length);

  words.forEach((wordEl, idx) => {
    wordEl.classList.toggle("is-lit", idx < activeCount);
  });
}

function updateScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (bar) {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  }
  if (taglineActive) {
    updateTaglineProgress();
  }
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */
function bindGlobalEvents() {
  /* B7: Strictly rAF-throttled scroll handler — never unthrottled per frame */
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          updateScrollProgress();
          scrollTicking = false;
        });
      }
    },
    { passive: true }
  );

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.langSwitch);
    });
  });

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
  }

  /* B7 Full-height mobile menu toggle with animated bars */
  const menuToggle = document.getElementById("menu-toggle-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  function setMobileMenu(open) {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("open");
      setMobileMenu(!isOpen);
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMobileMenu(false));
    });
  }

  const showreelBtn = document.getElementById("hero-showreel-btn");
  if (showreelBtn) {
    showreelBtn.addEventListener("click", () => openCinemaModal("work-1"));
  }

  document.querySelectorAll("[data-vault-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.vaultFilter = btn.dataset.vaultFilter;
      document.querySelectorAll("[data-vault-filter]").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderVault();
    });
  });

  const searchInput = document.getElementById("vault-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.vaultQuery = e.target.value;
      renderVault();
    });
  }

  document.querySelectorAll("[data-client-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.clientFilter = btn.dataset.clientFilter;
      document.querySelectorAll("[data-client-filter]").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderCampaignReel();
    });
  });

  document.getElementById("reel-prev-btn")?.addEventListener("click", () => {
    stepReel(-1);
  });
  document.getElementById("reel-next-btn")?.addEventListener("click", () => {
    stepReel(1);
  });
  document.getElementById("reel-pause-btn")?.addEventListener("click", () => {
    state.reelPlaying = !state.reelPlaying;
    updateReelPauseA11y();
    if (state.reelPlaying) startReelAutoplay();
    else stopReelAutoplay();
  });

  const compareRange = document.getElementById("compare-range");
  const compareBefore = document.getElementById("compare-before");
  const compareHandle = document.getElementById("compare-handle");
  if (compareRange && compareBefore && compareHandle) {
    compareRange.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      compareBefore.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
      compareHandle.style.left = `${val}%`;
    });
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-item]");
    if (card) {
      openCinemaModal(card.dataset.openItem);
      return;
    }

    const pkgBtn = e.target.closest("[data-select-package]");
    if (pkgBtn) {
      const pkgId = pkgBtn.dataset.selectPackage;
      const countSel = document.getElementById("brief-count");
      const typeSel = document.getElementById("brief-type");
      if (countSel && typeSel) {
        if (pkgId === "starter") {
          countSel.value = "1";
          typeSel.value = "product";
        } else if (pkgId === "campaign") {
          countSel.value = "3";
          typeSel.value = "campaign";
        } else {
          countSel.value = "5";
          typeSel.value = "film";
        }
        updateBriefPreview();
      }
      document.getElementById("brief-builder")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const faqBtn = e.target.closest(".faq-trigger");
    if (faqBtn) {
      const item = faqBtn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      faqBtn.setAttribute("aria-expanded", String(isOpen));
      return;
    }

    if (e.target.id === "cinema-modal" || e.target.closest("#cinema-close-btn")) {
      closeCinemaModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCinemaModal();
      setMobileMenu(false);
    }
    if (e.key === "Enter" || e.key === " ") {
      const card = document.activeElement?.closest?.("[data-open-item]");
      if (card) {
        e.preventDefault();
        openCinemaModal(card.dataset.openItem);
      }
    }
  });

  ["brief-type", "brief-count", "brief-format", "brief-dialect", "brief-brand", "brief-notes"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateBriefPreview);
        el.addEventListener("change", updateBriefPreview);
      }
    }
  );

  const copyBtn = document.getElementById("brief-copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const dict = I18N[state.lang];
      try {
        await navigator.clipboard.writeText(buildBriefText());
        copyBtn.textContent = dict.copiedBriefMsg;
        setTimeout(() => {
          copyBtn.textContent = I18N[state.lang].copyBriefBtn;
        }, 2200);
      } catch {
        // Clipboard API fallback
      }
    });
  }
}
