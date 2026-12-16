// Solutions accordion with "Read more" details.
export default function Solutions() {
  return (
    <>
      <section className="solutions" id="solutions">
        <div className="orb orb-green" aria-hidden="true"></div>
        <div className="wrap">
          <div className="sec-head" data-reveal="up">
            <h2>Solar that fits the way you live and work</h2>
            <p>Tap a card to open it. Every system is sized to your roof, your usage and your local sunshine.</p>
          </div>
          <div className="sol-accordion" id="solAcc">
            <article className="sol-item is-open" data-reveal="drop" style={{ "--rd": "0.00s" }}>
              <button className="sol-hit" aria-expanded="true" aria-controls="sol1"><span className="sr">Open </span>Residential rooftop</button>
              <div className="sol-text" id="sol1">
                <h3>Residential rooftop</h3>
                <p className="sol-desc">Panels, inverter and app monitoring for 3–15 kW home systems. Most homes are installed in a single day.</p>
                <button type="button" className="sol-more" aria-expanded="false" aria-controls="sol1x"><span className="sol-more-t">Read more</span> <span className="sol-go"><svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></button>
              </div>
              <div className="sol-extra" id="sol1x" aria-hidden="true">
                <ul><li>Tier 1 all-black panels</li><li>Micro-inverters + app</li><li>25-year full warranty</li></ul>
                <div className="sol-stats"><div><strong>3–15 kW</strong><span>System size</span></div><div><strong>1 day</strong><span>Install time</span></div><div><strong>Up to 90%</strong><span>Lower bill</span></div></div>
              </div>
              <div className="sol-img" style={{ "--img": "url('/assets/services/residential.jpg')" }}></div>
              <span className="sol-arrow" aria-hidden="true"><svg className="ic" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
            </article>
            <article className="sol-item" data-reveal="drop" style={{ "--rd": "0.18s" }}>
              <button className="sol-hit" aria-expanded="false" aria-controls="sol2"><span className="sr">Open </span>Commercial arrays</button>
              <div className="sol-text" id="sol2">
                <h3>Commercial arrays</h3>
                <p className="sol-desc">Warehouse, retail and office roofs from 30 kW up to 2 MW, with demand-charge reduction built in.</p>
                <button type="button" className="sol-more" aria-expanded="false" aria-controls="sol2x"><span className="sol-more-t">Read more</span> <span className="sol-go"><svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></button>
              </div>
              <div className="sol-extra" id="sol2x" aria-hidden="true">
                <ul><li>Roof, carport or ground</li><li>Cuts demand charges</li><li>No business downtime</li></ul>
                <div className="sol-stats"><div><strong>30 kW–2 MW</strong><span>System size</span></div><div><strong>4–6 yrs</strong><span>Payback</span></div><div><strong>24/7</strong><span>Monitoring</span></div></div>
              </div>
              <div className="sol-img" style={{ "--img": "url('/assets/services/commercial.jpg')" }}></div>
              <span className="sol-arrow" aria-hidden="true"><svg className="ic" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
            </article>
            <article className="sol-item" data-reveal="drop" style={{ "--rd": "0.36s" }}>
              <button className="sol-hit" aria-expanded="false" aria-controls="sol3"><span className="sr">Open </span>Home batteries</button>
              <div className="sol-text" id="sol3">
                <h3>Home batteries</h3>
                <p className="sol-desc">Keep the lights on during outages and use your own sunshine after dark with 10–27 kWh storage.</p>
                <button type="button" className="sol-more" aria-expanded="false" aria-controls="sol3x"><span className="sol-more-t">Read more</span> <span className="sol-go"><svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></button>
              </div>
              <div className="sol-extra" id="sol3x" aria-hidden="true">
                <ul><li>Turns on by itself in power cuts</li><li>Saves midday sun for night</li><li>Adds to any solar system</li></ul>
                <div className="sol-stats"><div><strong>10–27 kWh</strong><span>Storage</span></div><div><strong> 20 ms</strong><span>Switch time</span></div><div><strong>10 yrs</strong><span>Warranty</span></div></div>
              </div>
              <div className="sol-img" style={{ "--img": "url('/assets/services/battery-ev.jpg')", backgroundPosition: "22% center" }}></div>
              <span className="sol-arrow" aria-hidden="true"><svg className="ic" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
            </article>
            <article className="sol-item" data-reveal="drop" style={{ "--rd": "0.54s" }}>
              <button className="sol-hit" aria-expanded="false" aria-controls="sol4"><span className="sr">Open </span>EV charging</button>
              <div className="sol-text" id="sol4">
                <h3>EV charging</h3>
                <p className="sol-desc">Charge your car straight from the roof. Smart scheduling fills the battery when the sun is strongest.</p>
                <button type="button" className="sol-more" aria-expanded="false" aria-controls="sol4x"><span className="sol-more-t">Read more</span> <span className="sol-go"><svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></button>
              </div>
              <div className="sol-extra" id="sol4x" aria-hidden="true">
                <ul><li>Charges from the sun first</li><li>Smart off-peak scheduling</li><li>Works with every EV brand</li></ul>
                <div className="sol-stats"><div><strong>7–22 kW</strong><span>Charger</span></div><div><strong>$1,400</strong><span>Fuel saved / yr</span></div><div><strong>1 day</strong><span>Install time</span></div></div>
              </div>
              <div className="sol-img" style={{ "--img": "url('/assets/services/battery-ev.jpg')", backgroundPosition: "78% center" }}></div>
              <span className="sol-arrow" aria-hidden="true"><svg className="ic" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
