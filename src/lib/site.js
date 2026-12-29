// All page interactions (scroll effects, side rail, carousels, calculator, map, form).
// Ported from the static site: it works on the rendered DOM, so call initSite() once after the page mounts.
import { connectGoogleReviews } from "./google.js";
import { asset, getContent } from "../content/index.js";
import { showDetail } from "../content/detail.js";

export function initSite() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- mobile menu ---------- */
  const burger = $("#burger");
  const links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- scroll: progress bar, floating island nav, hero parallax ---------- */
  const nav = $("#nav");
  const hero = $(".hero");
  const progress = $("#progress");
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    // desktop: the top bar stays in the hero and a side rail takes over; phones keep the floating bar
    const wide = innerWidth > 980;
    nav.classList.toggle("is-float", !wide && y > 140);
    document.documentElement.classList.toggle("rail-on", wide && y > innerHeight * 0.55);
    if (typeof railSpy === "function") railSpy();
    if (!reduce && y < hero.offsetHeight) hero.style.setProperty("--sy", y.toFixed(0));
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- side rail: active icon pops out for the section in view ---------- */
  var railSpy;
  (() => {
    const rail = $("#sideRail");
    if (!rail) return;
    const links = $$("a[data-sec]", rail);
    const secs = links.map((a) => document.getElementById(a.dataset.sec));
    let last = -1;
    railSpy = () => {
      const mark = innerHeight * 0.4;
      let idx = 0;
      secs.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= mark) idx = i; });
      if (idx === last) return;
      last = idx;
      rail.style.setProperty("--active", idx);
      links.forEach((a, i) => { a.classList.toggle("is-active", i === idx); if (i === idx) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    };
    railSpy();
  })();

  /* ---------- active tab follows the section in view ---------- */
  const tabLinks = $$(".nav-links a");
  const spyIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      tabLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  tabLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spyIO.observe(s); });
  $("#top") && new IntersectionObserver(([en]) => { if (en.isIntersecting) tabLinks.forEach((a) => a.classList.remove("is-active")); }, { threshold: 0.6 }).observe($("#top"));

  /* ---------- scroll reveal ---------- */
  // plays every time an element comes into view, scrolling down or up
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('in'); });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  // once fully off screen, reset it; remember which edge it left from so it re-enters from that side
  const resetIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) return;
      en.target.classList.remove('in');
      en.target.dataset.from = en.boundingClientRect.bottom <= 0 ? 'top' : 'bottom';
    });
  }, { threshold: 0 });
  $$('[data-reveal]').forEach((el) => { revealIO.observe(el); resetIO.observe(el); });

  // recent installations: side cards fly in from the left and right each time the row comes into view
  const pfFlow = $('#projFlow');
  if (pfFlow) {
    pfFlow.classList.add('is-away');
    new IntersectionObserver(([en]) => { if (en.isIntersecting) pfFlow.classList.remove('is-away'); }, { threshold: 0.3 }).observe(pfFlow);
    new IntersectionObserver(([en]) => { if (!en.isIntersecting) pfFlow.classList.add('is-away'); }, { threshold: 0 }).observe(pfFlow);
  }

  /* ---------- count-up stats ---------- */
  const fmt = (n) => n.toLocaleString("en-US");
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      countIO.unobserve(el);
      if (reduce) return;
      const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$(".trust [data-count]").forEach((el) => countIO.observe(el));

  /* ---------- hero: click the "7K+" card and the next photo opens out in a circle from the card ---------- */
  const bandStage = $("#bandStage"), pinZone = $("#pinZone"), thumb = $("#bgThumb");
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const heroPhotos = () => getContent().banner.photos;
  const heroBg = $(".hero-bg"), bgSwitch = $("#bgSwitch");
  let heroIdx = 0, turning = false;
  const urlOf = (i) => `url("${asset(heroPhotos()[i])}")`;
  const showThumb = () => thumb && thumb.style.setProperty("--thumb", urlOf((heroIdx + 1) % heroPhotos().length));
  heroBg.style.setProperty("--bg", urlOf(0));
  pinZone.dataset.photo = 0;
  showThumb();
  // load the photos in the background so each change is instant
  addEventListener("load", () => heroPhotos().slice(1).forEach((src) => { const im = new Image(); im.src = asset(src); }), { once: true });
  bgSwitch.addEventListener("click", () => {
    if (turning || heroPhotos().length < 2) return;
    heroIdx = (heroIdx + 1) % heroPhotos().length;
    pinZone.dataset.photo = heroIdx;
    if (reduce) { heroBg.style.setProperty("--bg", urlOf(heroIdx)); showThumb(); return; }
    turning = true;
    // new photo on a layer above the old one, revealed by a circle growing from the card
    const layer = document.createElement("div");
    layer.className = "hero-reveal";
    layer.style.setProperty("--img", urlOf(heroIdx));
    const cs = getComputedStyle(heroBg), hr = hero.getBoundingClientRect(), br = bgSwitch.getBoundingClientRect();
    layer.style.backgroundPosition = cs.backgroundPosition.split(",")[0];
    layer.style.translate = cs.translate;
    layer.style.setProperty("--x", (br.left + br.width / 2 - hr.left).toFixed(0) + "px");
    layer.style.setProperty("--y", (br.top + br.height / 2 - hr.top).toFixed(0) + "px");
    heroBg.after(layer);
    bgSwitch.classList.add("is-turning");
    showThumb();
    const done = () => {
      if (!layer.isConnected) return;
      heroBg.style.setProperty("--bg", urlOf(heroIdx));
      requestAnimationFrame(() => layer.remove());
      bgSwitch.classList.remove("is-turning");
      turning = false;
    };
    layer.addEventListener("animationend", (e) => { if (e.target === layer) done(); });
    setTimeout(done, 1500); // backup if the animation end event never arrives
  });

  /* ---------- about: diamond videos play only while on screen ---------- */
  const dmVideos = $$(".dm video");
  if (dmVideos.length && !reduce) {
    const vidIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting) { v.preload = "auto"; const p = v.play(); if (p) p.catch(() => {}); }
        else v.pause();
      });
    }, { threshold: 0.25 });
    dmVideos.forEach((v) => vidIO.observe(v));
  }

  /* ---------- live production card: click to make it active ---------- */
  const liveCard = $("#liveCard");
  liveCard.addEventListener("click", () => {
    const on = liveCard.classList.toggle("is-active");
    liveCard.setAttribute("aria-pressed", on);
  });

  /* ---------- live production ticker ---------- */
  const kw = $("#liveKw");
  if (!reduce) {
    setInterval(() => { kw.textContent = (24.8 + (Math.random() - 0.5) * 1.2).toFixed(1); }, 2000);
  }

  /* ---------- services: side panel with details ---------- */
  const drawer = $("#drawer"), backdrop = $("#drawerBackdrop"), dBody = $("#drawerBody");
  let lastFocus = null;
  function openDrawer(id) {
    if (!getContent().services.some((s) => s.id === id)) return;
    showDetail("services", id);
    dBody.scrollTop = 0;
    lastFocus = document.activeElement;
    drawer.hidden = false; backdrop.hidden = false;
    document.body.classList.add("drawer-lock");
    requestAnimationFrame(() => { drawer.classList.add("open"); backdrop.classList.add("open"); });
    $("#drawerClose").focus();
  }
  function closeDrawer() {
    drawer.classList.remove("open"); backdrop.classList.remove("open");
    document.body.classList.remove("drawer-lock");
    setTimeout(() => { drawer.hidden = true; backdrop.hidden = true; }, reduce ? 0 : 500);
    if (lastFocus && document.hasFocus()) lastFocus.focus();
  }
  $("#services").addEventListener("click", (e) => {
    const card = e.target.closest(".svc-box");
    if (card) openDrawer(card.dataset.svcCard);
  });
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerCancel").addEventListener("click", closeDrawer);
  $("#drawerBook").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (drawer.hidden) return;
    if (e.key === "Escape") closeDrawer();
    if (e.key === "Tab") { // keep focus inside the panel
      const f = $$("button, a[href]", drawer);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- projects: photo splits open, details card appears ---------- */
  const spread = $("#spread");
  let spTimer, spLast = null;
  function openProject(id) {
    if (!getContent().projects.some((p) => p.id === id)) return;
    showDetail("projects", id);
    spLast = document.activeElement;
    spread.hidden = false;
    document.body.classList.add("drawer-lock");
    clearTimeout(spTimer);
    requestAnimationFrame(() => requestAnimationFrame(() => spread.classList.add("open")));
    // show the whole photo first, then split it open
    spTimer = setTimeout(() => spread.classList.add("split"), reduce ? 0 : 550);
    $("#spClose").focus();
  }
  function closeProject() {
    if (spread.hidden) return;
    clearTimeout(spTimer);
    spread.classList.remove("split");
    spTimer = setTimeout(() => {
      spread.classList.remove("open");
      spTimer = setTimeout(() => { spread.hidden = true; document.body.classList.remove("drawer-lock"); }, reduce ? 0 : 450);
    }, reduce ? 0 : 500);
    if (spLast && document.hasFocus()) spLast.focus();
  }
  $("#spCard").addEventListener("click", (e) => { if (e.target.closest("#spBook")) closeProject(); });
  $("#spClose").addEventListener("click", closeProject);
  $("#spreadBg").addEventListener("click", closeProject);
  document.addEventListener("keydown", (e) => {
    if (spread.hidden) return;
    if (e.key === "Escape") closeProject();
    if (e.key === "Tab") {
      const f = $$("button, a[href]", spread);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- solutions accordion ---------- */
  const items = $$(".sol-item");
  const openItem = (item) => {
    if (item.classList.contains("is-open")) return;
    items.forEach((i) => {
      const open = i === item;
      i.classList.toggle("is-open", open);
      if (!open) setMore(i, false);
      $(".sol-hit", i).setAttribute("aria-expanded", open);
    });
  };
  // "Read more": the photo slides down and the details rise up from below
  function setMore(item, on) {
    item.classList.toggle("is-more", on);
    const btn = $(".sol-more", item), ex = $(".sol-extra", item);
    btn.setAttribute("aria-expanded", on);
    $(".sol-more-t", btn).textContent = on ? "Show less" : "Read more";
    ex.setAttribute("aria-hidden", !on);
  }
  items.forEach((item) => $(".sol-more", item).addEventListener("click", (e) => {
    e.stopPropagation();
    setMore(item, !item.classList.contains("is-more"));
  }));
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  items.forEach((item) => {
    $(".sol-hit", item).addEventListener("click", () => openItem(item));
    // desktop: open as soon as the mouse moves onto a card (small delay so a quick pass-over doesn't trigger)
    let hoverTimer;
    item.addEventListener("mouseenter", () => {
      if (!canHover.matches) return;
      hoverTimer = setTimeout(() => openItem(item), 120);
    });
    item.addEventListener("mouseleave", () => clearTimeout(hoverTimer));
  });

  /* ---------- savings calculator ---------- */
  const bill = $("#bill"), out = $("#billOut");
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  function calc() {
    const b = +bill.value;
    const sun = +$('input[name="sun"]:checked').value;
    bill.style.setProperty("--p", ((b - bill.min) / (bill.max - bill.min)) * 100 + "%");
    out.textContent = money(b);
    const monthlyKwh = b / 0.17;
    const size = monthlyKwh / 30 / (sun * 0.8);
    const save = b * 12 * 0.9;
    const pay = (size * 2900 * 0.7) / save;
    $("#rSave").textContent = money(save);
    $("#rSize").textContent = size.toFixed(1) + " kW";
    $("#rPay").textContent = pay.toFixed(1) + " yrs";
    $("#rCo2").textContent = (monthlyKwh * 12 * 0.00039).toFixed(1) + " t";
    $("#rMonth").textContent = money(b * 0.9);
    $("#ccNow").textContent = money(b);
    $("#ccAfter").textContent = money(b * 0.1);
  }
  bill.addEventListener("input", calc);
  $$('input[name="sun"]').forEach((r) => r.addEventListener("change", calc));
  calc();

  /* ---------- projects: 3D card flow (hover / swipe to browse, click to open) ---------- */
  const pfStage = $("#pfStage");
  let pfCards = $$(".pf-card", pfStage), PN = pfCards.length;
  let pfCur = 0, pfLock = 0;
  function pfGo(i) {
    if (!PN) return;
    pfCur = (i + PN) % PN;
    pfCards.forEach((c, k) => {
      let d = k - pfCur;
      if (d > PN / 2) d -= PN;
      if (d < -PN / 2) d += PN;
      c.dataset.pos = Math.max(-3, Math.min(3, d));
    });
    const c = pfCards[pfCur];
    const cap = $(".pf-caption");
    cap.classList.remove("swap"); void cap.offsetWidth; cap.classList.add("swap");
    $("#pfName").textContent = c.dataset.name;
    $("#pfLoc").textContent = c.dataset.loc;
    $("#pfSize").textContent = c.dataset.size;
    $("#pfDot").hidden = !c.dataset.size;
    $("#pfCap").dataset.sm = `projects:${c.dataset.id}`;
    pfLock = performance.now() + 900;
  }
  const pfStep = (dir) => { if (performance.now() >= pfLock) pfGo(pfCur + dir); };
  // click a side card: it slides to the middle. Click the middle card: it opens.
  pfStage.addEventListener("click", (e) => {
    const k = pfCards.indexOf(e.target.closest(".pf-card"));
    if (k < 0) return;
    if (k !== pfCur) { pfGo(k); return; }
    openProject(pfCards[k].dataset.id);
  });
  // two-finger swipe on a touchpad / shift+wheel
  let pfAcc = 0;
  pfStage.addEventListener("wheel", (e) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return;
    e.preventDefault();
    pfAcc += dx;
    if (Math.abs(pfAcc) > 120) { pfStep(pfAcc > 0 ? 1 : -1); pfAcc = 0; }
  }, { passive: false });
  // touch swipe
  let pfX = null;
  pfStage.addEventListener("touchstart", (e) => { pfX = e.touches[0].clientX; }, { passive: true });
  pfStage.addEventListener("touchend", (e) => {
    if (pfX === null) return;
    const dx = e.changedTouches[0].clientX - pfX; pfX = null;
    if (Math.abs(dx) > 40) pfGo(pfCur + (dx < 0 ? 1 : -1));
  });
  pfStage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); pfGo(pfCur + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); pfGo(pfCur - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(pfCards[pfCur].dataset.id); }
  });
  $("#pfPrev").addEventListener("click", () => pfGo(pfCur - 1));
  $("#pfNext").addEventListener("click", () => pfGo(pfCur + 1));
  pfGo(0);

  /* ---------- admin preview only (sent by previewMode.js): follow the owner's changes ---------- */
  addEventListener("rg:content", () => {
    pfCards = $$(".pf-card", pfStage); PN = pfCards.length;
    pfGo(Math.min(pfCur, PN - 1));
    if (!turning) { heroIdx = Math.min(heroIdx, heroPhotos().length - 1); heroBg.style.setProperty("--bg", urlOf(heroIdx)); showThumb(); }
  });
  addEventListener("rg:show", (e) => {
    const { part, id, details } = e.detail;
    if (!drawer.hidden && part !== "services") closeDrawer(); else if (!drawer.hidden && id) showDetail("services", id);
    if (!spread.hidden && part !== "projects") closeProject(); else if (!spread.hidden && id) showDetail("projects", id);
    const k = pfCards.findIndex((c) => part === "projects" && c.dataset.id === id);
    if (k >= 0 && k !== pfCur) pfGo(k);
    if (details) (part === "projects" ? openProject : openDrawer)(id);
  });

  /* ---------- project filter: jump to the first match, fade the rest ---------- */
  $$(".f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".f-btn").forEach((b) => { b.classList.remove("is-on"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("is-on"); btn.setAttribute("aria-selected", "true");
      const f = btn.dataset.f;
      pfCards.forEach((p) => p.classList.toggle("is-dim", f !== "all" && p.dataset.cat !== f));
      const first = pfCards.findIndex((p) => f === "all" || p.dataset.cat === f);
      if (first >= 0) pfGo(first);
    });
  });

  $$(".t-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".t-btn").forEach((b) => { b.classList.remove("is-on"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-on"); btn.setAttribute("aria-pressed", "true");
      $$("[data-buy]").forEach((el) => { el.textContent = el.dataset[btn.dataset.pay]; });
    });
  });

  /* ---------- reviews: stacked carousel on a timer ---------- */
  connectGoogleReviews();
  const stage = $("#revStage"), revs = $$(".rev", stage), dotsBox = $("#revDots");
  const N = revs.length, DUR = 4800;
  let cur = 0, timer = null, inView = false, hover = false;
  stage.style.setProperty("--dur", DUR + "ms");
  const dots = revs.map((_, i) => {
    const d = document.createElement("button");
    d.type = "button"; d.className = "rev-dot"; d.setAttribute("role", "tab");
    d.setAttribute("aria-label", "Show review " + (i + 1));
    d.style.setProperty("--dur", DUR + "ms");
    d.addEventListener("click", () => { go(i); play(); });
    dotsBox.appendChild(d); return d;
  });
  function go(i) {
    cur = (i + N) % N;
    revs.forEach((c, k) => {
      let d = k - cur;
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      c.dataset.pos = Math.max(-2, Math.min(2, d));
      c.setAttribute("aria-hidden", d !== 0);
    });
    dots.forEach((d, k) => {
      d.classList.remove("is-on"); d.setAttribute("aria-selected", k === cur);
      if (k === cur) { void d.offsetWidth; d.classList.add("is-on"); }
    });
  }
  function play() {
    clearInterval(timer); timer = null;
    dotsBox.classList.toggle("is-paused", !inView || hover || reduce);
    if (reduce || !inView || hover) return;
    timer = setInterval(() => go(cur + 1), DUR);
  }
  revs.forEach((c, k) => c.addEventListener("click", () => { if (k !== cur) { go(k); play(); } }));
  $("#revPrev").addEventListener("click", () => { go(cur - 1); play(); });
  $("#revNext").addEventListener("click", () => { go(cur + 1); play(); });
  stage.addEventListener("mouseenter", () => { hover = true; play(); });
  stage.addEventListener("mouseleave", () => { hover = false; go(cur); play(); });
  let sx = null;
  stage.addEventListener("pointerdown", (e) => { sx = e.clientX; });
  stage.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); play(); }
  });
  new IntersectionObserver(([en]) => {
    const was = inView; inView = en.isIntersecting;
    if (inView && !was) go(cur);
    play();
  }, { threshold: 0.4 }).observe(stage);
  go(0);

  /* ---------- contact: map pin drops in, map slides to the side ---------- */
  const ct = $("#quote");
  if (ct && ct.classList.contains("contact")) {
    const C = ct.dataset;
    const full = C.street + ", " + C.city;
    const q = encodeURIComponent(C.map || full);
    $("#ctFrame").src = "https://www.google.com/maps?q=" + q + "&z=15&output=embed";
    const mapLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.name + " " + full);
    $("#ctTagAddr").textContent = C.city;
    $("#ctTag").href = mapLink;
    // pin drops each time the map comes into view
    const ctMap = $("#ctMap");
    new IntersectionObserver(([en]) => ctMap.classList.toggle("pin-in", en.isIntersecting), { threshold: 0.45 }).observe(ctMap);

    // while the section scrolls in: map starts big in the middle, then moves to the left column and stays there
    const col = $(".ct-map-col"), grid = $(".ct-grid"), ctSticky = $("#ctSticky");
    const wideQ = window.matchMedia("(min-width: 981px)");
    function ctScrub() {
      if (!wideQ.matches || reduce) { ctSticky.style.width = ""; ct.style.setProperty("--ct", 1); return; }
      // as the section scrolls in: map starts wide, then shrinks left and the form slides in;
      // done by the time the section top reaches the top of the screen
      const r = $(".quote-shell", ct).getBoundingClientRect();
      const p = clamp01((innerHeight * 0.95 - r.top) / (innerHeight * 0.5));
      const e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const gw = grid.clientWidth, cw = col.clientWidth;
      ctSticky.style.width = (cw + (gw - cw) * (1 - e)).toFixed(1) + "px";
      ct.style.setProperty("--ct", e.toFixed(3));
    }
    addEventListener("scroll", () => requestAnimationFrame(ctScrub), { passive: true });
    addEventListener("resize", ctScrub);
    ctScrub();
    if (reduce) { const sv = $(".ct-scene"); if (sv.pauseAnimations) sv.pauseAnimations(); }
  }

  /* ---------- quote form ---------- */
  const form = $("#quoteForm"), msg = $("#formMsg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach((inp) => {
      const valid = inp.checkValidity() && inp.value.trim() !== "";
      inp.setAttribute("aria-invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) { msg.textContent = "Add your name and a valid email so we can send the proposal."; return; }
    msg.textContent = "Proposal requested. An engineer will email you within 48 hours.";
    form.reset();
  });
}
