import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOMAIN = "https://eslamtgd.top";
const EMAIL = "eslamthabet@gmail.com";

/* B6 Approved Phosphor SVG Icons (Zero emojis / Material Icons) */
const SVG_ICONS = {
  home: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M152 208v-48a8 8 0 0 0-8-8h-32a8 8 0 0 0-8 8v48a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8v-92.46a8 8 0 0 1 2.62-5.92l80-75.54a8 8 0 0 1 10.76 0l80 75.54a8 8 0 0 1 2.62 5.92V208a8 8 0 0 1-8 8h-48a8 8 0 0 1-8-8Z"/></svg>`,
  prompts: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><polyline points="80 96 120 128 80 160"/><line x1="136" y1="160" x2="176" y2="160"/><rect x="32" y="48" width="192" height="160" rx="16"/></svg>`,
  courses: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><polygon points="8 96 128 32 248 96 128 160 8 96"/><polyline points="184 240 184 130.13 128 96"/><path d="M216 113.07v53.22a8 8 0 0 1-2 5.31c-11.3 12.59-38.9 36.4-86 36.4s-74.7-23.81-86-36.4a8 8 0 0 1-2-5.31v-53.22"/></svg>`,
  "ai-tools": `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="m144 176 26.35-9.65L180 140l9.65 26.35L216 176l-26.35 9.65L180 212l-9.65-26.35ZM56 88l26.35-9.65L92 52l9.65 26.35L128 88l-26.35 9.65L92 124l-9.65-26.35ZM144 80l14.64-5.36L164 60l5.36 14.64L184 80l-14.64 5.36L164 100l-5.36-14.64Z"/></svg>`,
  tech: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M160 16 64 136h64l-16 104 96-120h-64l16-104Z"/></svg>`,
  tutorials: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><rect x="32" y="48" width="192" height="160" rx="16"/><path d="M32 96h192M88 48 64 96M144 48l-24 48M200 48l-24 48"/></svg>`,
  income: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><rect x="32" y="64" width="192" height="144" rx="16"/><path d="M168 64V48a16 16 0 0 0-16-16h-48a16 16 0 0 0-16 16v16M32 120h192"/></svg>`,
  search: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><circle cx="112" cy="112" r="80"/><path d="m168.57 168.57 55.43 55.43"/></svg>`,
  calendar: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><rect x="40" y="40" width="176" height="176" rx="16"/><line x1="176" y1="24" x2="176" y2="56"/><line x1="80" y1="24" x2="80" y2="56"/><line x1="40" y1="88" x2="216" y2="88"/></svg>`,
  clock: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><circle cx="128" cy="128" r="96"/><polyline points="128 72 128 128 184 128"/></svg>`,
  pen: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M92.69 216H48a8 8 0 0 1-8-8v-44.69a8 8 0 0 1 2.34-5.65L165.66 34.34a8 8 0 0 1 11.31 0L221.66 79a8 8 0 0 1 0 11.31L98.34 213.66a8 8 0 0 1-5.65 2.34Z"/></svg>`
};

export const CATEGORIES = [
  {
    slug: "prompts",
    icon: SVG_ICONS.prompts,
    name: "برومبتات الذكاء الاصطناعي",
    shortName: "البرومبتات",
    badge: "جاهز للنسخ",
    seoTitle: "برومبتات الذكاء الاصطناعي الجاهزة للصور والفيديو | مدونة eslamtgd",
    desc: "مكتبة متجددة من أقوى أوامر الذكاء الاصطناعي (Prompts) المجربة لتوليد الصور السينمائية، إعلانات المنتجات، والشخصيات الواقعية بدقة 4K."
  },
  {
    slug: "courses",
    icon: SVG_ICONS.courses,
    name: "كورسات مجانية وتعلّم ذاتي",
    shortName: "كورسات مجانية",
    badge: "تعلّم مجاناً",
    seoTitle: "أفضل الكورسات المجانية لتعلم الذكاء الاصطناعي وصناعة المحتوى | eslamtgd",
    desc: "دليلك الشامل لأقوى الكورسات المجانية والشهادات المعتمدة لتعلّم الذكاء الاصطناعي، المونتاج، التصميم، وصناعة الفيديو من الصفر."
  },
  {
    slug: "ai-tools",
    icon: SVG_ICONS["ai-tools"],
    name: "مواقع وأدوات AI مجانية",
    shortName: "أدوات AI مجانية",
    badge: "مواقع مجانية",
    seoTitle: "أفضل مواقع وأدوات الذكاء الاصطناعي المجانية | مدونة eslamtgd",
    desc: "مراجعات عملية وروابط مباشرة لأفضل مواقع الذكاء الاصطناعي المجانية لتوليد الفيديو، تحسين الصوت، التصميم، ورفع الإنتاجية."
  },
  {
    slug: "tech",
    icon: SVG_ICONS.tech,
    name: "تقنية وأخبار التكنولوجيا",
    shortName: "التقنية",
    badge: "تكنولوجيا",
    seoTitle: "أخبار التقنية والذكاء الاصطناعي والتحول الرقمي | مدونة eslamtgd",
    desc: "تغطية معمقة لأحدث تطورات التكنولوجيا، نماذج توليد الفيديو الجديدة، الأجهزة، ومستقبل الصناعات الإبداعية الرقمية."
  },
  {
    slug: "tutorials",
    icon: SVG_ICONS.tutorials,
    name: "شروحات وتقنيات صناعة المحتوى",
    shortName: "شروحات وتقنيات",
    badge: "دروس تطبيقية",
    seoTitle: "شروحات صناعة الفيديو بالذكاء الاصطناعي والمونتاج السينمائي | eslamtgd",
    desc: "خطوات عملية لتثبيت ملامح الشخصيات، حركة الكاميرا السينمائية، الهندسة الصوتية، ومونتاج الفيديوهات القصيرة الاحترافية."
  },
  {
    slug: "income",
    icon: SVG_ICONS.income,
    name: "الربح والعمل الحر بالـ AI",
    shortName: "الربح والعمل الحر",
    badge: "عمل حر",
    seoTitle: "الربح من الذكاء الاصطناعي والعمل الحر لصناع المحتوى | مدونة eslamtgd",
    desc: "استراتيجيات واقعية لتحويل مهاراتك في الذكاء الاصطناعي وصناعة الفيديو إلى خدمات مطلوبة ومشاريع عمل حر مع الشركات والبراندات."
  }
];

