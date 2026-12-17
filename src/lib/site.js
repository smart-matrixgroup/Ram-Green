// All page interactions (scroll effects, side rail, carousels, calculator, map, form).
// Ported from the static site: it works on the rendered DOM, so call initSite() once after the page mounts.
import { connectGoogleReviews } from "./google.js";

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
  const HERO_PHOTOS = ["/assets/hero.png", "/assets/services/residential.jpg", "/assets/services/commercial.jpg"];
  const heroBg = $(".hero-bg"), bgSwitch = $("#bgSwitch");
  let heroIdx = 0, turning = false;
  const urlOf = (i) => `url("${HERO_PHOTOS[i]}")`;
  const showThumb = () => thumb && thumb.style.setProperty("--thumb", urlOf((heroIdx + 1) % HERO_PHOTOS.length));
  heroBg.style.setProperty("--bg", urlOf(0));
  pinZone.dataset.photo = 0;
  showThumb();
  // load the photos in the background so each change is instant
  addEventListener("load", () => HERO_PHOTOS.slice(1).forEach((src) => { const im = new Image(); im.src = src; }), { once: true });
  bgSwitch.addEventListener("click", () => {
    if (turning) return;
    heroIdx = (heroIdx + 1) % HERO_PHOTOS.length;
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
  const SERVICES = {
    survey: {
      title: "Site survey & design", sub: "Free · about 1 hour on site", img: "/assets/services/survey.jpg",
      facts: [["Timeline", "3–5 days"], ["Cost", "Free"], ["You get", "Full proposal"]],
      list: ["Drone scan of your roof and shading", "Review of 12 months of power bills", "3D panel layout and output forecast", "Fixed price with savings and payback"],
      steps: [["Book a visit", "Pick a time that suits you", "Day 1"], ["Roof scan", "Engineer measures roof and wiring", "Day 2"], ["Your design", "Layout, price and savings sent by email", "Day 5"]]
    },
    install: {
      title: "Panel installation", sub: "Certified crews · permits included", img: "/assets/services/install.jpg",
      facts: [["Install time", "1 day"], ["Warranty", "25 years"], ["From", "$11,900"]],
      list: ["Tier 1 panels and micro-inverters", "All permits and grid connection handled", "Roof protection and full clean-up", "App set-up before the crew leaves"],
      steps: [["Permits", "We file with your council and utility", "Week 1–3"], ["Install day", "Panels, inverter and wiring fitted", "Week 4"], ["Switch on", "Utility inspection, then power on", "Week 5–6"]]
    },
    battery: {
      title: "Battery & EV charging", sub: "Backup power · smart car charging", img: "/assets/services/battery-ev.jpg",
      facts: [["Storage", "10–27 kWh"], ["Backup", "Whole home"], ["From", "$9,800"]],
      list: ["Home battery keeps lights on in outages", "Uses stored sun after dark", "Smart EV charger runs on solar first", "Add to an existing system any time"],
      steps: [["Usage check", "We size storage to your evenings", "Day 1"], ["Fit battery & charger", "Half-day install, no roof work", "Week 2"], ["Smart schedule", "App sets charge times automatically", "Week 2"]]
    },
    care: {
      title: "Monitoring & care", sub: "Included for 25 years", img: "/assets/services/monitoring.jpg",
      facts: [["Monitoring", "24/7"], ["Response", "48 hours"], ["Cleaning", "Yearly"]],
      list: ["Live output and savings in the app", "Alerts before you notice a fault", "Yearly panel clean and health check", "Repairs covered under warranty"],
      steps: [["Live tracking", "Watch output every minute", "Always"], ["Health check", "Engineer inspects and cleans panels", "Yearly"], ["Fast repair", "Technician on site within 48 hours", "If needed"]]
    }
  };
  const ICONS = {}; // reuse the icon from each box
  $$(".svc-view").forEach((b) => { ICONS[b.dataset.svc] = b.closest(".svc-box").querySelector(".svc-ic").innerHTML; });

  const drawer = $("#drawer"), backdrop = $("#drawerBackdrop"), dBody = $("#drawerBody");
  let lastFocus = null;
  function openDrawer(id) {
    const s = SERVICES[id];
    if (!s) return;
    $("#drawerTitle").textContent = s.title;
    dBody.innerHTML = `
      <div class="d-who"><span class="svc-ic">${ICONS[id]}</span><div><strong>${s.title}</strong><span>${s.sub}</span></div></div>
      <div class="d-img" style="--img:url('${s.img}')"></div>
      <div class="d-facts">${s.facts.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("")}</div>
      <div class="d-card"><h4>What's included</h4><ul class="d-list">${s.list.map((l) => `<li>${l}</li>`).join("")}</ul></div>
      <p class="d-day">How it works</p>
      <div class="d-steps">${s.steps.map(([t, p, tag]) => `<div class="d-step"><div><strong>${t}</strong><p>${p}</p></div><span class="d-tag">${tag}</span></div>`).join("")}</div>`;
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
    if (lastFocus) lastFocus.focus();
  }
  $$(".svc-view").forEach((b) => b.addEventListener("click", () => openDrawer(b.dataset.svc)));
  $$(".svc-box").forEach((card) => card.addEventListener("click", (e) => {
    if (!e.target.closest(".svc-view")) card.querySelector(".svc-view").click();
  }));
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
  const PROJECTS = {
    lakeview: {
      first: "Lakeview", rest: "Residence", type: "Residential install · 2025", loc: "Austin, Texas",
      badge: "12.4 kW SOLAR | 13.5 kWh BATTERY", img: "/assets/projects/waterfront.jpg",
      film: ["/assets/projects/waterfront.jpg", "/assets/projects/pond-house.jpg", "/assets/projects/trees-aerial.jpg"],
      checks: ["30 Tier 1 black panels", "Micro-inverter on every panel", "Whole-home battery backup", "Smart app monitoring", "Installed in one day"],
      stats: [["Bill before", "$240"], ["Bill now", "$18"], ["Payback", "6.8 yrs"]]
    },
    harbor: {
      first: "Harbor", rest: "Logistics", type: "Commercial rooftop · 2024", loc: "Port district warehouse",
      badge: "840 kW ROOFTOP ARRAY", img: "/assets/projects/port-warehouse.jpg",
      film: ["/assets/projects/port-warehouse.jpg", "/assets/projects/farm-sunrise.jpg", "/assets/projects/field-panels.jpg"],
      checks: ["1,950 commercial panels", "Demand-charge reduction", "Zero business downtime", "Remote fleet monitoring", "Built in 9 weeks"],
      stats: [["Yearly output", "1.1 GWh"], ["Demand cut", "41%"], ["Payback", "4.6 yrs"]]
    },
    maple: {
      first: "Maple", rest: "Street Home", type: "Solar + EV charging · 2025", loc: "Maple Street, Denver",
      badge: "8.2 kW SOLAR | EV CHARGER", img: "/assets/projects/modern-front.jpg",
      film: ["/assets/projects/modern-front.jpg", "/assets/projects/pool-sunset.jpg", "/assets/projects/villa-aerial.jpg"],
      checks: ["20 all-black panels", "11 kW smart EV charger", "Charges car on solar first", "App scheduling", "Installed in one day"],
      stats: [["Bill before", "$185"], ["Fuel saved", "$1.4k/yr"], ["Payback", "7.1 yrs"]]
    },
    greenfield: {
      first: "Greenfield", rest: "Farm Co-op", type: "Ground-mount array · 2024", loc: "Greenfield Valley",
      badge: "1.2 MW GROUND MOUNT", img: "/assets/projects/farm-sunrise.jpg",
      film: ["/assets/projects/farm-sunrise.jpg", "/assets/projects/farm-aerial.jpg", "/assets/projects/field-panels.jpg"],
      checks: ["Single-axis sun tracking", "Powers 14 farms and a mill", "Sheep grazing under panels", "Grid export agreement", "Built in 14 weeks"],
      stats: [["Yearly output", "2.0 GWh"], ["Homes equal", "180"], ["CO₂ / yr", "780 t"]]
    },
    sunridge: {
      first: "Sunridge", rest: "Villa", type: "Residential + pool heating · 2025", loc: "Scottsdale, Arizona",
      badge: "15 kW SOLAR | POOL HEAT PUMP", img: "/assets/projects/pool-sunset.jpg",
      film: ["/assets/projects/pool-sunset.jpg", "/assets/projects/beach-villa.jpg", "/assets/projects/pond-house.jpg"],
      checks: ["36 all-black panels", "Solar-run pool heat pump", "Two home batteries", "Smart app monitoring", "Installed in two days"],
      stats: [["Bill before", "$420"], ["Bill now", "$31"], ["Payback", "6.2 yrs"]]
    },
    oakpark: {
      first: "Oak Park", rest: "Family Home", type: "Solar + EV charging · 2025", loc: "Portland, Oregon",
      badge: "9.6 kW SOLAR | EV CHARGER", img: "/assets/projects/garden-home.jpg",
      film: ["/assets/projects/garden-home.jpg", "/assets/projects/villa-aerial.jpg", "/assets/projects/trees-aerial.jpg"],
      checks: ["24 Tier 1 panels", "7 kW home EV charger", "Car charges from the roof", "Battery-ready wiring", "Installed in one day"],
      stats: [["Bill before", "$198"], ["Bill now", "$22"], ["Payback", "7.0 yrs"]]
    }
  };
  const spread = $("#spread"), spCard = $("#spCard");
  let spTimer, spLast = null;
  function openProject(id) {
    const p = PROJECTS[id];
    if (!p) return;
    const img = `url('${p.img}')`;
    $("#spreadBg").style.setProperty("--img", img);
    $$(".sp-half i", spread).forEach((el) => el.style.setProperty("--img", img));
    spCard.innerHTML = `
      <div class="sp-l">
        <p class="sp-script">${p.first}<small>${p.rest}</small></p>
        <span class="sp-badge">${p.badge}</span>
        <p class="sp-loc"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>${p.loc}</p>
        <div class="sp-film">${p.film.map((f) => `<span style="--img:url('${f}')"></span>`).join("")}</div>
      </div>
      <div class="sp-r">
        <h3 id="spTitle">${p.first} ${p.rest}</h3>
        <span class="sp-role">${p.type}</span>
        <ul class="sp-checks">${p.checks.map((c) => `<li>${c}</li>`).join("")}</ul>
        <div class="sp-stats">${p.stats.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("")}</div>
        <a href="#quote" class="btn btn-navy" id="spBook">Get a system like this <svg class="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>`;
    spLast = document.activeElement;
    spread.hidden = false;
    document.body.classList.add("drawer-lock");
    clearTimeout(spTimer);
    requestAnimationFrame(() => requestAnimationFrame(() => spread.classList.add("open")));
    // show the whole photo first, then split it open
    spTimer = setTimeout(() => spread.classList.add("split"), reduce ? 0 : 550);
    $("#spClose").focus();
    $("#spBook").addEventListener("click", closeProject);
  }
  function closeProject() {
    if (spread.hidden) return;
    clearTimeout(spTimer);
    spread.classList.remove("split");
    spTimer = setTimeout(() => {
      spread.classList.remove("open");
      spTimer = setTimeout(() => { spread.hidden = true; document.body.classList.remove("drawer-lock"); }, reduce ? 0 : 450);
    }, reduce ? 0 : 500);
    if (spLast) spLast.focus();
  }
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
  const pfStage = $("#pfStage"), pfCards = $$(".pf-card", pfStage);
  const PN = pfCards.length;
  let pfCur = 0, pfLock = 0;
  function pfGo(i) {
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
    $("#pfMeta").textContent = c.dataset.meta;
    pfLock = performance.now() + 900;
  }
  const pfStep = (dir) => { if (performance.now() >= pfLock) pfGo(pfCur + dir); };
  // click a side card: it slides to the middle. Click the middle card: it opens.
  pfCards.forEach((c, k) => {
    c.addEventListener("click", () => {
      if (k !== pfCur) { pfGo(k); return; }
      openProject(c.querySelector(".proj-open").dataset.project);
    });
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
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(pfCards[pfCur].querySelector(".proj-open").dataset.project); }
  });
  $("#pfPrev").addEventListener("click", () => pfGo(pfCur - 1));
  $("#pfNext").addEventListener("click", () => pfGo(pfCur + 1));
  pfGo(0);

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

  /* ---------- contact: map pin drops in, map slides to the side, real links ---------- */
  const ct = $("#quote");
  if (ct && ct.classList.contains("contact")) {
    const C = ct.dataset;
    const full = C.street + ", " + C.city;
    const q = encodeURIComponent(C.map || full);
    $("#ctFrame").src = "https://www.google.com/maps?q=" + q + "&z=15&output=embed";
    const mapLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.name + " " + full);
    const dirLink = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(full);
    $("#ctTagAddr").textContent = C.city;
    $("#ctTag").href = mapLink;
    $("#ctWa").href = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Hi Ram Green, I'd like a solar proposal.");
    $("#ctCall").href = "tel:" + C.phone;
    $("#ctMail").href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Solar proposal");
    $("#ctDir").href = dirLink;
    $("#ctSave").addEventListener("click", () => {
      const vcard = ["BEGIN:VCARD", "VERSION:3.0", "FN:" + C.name, "ORG:" + C.name,
        "TEL;TYPE=WORK,VOICE:" + C.phone, "EMAIL;TYPE=WORK:" + C.email,
        "ADR;TYPE=WORK:;;" + C.street + ";" + C.city + ";;;", "URL:" + location.origin, "END:VCARD"].join("\r\n");
      const url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard" }));
      const a = document.createElement("a"); a.href = url; a.download = "Ram-Green.vcf";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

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
