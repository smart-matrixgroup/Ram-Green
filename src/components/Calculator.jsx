// Savings calculator.
export default function Calculator() {
  return (
    <>
      <section className="calc" id="calculator">
        <div className="calc-shell">
          <div className="wrap calc-grid">
            <div className="calc-copy" data-reveal="left">
              <h2>See what your roof could save</h2>
              <p>Move the slider to your average monthly power bill. Estimates use local sunshine data and include the 30% federal tax credit.</p>
              <div className="calc-compare" aria-live="polite">
                <div className="cc-row">
                  <span className="cc-k">Your bill today</span>
                  <span className="cc-bar"><i className="cc-now" style={{ width: "100%" }}></i></span>
                  <strong id="ccNow">$180</strong>
                </div>
                <div className="cc-row">
                  <span className="cc-k">With Ram Green</span>
                  <span className="cc-bar"><i className="cc-after" id="ccAfterBar" style={{ width: "10%" }}></i></span>
                  <strong id="ccAfter">$18</strong>
                </div>
              </div>
              <ul className="ticks">
                <li>No deposit to get a detailed proposal</li>
                <li>Financing from 0% APR</li>
                <li>Price locked for 60 days</li>
              </ul>
              <button type="button" data-open-cost className="calc-more">Check the price per panel</button>
            </div>
            <div className="calc-card" data-reveal="right">
              <label htmlFor="bill" className="calc-label">Monthly electricity bill <output id="billOut">$180</output></label>
              <input type="range" id="bill" min="40" max="800" step="10" defaultValue="180" />
              <div className="range-scale" aria-hidden="true"><span>$40</span><span>$800</span></div>
              <div className="seg" role="radiogroup" aria-label="Daily sun hours in your area">
                <span className="seg-title">Sun hours in your area</span>
                <div className="seg-row">
                  <label><input type="radio" name="sun" value="3.5" /> <span>Low</span></label>
                  <label><input type="radio" name="sun" value="4.8" defaultChecked /> <span>Average</span></label>
                  <label><input type="radio" name="sun" value="6" /> <span>Sunny</span></label>
                </div>
              </div>
              <div className="calc-results">
                <div className="res res-sun">
                  <div><span>Yearly savings</span><strong id="rSave">$1,944</strong></div>
                  <p className="res-note"><b id="rMonth">$162</b> back in your pocket every month</p>
                </div>
                <div className="res"><span>System size</span><strong id="rSize">7.4 kW</strong></div>
                <div className="res"><span>Payback</span><strong id="rPay">7.2 yrs</strong></div>
                <div className="res"><span>CO₂ avoided / yr</span><strong id="rCo2">4.9 t</strong></div>
              </div>
              <a href="#quote" className="btn btn-navy btn-lg btn-block">Get my exact quote <svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