// المقالات بتتقرأ من ملفات ماركداون في content/blog/ (شغّالة مع Pages CMS و GitHub Actions)
import { loadArticles } from "./lib/articles-loader.mjs";
export const ARTICLES = loadArticles(path.join(__dirname, "content", "blog"));

function renderHeader(relRoot, activeSlug = "") {
  return `
  <a href="#main-content" class="skip-link">تخطي إلى المحتوى الرئيسي</a>
  <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>

  <header class="site-header">
    <div class="header-inner">
      <a href="${relRoot}blog/" class="brand" aria-label="مدونة eslamtgd">
        <span class="brand-mark">e.</span>
        <span class="brand-text">
          <span class="brand-name title-4">ESLAMTGD BLOG</span>
          <span class="brand-role caption-5">مدونة التقنية والذكاء الاصطناعي</span>
        </span>
      </a>

      <nav class="main-nav" aria-label="روابط المدونة الرئيسية">
        <a href="${relRoot}blog/" class="nav-link ${activeSlug === "home" ? "active" : ""}" ${activeSlug === "home" ? 'aria-current="page"' : ""}>رئيسية المدونة</a>
        <a href="${relRoot}blog/prompts/" class="nav-link ${activeSlug === "prompts" ? "active" : ""}" ${activeSlug === "prompts" ? 'aria-current="page"' : ""}>البرومبتات</a>
        <a href="${relRoot}blog/courses/" class="nav-link ${activeSlug === "courses" ? "active" : ""}" ${activeSlug === "courses" ? 'aria-current="page"' : ""}>كورسات مجانية</a>
        <a href="${relRoot}blog/ai-tools/" class="nav-link ${activeSlug === "ai-tools" ? "active" : ""}" ${activeSlug === "ai-tools" ? 'aria-current="page"' : ""}>أدوات AI</a>
        <a href="${relRoot}blog/tech/" class="nav-link ${activeSlug === "tech" ? "active" : ""}" ${activeSlug === "tech" ? 'aria-current="page"' : ""}>تقنية</a>
        <a href="${relRoot}blog/tutorials/" class="nav-link ${activeSlug === "tutorials" ? "active" : ""}" ${activeSlug === "tutorials" ? 'aria-current="page"' : ""}>شروحات</a>
      </nav>

      <div class="header-actions">
        <button type="button" class="icon-btn" id="theme-toggle-btn" aria-label="تبديل المظهر">
          <span id="theme-icon" aria-hidden="true"></span>
        </button>
        <a href="${relRoot}" class="btn btn-outline btn-sm header-cta-desktop">الموقع الشخصي وأعمالي ↗</a>
        <button type="button" class="icon-btn menu-toggle" id="menu-toggle-btn" aria-expanded="false" aria-controls="mobile-drawer" aria-label="القائمة">
          <span class="menu-bars" aria-hidden="true">
            <span class="menu-bar menu-bar--top"></span>
            <span class="menu-bar menu-bar--bottom"></span>
          </span>
        </button>
      </div>
    </div>
  </header>

  <nav class="mobile-drawer" id="mobile-drawer" aria-label="قائمة الموبايل">
    <a href="${relRoot}blog/" class="nav-link ${activeSlug === "home" ? "active" : ""}">رئيسية المدونة</a>
    <a href="${relRoot}blog/prompts/" class="nav-link ${activeSlug === "prompts" ? "active" : ""}">البرومبتات</a>
    <a href="${relRoot}blog/courses/" class="nav-link ${activeSlug === "courses" ? "active" : ""}">كورسات مجانية</a>
    <a href="${relRoot}blog/ai-tools/" class="nav-link ${activeSlug === "ai-tools" ? "active" : ""}">أدوات AI مجانية</a>
    <a href="${relRoot}blog/tech/" class="nav-link ${activeSlug === "tech" ? "active" : ""}">تقنية وأخبار</a>
    <a href="${relRoot}blog/tutorials/" class="nav-link ${activeSlug === "tutorials" ? "active" : ""}">شروحات وتقنيات</a>
    <a href="${relRoot}blog/income/" class="nav-link ${activeSlug === "income" ? "active" : ""}">الربح والعمل الحر</a>
    <a href="${relRoot}" class="btn btn-primary mobile-drawer-cta">الموقع الشخصي وأعمالي ↗</a>
  </nav>

  <div class="blog-subnav">
    <div class="shell blog-subnav-list">
      <a href="${relRoot}blog/" class="cat-pill-link ${activeSlug === "home" ? "active" : ""}">${SVG_ICONS.home}<span>الكل</span></a>
      ${CATEGORIES.map(
        (c) =>
          `<a href="${relRoot}blog/${c.slug}/" class="cat-pill-link ${activeSlug === c.slug ? "active" : ""}">${c.icon}<span>${c.shortName}</span></a>`
      ).join("")}
    </div>
  </div>`;
}

