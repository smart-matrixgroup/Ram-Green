// Phone-only bottom tab bar (hidden above 980px): app-style navigation for the website.
// The tab for the section on screen is highlighted as you scroll.
import { useEffect, useState } from "react";

const TABS = [
  { id: "top", label: "Home", icon: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></> },
  { id: "services", label: "Services", icon: <><path d="M6 3h12l3 6-9 12L3 9z" /><path d="M3 9h18M9 3l3 18M15 3l-3 18" /></> },
  { id: "projects", label: "Projects", icon: <><rect x="4" y="3" width="10" height="18" rx="1.5" /><path d="M14 9h6v12h-6M7 7h4M7 11h4M7 15h4M17 13h1M17 17h1" /></> },
  { id: "calculator", label: "Savings", icon: <><path d="M4 19h16" /><path d="m5 15 4-4 3 3 6-7" /><path d="M15 7h3v3" /></> },
  { id: "quote", label: "Contact", icon: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /> },
];

export default function MobileTabBar() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    let raf = 0;
    const spy = () => {
      raf = 0;
      const mark = window.innerHeight * 0.45;
      let best = "top", bestTop = -Infinity;
      TABS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const t = el.getBoundingClientRect().top;
        if (t <= mark && t > bestTop) { best = id; bestTop = t; } // the last section that has reached the middle
      });
      setActive(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(spy); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    spy();
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <nav className="mtab" aria-label="Sections">
      {TABS.map((t) => (
        <a key={t.id} href={"#" + t.id} className={"mtab-item" + (active === t.id ? " is-on" : "")}
          aria-current={active === t.id ? "true" : undefined}
          onClick={(e) => {
            // like an app's tabs: switch without stacking up Back-button entries
            e.preventDefault();
            if (navigator.vibrate) navigator.vibrate(8);
            if (t.id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
            else document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth" });
            history.replaceState(history.state, "", "#" + t.id);
          }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{t.icon}</svg>
          <span>{t.label}</span>
        </a>
      ))}
    </nav>
  );
}
