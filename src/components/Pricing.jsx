// Pricing plans. The words and prices come from content/site.json; the middle plan is the highlighted one.
import { useContent } from "../content/index.js";
import { AddHere, draggable, heading, words } from "../content/Editable.jsx";

export default function Pricing() {
  const content = useContent();
  const { plans, align, texts } = content;
  return (
    <>
      <section className="pricing" id="pricing">
        <div className="orb orb-blue" aria-hidden="true"></div>
        <div className="wrap">
          <div className="sec-head center" data-reveal="up">
            <h2 {...heading(content, "plansTitle")}>{texts.plansTitle}</h2>
            <div className="toggle" role="group" aria-label="Payment type">
              <button className="t-btn is-on" data-pay="buy" aria-pressed="true">Buy outright</button>
              <button className="t-btn" data-pay="fin" aria-pressed="false">Monthly finance</button>
            </div>
          </div>
          <div className="price-grid">
            {plans.map((p, i) => (
              <article key={p.id} className={`price-card ${i === 1 ? "featured" : "glass"}`} data-sm={`plans:${p.id}`} data-reveal="up" style={i ? { "--rd": `${i * 0.12}s` } : undefined}>
                {i === 1 && <span className="flag">Most chosen</span>}
                <h3 {...words(align, `plans:${p.id}`, "name")}>{p.name}</h3>
                <p className="p-desc" {...words(align, `plans:${p.id}`, "desc")}>{p.desc}</p>
                <p className="p-amt"><span className="p-val" {...words(align, `plans:${p.id}`, "buy")} data-buy={p.buy} data-fin={p.month}>{p.buy}</span><span className="p-per" {...words(align, `plans:${p.id}`, "buyNote")} data-buy={p.buyNote} data-fin={p.monthNote}>{p.buyNote}</span></p>
                <ul>{p.features.map((f, n) => <li key={n} {...words(align, `plans:${p.id}`, `features.${n}`)} {...draggable(`plans:${p.id}.features`, n)}>{f}</li>)}</ul>
                <AddHere group={`plans:${p.id}.features`}>Add point</AddHere>
                <a href="#quote" className={`btn ${i === 1 ? "btn-sun" : "btn-outline"} btn-block`} {...words(align, `plans:${p.id}`, "button")}>{p.button}</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