function byNewest(arr) {
  return [...arr].sort((a, b) => String(b.date).localeCompare(String(a.date)) || (a.order - b.order));
}

function renderSidebar(relRoot, activePolicy = "") {
  return `
  <aside class="mag-sidebar">
    <div class="ad-slot" data-ad-position="SIDEBAR_RECTANGLE"></div>

    <div class="sidebar-widget">
      <h3>أحدث المقالات</h3>
      <ul class="sidebar-cat-list">
        ${byNewest(ARTICLES).slice(0, 5).map((a) => `<li><a href="${relRoot}blog/${a.category}/${a.slug}/"><span>${a.title}</span><span>←</span></a></li>`).join("")}
      </ul>
    </div>

    <div class="sidebar-widget">
      <h3>أقسام المدونة المتخصصة</h3>
      <ul class="sidebar-cat-list">
        ${CATEGORIES.map((c) => {
          const count = ARTICLES.filter((a) => a.category === c.slug).length;
          return `<li><a href="${relRoot}blog/${c.slug}/"><span class="sidebar-cat-item-label">${c.icon}<span>${c.name}</span></span><span class="mono-tag">${count}</span></a></li>`;
        }).join("")}
      </ul>
    </div>

    <div class="sidebar-widget sidebar-widget--cta">
      <h3>هل تحتاج إعلان AI لبراندك؟</h3>
      <p class="sidebar-cta-copy">
        استوديو إسلام ثابت ينفذ إعلانات المنتجات والأفلام القصيرة بالذكاء الاصطناعي بجودة سينمائية 4K.
      </p>
      <a href="${relRoot}#brief-builder" class="btn btn-primary btn-sm sidebar-cta-btn">اطلب مشروعك الآن ↗</a>
    </div>

    <div class="sidebar-widget">
      <h3>روابط مهمة</h3>
      <ul class="sidebar-cat-list">
        <li><a href="${relRoot}about/" ${activePolicy === "about" ? 'aria-current="page"' : ""}><span>من نحن ورسالة المدونة</span><span>←</span></a></li>
        <li><a href="${relRoot}contact/" ${activePolicy === "contact" ? 'aria-current="page"' : ""}><span>اتصل بنا</span><span>←</span></a></li>
        <li><a href="${relRoot}privacy-policy/" ${activePolicy === "privacy" ? 'aria-current="page"' : ""}><span>سياسة الخصوصية</span><span>←</span></a></li>
        <li><a href="${relRoot}terms/" ${activePolicy === "terms" ? 'aria-current="page"' : ""}><span>شروط الاستخدام</span><span>←</span></a></li>
      </ul>
    </div>
  </aside>`;
}

function renderFooter(relRoot) {
  return `
  <footer class="site-footer shell">
    <div class="footer-inner">
      <a href="${relRoot}blog/" class="footer-wordmark">eslamtgd<span>.</span>blog</a>
      <div class="footer-links">
        <a href="${relRoot}">معرض الأعمال الشخصي</a>
        <span>·</span>
        <a href="${relRoot}about/">من نحن</a>
        <span>·</span>
        <a href="${relRoot}privacy-policy/">سياسة الخصوصية</a>
        <span>·</span>
        <a href="${relRoot}terms/">شروط الاستخدام</a>
        <span>·</span>
        <a href="${relRoot}contact/">اتصل بنا</a>
      </div>
      <p class="caption-2 text-muted">© ٢٠٢٦ جميع الحقوق محفوظة · ${EMAIL}</p>
    </div>
  </footer>`;
}

function renderArticleCard(a, relRoot) {
  const cat = CATEGORIES.find((c) => c.slug === a.category);
  return `
  <article class="article-card" data-article-card>
    <a href="${relRoot}blog/${a.category}/${a.slug}/" class="article-thumb">
      <img src="${a.image}" alt="${a.title}" loading="lazy" onerror="this.onerror=null;this.src='${a.imageFallback}'" />
    </a>
    <div class="article-body">
      <div class="article-meta">
        <a href="${relRoot}blog/${a.category}/" class="highlight-pill">${cat ? cat.shortName : ""}</a>
        <span>${a.readTime}</span>
      </div>
      <h3 class="article-title">
        <a href="${relRoot}blog/${a.category}/${a.slug}/">${a.title}</a>
      </h3>
      <p class="article-excerpt">${a.excerpt}</p>
      <div class="hub-cat-footer">
        <span>${a.dateAr}</span>
        <a href="${relRoot}blog/${a.category}/${a.slug}/">اقرأ المقال كاملاً ←</a>
      </div>
    </div>
  </article>`;
}

