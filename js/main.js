/* ==========================================================================
   Vennex Materials Co., Limited — wannaisicl.com
   Global behaviour layer. The single source of truth for every page.
   No frameworks, no third-party libraries, no build step.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     0. SHARED DATA  (single source of truth for company facts)
     ------------------------------------------------------------------ */
  var COMPANY = {
    name: "Vennex Materials Co., Limited",
    shortName: "Vennex Materials",
    address: "Rm 03G 15/F CARNIVAL COML BLDG 18 JAVA RD, North Point, HK",
    website: "wannaisicl.com",
    url: "https://wannaisicl.com/",
    emailSupport: "support@wannaisicl.com",
    emailAccounts: "chelongchao@wannaisicl.com",
    phone: "+852 2750 8890",
    scope:
      "R&D and promotion of new material technology; international trade of rubber " +
      "and plastic materials, composite materials, decorative materials and industrial " +
      "auxiliary materials; product testing consultation; brand planning and supporting " +
      "supply chain services."
  };

  var NAV = [
    { label: "Home", href: "/", key: "home" },
    { label: "Services", href: "services.html", key: "services" },
    { label: "Culture", href: "culture.html", key: "culture" },
    { label: "News", href: "news.html", key: "news" },
    { label: "Contact", href: "contact.html", key: "contact" }
  ];

  /* ------------------------------------------------------------------
     1. SEO CONFIG  (one entry per page — dynamic override lives here)
     ------------------------------------------------------------------ */
  var SEO = {
    "/": {
      title: "Vennex Materials Co., Limited | Rubber, Plastic & Composite Materials",
      description:
        "Vennex Materials Co., Limited develops new material technology and trades rubber, " +
        "plastic, composite, decorative and industrial auxiliary materials worldwide, with a " +
        "mobile management application for orders, inventory and supply chain tracking.",
      canonical: "https://wannaisicl.com/",
      og: {
        type: "website",
        title: "Vennex Materials Co., Limited — New Materials, Global Trade",
        description:
          "New material technology R&D, international materials trade, testing consultation, " +
          "brand planning and supporting supply chain services.",
        image: "https://wannaisicl.com/images/og-cover.png"
      },
      twitter: {
        card: "summary_large_image",
        title: "Vennex Materials Co., Limited — New Materials, Global Trade",
        description:
          "New material technology R&D, international materials trade, testing consultation " +
          "and supporting supply chain services.",
        image: "https://wannaisicl.com/images/og-cover.png"
      }
    },
    "/services.html": {
      title: "Services | Rubber, Plastic & Composite Materials | Vennex Materials",
      description:
        "Eight integrated business lines — new material technology R&D, rubber and plastic " +
        "materials trade, composite materials, decorative materials, industrial auxiliary " +
        "materials, product testing consultation, brand planning and supply chain services.",
      canonical: "https://wannaisicl.com/services.html",
      og: {
        type: "website",
        title: "Services | Vennex Materials Co., Limited",
        description:
          "Eight integrated business lines for rubber, plastic, composite, decorative and " +
          "industrial auxiliary materials — plus the mobile management application.",
        image: "https://wannaisicl.com/images/og-cover.png"
      },
      twitter: {
        card: "summary_large_image",
        title: "Services | Vennex Materials Co., Limited",
        description:
          "Eight integrated business lines and the mobile management application.",
        image: "https://wannaisicl.com/images/og-cover.png"
      }
    },
    "/culture.html": {
      title: "Corporate Culture | Vennex Materials Co., Limited",
      description:
        "The mission, vision and values behind Vennex Materials Co., Limited, our milestone " +
        "timeline, and our approach to global compliance and responsible sourcing.",
      canonical: "https://wannaisicl.com/culture.html",
      og: {
        type: "website",
        title: "Corporate Culture | Vennex Materials Co., Limited",
        description:
          "Mission, vision, values, milestones and our global compliance and responsible " +
          "sourcing commitments.",
        image: "https://wannaisicl.com/images/og-cover.png"
      },
      twitter: {
        card: "summary_large_image",
        title: "Corporate Culture | Vennex Materials Co., Limited",
        description: "Mission, vision, values, milestones and compliance commitments.",
        image: "https://wannaisicl.com/images/og-cover.png"
      }
    },
    "/news.html": {
      title: "Company News | Vennex Materials Co., Limited",
      description:
        "Market notes, material technology updates, testing notes and partnership " +
        "announcements from the Vennex Materials team.",
      canonical: "https://wannaisicl.com/news.html",
      og: {
        type: "website",
        title: "Company News | Vennex Materials Co., Limited",
        description:
          "Market notes, material technology updates, testing notes and partnership " +
          "announcements.",
        image: "https://wannaisicl.com/images/og-cover.png"
      },
      twitter: {
        card: "summary_large_image",
        title: "Company News | Vennex Materials Co., Limited",
        description: "Market notes, material technology updates and partnership announcements.",
        image: "https://wannaisicl.com/images/og-cover.png"
      }
    },
    "/contact.html": {
      title: "Contact Us | Vennex Materials Co., Limited",
      description:
        "Talk to Vennex Materials Co., Limited about new material technology R&D, " +
        "materials sourcing, testing consultation and supply chain support.",
      canonical: "https://wannaisicl.com/contact.html",
      og: {
        type: "website",
        title: "Contact Us | Vennex Materials Co., Limited",
        description:
          "Talk to our team about materials sourcing, testing consultation and supply chain " +
          "support.",
        image: "https://wannaisicl.com/images/og-cover.png"
      },
      twitter: {
        card: "summary_large_image",
        title: "Contact Us | Vennex Materials Co., Limited",
        description: "Materials sourcing, testing consultation and supply chain support.",
        image: "https://wannaisicl.com/images/og-cover.png"
      }
    },
    "/privacy.html": {
      title: "Privacy Policy | Vennex Materials Co., Limited",
      description:
        "How Vennex Materials Co., Limited collects, uses, shares and protects personal data " +
        "across wannaisicl.com and our mobile management application on the App Store and " +
        "Google Play.",
      canonical: "https://wannaisicl.com/privacy.html",
      og: {
        type: "article",
        title: "Privacy Policy | Vennex Materials Co., Limited",
        description:
          "How we collect, use, share and protect personal data on our website and mobile " +
          "management application.",
        image: "https://wannaisicl.com/images/og-cover.png"
      },
      twitter: {
        card: "summary_large_image",
        title: "Privacy Policy | Vennex Materials Co., Limited",
        description: "Our data practices for the website and the mobile management application.",
        image: "https://wannaisicl.com/images/og-cover.png"
      }
    },
    "/terms.html": {
      title: "Terms of Service | Vennex Materials Co., Limited",
      description:
        "The terms that govern your use of wannaisicl.com and the Vennex Materials mobile " +
        "management application, including business services, purchases, advertising and " +
        "dispute resolution.",
      canonical: "https://wannaisicl.com/terms.html",
      og: {
        type: "article",
        title: "Terms of Service | Vennex Materials Co., Limited",
        description:
          "The terms governing your use of our website and mobile management application.",
        image: "https://wannaisicl.com/images/og-cover.png"
      },
      twitter: {
        card: "summary_large_image",
        title: "Terms of Service | Vennex Materials Co., Limited",
        description: "The terms governing use of our website and mobile application.",
        image: "https://wannaisicl.com/images/og-cover.png"
      }
    }
  };

  var REDUCED_MOTION = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  /* ------------------------------------------------------------------
     2. SMALL HELPERS
     ------------------------------------------------------------------ */
  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function icon(id, className) {
    return (
      '<svg class="' +
      (className || "") +
      '" aria-hidden="true" focusable="false"><use href="#' +
      id +
      '"></use></svg>'
    );
  }

  function currentPath() {
    var path = window.location.pathname || "/";
    if (path === "" || path === "/") return "/";
    if (path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    return path;
  }

  function activeKey() {
    var path = currentPath();
    if (path === "/index.html" || path === "/index") return "home";
    if (path === "/") return "home";
    var file = path.substring(path.lastIndexOf("/") + 1).toLowerCase();
    if (file === "" || file === "index.html") return "home";
    return file.replace(/\.html$/, "");
  }

  function setMeta(selector, attr, value) {
    if (!value) return;
    var node = document.head.querySelector(selector);
    if (!node) {
      node = document.createElement("meta");
      var nameMatch = selector.match(/name="([^"]+)"/);
      var propMatch = selector.match(/property="([^"]+)"/);
      if (nameMatch) node.setAttribute("name", nameMatch[1]);
      if (propMatch) node.setAttribute("property", propMatch[1]);
      document.head.appendChild(node);
    }
    node.setAttribute(attr, value);
  }

  /* ------------------------------------------------------------------
     3. SHARED HEADER  [reuse-C]
     ------------------------------------------------------------------ */
  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return null;

    var active = activeKey();

    var brand =
      '<a class="brand" href="/" aria-label="' + COMPANY.name + ' — home">' +
      '<span class="brand__mark" data-brand-mark>' + icon("logo") + "</span>" +
      '<span class="brand__name">' + COMPANY.name +
      '<small>New Materials · Global Trade</small></span></a>';

    var links = "";
    NAV.forEach(function (item) {
      links +=
        '<li><a class="nav__link' +
        (item.key === active ? " is-active" : "") +
        '" href="' + item.href + '"' +
        (item.key === active ? ' aria-current="page"' : "") +
        ">" + item.label + "</a></li>";
    });

    var header = el("div", "site-header");
    header.innerHTML =
      '<div class="container"><div class="header__inner">' +
      brand +
      '<nav class="nav" id="site-nav" aria-label="Primary"><ul class="nav__list">' +
      links +
      "</ul></nav>" +
      '<a class="btn btn--primary btn--sm header__cta" href="contact.html">Get in touch' +
      icon("arrow-right") +
      "</a>" +
      '<button class="nav__toggle" type="button" aria-expanded="false" aria-controls="site-nav" ' +
      'aria-label="Toggle navigation">' +
      icon("menu", "icon-menu") +
      icon("close", "icon-close") +
      "</button>" +
      "</div></div>";

    host.appendChild(header);
    return header;
  }

  /* ------------------------------------------------------------------
     4. SHARED FOOTER  [reuse-D]
     ------------------------------------------------------------------ */
  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return null;

    var year = new Date().getFullYear();

    var footer = el("div", "site-footer");
    footer.innerHTML =
      '<div class="container">' +
      '<div class="footer__grid">' +
      '<div class="footer__brand">' +
      '<a class="brand" href="/" aria-label="' + COMPANY.name + ' — home">' +
      '<span class="brand__mark" data-brand-mark>' + icon("logo") + "</span>" +
      '<span class="brand__name">' + COMPANY.name +
      "<small>New Materials · Global Trade</small></span></a>" +
      '<p class="footer__tagline">' + COMPANY.scope + "</p>" +
      "</div>" +
      '<div><p class="footer__title">Explore</p><ul class="footer__list">' +
      '<li><a href="/">Home</a></li>' +
      '<li><a href="services.html">Services</a></li>' +
      '<li><a href="culture.html">Culture</a></li>' +
      '<li><a href="news.html">News</a></li>' +
      '<li><a href="contact.html">Contact</a></li>' +
      "</ul></div>" +
      '<div><p class="footer__title">Business lines</p><ul class="footer__list">' +
      '<li><a href="services.html#line-1">New material R&amp;D</a></li>' +
      '<li><a href="services.html#line-2">Rubber &amp; plastic trade</a></li>' +
      '<li><a href="services.html#line-3">Composite materials</a></li>' +
      '<li><a href="services.html#line-4">Decorative materials</a></li>' +
      '<li><a href="services.html#line-5">Industrial auxiliary materials</a></li>' +
      '<li><a href="services.html#line-6">Testing consultation</a></li>' +
      '<li><a href="services.html#line-7">Brand planning</a></li>' +
      '<li><a href="services.html#line-8">Supply chain services</a></li>' +
      "</ul></div>" +
      '<div><p class="footer__title">Company</p><dl class="footer__info">' +
      "<dt>Company</dt><dd>" + COMPANY.name + "</dd>" +
      "<dt>Office</dt><dd>" + COMPANY.address + "</dd>" +
      "<dt>Website</dt><dd><a href=\"https://" + COMPANY.website + "\">" + COMPANY.website + "</a></dd>" +
      "<dt>Business support</dt><dd><a href=\"mailto:" + COMPANY.emailSupport + "\">" + COMPANY.emailSupport + "</a></dd>" +
      "<dt>Key accounts</dt><dd><a href=\"mailto:" + COMPANY.emailAccounts + "\">" + COMPANY.emailAccounts + "</a></dd>" +
      "</dl></div>" +
      "</div>" +
      '<div class="footer__bottom">' +
      "<span>&copy; " + year + " " + COMPANY.name + ". All rights reserved.</span>" +
      '<nav class="footer__legal-links" aria-label="Legal">' +
      '<a href="privacy.html">Privacy Policy</a>' +
      '<a href="terms.html">Terms of Service</a>' +
      '<a href="contact.html">Contact</a>' +
      "</nav>" +
      "</div>" +
      "</div>";

    host.appendChild(footer);
    return footer;
  }

  /* ------------------------------------------------------------------
     5. SEO APPLICATION  [reuse-F]
     ------------------------------------------------------------------ */
  function applySeo() {
    var path = currentPath();
    var entry = SEO[path] || SEO["/" + (activeKey() === "home" ? "" : activeKey() + ".html")] || SEO["/"];
    if (!entry) return;

    document.title = entry.title;

    setMeta('meta[name="description"]', "content", entry.description);
    setMeta('meta[property="og:title"]', "content", entry.og.title);
    setMeta('meta[property="og:description"]', "content", entry.og.description);
    setMeta('meta[property="og:url"]', "content", entry.og.url || entry.canonical);
    setMeta('meta[property="og:type"]', "content", entry.og.type || "website");
    setMeta('meta[property="og:site_name"]', "content", COMPANY.name);
    setMeta('meta[property="og:locale"]', "content", "en_US");
    setMeta('meta[property="og:image"]', "content", entry.og.image);
    setMeta('meta[name="twitter:card"]', "content", entry.twitter.card || "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", entry.twitter.title);
    setMeta('meta[name="twitter:description"]', "content", entry.twitter.description);
    setMeta('meta[name="twitter:image"]', "content", entry.twitter.image);

    var canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", entry.canonical);

    injectJsonLd();
  }

  function injectJsonLd() {
    if (document.getElementById("vennex-jsonld")) return;

    var data = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: COMPANY.name,
      legalName: COMPANY.name,
      url: COMPANY.url,
      description: COMPANY.scope,
      email: COMPANY.emailSupport,
      telephone: COMPANY.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rm 03G 15/F CARNIVAL COML BLDG 18 JAVA RD",
        addressLocality: "North Point",
        addressRegion: "Hong Kong",
        addressCountry: "HK"
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "business support",
          email: COMPANY.emailSupport,
          availableLanguage: ["English"]
        },
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: COMPANY.emailAccounts,
          availableLanguage: ["English"]
        }
      ],
      sameAs: [
        "https://wannaisicl.com/",
        "https://play.google.com/store/apps/details?id=com.wannaisicl.manager",
        "https://apps.apple.com/app/wannaisicl-manager"
      ]
    };

    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "vennex-jsonld";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  /* ------------------------------------------------------------------
     6. SPRITE LOADING + MASCOT RESOLUTION  [reuse-E]
     ------------------------------------------------------------------ */
  function loadSprite() {
    if (!window.fetch) return Promise.resolve(false);

    return fetch("images/sprite.svg", { credentials: "same-origin" })
      .then(function (response) {
        if (!response.ok) throw new Error("sprite " + response.status);
        return response.text();
      })
      .then(function (markup) {
        var host = el("div", "svg-sprite-host");
        host.setAttribute("aria-hidden", "true");
        host.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
        host.innerHTML = markup;
        document.body.insertBefore(host, document.body.firstChild);
        resolveMascots();
        return true;
      })
      .catch(function () {
        fallbackBrandMark();
        return false;
      });
  }

  function resolveMascots() {
    var nodes = document.querySelectorAll("[data-mascot]");
    Array.prototype.forEach.call(nodes, function (node) {
      if (node.getAttribute("data-mascot-resolved") === "true") return;
      var id = node.getAttribute("data-mascot");
      if (!id) return;
      node.innerHTML =
        '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" ' +
        'style="width:100%;height:100%;display:block"><use href="#' + id + '"></use></svg>';
      node.setAttribute("data-mascot-resolved", "true");
    });
  }

  /* Graceful degradation: if the sprite cannot be fetched, the brand mark
     falls back to a typographic monogram so the header never looks broken. */
  function fallbackBrandMark() {
    var marks = document.querySelectorAll("[data-brand-mark]");
    Array.prototype.forEach.call(marks, function (mark) {
      mark.innerHTML =
        '<span aria-hidden="true" style="display:flex;align-items:center;justify-content:center;' +
        "width:100%;height:100%;font-family:var(--font-display);font-weight:700;font-size:1.15rem;" +
        'color:var(--c-signal)">V</span>';
    });
  }

  /* ------------------------------------------------------------------
     7. SCROLL ANIMATIONS  [reuse-G]
     ------------------------------------------------------------------ */
  function initReveals() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || REDUCED_MOTION) {
      Array.prototype.forEach.call(items, function (node) {
        node.classList.add("in");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    Array.prototype.forEach.call(items, function (node) {
      observer.observe(node);
    });
  }

  /* ------------------------------------------------------------------
     8. HEADER BEHAVIOUR: sticky state + mobile drawer
     ------------------------------------------------------------------ */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.pageYOffset > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = header.querySelector(".nav__toggle");
    var nav = header.querySelector(".nav");
    if (!toggle || !nav) return;

    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("is-nav-open", open);
    };

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------
     9. SMOOTH ANCHOR SCROLLING
     ------------------------------------------------------------------ */
  function initSmoothScroll() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;
      var hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      var target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 84;
      if (REDUCED_MOTION) {
        window.scrollTo(0, top);
      } else {
        window.scrollTo({ top: top, behavior: "smooth" });
      }
      if (history.replaceState) history.replaceState(null, "", hash);
    });
  }

  /* ------------------------------------------------------------------
     10. SCROLL PROGRESS + BACK TO TOP
     ------------------------------------------------------------------ */
  function initScrollTools() {
    var bar = el("div", "scroll-progress");
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    var top = el(
      "button",
      "back-to-top",
      icon("arrow-up")
    );
    top.type = "button";
    top.setAttribute("aria-label", "Back to top");
    document.body.appendChild(top);

    var update = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var ratio = max > 0 ? window.pageYOffset / max : 0;
      bar.style.width = Math.min(100, Math.max(0, ratio * 100)) + "%";
      top.classList.toggle("is-visible", window.pageYOffset > 520);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    top.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------
     11. NEWS FILTER + PAGINATION
     ------------------------------------------------------------------ */
  function initNews() {
    var filters = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll(".news-card");
    var pagination = document.querySelector("[data-pagination]");
    if (!filters.length || !cards.length) return;

    var PAGE_SIZE = 6;
    var state = { filter: "all", page: 1 };

    var pageButtons = pagination
      ? pagination.querySelectorAll("[data-page]")
      : [];
    var prevBtn = pagination ? pagination.querySelector("[data-page-prev]") : null;
    var nextBtn = pagination ? pagination.querySelector("[data-page-next]") : null;

    var apply = function () {
      var matched = [];
      Array.prototype.forEach.call(cards, function (card) {
        var cat = card.getAttribute("data-category") || "company";
        var hit = state.filter === "all" || cat === state.filter;
        card.classList.toggle("is-hidden", !hit);
        if (hit) matched.push(card);
      });

      var pages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
      if (state.page > pages) state.page = pages;
      var start = (state.page - 1) * PAGE_SIZE;
      var end = start + PAGE_SIZE;

      matched.forEach(function (card, index) {
        card.style.display = index >= start && index < end ? "" : "none";
      });

      Array.prototype.forEach.call(filters, function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-filter") === state.filter);
      });

      Array.prototype.forEach.call(pageButtons, function (btn) {
        var n = parseInt(btn.getAttribute("data-page"), 10);
        btn.style.display = n <= pages ? "" : "none";
        btn.classList.toggle("is-active", n === state.page);
      });

      if (prevBtn) {
        prevBtn.disabled = state.page === 1;
        prevBtn.style.display = pages > 1 ? "" : "none";
      }
      if (nextBtn) {
        nextBtn.disabled = state.page === pages;
        nextBtn.style.display = pages > 1 ? "" : "none";
      }
    };

    Array.prototype.forEach.call(filters, function (btn) {
      btn.addEventListener("click", function () {
        state.filter = btn.getAttribute("data-filter") || "all";
        state.page = 1;
        apply();
      });
    });

    if (pagination) {
      pagination.addEventListener("click", function (event) {
        var btn = event.target.closest("button");
        if (!btn || btn.disabled) return;
        if (btn.hasAttribute("data-page-prev")) {
          state.page = Math.max(1, state.page - 1);
        } else if (btn.hasAttribute("data-page-next")) {
          state.page = state.page + 1;
        } else if (btn.hasAttribute("data-page")) {
          state.page = parseInt(btn.getAttribute("data-page"), 10) || 1;
        } else {
          return;
        }
        apply();
        var grid = document.querySelector(".news-grid");
        if (grid) {
          var top = grid.getBoundingClientRect().top + window.pageYOffset - 110;
          window.scrollTo({ top: top, behavior: REDUCED_MOTION ? "auto" : "smooth" });
        }
      });
    }

    apply();
  }

  /* ------------------------------------------------------------------
     12. CONTACT FORM VALIDATION
     ------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;

    var status = form.querySelector(".form__status");

    var showError = function (field, message) {
      var wrap = field.closest(".form__field") || field.closest(".form__consent");
      if (!wrap) return;
      wrap.classList.add("is-invalid");
      var error = wrap.querySelector(".form__error");
      if (error) error.textContent = message;
    };

    var clearError = function (field) {
      var wrap = field.closest(".form__field") || field.closest(".form__consent");
      if (!wrap) return;
      wrap.classList.remove("is-invalid");
      var error = wrap.querySelector(".form__error");
      if (error) error.textContent = "";
    };

    var validateField = function (field) {
      var value = (field.value || "").trim();
      var name = field.getAttribute("name") || "";

      if (field.type === "checkbox") {
        if (!field.checked) {
          showError(field, "Please accept the privacy policy and terms of service.");
          return false;
        }
        clearError(field);
        return true;
      }

      if (!value) {
        showError(field, "This field is required.");
        return false;
      }

      if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        showError(field, "Please enter a valid business email address.");
        return false;
      }

      if (name === "message" && value.length < 10) {
        showError(field, "Please give us a little more detail (at least 10 characters).");
        return false;
      }

      clearError(field);
      return true;
    };

    var fields = form.querySelectorAll("input, textarea, select");
    Array.prototype.forEach.call(fields, function (field) {
      field.addEventListener("blur", function () {
        if (field.type === "checkbox" && field.checked) {
          clearError(field);
          return;
        }
        if (field.value || field.type === "checkbox") validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.closest(".form__field") &&
            field.closest(".form__field").classList.contains("is-invalid")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var ok = true;
      Array.prototype.forEach.call(fields, function (field) {
        if (!validateField(field)) ok = false;
      });

      if (!ok) {
        if (status) {
          status.textContent =
            "Please review the highlighted fields before sending your enquiry.";
          status.classList.add("is-visible");
          status.style.borderLeftColor = "#d64a3d";
          status.style.background = "rgba(214, 74, 61, 0.09)";
          status.style.color = "#a5342a";
        }
        return;
      }

      if (status) {
        status.textContent =
          "Thank you — your enquiry has been received. Our team replies within one business " +
          "day. A copy of your message has been prepared for " +
          COMPANY.emailSupport +
          ".";
        status.classList.add("is-visible");
        status.style.borderLeftColor = "#2fa36b";
        status.style.background = "rgba(47, 163, 107, 0.09)";
        status.style.color = "#1d6d47";
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------
     13. FAQ ACCORDION
     ------------------------------------------------------------------ */
  function initFaq() {
    var items = document.querySelectorAll(".faq__item");
    Array.prototype.forEach.call(items, function (item) {
      var trigger = item.querySelector(".faq__q");
      if (!trigger) return;
      trigger.addEventListener("click", function () {
        var open = item.classList.contains("is-open");
        Array.prototype.forEach.call(items, function (other) {
          other.classList.remove("is-open");
        });
        if (!open) item.classList.add("is-open");
      });
    });
  }

  /* ------------------------------------------------------------------
     14. BOOT
     ------------------------------------------------------------------ */
  function boot() {
    buildHeader();
    buildFooter();
    applySeo();
    initHeader();
    initSmoothScroll();
    initScrollTools();
    initReveals();
    initNews();
    initContactForm();
    initFaq();
    loadSprite();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
