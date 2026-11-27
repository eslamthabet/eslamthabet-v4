import { ADSENSE_CONFIG } from "./adsense-config.js";

const ICONS = {
  sun: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><circle cx="128" cy="128" r="56"/><path d="M128 36V16M62.95 62.95 48.81 48.81M36 128H16M62.95 193.05l-14.14 14.14M128 220v20M193.05 193.05l14.14 14.14M220 128h20M193.05 62.95l14.14-14.14"/></svg>`,
  moon: `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M210.69 158.18A96.78 96.78 0 0 1 192 160 96.08 96.08 0 0 1 97.82 45.31 88 88 0 1 0 210.69 158.18Z"/></svg>`
};

let scrollTicking = false;

document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Sync across Portfolio & Blog
  const savedTheme = localStorage.getItem("eslamtgd_theme") || "dark";
  applyTheme(savedTheme);

  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // 2. B7 Full-Height Mobile Menu Toggle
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
      setMobileMenu(!mobileDrawer.classList.contains("open"));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMobileMenu(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMobileMenu(false);
    });
  }

  // 3. B7 rAF-Throttled Top Scroll Progress Bar
  updateScrollProgress();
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

  // 4. B7 IntersectionObserver Scroll Reveals
  initScrollReveals();

  // 5. Live Search Filter on Category / Blog Index Pages + B9 Empty State
  const searchInput = document.getElementById("blog-search-input");
  if (searchInput) {
    const emptyEl = document.getElementById("blog-empty-state");
    const resetBtn = document.getElementById("blog-reset-search");
    function filterArticles() {
      const q = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;
      document.querySelectorAll("[data-article-card]").forEach((card) => {
        const match = !q || card.textContent.toLowerCase().includes(q);
        card.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });
      if (emptyEl) {
        emptyEl.style.display = visibleCount === 0 ? "flex" : "none";
      }
    }
    searchInput.addEventListener("input", filterArticles);
    resetBtn?.addEventListener("click", () => {
      searchInput.value = "";
      filterArticles();
      searchInput.focus();
    });
  }

  // 6. One-Click Copy Prompt Buttons inside Articles
  document.querySelectorAll("[data-copy-prompt]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-prompt");
      const pre = document.getElementById(targetId);
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        const orig = btn.textContent;
        btn.textContent = "تم نسخ البرومبت بنجاح ✓";
        setTimeout(() => {
          btn.textContent = orig;
        }, 2200);
      } catch {
        // Clipboard fallback
      }
    });
  });

  // 7. Copy Article Link Button
  document.getElementById("copy-article-url")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(window.location.href);
      const orig = btn.textContent;
      btn.textContent = "تم نسخ الرابط ✓";
      setTimeout(() => {
        btn.textContent = orig;
      }, 2000);
    } catch {
      // Clipboard fallback
    }
  });

  // 8. B10 Client-Side Contact Form Validation (Calm, inline errors — never alert())
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = contactForm.elements.uname;
      const emailInput = contactForm.elements.uemail;
      const subjInput = contactForm.elements.subj;
      const msgInput = contactForm.elements.msg;

      let valid = true;
      const setErr = (input, hasErr) => {
        input?.closest(".field-group")?.classList.toggle("has-error", hasErr);
        if (hasErr) valid = false;
      };

      setErr(nameInput, !nameInput?.value.trim());
      const emailVal = emailInput?.value.trim() || "";
      const emailOk = !emailVal || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      setErr(emailInput, !emailOk);
      setErr(subjInput, !subjInput?.value.trim());
      setErr(msgInput, !msgInput?.value.trim());

      if (!valid) return;

      const feedback = document.getElementById("contact-feedback");
      if (feedback) {
        feedback.textContent = "تم تجهيز رسالتك وفتح تطبيق البريد لإرسالها مباشرة.";
        feedback.classList.add("visible");
      }

      const s = encodeURIComponent(subjInput.value.trim() || "رسالة من موقع eslamtgd.top");
      const senderLine = emailVal
        ? `الاسم: ${nameInput.value.trim()}\nالبريد: ${emailVal}\n\n`
        : `الاسم: ${nameInput.value.trim()}\n\n`;
      const b = encodeURIComponent(senderLine + msgInput.value.trim());
      const targetEmail = contactForm.dataset.email || "eslamthabet@gmail.com";
      window.location.href = `mailto:${targetEmail}?subject=${s}&body=${b}`;
    });
  }

  // 9. Featured Latest-5 Slider (auto-rotate 4.4s, pause on hover/touch, dots)
  initFeaturedSlider();

  // 10. Smart Google AdSense Loader & Owner Preview Mode (?preview_ads=1)
  initAdSenseSlots();
});

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("eslamtgd_theme", theme);
  const icon = document.getElementById("theme-icon");
  if (icon) icon.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
}

function updateScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
  bar.style.transform = `scaleX(${ratio})`;
}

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
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
  );
  targets.forEach((el) => observer.observe(el));
}

function initAdSenseSlots() {
  const previewMode = new URLSearchParams(window.location.search).get("preview_ads") === "1";
  const slots = document.querySelectorAll(".ad-slot");
  if (!slots.length) return;

  if (
    ADSENSE_CONFIG.ADSENSE_ACTIVE &&
    ADSENSE_CONFIG.PUBLISHER_ID.startsWith("ca-pub-") &&
    !ADSENSE_CONFIG.PUBLISHER_ID.endsWith("0000000")
  ) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CONFIG.PUBLISHER_ID}`;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);

    slots.forEach((slotEl) => {
      const slotKey = slotEl.getAttribute("data-ad-position") || "IN_ARTICLE";
      const adSlotId = ADSENSE_CONFIG.SLOTS[slotKey] || ADSENSE_CONFIG.SLOTS.IN_ARTICLE;
      slotEl.classList.add("ad-visible");
      slotEl.innerHTML = `
        <span class="ad-slot-label">إعلان</span>
        <ins class="adsbygoogle"
             style="display:block;width:100%"
             data-ad-client="${ADSENSE_CONFIG.PUBLISHER_ID}"
             data-ad-slot="${adSlotId}"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
      `;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense initializes asynchronously
      }
    });
  } else if (previewMode) {
    slots.forEach((slotEl) => {
      const pos = slotEl.getAttribute("data-ad-position") || "AD_UNIT";
      slotEl.classList.add("ad-visible");
      slotEl.innerHTML = `
        <span class="ad-slot-label">Google AdSense Slot Preview · ${pos}</span>
        <strong class="body-4 text-accent">مساحة إعلانية جاهزة لـ Google AdSense</strong>
        <span class="caption-2 text-secondary">مخفية عن الزوار حالياً — تعمل تلقائياً فور تفعيل معرف الناشر في adsense-config.js</span>
      `;
    });
  }
}

function initFeaturedSlider() {
  const slider = document.getElementById("fp-slider");
  if (!slider) return;
  const slides = [...slider.querySelectorAll(".fp-slide")];
  const dots = [...slider.querySelectorAll(".fp-dot")];
  if (slides.length < 2) return;
  let current = 0;
  let timer = null;
  function go(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach((sl, k) => {
      sl.classList.toggle("active", k === current);
      sl.setAttribute("aria-hidden", k === current ? "false" : "true");
    });
    dots.forEach((d, k) => d.classList.toggle("active", k === current));
  }
  function start() {
    stop();
    timer = setInterval(() => go(current + 1), 4400);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  let hovering = false;
  slider.addEventListener("mouseenter", () => {
    hovering = true;
    stop();
  });
  slider.addEventListener("mouseleave", () => {
    hovering = false;
    start();
  });
  slider.addEventListener("touchstart", stop, { passive: true });
  slider.addEventListener(
    "touchend",
    () =>
      setTimeout(() => {
        if (!hovering) start();
      }, 2500),
    { passive: true }
  );
  dots.forEach((d) => {
    d.addEventListener("click", () => {
      go(Number(d.getAttribute("data-fp-dot")));
      stop();
      if (!hovering) start();
    });
  });
  start();
}