function baseHead({ title, desc, canonical, relRoot, ogImage = `${DOMAIN}/assets/portrait.jpg`, jsonLd = "" }) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <link rel="icon" type="image/svg+xml" href="${relRoot}assets/favicon.svg" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${ogImage}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${relRoot}css/styles.css" />
  <link rel="stylesheet" href="${relRoot}blog/css/blog.css" />
  ${jsonLd}
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9846032428663106" crossorigin="anonymous"></script>
</head>`;
}

function writeFileEnsured(relFilePath, content) {
  const full = path.join(__dirname, relFilePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

// 1. Build /blog/index.html
function buildBlogHome() {
  const relRoot = "../";
  const html = `${baseHead({
    title: "مدونة إسلام ثابت للتقنية والذكاء الاصطناعي | برومبتات، كورسات مجانية، وأدوات AI",
    desc: "منصة معرفية متخصصة في شرح تقنيات الذكاء الاصطناعي، البرومبتات الجاهزة، الكورسات المجانية، وأدوات صناعة المحتوى والربح الرقمي.",
    canonical: `${DOMAIN}/blog/`,
    relRoot
  })}
<body id="top">
  ${renderHeader(relRoot, "home")}
  <main id="main-content" class="shell blog-main">
    <div class="ad-slot" data-ad-position="TOP_LEADERBOARD"></div>

    <!-- Featured Latest 5 Articles Slider -->
    <section class="fp-slider" id="fp-slider" aria-roledescription="carousel" aria-label="أحدث المقالات">
      <div class="fp-slides">
        ${byNewest(ARTICLES).slice(0, 5).map((a, idx) => `
        <div class="fp-slide${idx === 0 ? " active" : ""}" aria-hidden="${idx === 0 ? "false" : "true"}">
          <div>
            <span class="status-pill"><span class="status-dot" aria-hidden="true"></span><span>أحدث المقالات</span></span>
            <${idx === 0 ? "h1" : "h2"} class="fp-title">
              <a href="${a.category}/${a.slug}/">${a.title}</a>
            </${idx === 0 ? "h1" : "h2"}>
            <p class="fp-excerpt">${a.excerpt}</p>
            <div class="fp-actions">
              <a href="${a.category}/${a.slug}/" class="btn btn-primary button-md">اقرأ المقال كاملاً ←</a>
            </div>
          </div>
          <a href="${a.category}/${a.slug}/" class="featured-post-thumb" tabindex="-1">
            <img src="${a.image}" alt="${a.title}" loading="${idx === 0 ? "eager" : "lazy"}" onerror="this.onerror=null;this.src='${a.imageFallback}'" />
          </a>
        </div>`).join("")}
      </div>
      <div class="fp-dots">
        ${byNewest(ARTICLES).slice(0, 5).map((_, idx) => `<button type="button" class="fp-dot${idx === 0 ? " active" : ""}" data-fp-dot="${idx}" aria-label="اعرض المقال ${idx + 1}"></button>`).join("")}
      </div>
    </section>

    <div class="blog-search-row">
      <div class="blog-search-box">
        ${SVG_ICONS.search}
        <input type="search" id="blog-search-input" placeholder="ابحث في مقالات وأقسام المدونة..." aria-label="ابحث في مقالات وأقسام المدونة" />
      </div>
    </div>

    <!-- 6 Standalone Sub-URL Category Portals -->
    <section class="blog-portals-section" data-reveal>
      <div class="section-head blog-portals-head">
        <span class="section-index">تصفّح الأقسام المستقلة</span>
        <h2 class="section-title heading-4">اختر مسارك المعرفي <span class="text-accent">وادخل القسم مباشرة.</span></h2>
      </div>
      <div class="hub-categories-grid">
        ${CATEGORIES.map(
          (c) => `
          <a href="${c.slug}/" class="hub-cat-card">
            <div class="hub-cat-top">
              <div class="hub-cat-icon" aria-hidden="true">${c.icon}</div>
              <span class="hub-cat-badge">${c.badge}</span>
            </div>
            <h3 class="hub-cat-title">${c.name}</h3>
            <p class="hub-cat-desc">${c.desc}</p>
            <div class="hub-cat-footer">
              <span class="mono-tag" style="direction:ltr">/blog/${c.slug}/</span>
              <span>دخول القسم ←</span>
            </div>
          </a>`
        ).join("")}
      </div>
    </section>

    <!-- Latest Articles + Sidebar -->
    <div class="mag-layout" data-reveal>
      <section>
        <h2 class="mag-section-heading">أحدث المقالات والشروحات المنشورة</h2>
        <div class="articles-grid mag-articles-grid">
          ${byNewest(ARTICLES).map((a) => renderArticleCard(a, relRoot)).join("")}
          <div class="empty-state" id="blog-empty-state" style="display:none">
            <p class="title-2">لا توجد مقالات مطابقة لعبارة البحث.</p>
            <p class="body-6 text-secondary">جرّب كلمة مفتاحية أخرى أو استعرض جميع مقالات المدونة.</p>
            <button type="button" class="btn btn-outline btn-sm" id="blog-reset-search">إظهار كل المقالات</button>
          </div>
        </div>
        <div class="ad-slot" data-ad-position="BOTTOM_MULTIPLEX"></div>
      </section>
      ${renderSidebar(relRoot)}
    </div>
  </main>
  ${renderFooter(relRoot)}
  <script type="module" src="${relRoot}blog/js/blog-ui.js"></script>
