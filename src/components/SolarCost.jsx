import { useEffect, useRef, useState } from "react";

// Panel price calculator. Opens from any element with data-open-cost (home screen buttons).
// Change the prices here: price per panel already includes inverter, wiring and installation.
const CUR = "$";
const PANELS = [
  { w: 400, price: 1040, area: 21 },
  { w: 450, price: 1150, area: 23 },
  { w: 550, price: 1380, area: 28 },
];
const SUN = [
  { k: "Low", h: 3.5 },
  { k: "Average", h: 4.8 },
  { k: "Sunny", h: 6 },
];
const PERF = 0.8;          // real output after heat, dust and wiring losses
const TAX_CREDIT = 0.3;    // 30% federal tax credit
const DAYS = 30;

const money = (n) => CUR + Math.round(n).toLocaleString("en-US");
const num = (n, d = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

export default function SolarCost() {
  const dlg = useRef(null);
  const [mode, setMode] = useState("panels");   // "panels" or "units"
  const [count, setCount] = useState(10);
  const [units, setUnits] = useState(600);
  const [pi, setPi] = useState(2);
  const [si, setSi] = useState(1);
  const [rate, setRate] = useState(0.17);

  useEffect(() => {
    const open = (e) => {
      const t = e.target.closest("[data-open-cost]");
      if (!t) return;
      e.preventDefault();
      dlg.current?.showModal();
      document.documentElement.classList.add("cost-open");
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  const close = () => dlg.current?.close();

  const p = PANELS[pi], sun = SUN[si].h;
  const perPanelMonth = (p.w / 1000) * sun * PERF * DAYS;            // units (kWh) one panel makes in a month
  const n = mode === "panels" ? count : Math.max(1, Math.ceil(units / perPanelMonth));
  const kw = (n * p.w) / 1000;
  const month = n * perPanelMonth;
  const day = month / DAYS, year = month * 12;
  const total = n * p.price;
  const net = total * (1 - TAX_CREDIT);
  const used = mode === "units" ? Math.min(units, month) : month;
  const saveMonth = used * (Number(rate) || 0);
  const payback = saveMonth > 0 ? net / (saveMonth * 12) : 0;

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
                    <strong>{x.w} W</strong><small>{money(x.price)} / panel</small>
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
              <div className="cost-money"><span>{CUR}</span>
                <input id="costRate" type="number" inputMode="decimal" min="0" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} />
                <span>/ kWh</span>
              </div>
            </div>
          </div>

          <div className="cost-out" aria-live="polite">
            <div className="cost-hero">
              <span>Total price for {n} panel{n > 1 ? "s" : ""}</span>
              <strong>{money(total)}</strong>
              <p>{money(net)} after the 30% tax credit</p>
            </div>
            <dl className="cost-grid">
              <div><dt>One panel</dt><dd>{money(p.price)}</dd></div>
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
              <div><span>You save</span><strong>{money(saveMonth)} <small>/ month</small></strong></div>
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
