// Pricing plans.
export default function Pricing() {
  return (
    <>
      <section className="pricing" id="pricing">
        <div className="orb orb-blue" aria-hidden="true"></div>
        <div className="wrap">
          <div className="sec-head center" data-reveal="up">
            <h2>Clear pricing, before tax credits are even applied</h2>
            <div className="toggle" role="group" aria-label="Payment type">
              <button className="t-btn is-on" data-pay="buy" aria-pressed="true">Buy outright</button>
              <button className="t-btn" data-pay="fin" aria-pressed="false">Monthly finance</button>
            </div>
          </div>
          <div className="price-grid">
            <article className="price-card glass" data-reveal="up">
              <h3>Essential</h3>
              <p className="p-desc">For smaller homes and lower bills.</p>
              <p className="p-amt"><span className="p-val" data-buy="Rs. 3,510,500" data-fin="Rs. 26,250">Rs. 3,510,500</span><span className="p-per" data-buy="from, installed" data-fin="/ month, 20 yrs">from, installed</span></p>
              <ul><li>5 kW system, 12 panels</li><li>String inverter</li><li>App monitoring</li><li>25-year panel warranty</li></ul>
              <a href="#quote" className="btn btn-outline btn-block">Choose Essential</a>
            </article>
            <article className="price-card featured" data-reveal="up" style={{ "--rd": ".12s" }}>
              <span className="flag">Most chosen</span>
              <h3>Home Plus</h3>
              <p className="p-desc">Solar with battery backup for outages.</p>
              <p className="p-amt"><span className="p-val" data-buy="Rs. 7,227,500" data-fin="Rs. 52,800">Rs. 7,227,500</span><span className="p-per" data-buy="from, installed" data-fin="/ month, 20 yrs">from, installed</span></p>
              <ul><li>8.5 kW system, 20 panels</li><li>13.5 kWh home battery</li><li>Micro-inverters</li><li>Backup for essential circuits</li><li>25-year full warranty</li></ul>
              <a href="#quote" className="btn btn-sun btn-block">Choose Home Plus</a>
            </article>
            <article className="price-card glass" data-reveal="up" style={{ "--rd": ".24s" }}>
              <h3>Business</h3>
              <p className="p-desc">Commercial roofs and ground arrays.</p>
              <p className="p-amt"><span className="p-val" data-buy="Custom" data-fin="PPA">Custom</span><span className="p-per" data-buy="per-watt quote" data-fin="pay per kWh, $0 upfront">per-watt quote</span></p>
              <ul><li>30 kW – 2 MW</li><li>Energy audit included</li><li>Demand-charge reduction</li><li>Dedicated project manager</li></ul>
              <a href="#quote" className="btn btn-outline btn-block">Request a proposal</a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