</body>
</html>`;

  writeFileEnsured("blog/index.html", html);
}

// 2. Build 6 Category Sub-URLs (/blog/<slug>/index.html)
function buildCategoryPages() {
  const relRoot = "../../";
  for (const cat of CATEGORIES) {
    const catArticles = ARTICLES.filter((a) => a.category === cat.slug);
    const jsonLd = `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: cat.name,
      description: cat.desc,
      url: `${DOMAIN}/blog/${cat.slug}/`
    })}</script>`;

    const html = `${baseHead({
      title: cat.seoTitle,
      desc: cat.desc,
      canonical: `${DOMAIN}/blog/${cat.slug}/`,
      relRoot,
      jsonLd
    })}
<body id="top">
  ${renderHeader(relRoot, cat.slug)}
  <main id="main-content" class="shell blog-main">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="${relRoot}">الرئيسية</a><span>/</span>
      <a href="${relRoot}blog/">المدونة</a><span>/</span>
      <strong>${cat.name}</strong>
    </nav>

    <div class="ad-slot" data-ad-position="TOP_LEADERBOARD"></div>

    <div class="section-head blog-portals-head">
      <span class="section-index">قسم متخصص · /blog/${cat.slug}/</span>
      <h1 class="section-title heading-3">${cat.name}</h1>
      <p class="section-sub body-3">${cat.desc}</p>
    </div>

    <div class="mag-layout" data-reveal>
      <section>
        <div class="articles-grid mag-articles-grid">
          ${byNewest(catArticles).map((a) => renderArticleCard(a, relRoot)).join("")}
        </div>
        <div class="ad-slot" data-ad-position="BOTTOM_MULTIPLEX"></div>
      </section>
      ${renderSidebar(relRoot)}
    </div>
  </main>
  ${renderFooter(relRoot)}
  <script type="module" src="${relRoot}blog/js/blog-ui.js"></script>
</body>
</html>`;

    writeFileEnsured(`blog/${cat.slug}/index.html`, html);
  }
}

// 3. Build Standalone SEO Article Pages (/blog/<cat>/<slug>/index.html)
function buildArticlePages() {
  const relRoot = "../../../";
  for (const art of ARTICLES) {
    const cat = CATEGORIES.find((c) => c.slug === art.category);
    const canonical = `${DOMAIN}/blog/${art.category}/${art.slug}/`;
    const related = ARTICLES.filter((x) => x.slug !== art.slug).slice(0, 2);

    const jsonLd = `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          headline: art.title,
          description: art.metaDesc,
          image: art.image,
          datePublished: art.date,
          dateModified: art.date,
          author: {
            "@type": "Person",
            name: "إسلام ثابت (Eslam Thabet)",
            url: `${DOMAIN}/`
          },
          publisher: {
            "@type": "Organization",
            name: "eslamtgd",
            url: `${DOMAIN}/`
          },
          mainEntityOfPage: canonical
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "المدونة", item: `${DOMAIN}/blog/` },
            { "@type": "ListItem", position: 2, name: cat.name, item: `${DOMAIN}/blog/${cat.slug}/` },
            { "@type": "ListItem", position: 3, name: art.title, item: canonical }
          ]
        }
      ]
    })}</script>`;

    const tocHtml = art.sections.some((s) => s.h2)
      ? `
      <div class="toc-box">
        <strong>فهرس محتويات المقال:</strong>
        <ol>
          ${art.sections.map((s, idx) => (s.h2 ? `<li><a href="#sec-${idx + 1}">${s.h2}</a></li>` : "")).join("")}
        </ol>
      </div>`
      : "";

    const promptHtml = art.promptText
      ? `
      <div class="prompt-box">
        <div class="prompt-box-head">
          <span>PROMPT · جاهز للنسخ الفوري</span>
          <button type="button" class="btn btn-primary btn-sm" data-copy-prompt="article-prompt-code">نسخ البرومبت</button>
        </div>
        <pre id="article-prompt-code">${art.promptText}</pre>
      </div>`
      : "";

    const bodyHtml = art.sections
      .map(
        (s, idx) => `
        <section id="sec-${idx + 1}">
          ${s.h2 ? `<h2>${s.h2}</h2>` : ""}
          ${(s.images || []).map((im) => `<img src="${im.src}" alt="${im.alt}" loading="lazy" onerror="this.remove()">`).join("")}${s.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          ${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}${s.ordered ? `<ol>${s.ordered.map((b) => `<li>${b}</li>`).join("")}</ol>` : ""}
          ${s.tip ? `<div class="article-tip-box"><strong>خلاصة تنفيذية:</strong> ${s.tip}</div>` : ""}
          ${idx === 0 ? `<div class="ad-slot" data-ad-position="IN_ARTICLE"></div>` : ""}
        </section>`
      )
      .join("");

    const html = `${baseHead({
      title: `${art.title} | مدونة eslamtgd`,
      desc: art.metaDesc,
      canonical,
      relRoot,
      ogImage: art.image,
      jsonLd
    })}
<body id="top">
  ${renderHeader(relRoot, art.category)}
  <main id="main-content" class="shell blog-main">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="${relRoot}">الرئيسية</a><span>/</span>
      <a href="${relRoot}blog/">المدونة</a><span>/</span>
      <a href="${relRoot}blog/${cat.slug}/">${cat.name}</a><span>/</span>
      <span>${art.title}</span>
    </nav>

    <div class="ad-slot" data-ad-position="TOP_LEADERBOARD"></div>

    <div class="mag-layout">
      <article class="article-shell">
        <div class="article-header-meta">
          <a href="${relRoot}blog/${cat.slug}/" class="highlight-pill">${cat.name}</a>
          <span class="meta-item">${SVG_ICONS.calendar}<span>${art.dateAr}</span></span>
          <span class="meta-item">${SVG_ICONS.clock}<span>${art.readTime}</span></span>
          <span class="meta-item">${SVG_ICONS.pen}<span>بقلم: إسلام ثابت</span></span>
        </div>

        <h1 class="article-h1">${art.title}</h1>
        <p class="article-lead">${art.excerpt}</p>

        <div class="article-hero-img">
          <img src="${art.image}" alt="${art.title}" fetchpriority="high" onerror="this.onerror=null;this.src='${art.imageFallback}'" />
        </div>

        ${tocHtml}
        ${promptHtml}

        <div class="article-content">
          ${bodyHtml}
        </div>

        <div class="share-bar">
          <strong>شارك المقال:</strong>
          <a class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(art.title + " " + canonical)}">واتساب ↗</a>
          <a class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonical)}">فيسبوك ↗</a>
          <button type="button" class="btn btn-outline btn-sm" id="copy-article-url">نسخ رابط المقال</button>
        </div>

        <div class="author-card">
          <img src="${relRoot}assets/portrait.jpg" alt="إسلام ثابت" onerror="this.onerror=null;this.src='https://eslamtgd.top/assets/portrait.jpg'" />
          <div>
            <strong class="author-name">إسلام ثابت (@eslamtgd)</strong>
            <p class="author-bio">
              صانع محتوى بالذكاء الاصطناعي. أشارك في هذه المدونة خلاصة التجارب العملية في الهندسة البصرية، البرومبتات، وأدوات صناعة المحتوى الحديثة.
            </p>
          </div>
        </div>

        <div class="ad-slot" data-ad-position="BOTTOM_MULTIPLEX"></div>

        <section class="related-section">
          <h2 class="related-heading">مقالات ذات صلة قد تهمك</h2>
          <div class="articles-grid mag-articles-grid">
            ${related.map((r) => renderArticleCard(r, relRoot)).join("")}
          </div>
        </section>
      </article>

      ${renderSidebar(relRoot)}
    </div>
  </main>
  ${renderFooter(relRoot)}
  <script type="module" src="${relRoot}blog/js/blog-ui.js"></script>
