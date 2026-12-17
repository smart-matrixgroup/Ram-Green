import { useCallback, useEffect, useRef, useState } from "react";

// Panel price calculator side drawer. Opens from any element with data-open-cost.
// Prices are stored in USD and dynamically converted to LKR using today's live FX rate.
const PANELS = [
  { w: 400, priceUsd: 1040, area: 21 },
  { w: 450, priceUsd: 1150, area: 23 },
  { w: 550, priceUsd: 1380, area: 28 },
];
const SUN = [
  { k: "Low", h: 3.5 },
  { k: "Average", h: 4.8 },
  { k: "Sunny", h: 6 },
];
const PERF = 0.8;          // real output after heat, dust and wiring losses
const TAX_CREDIT = 0.3;    // 30% tax/subsidy credit
const DAYS = 30;
const FX_KEY = "rg_fx_usd_lkr_v1";
const DEFAULT_FX = 295.0;

const todayIso = () => new Date().toISOString().slice(0, 10);
const formatFxDate = (iso) => {
  try {
    return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
};

const num = (n, d = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

export default function SolarCost() {
  const dlg = useRef(null);
  const [mode, setMode] = useState("panels");   // "panels" or "units"
  const [count, setCount] = useState(10);
  const [units, setUnits] = useState(600);
  const [pi, setPi] = useState(2);
  const [si, setSi] = useState(1);

  const [currency, setCurrency] = useState("LKR");
  const [fx, setFx] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(FX_KEY) || "null");
      if (saved && typeof saved.rate === "number") return saved;
    } catch {
      // Ignore storage errors
    }
    return { rate: DEFAULT_FX, date: todayIso(), live: false };
  });
  const [fxLoading, setFxLoading] = useState(false);
  const [unitRate, setUnitRate] = useState(() => +(0.17 * fx.rate).toFixed(2));

  const refreshFx = useCallback(async (force = false) => {
    const today = todayIso();
    if (!force && fx.live && fx.date === today) return;
    setFxLoading(true);
    const urls = [
      { url: "https://open.er-api.com/v6/latest/USD", pick: (d) => d?.rates?.LKR },
      { url: "https://api.exchangerate-api.com/v4/latest/USD", pick: (d) => d?.rates?.LKR },
    ];
    for (const src of urls) {
      try {
        const res = await fetch(src.url);
        if (!res.ok) continue;
        const data = await res.json();
        const lkr = src.pick(data);
        if (typeof lkr === "number" && lkr > 0) {
          const next = { rate: +lkr.toFixed(2), date: today, live: true };
          setFx(next);
          try {
            localStorage.setItem(FX_KEY, JSON.stringify(next));
          } catch {
            // Ignore storage errors
          }
          setFxLoading(false);
          return;
        }
      } catch {
        // Try next source
      }
    }
    setFxLoading(false);
  }, [fx.date, fx.live]);

  useEffect(() => {
    refreshFx(false);
  }, [refreshFx]);

  useEffect(() => {
    const open = (e) => {
      const t = e.target.closest("[data-open-cost]");
      if (!t) return;
      e.preventDefault();
      dlg.current?.showModal();
      document.documentElement.classList.add("cost-open");
      refreshFx(false);
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, [refreshFx]);

  const close = () => dlg.current?.close();

  const switchCurrency = (nextCur) => {
    if (nextCur === currency) return;
    const currentNum = Number(unitRate) || 0;
    const converted = nextCur === "LKR" ? currentNum * fx.rate : currentNum / fx.rate;
    setUnitRate(+converted.toFixed(2));
    setCurrency(nextCur);
  };

  const curSym = currency === "LKR" ? "Rs. " : "$";
  const money = (usd) => {
    const val = currency === "LKR" ? usd * fx.rate : usd;
    return curSym + Math.round(val).toLocaleString("en-US");
  };

  const p = PANELS[pi], sun = SUN[si].h;
  const perPanelMonth = (p.w / 1000) * sun * PERF * DAYS;
  const n = mode === "panels" ? count : Math.max(1, Math.ceil(units / perPanelMonth));
  const kw = (n * p.w) / 1000;
  const month = n * perPanelMonth;
  const day = month / DAYS, year = month * 12;
  const totalUsd = n * p.priceUsd;
  const netUsd = totalUsd * (1 - TAX_CREDIT);
  const used = mode === "units" ? Math.min(units, month) : month;
  const saveMonthDisplay = used * (Number(unitRate) || 0);
  const netDisplay = currency === "LKR" ? netUsd * fx.rate : netUsd;
  const payback = saveMonthDisplay > 0 ? netDisplay / (saveMonthDisplay * 12) : 0;

  return (
    <dialog className="cost" ref={dlg} aria-labelledby="costTitle"
      onClose={() => document.documentElement.classList.remove("cost-open")}
      onClick={(e) => { if (e.target === dlg.current) close(); }}>
      <div className="cost-card">
        <header className="cost-top">
          <div>
            <h2 id="costTitle">Solar price calculator</h2>
            <p>See the price per panel, how many units it makes and what you save.</p>
          </div>
          <button type="button" className="cost-x" onClick={close} aria-label="Close calculator">
            <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </header>

        <div className="cost-fx">
          <div className="cost-cur-switch" role="group" aria-label="Currency">
            <button
              type="button"
              aria-pressed={currency === "LKR"}
              onClick={() => switchCurrency("LKR")}
            >
              Rs LKR
            </button>
            <button
              type="button"
              aria-pressed={currency === "USD"}
              onClick={() => switchCurrency("USD")}
            >
              $ USD
            </button>
          </div>
          <button
            type="button"
            className="cost-fx-rate"
            onClick={() => refreshFx(true)}
            title="Refresh today's USD to LKR rate"
          >
            <span>
              <strong>1 USD = Rs. {fx.rate.toFixed(2)}</strong>
              <small>{fx.live ? "Live" : "Est."} · {formatFxDate(fx.date)}</small>
            </span>
            <svg className={fxLoading ? "is-spin" : ""} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 11a8 8 0 0 0-14.5-4.5M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5M20 20v-4h-4" />
            </svg>
          </button>
        </div>

        <div className="cost-body">
          <div className="cost-in">
            <div className="cost-tabs" role="radiogroup" aria-label="Calculate by">
              <button type="button" role="radio" aria-checked={mode === "panels"} onClick={() => setMode("panels")}>I know the panels</button>
              <button type="button" role="radio" aria-checked={mode === "units"} onClick={() => setMode("units")}>I know my units</button>
            </div>

            {mode === "panels" ? (
              <div className="cost-field">
                <label htmlFor="costCount">Number of panels <output>{count}</output></label>
                <div className="cost-step">
                  <button type="button" onClick={() => setCount((c) => Math.max(1, c - 1))} aria-label="One panel less">−</button>
                  <input id="costCount" type="range" min="1" max="60" value={count} onChange={(e) => setCount(+e.target.value)} />
                  <button type="button" onClick={() => setCount((c) => Math.min(60, c + 1))} aria-label="One panel more">+</button>
                </div>
              </div>
            ) : (
              <div className="cost-field">
                <label htmlFor="costUnits">Units you use per month <output>{num(units)} kWh</output></label>
                <input id="costUnits" type="range" min="100" max="4000" step="50" value={units} onChange={(e) => setUnits(+e.target.value)} />
                <p className="cost-hint">Find it on your electricity bill as kWh or units.</p>
              </div>
            )}

            <div className="cost-field">
              <span className="cost-lab">Panel size</span>
              <div className="cost-chips" role="radiogroup" aria-label="Panel size">
                {PANELS.map((x, i) => (
                  <button key={x.w} type="button" role="radio" aria-checked={pi === i} onClick={() => setPi(i)}>
                    <strong>{x.w} W</strong><small>{money(x.priceUsd)} / panel</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="cost-field">
              <span className="cost-lab">Sunshine where you live</span>
              <div className="cost-chips" role="radiogroup" aria-label="Sunshine">
                {SUN.map((x, i) => (
                  <button key={x.k} type="button" role="radio" aria-checked={si === i} onClick={() => setSi(i)}>
                    <strong>{x.k}</strong><small>{x.h} sun hours</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="cost-field cost-rate">
              <label htmlFor="costRate">Price you pay per unit</label>
              <div className="cost-money"><span>{curSym}</span>
                <input id="costRate" type="number" inputMode="decimal" min="0" step={currency === "LKR" ? "1" : "0.01"} value={unitRate} onChange={(e) => setUnitRate(e.target.value)} />
                <span>/ kWh</span>
              </div>
            </div>
          </div>

          <div className="cost-out" aria-live="polite">
            <div className="cost-hero">
              <span>Total price for {n} panel{n > 1 ? "s" : ""}</span>
              <strong>{money(totalUsd)}</strong>
              <p>{money(netUsd)} after the 30% tax credit</p>
            </div>
            <dl className="cost-grid">
              <div><dt>One panel</dt><dd>{money(p.priceUsd)}</dd></div>
              <div><dt>System size</dt><dd>{num(kw, 1)} kW</dd></div>
              <div><dt>One panel makes</dt><dd>{num(perPanelMonth)} units / month</dd></div>
              <div><dt>Roof space</dt><dd>{num(n * p.area)} sq ft</dd></div>
            </dl>
            <div className="cost-units">
              <span className="cost-lab">Units your system makes</span>
              <ul>
                <li><strong>{num(day, 1)}</strong><small>per day</small></li>
                <li><strong>{num(month)}</strong><small>per month</small></li>
                <li><strong>{num(year)}</strong><small>per year</small></li>
              </ul>
              {mode === "units" && <p className="cost-hint">Covers {Math.min(100, Math.round((month / units) * 100))}% of the {num(units)} units you use.</p>}
            </div>
            <div className="cost-save">
              <div><span>You save</span><strong>{curSym}{Math.round(saveMonthDisplay).toLocaleString("en-US")} <small>/ month</small></strong></div>
              <div><span>Pays for itself in</span><strong>{payback ? num(payback, 1) : "–"} <small>years</small></strong></div>
            </div>
            <a href="#quote" className="btn btn-navy btn-block" onClick={close}>Get an exact quote</a>
            <p className="cost-note">An estimate. Final price depends on your roof, wiring and local permits.</p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
