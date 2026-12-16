// Loading screen: a ring of leaves counts up to 100%, the leaves gather into the logo,
// RAM GREEN drops in, then the screen slides away. Shown on every page load.
import { useEffect, useState } from "react";

export default function Loader() {
  const [pct, setPct] = useState(0);
  const [stage, setStage] = useState("count"); // count -> done -> out -> gone

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("is-loading");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MIN = reduce ? 300 : 1900;
    const start = performance.now();
    let loaded = document.readyState === "complete";
    let p = 0, raf = 0, finished = false;
    const timers = [];
    const onLoad = () => { loaded = true; };
    window.addEventListener("load", onLoad);
    timers.push(setTimeout(() => { loaded = true; }, 4500)); // never wait forever on a slow image

    const finish = () => {
      if (finished) return;
      finished = true;
      setStage("done"); // leaves gather, logo + wordmark appear
      timers.push(setTimeout(() => {
        setStage("out"); // loader slides away
        root.classList.remove("is-loading");
        timers.push(setTimeout(() => setStage("gone"), 900));
      }, reduce ? 300 : 1900));
    };
    const tick = (now) => {
      const elapsed = now - start;
      // creep towards 90% while loading, then run to 100% once everything is in and the minimum time has passed
      const cap = loaded && elapsed > MIN ? 100 : Math.min(90, (elapsed / MIN) * 90);
      p += (cap - p) * 0.08 + (cap > p ? 0.15 : 0);
      if (p > cap) p = cap;
      if (p >= 99.6 && cap === 100) { setPct(100); finish(); return; }
      setPct(Math.round(p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
      root.classList.remove("is-loading");
    };
  }, []);

  if (stage === "gone") return null;
  const cls = "loader" + (stage !== "count" ? " is-done" : "") + (stage === "out" ? " is-out" : "");

  return (
    <div className={cls} id="loader" role="status" aria-live="polite">
      <span className="sr" id="ldSr">{stage === "out" ? "Loaded" : "Loading Ram Green"}</span>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs><path id="ldLeafPath" d="M12 0 C23 14 23 34 12 48 C1 34 1 14 12 0Z" /></defs>
      </svg>
      <div className="ld-ring" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} style={{ "--i": i }}><svg viewBox="0 0 24 48"><use href="#ldLeafPath" /></svg></i>
        ))}
      </div>
      <p className="ld-pct" aria-hidden="true"><span id="ldNum">{pct}</span>%</p>
      <div className="ld-brand" aria-hidden="true">
        <p className="ld-word"><b>RAM</b> <i>GREEN</i></p>
        <svg className="ld-logo" viewBox="0 0 100 90">
          <path className="ld-lf ld-lf-l" d="M49 88 C20 80 6 52 16 12 C40 22 56 50 49 88Z" />
          <path className="ld-lf ld-lf-r" d="M51 88 C80 80 94 52 84 12 C60 22 44 50 51 88Z" />
        </svg>
        <p className="ld-tag">SOLAR ENERGY</p>
      </div>
    </div>
  );
}