</body>
</html>`;

    writeFileEnsured(`blog/${art.category}/${art.slug}/index.html`, html);
  }
}

// 4. Build Mandatory Google AdSense Compliance Pages (/privacy-policy/, /terms/, /about/, /contact/)
function buildCompliancePages() {
  const relRoot = "../";

  const privacyHtml = `${baseHead({
    title: "سياسة الخصوصية | eslamtgd.top",
    desc: "سياسة الخصوصية وملفات تعريف الارتباط وإعلانات Google AdSense الخاصة بموقع ومدونة eslamtgd.top.",
    canonical: `${DOMAIN}/privacy-policy/`,
    relRoot
  })}
<body id="top">
  ${renderHeader(relRoot, "")}
  <main id="main-content" class="shell blog-main">
    <div class="legal-card" data-reveal>
      <h1>سياسة الخصوصية (Privacy Policy)</h1>
      <p>تاريخ آخر تحديث: ٢٤ نوفمبر ٢٠٢٦</p>
      <p>نحن في موقع ومدونة <strong>eslamtgd.top</strong> نولي خصوصية زوارنا أهمية قصوى. توضح هذه الوثيقة أنواع المعلومات الشخصية التي يتم جمعها وكيفية استخدامها وحمايتها.</p>

      <h2>١. ملفات السجل (Log Files)</h2>
      <p>يتبع موقع eslamtgd.top الإجراءات القياسية لاستخدام ملفات السجل، وتشمل عناوين بروتوكول الإنترنت (IP)، نوع المتصفح، مزود خدمة الإنترنت، طابع التاريخ والوقت، وصفحات الإحالة والخروج لتحليل الاتجاهات وإدارة الموقع وتحسين تجربة المستخدم دون ربطها بأي معلومات تحدد الهوية الشخصية.</p>

      <h2>٢. ملفات تعريف الارتباط وإعلانات Google AdSense</h2>
      <ul>
        <li>تستخدم شركة <strong>Google</strong>، بصفتها مورّداً خارجياً، ملفات تعريف الارتباط (Cookies) لعرض الإعلانات على موقعنا بناءً على زيارات المستخدمين السابقة لموقعنا أو لمواقع أخرى على الإنترنت.</li>
        <li>يمكّن استخدام Google لملف تعريف الارتباط <strong>DoubleClick DART</strong> وشركائها من عرض إعلانات مخصصة للمستخدمين استناداً إلى اهتماماتهم وتصفحهم.</li>
        <li>يمكن للمستخدمين اختيار تعطيل استخدام الإعلانات المخصصة في أي وقت من خلال زيارة صفحة إعدادات الإعلانات الخاصة بشركة جوجل عبر الرابط الرسمي: <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" class="text-accent">https://adssettings.google.com</a>.</li>
      </ul>

      <h2>٣. سياسات الخصوصية للأطراف الثالثة</h2>
      <p>قد يحتوي موقعنا على روابط خارجية لمواقع ومنصات أخرى (مثل يوتيوب، تيك توك، أو أدوات تقنية نشرحها). لا تشمل سياسة الخصوصية الخاصة بنا تلك المواقع الخارجية، وننصح بمراجعة سياسات الخصوصية الخاصة بكل موقع تزوره.</p>

      <h2>٤. حقوق المستخدم والموافقة</h2>
      <p>باستخدامك لموقعنا، فإنك توافق على سياسة الخصوصية الخاصة بنا وتقر بشروطها. لأي استفسارات تتعلق بالخصوصية أو طلبات البيانات، يسعدنا تواصلك المباشر عبر البريد الرسمي: <strong>${EMAIL}</strong>.</p>
    </div>
  </main>
  ${renderFooter(relRoot)}
  <script type="module" src="${relRoot}blog/js/blog-ui.js"></script>
