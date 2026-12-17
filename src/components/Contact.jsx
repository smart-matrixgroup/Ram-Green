// Contact: turbine scene, Google map with pin, quote form and quick actions.
export default function Contact() {
  return (
    <>
      <section className="quote contact" id="quote" data-name="Ram Green Energy (Pvt) Ltd" data-phone="+94705005200" data-phone-label="+94 70 500 5200" data-whatsapp="94705005200" data-email="ramgreenenergy@gmail.com" data-street="No. 135 B, Inner Harbour Road, Orrs Hill" data-city="Trincomalee, Sri Lanka" data-map="Ram Green Energy, Trincomalee, Sri Lanka">
        <div className="quote-shell">
          <svg className="quote-wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70 C300 140 520 0 760 60 S1200 140 1440 40 L1440 0 L0 0Z" /></svg>
          <div className="ct-stage">
          <svg className="ct-scene" viewBox="0 0 1200 672" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
          <image href="/assets/turbines.png" width="1200" height="672" preserveAspectRatio="none" />
          <g className="rotors">
          <g transform="translate(874 204)">
            <g><animateTransform attributeName="transform" type="rotate" from="60" to="420" dur="9s" repeatCount="indefinite" />
              <path d="M-7.1 0 C-10.5 -59.4 -3.4 -173.8 0 -212 C2.7 -169.6 11.2 -72.1 9.4 0Z" /><path d="M-7.1 0 C-10.5 -59.4 -3.4 -173.8 0 -212 C2.7 -169.6 11.2 -72.1 9.4 0Z" transform="rotate(120)" /><path d="M-7.1 0 C-10.5 -59.4 -3.4 -173.8 0 -212 C2.7 -169.6 11.2 -72.1 9.4 0Z" transform="rotate(240)" />
            </g>
            <circle r="9" className="hub" />
          </g>
          <g transform="translate(740 388)">
            <g><animateTransform attributeName="transform" type="rotate" from="22" to="382" dur="6.5s" repeatCount="indefinite" />
              <path d="M-3.6 0 C-5.3 -27.2 -1.7 -79.5 0 -97 C1.4 -77.6 5.6 -33.0 4.7 0Z" /><path d="M-3.6 0 C-5.3 -27.2 -1.7 -79.5 0 -97 C1.4 -77.6 5.6 -33.0 4.7 0Z" transform="rotate(120)" /><path d="M-3.6 0 C-5.3 -27.2 -1.7 -79.5 0 -97 C1.4 -77.6 5.6 -33.0 4.7 0Z" transform="rotate(240)" />
            </g>
            <circle r="5" className="hub" />
          </g>
          <g transform="translate(1022 449)">
            <g><animateTransform attributeName="transform" type="rotate" from="26" to="386" dur="5.2s" repeatCount="indefinite" />
              <path d="M-2.3 0 C-3.4 -16.8 -1.1 -49.2 0 -60 C0.9 -48.0 3.6 -20.4 3.0 0Z" /><path d="M-2.3 0 C-3.4 -16.8 -1.1 -49.2 0 -60 C0.9 -48.0 3.6 -20.4 3.0 0Z" transform="rotate(120)" /><path d="M-2.3 0 C-3.4 -16.8 -1.1 -49.2 0 -60 C0.9 -48.0 3.6 -20.4 3.0 0Z" transform="rotate(240)" />
            </g>
            <circle r="3.2" className="hub" />
          </g>
          <g transform="translate(675 465)">
            <g><animateTransform attributeName="transform" type="rotate" from="61" to="421" dur="5.8s" repeatCount="indefinite" />
              <path d="M-2.1 0 C-3.1 -16.0 -1.0 -46.7 0 -57 C0.8 -45.6 3.3 -19.4 2.8 0Z" /><path d="M-2.1 0 C-3.1 -16.0 -1.0 -46.7 0 -57 C0.8 -45.6 3.3 -19.4 2.8 0Z" transform="rotate(120)" /><path d="M-2.1 0 C-3.1 -16.0 -1.0 -46.7 0 -57 C0.8 -45.6 3.3 -19.4 2.8 0Z" transform="rotate(240)" />
            </g>
            <circle r="3" className="hub" />
          </g>
          <g transform="translate(578 507)">
            <g><animateTransform attributeName="transform" type="rotate" from="55" to="415" dur="4.8s" repeatCount="indefinite" />
              <path d="M-1.9 0 C-2.8 -14.6 -0.9 -42.6 0 -52 C0.7 -41.6 3.0 -17.7 2.5 0Z" /><path d="M-1.9 0 C-2.8 -14.6 -0.9 -42.6 0 -52 C0.7 -41.6 3.0 -17.7 2.5 0Z" transform="rotate(120)" /><path d="M-1.9 0 C-2.8 -14.6 -0.9 -42.6 0 -52 C0.7 -41.6 3.0 -17.7 2.5 0Z" transform="rotate(240)" />
            </g>
            <circle r="2.8" className="hub" />
          </g>
          </g>
          </svg>
          <div className="ct-shade" aria-hidden="true"></div>
          <div className="wrap ct-grid">
            <div className="ct-map-col">
              <div className="ct-sticky" id="ctSticky">
              <img className="ct-mascot" src="/assets/mascot.png" alt="" width="1240" height="1268" loading="lazy" />
              <div className="ct-map" id="ctMap">
                <iframe id="ctFrame" title="Ram Green office on the map" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                <span className="ct-ripple" aria-hidden="true"></span>
                <span className="ct-pin" aria-hidden="true"><svg viewBox="0 0 40 52"><path d="M20 51S3 32 3 19a17 17 0 0 1 34 0c0 13-17 32-17 32z" /><circle cx="20" cy="19" r="7" fill="#fff" /></svg></span>
                <a className="ct-map-tag" id="ctTag" target="_blank" rel="noopener">
                  <span className="ct-tag-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>
                  <span><strong>Ram Green office</strong><small id="ctTagAddr"></small></span>
                </a>
              </div>
              </div>
            </div>
            <div className="ct-right">
              <div className="quote-copy">
                <h2>Get your free solar proposal</h2>
                <p>Tell us a little about your property. An engineer, not a salesperson, will send a design and a fixed price within 48 hours.</p>
              </div>
              <form className="frost quote-form" id="quoteForm" noValidate>
              <div className="f-row">
                <label>Full name<input type="text" name="name" required autoComplete="name" /></label>
                <label>Phone<input type="tel" name="phone" autoComplete="tel" /></label>
              </div>
              <label>Email<input type="email" name="email" required autoComplete="email" /></label>
              <label>Property address<input type="text" name="addr" autoComplete="street-address" /></label>
              <div className="seg-row form-seg">
                <label><input type="radio" name="ptype" value="home" defaultChecked /> <span>Home</span></label>
                <label><input type="radio" name="ptype" value="biz" /> <span>Business</span></label>
              </div>
              <button type="submit" className="btn btn-sun btn-lg btn-block">Request my proposal <svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              <p className="form-msg" id="formMsg" role="status" aria-live="polite"></p>
            </form>
              <div className="ct-actions">
                <a className="ct-act" id="ctWa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" /></svg><span>WhatsApp</span></a>
                <a className="ct-act" id="ctCall"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg><span>Call</span></a>
                <a className="ct-act" id="ctMail"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg><span>Email</span></a>
                <a className="ct-act" id="ctDir" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 20l8-4 8 4z" /></svg><span>Directions</span></a>
                <button type="button" className="ct-act" id="ctSave"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></svg><span>Save contact</span></button>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
