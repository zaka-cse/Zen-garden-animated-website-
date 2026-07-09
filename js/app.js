/* =====================================================================
   ZEN GARDEN — interactions (vanilla JS)
   Framer-motion-style reveals, nav, tabs, lightbox, counters, forms.
   ===================================================================== */
(function () {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- Category glyphs (inline SVG) ---------- */
  const ICONS = {
    appetizer: '<path d="M12 3v18M8 3v6a4 4 0 0 0 8 0V3"/>',
    steak:     '<path d="M16 3a5 5 0 0 1 0 10H9a4 4 0 0 1 0-8h1"/><circle cx="8.5" cy="8" r="1.2"/><path d="M9 13v8"/>',
    kebab:     '<path d="M6 3v18"/><circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="11" r="2.4"/><circle cx="6" cy="16" r="2.4"/><path d="M15 4l4 4-8 8-4-4z"/>',
    seafood:   '<path d="M6 12c3-5 9-6 15-4-2 5-7 8-15 4Z"/><path d="M6 12c-2 1-3 3-3 3s2 1 3 0"/><circle cx="15" cy="10" r="1"/>',
    dessert:   '<path d="M5 21h14M6 21l1-8h10l1 8M12 13V9M9 9a3 3 0 0 1 6 0"/>',
    drink:     '<path d="M6 3h12l-1.5 7a5 5 0 0 1-9 0Z"/><path d="M12 17v4M9 21h6"/>',
    noodle:    '<path d="M4 8h16M5 8c0 6 3 10 7 10s7-4 7-10"/><path d="M9 3v5M13 2v6"/>',
    pizza:     '<path d="M12 3 3 8c2 8 8 13 9 13s7-5 9-13Z"/><circle cx="10" cy="9" r="1"/><circle cx="13" cy="12" r="1"/>',
    burger:    '<path d="M4 10a8 8 0 0 1 16 0Z"/><path d="M3 14h18M5 18h14"/>',
    curry:     '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M12 4v3M12 7a2 2 0 0 0 2 2"/>',
    biryani:   '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M8 8c0-2 1-3 1-3M12 7c0-2 1-3 1-3M16 8c0-2 1-3 1-3"/>',
    bread:     '<path d="M7 5h10a4 4 0 0 1 0 8H7a4 4 0 0 1 0-8Z"/><path d="M7 13v6h10v-6"/>',
    breakfast: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'
  };
  const glyph = (k) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    (ICONS[k] || ICONS.curry) + '</svg>';

  const taka = (v) => (typeof v === "number" ? "৳ " + v : v);

  /* ---------- Per-dish HD photos (files in assets/img/menu/) ---------- */
  const MENU_IMG = "assets/img/menu/";
  // First matching rule wins; falls back to the category's icon image.
  const ITEM_IMG_RULES = [
    [/biryani|tehari|kacchi|hyderabadi/i,                                   "biryani"],
    [/pizza/i,                                                              "pizza"],
    [/pasta|spaghetti|bolognese|chowmein|chow ?mein|noodle|hakka/i,         "noodle"],
    [/tikka|tandoori|kebab|seekh|boti|reshmi|afghani|hariyali|bihari|\bbbq\b/i, "kebab"],
    [/steak|sirloin|rib-?eye|t-?bone|chopsuey|lamb chop/i,                  "steak"],
    [/prawn|shrimp|fish|hilsa|ilish|pomfret|rupchanda|lobster|pabda|tangra|ayer|ruhi|katol|boal|shing|bele|kachki|piyeli|bashpata|tinkata|seafood/i, "seafood"],
    [/naan|roti|parata|paratha|chapati|laccha|luchi/i,                      "naan"],
    [/burger/i,                                                             "burger"],
    [/sandwich|\bclub\b/i,                                                  "sandwich"],
    [/momo|dumpling/i,                                                      "momo"],
    [/samosa|singara/i,                                                     "samosa"],
    [/french fry|fries/i,                                                   "fries"],
    [/soup/i,                                                               "soup"],
    [/salad|coleslaw/i,                                                     "salad"],
    [/fried rice|pulao|pilau|khichuri|jeera rice|plain rice|masala fried|schezwan|basmati rice|chinigura rice/i, "rice"],
    [/\begg\b|omelette|poach/i,                                             "egg"],
    [/coffee/i,                                                             "coffee"],
    [/juice|lemonade|malta|borhani/i,                                       "juice"],
    [/lassi|milkshake|shake|smoothie|soft drink|mineral water|\btea\b/i,    "drink"],
    [/wonton|finger|pakora|cutlet|nugget|\bball\b/i,                        "appetizer"],
    [/vaji|bhorta|shak|korola|papaya|\blau\b|begun|fulkopi|kumra|vegetable|paneer|aloo|matar|gobi|kofta|\bdal\b|dhal|lentil|dopiazza/i, "curry"],
    [/pudding|caramel|tukra|firni|faluda|shemai|halua|sondesh|sweet|ice-?cream|jorda|yogurt|yoghurt|cocktail|platter|dessert|jelly/i, "dessert"]
  ];
  const itemImg = (name, fallback) => {
    for (const [re, key] of ITEM_IMG_RULES) if (re.test(name)) return MENU_IMG + key + ".jpg";
    return MENU_IMG + (fallback || "curry") + ".jpg";
  };

  /* =====================================================================
     NAV — scroll state, active link, smooth scroll
     ===================================================================== */
  const nav = $("#nav");
  const onScroll = () => {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // active section highlight
  const navAnchors = $$('.nav__links a[href^="#"]');
  const sections = navAnchors
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);
  if (sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = "#" + e.target.id;
            navAnchors.forEach((a) =>
              a.classList.toggle("active", a.getAttribute("href") === id)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // smooth-scroll offset for fixed nav
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (ev) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const tgt = $(id);
      if (!tgt) return;
      ev.preventDefault();
      const y = tgt.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });

  /* =====================================================================
     MOBILE DRAWER
     ===================================================================== */
  const drawer = $("#drawer");
  const openDrawer = () => { drawer.classList.add("open"); document.body.style.overflow = "hidden"; };
  const closeDrawer = () => { drawer.classList.remove("open"); document.body.style.overflow = ""; };
  $("#burger") && $("#burger").addEventListener("click", openDrawer);
  drawer && $$("[data-close]", drawer).forEach((el) => el.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  /* =====================================================================
     SCROLL REVEAL (IntersectionObserver)
     ===================================================================== */
  const revealEls = $$(".reveal, .stagger");
  if (revealEls.length && !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in"));
  } else if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* =====================================================================
     GALLERY — auto-advancing slideshow (one image at a time, sliding)
     ===================================================================== */
  const slider = $("#slider");
  if (slider) {
    const track = $("#sliderTrack", slider);
    const slides = $$(".slide", track);
    const dotsWrap = $("#slideDots", slider);
    const prevBtn = $("#slidePrev", slider);
    const nextBtn = $("#slideNext", slider);
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const AUTO_MS = 3800;
    let idx = 0;
    let timer = null;

    // build dot controls
    dotsWrap.innerHTML = slides
      .map((_, i) => `<button type="button" role="tab" aria-label="Go to slide ${i + 1}"></button>`)
      .join("");
    const dots = $$("button", dotsWrap);

    const go = (n) => {
      idx = (n + slides.length) % slides.length;
      track.style.transform = `translateX(${-idx * 100}%)`;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === idx));
      dots.forEach((d, i) => {
        const on = i === idx;
        d.classList.toggle("is-active", on);
        d.setAttribute("aria-selected", on ? "true" : "false");
      });
    };
    const next = () => go(idx + 1);
    const prev = () => go(idx - 1);

    const start = () => {
      if (reduceMotion || timer) return;
      timer = window.setInterval(next, AUTO_MS);
    };
    const stop = () => { if (timer) { window.clearInterval(timer); timer = null; } };
    const restart = () => { stop(); start(); };

    // manual controls (reset the timer so it doesn't jump right after)
    nextBtn.addEventListener("click", () => { next(); restart(); });
    prevBtn.addEventListener("click", () => { prev(); restart(); });
    dots.forEach((d, i) => d.addEventListener("click", () => { go(i); restart(); }));

    // pause on hover / when tab hidden
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    // click a slide to open it in the lightbox
    slides.forEach((s, i) => s.addEventListener("click", () => {
      if (window.__openGallery) window.__openGallery(i);
    }));

    // swipe on touch
    let x0 = null;
    track.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    track.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) (dx < 0 ? next() : prev());
      x0 = null; start();
    }, { passive: true });

    go(0);

    // only auto-play once the gallery scrolls into view
    if (!("IntersectionObserver" in window)) {
      start();
    } else {
      const sio = new IntersectionObserver(
        (entries) => entries.forEach((e) => (e.isIntersecting ? start() : stop())),
        { threshold: 0.35 }
      );
      sio.observe(slider);
    }
  }

  /* =====================================================================
     COUNT-UP NUMBERS
     ===================================================================== */
  const counters = $$("[data-count]");
  if (counters.length) {
    const cio = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          obs.unobserve(e.target);
          const el = e.target;
          const target = parseFloat(el.dataset.count);
          const dec = parseInt(el.dataset.decimals || "0", 10);
          const dur = 1400;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
            el.textContent = (target * eased).toFixed(dec);
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = target.toFixed(dec);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => cio.observe(c));
  }

  /* =====================================================================
     HERO VIDEO — keep it smooth, never let it cost frames.
     - Only decodes while the hero is on screen (pauses when scrolled away).
     - Pauses when the tab is hidden.
     - Respects reduced motion & save-data: shows the poster instead.
     ===================================================================== */
  const heroVideo = $("#heroVideo");
  if (heroVideo) {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection && navigator.connection.saveData;

    if (reduceMotion || saveData) {
      // Don't play — the poster frame stays as a static hero image.
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
      heroVideo.classList.add("is-paused");
    } else {
      const tryPlay = () => {
        const p = heroVideo.play();
        if (p && p.catch) p.catch(() => {}); // ignore autoplay rejections
      };
      tryPlay();

      // Pause the decoder whenever the hero leaves the viewport.
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) tryPlay();
              else heroVideo.pause();
            });
          },
          { threshold: 0.05 }
        );
        io.observe(heroVideo);
      }

      // Pause when the browser tab is backgrounded.
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) heroVideo.pause();
        else if (heroVideo.getBoundingClientRect().bottom > 0) tryPlay();
      });
    }
  }

  /* =====================================================================
     SIGNATURE MENU TABS (homepage)
     ===================================================================== */
  const tabsWrap = $("#tabs");
  const dishGrid = $("#dishGrid");
  if (tabsWrap && dishGrid && window.ZG) {
    const cats = Object.keys(window.ZG.signature);
    const renderDishes = (cat) => {
      dishGrid.style.opacity = "0";
      dishGrid.style.transform = "translateY(10px)";
      window.setTimeout(() => {
        dishGrid.innerHTML = window.ZG.signature[cat]
          .map(
            (d) => `
          <article class="dish" tabindex="0">
            <div class="dish__thumb">
              <img class="dish__img" src="${d.img || itemImg(d.name, d.icon)}" alt="${d.name}" loading="lazy" decoding="async" />
            </div>
            <div class="dish__body">
              <h4>${d.name}</h4>
              <p>${d.desc}</p>
              <div class="dish__foot">
                <span class="dish__price">${taka(d.price)}</span>
                <button type="button" class="dish__add" aria-label="Add ${d.name}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                </button>
              </div>
            </div>
          </article>`
          )
          .join("");
        dishGrid.style.transition = "opacity .45s ease, transform .45s cubic-bezier(.22,1,.36,1)";
        dishGrid.style.opacity = "1";
        dishGrid.style.transform = "none";
        bindAddButtons();
        initDishFocus(dishGrid);
      }, 120);
    };

    tabsWrap.innerHTML = cats
      .map(
        (c, i) =>
          `<button type="button" class="tab${i === 0 ? " active" : ""}" data-cat="${c}">${c}</button>`
      )
      .join("");

    tabsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      $$(".tab", tabsWrap).forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      renderDishes(btn.dataset.cat);
    });

    renderDishes(cats[0]);
  }

  // little pop feedback on "add" buttons
  function bindAddButtons() {
    $$(".dish__add").forEach((b) => {
      b.addEventListener("click", () => {
        b.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.35) rotate(90deg)" }, { transform: "scale(1)" }],
          { duration: 350, easing: "cubic-bezier(.34,1.56,.64,1)" }
        );
      });
    });
  }

  /* Vertical center-focus engine for the Signature Menu carousel.
     The card nearest the vertical centre is sharp & full-size; cards blur,
     shrink and fade as they travel toward the top/bottom edges. Runs only
     on scroll, throttled to one rAF, touching only compositor-friendly
     props (transform/opacity/filter) so it never drops frames. */
  function initDishFocus(scroller) {
    if (!scroller) return;
    // Tear down any listeners from a previous category before re-binding.
    if (scroller._dishCleanup) scroller._dishCleanup();

    const cards = Array.prototype.slice.call(scroller.children);
    if (!cards.length) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Pad top & bottom so the first and last cards can reach the centre.
    const setPad = () => {
      const pad = Math.max(0, scroller.clientHeight / 2 - cards[0].offsetHeight / 2);
      scroller.style.paddingTop = pad + "px";
      scroller.style.paddingBottom = pad + "px";
    };

    const update = () => {
      ticking = false;
      const mid = scroller.scrollTop + scroller.clientHeight / 2;
      const half = scroller.clientHeight / 2 || 1;
      let best = null, bestDist = Infinity;
      for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        const center = c.offsetTop + c.offsetHeight / 2;
        const dist = Math.abs(center - mid);
        if (!reduce) {
          const n = Math.min(dist / half, 1);          // 0 = centre, 1 = edge
          const scale = 1 - 0.17 * n;
          const opacity = 1 - 0.72 * n;
          const blur = n * n * 5.5;                     // ease-in: centre stays crisp
          c.style.transform = "scale(" + scale.toFixed(3) + ")";
          c.style.opacity = opacity.toFixed(3);
          c.style.filter = blur > 0.15 ? "blur(" + blur.toFixed(2) + "px)" : "none";
        }
        if (dist < bestDist) { bestDist = dist; best = c; }
      }
      for (let i = 0; i < cards.length; i++) cards[i].classList.toggle("is-focus", cards[i] === best);
    };

    let ticking = false;
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    const onResize = () => { setPad(); update(); };

    // Click / keyboard-enter a card to glide it to centre.
    const onClick = (e) => {
      if (e.target.closest(".dish__add")) return;      // let the add button do its thing
      const card = e.target.closest(".dish");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    const onKey = (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("dish")) {
        e.preventDefault();
        e.target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    scroller.addEventListener("click", onClick);
    scroller.addEventListener("keydown", onKey);

    scroller._dishCleanup = () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      scroller.removeEventListener("click", onClick);
      scroller.removeEventListener("keydown", onKey);
    };

    setPad();
    scroller.scrollTop = 0;   // start with the first card centred
    update();
  }

  /* =====================================================================
     TESTIMONIALS (homepage)
     ===================================================================== */
  const testiGrid = $("#testiGrid");
  if (testiGrid && window.ZG) {
    const star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>';
    testiGrid.innerHTML = window.ZG.testimonials
      .map(
        (t) => `
      <blockquote class="testi">
        <div class="stars">${star.repeat(t.stars)}</div>
        <p>&ldquo;${t.text}&rdquo;</p>
        <cite>&mdash; ${t.name}</cite>
      </blockquote>`
      )
      .join("");
  }

  /* =====================================================================
     FULL MENU PAGE (menu.html)
     ===================================================================== */
  const menuRoot = $("#menuRoot");
  if (menuRoot && window.ZG) {
    menuRoot.innerHTML = window.ZG.fullMenu
      .map(
        (cat) => `
      <section class="mcat reveal" id="cat-${cat.n}">
        <div class="mcat__head">
          <span class="mcat__ic">${glyph(cat.icon)}</span>
          <span class="mcat__no">${String(cat.n).padStart(2, "0")}</span>
          <h2>${cat.title}</h2>
        </div>
        ${cat.groups
          .map(
            (g) => `
          <div class="mgroup">
            <h3 class="mgroup__sub">${g.sub}</h3>
            <ul class="mlist">
              ${g.items
                .map(
                  (it) => `
                <li class="mitem">
                  <img class="mitem__img" src="${itemImg(it.name, cat.icon)}" alt="${it.name}" loading="lazy" decoding="async" />
                  <span class="mitem__name">${it.name}</span>
                  <span class="mitem__dots"></span>
                  <span class="mitem__price">${taka(it.price)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>`
          )
          .join("")}
      </section>`
      )
      .join("");

    // build the category chip index
    const chipNav = $("#menuChips");
    if (chipNav) {
      chipNav.innerHTML = window.ZG.fullMenu
        .map(
          (cat) =>
            `<a class="mchip" href="#cat-${cat.n}">${cat.title.replace(/ —.*$/, "")}</a>`
        )
        .join("");
    }

    // re-observe newly injected reveal elements
    const io2 = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.08 }
    );
    $$(".mcat.reveal", menuRoot).forEach((el) => io2.observe(el));
  }

  /* =====================================================================
     LIGHTBOX (gallery)
     ===================================================================== */
  const lb = $("#lightbox");
  if (lb) {
    const lbImg = $("#lightboxImg");
    const figures = $$("#sliderTrack .slide");
    const srcs = figures.map((f) => f.dataset.src);
    let idx = 0;
    const show = (i) => {
      idx = (i + srcs.length) % srcs.length;
      lbImg.src = srcs[idx];
    };
    const open = (i) => { show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; };
    const close = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
    // let the slideshow open the lightbox at a given index
    window.__openGallery = open;
    // "View All" opens from the first image
    const viewAll = $("[data-gallery-all]");
    if (viewAll) viewAll.addEventListener("click", (e) => { e.preventDefault(); open(0); });
    $("[data-lb-close]", lb).addEventListener("click", close);
    $("[data-lb-prev]", lb).addEventListener("click", () => show(idx - 1));
    $("[data-lb-next]", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* =====================================================================
     FORMS
     ===================================================================== */
  const rForm = $("#reserveForm");
  if (rForm) {
    // min date = today
    const dateInput = $("#rDate");
    if (dateInput) {
      const t = new Date();
      dateInput.min = t.toISOString().split("T")[0];
    }
    rForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!rForm.checkValidity()) { rForm.reportValidity(); return; }
      const ok = $("#formSuccess");
      ok.classList.add("show");
      rForm.reset();
      ok.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => ok.classList.remove("show"), 6000);
    });
  }

  const nForm = $("#newsForm");
  if (nForm) {
    nForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!nForm.checkValidity()) { nForm.reportValidity(); return; }
      const input = $("input", nForm);
      input.value = "";
      input.placeholder = "Subscribed! Thank you.";
      const btn = $("button", nForm);
      btn.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }],
        { duration: 400, easing: "cubic-bezier(.34,1.56,.64,1)" }
      );
    });
  }

  /* year in footer if present */
  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