</body>
</html>`;

  const termsHtml = `${baseHead({
    title: "شروط الاستخدام | eslamtgd.top",
    desc: "شروط وأحكام استخدام موقع ومدونة إسلام ثابت (eslamtgd.top) وحقوق الملكية الفكرية.",
    canonical: `${DOMAIN}/terms/`,
    relRoot
  })}
<body id="top">
  ${renderHeader(relRoot, "")}
  <main id="main-content" class="shell blog-main">
    <div class="legal-card" data-reveal>
      <h1>شروط الاستخدام (Terms of Use)</h1>
      <p>مرحباً بك في <strong>eslamtgd.top</strong>. بتصفحك لهذا الموقع أو استخدامك للمحتوى المنشور في المدونة، فإنك توافق على الالتزام بشروط الاستخدام التالية:</p>

      <h2>١. حقوق الملكية الفكرية والاستخدام المسموح</h2>
      <p>جميع المقالات، الشروحات، الصور الحصرية، والأفلام المعروضة في الموقع محمية بموجب حقوق الملكية الفكرية لإسلام ثابت (eslamtgd). يُسمح بنسخ واستخدام «الأوامر النصية / البرومبتات» المنشورة في قسم البرومبتات في مشاريعك الإبداعية بحرية، بينما يُمنع نسخ المقالات الكاملة وإعادة نشرها في مواقع أخرى دون إذن كتابي مسبق أو ذكر المصدر برابط صريح.</p>

      <h2>٢. طبيعة المحتوى التعليمي والتقني</h2>
      <p>تُقدم الشروحات ومراجعات أدوات الذكاء الاصطناعي والكورسات المجانية لأغراض تعليمية ومعرفية؛ وقد تتغير خطط الأسعار أو المزايا المجانية للمواقع الخارجية التي نستعرضها وفقاً لسياسات الشركات المالكة لها.</p>

      <h2>٣. التواصل والخدمات الإعلانية</h2>
      <p>تخضع طلبات تنفيذ الفيديوهات التجارية والحملات الإعلانية للاتفاق المباشر على نطاق العمل والجدول الزمني عبر قنوات التواصل الرسمية الموضحة في الموقع.</p>
    </div>
  </main>
  ${renderFooter(relRoot)}
  <script type="module" src="${relRoot}blog/js/blog-ui.js"></script>
</body>
</html>`;

  const aboutHtml = `${baseHead({
    title: "من نحن ورسالة المنصة | eslamtgd.top",
    desc: "تعرف على إسلام ثابت (@eslamtgd) ورسالة مدونة التقنية والذكاء الاصطناعي العربية.",
    canonical: `${DOMAIN}/about/`,
    relRoot
  })}
<body id="top">
  ${renderHeader(relRoot, "")}
  <main id="main-content" class="shell blog-main">
    <div class="legal-card" data-reveal>
      <h1>من نحن — عن منصة ومدونة eslamtgd</h1>
      <p>منصة <strong>eslamtgd.top</strong> أسسها <strong>إسلام ثابت (Eslam Thabet)</strong>، صانع محتوى بالذكاء الاصطناعي يتابعه أكثر من ١٨٨ ألف متابع عبر منصات التواصل الاجتماعي في العالم العربي.</p>

      <h2>رسالتنا التحريرية في المدونة</h2>
      <p>نسعى إلى إثراء المحتوى العربي التقني بمقالات تطبيقية عالية الجودة، بعيدة عن الحشو والترجمة الحرفية، لمساعدة المصممين، المونتيرين، وصناع المحتوى على إتقان أدوات الذكاء الاصطناعي الحديثة مجاناً وبأسلوب احترافي عملي.</p>

      <h2>ماذا نقدم في أقسام المدونة الستة؟</h2>
      <ul>
        <li><strong>برومبتات الذكاء الاصطناعي:</strong> أوامر مجربة وجاهزة للنسخ لتوليد صور ولقطات سينمائية.</li>
        <li><strong>كورسات مجانية:</strong> مسارات تعلم ذاتي منتقاة بعناية لتطوير المهارات الرقمية.</li>
        <li><strong>أدوات ومواقع AI مجانية:</strong> مراجعات أمينة لأفضل البدائل المجانية اليومية.</li>
        <li><strong>شروحات وتقنيات الفيديو:</strong> أسرار ثبات الشخصيات، الإضاءة، والهندسة الصوتية.</li>
        <li><strong>أخبار التقنية والربح الرقمي:</strong> قراءة لمستقبل التكنولوجيا والعمل الحر الإبداعي.</li>
      </ul>
    </div>
  </main>
  ${renderFooter(relRoot)}
  <script type="module" src="${relRoot}blog/js/blog-ui.js"></script>
