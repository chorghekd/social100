/* ==========================================================================
   Social 100 Foundation — Shared Interactive Logic & Bilingual Engine
   ========================================================================== */

(function () {
  const I18N = window.S100_I18N || {};
  const DATA = window.S100_DATA || {};
  const STORAGE_KEY = "s100_lang";

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "mr") return urlLang;
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "mr";
  }

  let currentLang = getInitialLang();

  function t(key) {
    const dict = I18N[currentLang] || I18N.mr || {};
    return dict[key] !== undefined ? dict[key] : (I18N.mr && I18N.mr[key]) || key;
  }

  function currentPageName() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function renderHeaderAndFooter() {
    const active = currentPageName();
    const navItems = [
      { href: "index.html", key: "nav.home" },
      { href: "about.html", key: "nav.about" },
      { href: "process.html", key: "nav.process" },
      { href: "scholarships.html", key: "nav.scholarships" },
      { href: "testimonials.html", key: "nav.testimonials" },
      { href: "gallery.html", key: "nav.gallery" },
      { href: "become-member.html", key: "nav.member" },
      { href: "contact.html", key: "nav.contact" }
    ];

    const mainEl = document.querySelector("main");
    if (mainEl && !mainEl.id) mainEl.id = "main-content";

    const annSlot = document.getElementById("site-announcement");
    if (annSlot) {
      annSlot.innerHTML = `
        <a class="skip-link" href="#main-content" data-i18n="skip.toContent"></a>
        <div class="announcement-bar">
          <div class="container announcement-bar__inner">
            <div class="announcement-bar__links">
              <a class="announcement-pill" href="${DATA.finalListPdf}" target="_blank" rel="noopener">
                <span class="announcement-badge" data-i18n="ann.badge"></span>
                <span data-i18n="ann.list"></span> ↗
              </a>
              <a class="announcement-pill" href="scholarships.html">
                • <span data-i18n="ann.apply"></span>
              </a>
            </div>
            <div class="announcement-bar__meta">
              <span data-i18n="brand.reg"></span>
              <span class="social-mini">
                <a href="${DATA.facebook}" target="_blank" rel="noopener" aria-label="Facebook">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
                </a>
                <a href="${DATA.instagram}" target="_blank" rel="noopener" aria-label="Instagram">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                </a>
              </span>
            </div>
          </div>
        </div>
      `;
    }

    const headerSlot = document.getElementById("site-header");
    if (headerSlot) {
      const linksHtml = navItems
        .map(
          (item) =>
            `<a class="nav-link ${active === item.href ? "is-active" : ""}" href="${item.href}" data-i18n="${item.key}"></a>`
        )
        .join("");

      headerSlot.innerHTML = `
        <header class="site-header" id="sticky-header">
          <div class="container header-inner">
            <a class="brand" href="index.html">
              <div class="brand__logo-wrap">
                <img src="${DATA.logoUrl}" alt="Social 100 Foundation Logo" data-fallback="S100">
              </div>
              <div class="brand__text">
                <span class="brand__name" data-i18n="brand.name"></span>
                <span class="brand__tagline" data-i18n="brand.tagline"></span>
              </div>
            </a>

            <nav class="main-nav" aria-label="Primary Navigation">
              ${linksHtml}
            </nav>

            <div class="header-actions">
              <div class="lang-toggle" role="group" aria-label="Language Switcher">
                <button type="button" class="lang-toggle__btn ${currentLang === "mr" ? "is-active" : ""}" data-set-lang="mr">मराठी</button>
                <button type="button" class="lang-toggle__btn ${currentLang === "en" ? "is-active" : ""}" data-set-lang="en">EN</button>
              </div>
              <a class="btn btn--primary btn--sm" href="donate.html" data-i18n="nav.cta"></a>
              <button type="button" class="mobile-menu-btn" id="open-drawer" aria-label="Open menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
            </div>
          </div>
        </header>

        <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
          <div class="mobile-drawer__panel">
            <div class="mobile-drawer__head">
              <strong data-i18n="brand.name"></strong>
              <button type="button" class="mobile-drawer__close" id="close-drawer" aria-label="Close menu">✕</button>
            </div>
            <div class="lang-toggle" style="align-self:flex-start;">
              <button type="button" class="lang-toggle__btn ${currentLang === "mr" ? "is-active" : ""}" data-set-lang="mr">मराठी</button>
              <button type="button" class="lang-toggle__btn ${currentLang === "en" ? "is-active" : ""}" data-set-lang="en">EN</button>
            </div>
            <nav class="mobile-drawer__links">
              ${linksHtml}
              <a class="nav-link ${active === "donate.html" ? "is-active" : ""}" href="donate.html" data-i18n="nav.donate"></a>
            </nav>
            <a class="btn btn--primary" href="donate.html" data-i18n="nav.cta"></a>
            <div style="margin-top:auto;font-size:0.84rem;color:var(--text-muted);border-top:1px solid var(--border-soft);padding-top:1rem;">
              <div><strong>Helpline:</strong> <a href="tel:+919762901033">+91 9762901033</a></div>
              <div><a href="mailto:${DATA.email}">${DATA.email}</a></div>
            </div>
          </div>
        </div>
      `;
    }

    const footerSlot = document.getElementById("site-footer");
    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div class="footer-brand-box">
                  <div class="footer-logo-badge">
                    <img src="${DATA.logoUrl}" alt="Social 100 Foundation Logo" data-fallback="S100">
                  </div>
                  <div>
                    <h4 style="margin-bottom:0.15rem;" data-i18n="brand.name"></h4>
                    <span style="font-size:0.82rem;color:var(--saffron-400);" data-i18n="brand.motto"></span>
                  </div>
                </div>
                <p style="font-size:0.9rem;" data-i18n="footer.about"></p>
                <div class="social-mini" style="margin-top:0.75rem;">
                  <a href="${DATA.facebook}" target="_blank" rel="noopener" aria-label="Facebook">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
                  </a>
                  <a href="${DATA.instagram}" target="_blank" rel="noopener" aria-label="Instagram">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                  </a>
                </div>
              </div>

              <div>
                <h4 data-i18n="footer.colLinks"></h4>
                <ul class="footer-links">
                  <li><a href="index.html" data-i18n="nav.home"></a></li>
                  <li><a href="about.html" data-i18n="nav.about"></a></li>
                  <li><a href="process.html" data-i18n="nav.process"></a></li>
                  <li><a href="scholarships.html" data-i18n="nav.scholarships"></a></li>
                  <li><a href="testimonials.html" data-i18n="nav.testimonials"></a></li>
                  <li><a href="gallery.html" data-i18n="nav.gallery"></a></li>
                </ul>
              </div>

              <div>
                <h4 data-i18n="footer.colPrograms"></h4>
                <ul class="footer-links">
                  <li><a href="become-member.html" data-i18n="nav.member"></a></li>
                  <li><a href="testimonials.html#member-feedback" data-i18n="testi.jumpMembers"></a></li>
                  <li><a href="donate.html" data-i18n="nav.donate"></a></li>
                  <li><a href="contact.html" data-i18n="nav.contact"></a></li>
                  <li><a href="${DATA.brochureUrl}" target="_blank" rel="noopener" data-i18n="homeAbout.btnBrochure"></a></li>
                  <li><a href="${DATA.finalListPdf}" target="_blank" rel="noopener" data-i18n="ann.list"></a></li>
                </ul>
              </div>

              <div>
                <h4 data-i18n="footer.colContact"></h4>
                <ul class="footer-links">
                  <li data-i18n="footer.address"></li>
                  <li><a href="tel:+919762901033">+91 9762901033</a> / <a href="tel:+917588291372">7588291372</a></li>
                  <li><a href="mailto:${DATA.email}">${DATA.email}</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span data-i18n="footer.copy"></span>
              <span data-i18n="footer.reg"></span>
            </div>
          </div>
        </footer>
      `;
    }
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-list]").forEach((el) => {
      const items = t(el.getAttribute("data-i18n-list"));
      if (Array.isArray(items)) {
        el.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
      }
    });
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-lang") === currentLang);
    });

    const pageTitleKey = document.body.getAttribute("data-page-title");
    if (pageTitleKey) {
      document.title = `${t(pageTitleKey)} | ${t("brand.name")}`;
    }

    document.dispatchEvent(new CustomEvent("s100:langchange", { detail: { lang: currentLang } }));
  }

  function setLanguage(lang) {
    if (lang !== "mr" && lang !== "en") return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations();
  }

  function bindHeaderEvents() {
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest("[data-set-lang]");
      if (langBtn) {
        setLanguage(langBtn.getAttribute("data-set-lang"));
      }
    });

    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("open-drawer");
    const closeBtn = document.getElementById("close-drawer");
    if (drawer && openBtn && closeBtn) {
      const toggleDrawer = (open) => {
        drawer.classList.toggle("is-open", open);
        drawer.setAttribute("aria-hidden", String(!open));
      };
      openBtn.addEventListener("click", () => toggleDrawer(true));
      closeBtn.addEventListener("click", () => toggleDrawer(false));
      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) toggleDrawer(false);
      });
    }

    const sticky = document.getElementById("sticky-header");
    if (sticky) {
      window.addEventListener(
        "scroll",
        () => sticky.classList.toggle("is-scrolled", window.scrollY > 12),
        { passive: true }
      );
    }
  }

  function initImageFallbacks() {
    document.addEventListener(
      "error",
      (e) => {
        const img = e.target;
        if (img.tagName !== "IMG" || img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        const label = img.getAttribute("alt") || img.dataset.fallback || "Social 100 Foundation";
        const wrap = document.createElement("div");
        wrap.className = "img-fallback-placeholder";
        wrap.innerHTML = `<span>${label}</span>`;
        img.replaceWith(wrap);
      },
      true
    );
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach((group) => {
      const buttons = group.querySelectorAll("[data-tab-target]");
      const panels = group.querySelectorAll("[data-tab-panel]");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-tab-target");
          buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
          panels.forEach((p) =>
            p.classList.toggle("is-active", p.getAttribute("data-tab-panel") === target)
          );
        });
      });
    });
  }

  function renderTestimonials() {
    const container = document.getElementById("testimonials-grid");
    if (!container || !DATA.testimonials) return;
    const limit = parseInt(container.getAttribute("data-limit") || "0", 10);
    const list = limit > 0 ? DATA.testimonials.slice(0, limit) : DATA.testimonials;

    container.innerHTML = list
      .map((item) => {
        const name = currentLang === "mr" ? item.name_mr : item.name_en;
        const course = currentLang === "mr" ? item.course_mr : item.course_en;
        const quote = currentLang === "mr" ? item.quote_mr : item.quote_en;
        return `
          <article class="testimonial-card">
            <div class="testimonial-card__header">
              <img class="testimonial-card__avatar" src="${DATA.baseImg}${item.img}" alt="${name}" loading="lazy">
              <div>
                <h3 class="testimonial-card__name">${name}</h3>
                <div class="testimonial-card__meta">${course}</div>
              </div>
            </div>
            <p class="testimonial-card__quote">“${quote}”</p>
          </article>
        `;
      })
      .join("");
  }

  function renderCourseChips() {
    const eligWrap = document.getElementById("eligible-courses-chips");
    const exclWrap = document.getElementById("excluded-courses-chips");
    if (eligWrap && DATA.eligibleCourses) {
      eligWrap.innerHTML = DATA.eligibleCourses.map((c) => `<span class="chip">${c}</span>`).join("");
    }
    if (exclWrap && DATA.excludedCourses) {
      exclWrap.innerHTML = DATA.excludedCourses
        .map((c) => `<span class="chip chip--excluded">${c}</span>`)
        .join("");
    }
  }

  function initEligibilityChecker() {
    const btn = document.getElementById("check-eligibility-btn");
    const result = document.getElementById("eligibility-result");
    if (!btn || !result) return;

    function evaluate() {
      const district = document.getElementById("chk-district").value;
      const status = document.getElementById("chk-status").value;
      const course = document.getElementById("chk-course").value;

      let eligible = false;
      let msgMr = "";
      let msgEn = "";

      if (course === "traditional") {
        msgMr = "अपात्र: १०वी, १२वी किंवा BA / B.Sc. / B.Com अशा पारंपरिक अभ्यासक्रमांसाठी ही शिष्यवृत्ती दिली जात नाही.";
        msgEn = "Not Eligible: Scholarships are strictly for professional courses—not 10th, 12th, BA, B.Sc., or B.Com.";
      } else if (district === "rest") {
        msgMr = "अपात्र: सध्या पुणे जिल्हा (सर्व गरजू) आणि सातारा, सोलापूर, नाशिक, अहिल्या नगर (फक्त अनाथ विद्यार्थी) यांसाठीच शिष्यवृत्ती मर्यादित आहे.";
        msgEn = "Not Eligible: Currently limited to Pune District students, or orphan students from Satara, Solapur, Nashik, and Ahilyanagar.";
      } else if (district === "other4" && status !== "orphan") {
        msgMr = "अपात्र: सातारा, सोलापूर, नाशिक आणि अहिल्या नगर जिल्ह्यांतील फक्त अनाथ विद्यार्थीच अर्ज करू शकतात.";
        msgEn = "Not Eligible: From Satara, Solapur, Nashik, and Ahilyanagar, only orphan students are eligible.";
      } else {
        eligible = true;
        msgMr = "पात्र! तुम्ही प्राथमिक निकषांत बसता. ऑगस्ट–सप्टेंबरमध्ये अर्ज खुला झाल्यावर ६०% गरज व ४०% गुणवत्ता, मुलाखत आणि होम व्हिजिटद्वारे निवड केली जाते (कोणत्याही शिफारसीशिवाय).";
        msgEn = "Eligible! You meet the primary criteria. When applications open (Aug–Sep), selection is based on 60% need + 40% merit, an interview, and a home visit (zero recommendations allowed).";
      }

      result.className = `checker-result is-visible ${eligible ? "checker-result--eligible" : "checker-result--ineligible"}`;
      result.textContent = currentLang === "mr" ? msgMr : msgEn;
    }

    btn.addEventListener("click", evaluate);
    document.addEventListener("s100:langchange", () => {
      if (result.classList.contains("is-visible")) evaluate();
    });
  }

  function initVaultAndTracker() {
    const uploadBtn = document.getElementById("open-vault-form-btn");
    const uploadNote = document.getElementById("vault-config-note");
    const trackForm = document.getElementById("stage-tracker-form");
    const trackerPanel = document.getElementById("tracker-result-panel");
    if (!trackForm || !trackerPanel) return;

    const cfg = DATA.trackerConfig || {};
    if (uploadBtn) {
      if (cfg.googleFormUrl) {
        uploadBtn.setAttribute("href", cfg.googleFormUrl);
        uploadBtn.setAttribute("target", "_blank");
        uploadBtn.setAttribute("rel", "noopener");
      } else {
        uploadBtn.addEventListener("click", (e) => {
          e.preventDefault();
          if (uploadNote) uploadNote.classList.add("is-visible");
        });
      }
    }

    const stageKeys = [
      "Application Submitted",
      "Document Check",
      "Home Visit",
      "Committee Interview",
      "Result"
    ];

    let lastRecord = null;

    function renderRecord(rec) {
      lastRecord = rec;
      if (!rec) {
        trackerPanel.className = "tracker-panel is-visible";
        trackerPanel.innerHTML = `<p style="margin:0;color:var(--danger-text);font-weight:700;">${t("tracker.notFound")}</p>`;
        return;
      }

      const stageIdx = Math.max(0, stageKeys.indexOf(rec.stage));
      const labels = t("tracker.stages");
      const docStatus = (rec.docStatus || "Pending").toLowerCase();
      const badgeClass =
        docStatus.includes("verif")
          ? "status-badge--verified"
          : docStatus.includes("action")
          ? "status-badge--action"
          : "status-badge--pending";

      const badgeLabel =
        docStatus.includes("verif")
          ? t("tracker.statusVerified")
          : docStatus.includes("action")
          ? t("tracker.statusAction")
          : t("tracker.statusPending");

      const noteText =
        currentLang === "mr" ? rec.note_mr || rec.note || "" : rec.note_en || rec.note || "";

      const stepsHtml = stageKeys
        .map((key, idx) => {
          const stateClass = idx < stageIdx ? "is-done" : idx === stageIdx ? "is-active" : "";
          const marker = idx < stageIdx ? "✓" : String(idx + 1);
          return `
            <li class="step-item ${stateClass}">
              <div class="step-item__num">${marker}</div>
              <div>${Array.isArray(labels) ? labels[idx] : key}</div>
            </li>
          `;
        })
        .join("");

      trackerPanel.className = "tracker-panel is-visible";
      trackerPanel.innerHTML = `
        <div class="tracker-meta">
          <div>
            <strong>${rec.applicationId}</strong> • ${rec.applicant || ""}
            ${rec.course ? `<div style="font-size:0.84rem;color:var(--text-muted);">${rec.course}</div>` : ""}
          </div>
          <span class="status-badge ${badgeClass}">${badgeLabel}</span>
        </div>
        <ol class="stepper">${stepsHtml}</ol>
        ${noteText ? `<p style="margin:0;font-size:0.9rem;"><strong>${t("tracker.noteLabel")}</strong> ${noteText}</p>` : ""}
      `;
    }

    async function lookupApplication(appId, dob) {
      const cleanId = appId.trim().toUpperCase();
      const cleanDob = dob.trim();
      if (!cleanId || !cleanDob) return;

      if (cfg.appsScriptUrl) {
        try {
          const url = `${cfg.appsScriptUrl}?appId=${encodeURIComponent(cleanId)}&dob=${encodeURIComponent(cleanDob)}`;
          const res = await fetch(url);
          const data = await res.json();
          renderRecord(data && data.ok ? data : null);
          return;
        } catch (err) {
          renderRecord(null);
          return;
        }
      }

      const demo = DATA.demoApplications && DATA.demoApplications[cleanId];
      if (demo && demo.dob === cleanDob) {
        renderRecord({ applicationId: cleanId, ...demo });
      } else {
        renderRecord(null);
      }
    }

    trackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      lookupApplication(
        document.getElementById("trk-id").value,
        document.getElementById("trk-dob").value
      );
    });

    document.querySelectorAll("[data-demo-app]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-demo-app");
        const demo = DATA.demoApplications && DATA.demoApplications[id];
        if (!demo) return;
        document.getElementById("trk-id").value = id;
        document.getElementById("trk-dob").value = demo.dob;
        lookupApplication(id, demo.dob);
      });
    });

    document.addEventListener("s100:langchange", () => {
      if (trackerPanel.classList.contains("is-visible")) {
        renderRecord(lastRecord);
      }
    });
  }

  function initGallery() {
    const grid = document.getElementById("gallery-grid");
    const filterWrap = document.getElementById("gallery-filters");
    const lightbox = document.getElementById("gallery-lightbox");
    if (!grid || !DATA.gallery) return;

    let activeCat = "all";
    let filtered = DATA.gallery;
    let currentIndex = 0;

    function renderGrid() {
      filtered = activeCat === "all" ? DATA.gallery : DATA.gallery.filter((g) => g.cat === activeCat);
      grid.innerHTML = filtered
        .map((item, idx) => {
          const caption = currentLang === "mr" ? item.mr : item.en;
          return `
            <button type="button" class="gallery-item" data-gal-idx="${idx}" aria-label="${caption}">
              <img src="${DATA.baseImg}${item.src}" alt="${caption}" loading="lazy">
              <span class="gallery-item__caption">${caption}</span>
            </button>
          `;
        })
        .join("");
    }

    function openLightbox(idx) {
      if (!lightbox || !filtered[idx]) return;
      currentIndex = idx;
      const item = filtered[idx];
      const caption = currentLang === "mr" ? item.mr : item.en;
      lightbox.querySelector(".lightbox__img").src = `${DATA.baseImg}${item.src}`;
      lightbox.querySelector(".lightbox__img").alt = caption;
      lightbox.querySelector(".lightbox__caption").textContent = caption;
      lightbox.classList.add("is-open");
    }

    function closeLightbox() {
      if (lightbox) lightbox.classList.remove("is-open");
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-filter]");
        if (!pill) return;
        activeCat = pill.getAttribute("data-filter");
        filterWrap.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === pill));
        renderGrid();
      });
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gal-idx]");
      if (btn) openLightbox(parseInt(btn.getAttribute("data-gal-idx"), 10));
    });

    if (lightbox) {
      lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
      lightbox.querySelector(".lightbox__prev").addEventListener("click", () => {
        openLightbox((currentIndex - 1 + filtered.length) % filtered.length);
      });
      lightbox.querySelector(".lightbox__next").addEventListener("click", () => {
        openLightbox((currentIndex + 1) % filtered.length);
      });
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightbox((currentIndex - 1 + filtered.length) % filtered.length);
        if (e.key === "ArrowRight") openLightbox((currentIndex + 1) % filtered.length);
      });
    }

    renderGrid();
    document.addEventListener("s100:langchange", renderGrid);
  }

  function initForms() {
    document.querySelectorAll("[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fb = form.querySelector(".form-feedback");
        if (!fb) return;
        const type = form.getAttribute("data-demo-form");
        const msgs = {
          member: {
            mr: "प्रिव्ह्यू मोड (Preview Mode): ही प्रिव्ह्यू साईट असल्याने डेटा सेव्ह झाला नाही. प्रत्यक्ष सभासद नोंदणीसाठी +91 9762901033 किंवा socialhundredfoundation@gmail.com वर संपर्क साधा.",
            en: "Preview Mode: Form submission is disabled on this preview. To register as a member, please contact +91 9762901033 or socialhundredfoundation@gmail.com."
          },
          contact: {
            mr: "प्रिव्ह्यू मोड (Preview Mode): थेट संवादासाठी कृपया socialhundredfoundation@gmail.com किंवा +91 9762901033 वर संपर्क साधा.",
            en: "Preview Mode: Form submission is disabled on this preview. Please email socialhundredfoundation@gmail.com or call +91 9762901033 directly."
          },
          donate: {
            mr: "प्रिव्ह्यू मोड (Preview Mode): आर्थिक सहकार्यासाठी कृपया +91 9762901033 किंवा socialhundredfoundation@gmail.com वर संपर्क साधून अधिकृत बँक तपशील मिळवा.",
            en: "Preview Mode: Form submission is disabled on this preview. Please call +91 9762901033 or email socialhundredfoundation@gmail.com for official bank details."
          }
        };
        const chosen = msgs[type] || msgs.contact;
        fb.textContent = currentLang === "mr" ? chosen.mr : chosen.en;
        fb.classList.add("is-visible");
        form.reset();
      });
    });
  }

  function initScholarshipForm() {
    const form = document.getElementById("scholarship-application-form");
    const summaryCard = document.getElementById("apply-summary-card");
    const summaryRows = document.getElementById("apply-summary-rows");
    const receiptBanner = document.getElementById("apply-receipt-banner");
    if (!form || !summaryCard || !summaryRows) return;

    const MAX_BYTES = 2 * 1024 * 1024;
    const ALLOWED_EXT = ["pdf", "jpg", "jpeg", "png"];
    const panes = Array.from(form.querySelectorAll("[data-step-pane]"));
    const indicators = Array.from(document.querySelectorAll("[data-step-indicator]"));
    const prevBtn = document.getElementById("wizard-prev-btn");
    const nextBtn = document.getElementById("wizard-next-btn");
    const submitBtn = document.getElementById("wizard-submit-btn");
    const errBox = document.getElementById("wizard-error-msg");
    let step = 1;
    let lastReceipt = null;

    function syncConditionals() {
      form.querySelectorAll("[data-cond-source]").forEach((box) => {
        const src = document.getElementById(box.getAttribute("data-cond-source"));
        const want = box.getAttribute("data-cond-value");
        const active = src && src.value === want;
        box.classList.toggle("is-visible", Boolean(active));
      });
    }

    function validateFileInput(input) {
      const statusEl = form.querySelector(`[data-file-status="${input.id}"]`);
      const file = input.files && input.files[0];
      input.setCustomValidity("");
      if (!file) {
        if (statusEl) {
          statusEl.className = "file-status";
          statusEl.textContent = "";
        }
        return true;
      }
      const ext = (file.name.split(".").pop() || "").toLowerCase();
      if (!ALLOWED_EXT.includes(ext)) {
        const msg = t("apply.errFileType");
        input.setCustomValidity(msg);
        if (statusEl) {
          statusEl.className = "file-status file-status--err";
          statusEl.textContent = msg;
        }
        return false;
      }
      if (file.size > MAX_BYTES) {
        const msg = t("apply.errFileSize");
        input.setCustomValidity(msg);
        if (statusEl) {
          statusEl.className = "file-status file-status--err";
          statusEl.textContent = msg;
        }
        return false;
      }
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      if (statusEl) {
        statusEl.className = "file-status file-status--ok";
        statusEl.textContent = `✓ ${file.name} (${sizeKb} KB)`;
      }
      return true;
    }

    form.querySelectorAll('input[type="file"]').forEach((input) => {
      input.addEventListener("change", () => validateFileInput(input));
    });

    const totalFeeEl = document.getElementById("a-total-fee");
    const paidFeeEl = document.getElementById("a-paid-fee");
    const pendingFeeEl = document.getElementById("a-pending-fee");
    let pendingTouched = false;
    if (pendingFeeEl) {
      pendingFeeEl.addEventListener("input", () => { pendingTouched = true; });
    }
    [totalFeeEl, paidFeeEl].forEach((el) => {
      if (!el || !pendingFeeEl) return;
      el.addEventListener("input", () => {
        if (pendingTouched) return;
        const tot = parseFloat(totalFeeEl.value || "0");
        const paid = parseFloat(paidFeeEl.value || "0");
        if (!Number.isNaN(tot) && !Number.isNaN(paid) && tot >= paid) {
          pendingFeeEl.value = String(tot - paid);
        }
      });
    });

    function showStep(n) {
      step = n;
      panes.forEach((p) => p.classList.toggle("is-active", Number(p.getAttribute("data-step-pane")) === step));
      indicators.forEach((ind) => {
        const idx = Number(ind.getAttribute("data-step-indicator"));
        ind.classList.toggle("is-active", idx === step);
        ind.classList.toggle("is-done", idx < step);
      });
      prevBtn.style.visibility = step === 1 ? "hidden" : "visible";
      nextBtn.style.display = step === panes.length ? "none" : "inline-flex";
      submitBtn.style.display = step === panes.length ? "inline-flex" : "none";
      if (errBox) errBox.classList.remove("is-visible");
    }

    function validateCurrentStep() {
      const pane = panes.find((p) => Number(p.getAttribute("data-step-pane")) === step);
      if (!pane) return true;
      const fields = Array.from(pane.querySelectorAll("input, select, textarea"));
      for (const field of fields) {
        if (field.type === "file") validateFileInput(field);
        if (!field.checkValidity()) {
          field.reportValidity();
          if (errBox) {
            errBox.textContent = field.validationMessage || t("apply.errRequired");
            errBox.classList.add("is-visible");
          }
          return false;
        }
      }
      return true;
    }

    function fileToPayload(input) {
      return new Promise((resolve, reject) => {
        const file = input.files && input.files[0];
        if (!file) {
          resolve(null);
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = String(reader.result || "");
          const base64 = dataUrl.includes(",") ? dataUrl.split(",")[1] : dataUrl;
          resolve({
            field: input.name,
            name: file.name,
            mimeType: file.type || "application/octet-stream",
            size: file.size,
            base64
          });
        };
        reader.onerror = () => reject(new Error("File read failed"));
        reader.readAsDataURL(file);
      });
    }

    function renderReceipt(receipt) {
      lastReceipt = receipt;
      if (!receiptBanner) return;
      const files = Array.isArray(receipt.files) ? receipt.files : [];
      const filesListHtml = files.length
        ? `<div style="margin-top:0.65rem;font-weight:700;">${t("apply.uploadedFilesLabel")}</div><ul class="receipt-files">${files.map((f) => `<li>${f}</li>`).join("")}</ul>`
        : "";

      if (receipt.verified) {
        receiptBanner.className = "receipt-banner receipt-banner--verified";
        receiptBanner.innerHTML = `
          <h3 style="margin-bottom:0.35rem;color:inherit;">✓ ${t("apply.verifiedTitle")}</h3>
          <p style="margin-bottom:0.5rem;">${t("apply.verifiedBody")}</p>
          <div style="font-size:1.15rem;font-weight:800;">${t("apply.appIdLabel")}: ${receipt.applicationId}</div>
          ${filesListHtml}
        `;
      } else {
        receiptBanner.className = "receipt-banner receipt-banner--preview";
        receiptBanner.innerHTML = `
          <p style="margin-bottom:0;font-weight:600;">${t("apply.previewReceiptNotice")}</p>
          ${filesListHtml}
        `;
      }
    }

    function buildSummary() {
      const rows = [];
      form.querySelectorAll("input, select, textarea").forEach((el) => {
        if (el.type === "checkbox" || !el.name) return;
        const condBox = el.closest(".cond-field");
        if (condBox && !condBox.classList.contains("is-visible")) return;
        let val = "";
        if (el.type === "file") {
          const f = el.files && el.files[0];
          val = f ? `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)` : "";
        } else if (el.tagName === "SELECT" && el.selectedIndex >= 0) {
          val = el.value ? el.options[el.selectedIndex].textContent : "";
        } else {
          val = el.value;
        }
        if (!val) return;
        const lbl = form.querySelector(`label[for="${el.id}"]`);
        rows.push({
          label: lbl ? lbl.textContent : el.name,
          value: val
        });
      });
      summaryRows.innerHTML = rows
        .map((r) => `<div class="summary-item"><span class="summary-item__label">${r.label}</span><strong>${r.value}</strong></div>`)
        .join("");
    }

    form.addEventListener("change", syncConditionals);
    prevBtn.addEventListener("click", () => {
      if (step > 1) showStep(step - 1);
    });
    nextBtn.addEventListener("click", () => {
      if (validateCurrentStep() && step < panes.length) {
        showStep(step + 1);
        window.scrollTo({ top: document.getElementById("scholarship-wizard").offsetTop - 90, behavior: "smooth" });
      }
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateCurrentStep()) return;

      const fileInputs = Array.from(form.querySelectorAll('input[type="file"]'));
      const selectedFileNames = fileInputs
        .map((inp) => (inp.files && inp.files[0] ? inp.files[0].name : null))
        .filter(Boolean);

      const cfg = DATA.trackerConfig || {};
      if (cfg.appsScriptUrl) {
        submitBtn.disabled = true;
        const prevText = submitBtn.textContent;
        submitBtn.textContent = t("apply.submitting");
        if (errBox) errBox.classList.remove("is-visible");
        try {
          const fields = {};
          form.querySelectorAll("input, select, textarea").forEach((el) => {
            if (!el.name || el.type === "file") return;
            fields[el.name] = el.type === "checkbox" ? el.checked : el.value;
          });
          const files = (await Promise.all(fileInputs.map(fileToPayload))).filter(Boolean);
          const res = await fetch(cfg.appsScriptUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ fields, files })
          });
          const data = await res.json();
          if (!data || !data.ok) {
            throw new Error((data && data.error) || "UPLOAD_FAILED");
          }
          renderReceipt({
            verified: true,
            applicationId: data.applicationId,
            files: data.receivedFiles || selectedFileNames
          });
          buildSummary();
          form.style.display = "none";
          summaryCard.style.display = "block";
        } catch (err) {
          if (errBox) {
            errBox.textContent = t("apply.submitFailed");
            errBox.classList.add("is-visible");
          }
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = prevText;
        }
        return;
      }

      renderReceipt({ verified: false, files: selectedFileNames });
      buildSummary();
      form.style.display = "none";
      summaryCard.style.display = "block";
    });

    const printBtn = document.getElementById("apply-print-btn");
    const editBtn = document.getElementById("apply-edit-btn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
    if (editBtn) {
      editBtn.addEventListener("click", () => {
        summaryCard.style.display = "none";
        form.style.display = "block";
      });
    }

    document.addEventListener("s100:langchange", () => {
      if (summaryCard.style.display === "block") {
        if (lastReceipt) renderReceipt(lastReceipt);
        buildSummary();
      }
      form.querySelectorAll('input[type="file"]').forEach((inp) => {
        if (inp.files && inp.files[0]) validateFileInput(inp);
      });
    });

    syncConditionals();
    showStep(1);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initImageFallbacks();
    renderHeaderAndFooter();
    bindHeaderEvents();
    initTabs();
    renderTestimonials();
    renderCourseChips();
    initEligibilityChecker();
    initVaultAndTracker();
    initGallery();
    initForms();
    initScholarshipForm();
    applyTranslations();
    document.addEventListener("s100:langchange", renderTestimonials);
  });
})();