</body>
</html>`;

  const contactHtml = `${baseHead({
    title: "اتصل بنا | eslamtgd.top",
    desc: "تواصل مع إدارة موقع ومدونة إسلام ثابت (eslamtgd.top) للاستفسارات التقنية أو التعاون الإعلاني.",
    canonical: `${DOMAIN}/contact/`,
    relRoot
  })}
<body id="top">
  ${renderHeader(relRoot, "")}
  <main id="main-content" class="shell blog-main">
    <div class="legal-card" data-reveal>
      <h1>اتصل بنا (Contact Us)</h1>
      <p>نسعد دائماً بتواصلكم سواء للاستفسار عن الشروحات التقنية المنشورة في المدونة، اقتراح مواضيع جديدة، الإعلانات والرعايات، أو طلب إنتاج فيديو بالذكاء الاصطناعي لعلامتكم التجارية.</p>

      <h2>قنوات التواصل الرسمية المباشرة</h2>
      <ul>
        <li><strong>البريد الإلكتروني الرسمي:</strong> <a href="mailto:${EMAIL}" class="text-accent">${EMAIL}</a></li>
        <li><strong>واتساب للأعمال والمشاريع:</strong> <a href="https://wa.me/201015772369" target="_blank" rel="noopener noreferrer" class="text-accent" style="direction:ltr;display:inline-block">+20 101 577 2369</a></li>
      </ul>

      <h2>نموذج المراسلة السريع</h2>
      <form id="contact-form" class="contact-form" data-email="${EMAIL}" novalidate>
        <div class="field-group">
          <label for="contact-name">الاسم الكريم</label>
          <input type="text" id="contact-name" name="uname" required placeholder="اكتب اسمك..." />
          <span class="field-error">يرجى إدخال الاسم الكريم قبل الإرسال.</span>
        </div>
        <div class="field-group">
          <label for="contact-email">البريد الإلكتروني (اختياري)</label>
          <input type="email" id="contact-email" name="uemail" placeholder="name@example.com" style="direction:ltr" />
          <span class="field-error">صيغة البريد الإلكتروني غير صحيحة. يرجى كتابة بريد صالح مثل name@example.com.</span>
        </div>
        <div class="field-group">
          <label for="contact-subj">عنوان الرسالة</label>
          <input type="text" id="contact-subj" name="subj" required placeholder="استفسار، تعاون إعلاني، اقتراح مقال..." />
          <span class="field-error">يرجى كتابة عنوان مختصر للرسالة.</span>
        </div>
        <div class="field-group">
          <label for="contact-msg">تفاصيل الرسالة</label>
          <textarea id="contact-msg" name="msg" rows="4" required placeholder="اكتب رسالتك هنا..."></textarea>
          <span class="field-error">يرجى كتابة تفاصيل الرسالة قبل الإرسال.</span>
        </div>
        <div id="contact-feedback" class="contact-feedback" role="status"></div>
        <button type="submit" class="btn btn-primary button-md" style="justify-self:start">إرسال الرسالة عبر البريد ✉</button>
      </form>
    </div>
  </main>
  ${renderFooter(relRoot)}
  <script type="module" src="${relRoot}blog/js/blog-ui.js"></script>
</body>
</html>`;

  writeFileEnsured("privacy-policy/index.html", privacyHtml);
  writeFileEnsured("terms/index.html", termsHtml);
  writeFileEnsured("about/index.html", aboutHtml);
  writeFileEnsured("contact/index.html", contactHtml);
}

// 5. Build ads.txt & Complete Sitemap
function buildAdsAndSitemap() {
  const adsTxt = `# Google AdSense ads.txt for eslamtgd.top
# استبدل pub-0000000000000000 برقم الناشر الخاص بك فور تفعيل حساب Google AdSense
google.com, pub-9846032428663106, DIRECT, f08c47fec0942fa0`;
  writeFileEnsured("ads.txt", adsTxt);

  const urls = [
    { loc: `${DOMAIN}/`, priority: "1.0" },
    { loc: `${DOMAIN}/blog/`, priority: "0.95" },
    ...CATEGORIES.map((c) => ({ loc: `${DOMAIN}/blog/${c.slug}/`, priority: "0.85" })),
    ...ARTICLES.map((a) => ({ loc: `${DOMAIN}/blog/${a.category}/${a.slug}/`, priority: "0.80" })),
    { loc: `${DOMAIN}/about/`, priority: "0.60" },
    { loc: `${DOMAIN}/contact/`, priority: "0.60" },
    { loc: `${DOMAIN}/privacy-policy/`, priority: "0.50" },
    { loc: `${DOMAIN}/terms/`, priority: "0.50" }
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n")}
</urlset>
`;
  writeFileEnsured("sitemap.xml", sitemap);
}

for (const oldFile of ["hub.html", "js/hub.js", "js/articles-data.js"]) {
  const full = path.join(__dirname, oldFile);
  if (fs.existsSync(full)) fs.unlinkSync(full);
}

buildBlogHome();
buildCategoryPages();
buildArticlePages();
buildCompliancePages();
buildAdsAndSitemap();
console.log(`Successfully generated /blog/, ${CATEGORIES.length} category sub-URLs, ${ARTICLES.length} SEO articles, 4 AdSense policy pages, ads.txt, and sitemap.xml.`);
