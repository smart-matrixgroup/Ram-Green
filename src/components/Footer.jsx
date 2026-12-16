// Footer: brand, quick links, services, contact and the big RAM GREEN wordmark.
export default function Footer() {
  return (
    <>
      <footer className="ft">
        <div className="ft-box">
          <div className="ft-top">
            <div className="ft-brand">
              <a href="#top" className="ft-logo" aria-label="Ram Green home">
                <svg viewBox="0 0 56 56" aria-hidden="true"><path d="M9 47C9 24 24 9 49 8C49 33 34 47 9 47Z" fill="url(#ftLeaf)" /><path d="M12 44 L40 16" stroke="#0A1626" strokeWidth="2.6" strokeLinecap="round" /><defs><linearGradient id="ftLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F6E3AE" /><stop offset="1" stopColor="#C49A52" /></linearGradient></defs></svg>
                <span><b>RAM GREEN</b><small>SOLAR ENERGY</small></span>
              </a>
              <p>Solar, batteries and EV charging for homes and businesses, designed and installed by our own engineers.</p>
              <div className="ft-round">
                <a href="https://wa.me/18005550199" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" /></svg></a>
                <a href="tel:+18005550199" aria-label="Call"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg></a>
                <a href="mailto:hello@ramgreen.example" aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg></a>
                <a href="https://www.google.com/maps/search/?api=1&query=Ram%20Green%20Solar%201200%20Solar%20Way%2C%20Suite%204%20Austin%2C%20TX%2078701" target="_blank" rel="noopener" aria-label="Find us on the map"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></a>
              </div>
            </div>
            <nav className="ft-col" aria-label="Quick links">
              <h4>Quick links</h4>
              <a href="#top">Home</a><a href="#solutions">Solutions</a><a href="#projects">Projects</a><a href="#about">Products</a><a href="#pricing">Pricing</a><a href="#quote">Contact</a>
            </nav>
            <nav className="ft-col" aria-label="Our services">
              <h4>Our services</h4>
              <a href="#services">Site survey &amp; design</a><a href="#services">Panel installation</a><a href="#services">Battery &amp; EV charging</a><a href="#services">Monitoring &amp; care</a><a href="#solutions">Commercial solar</a><a href="#calculator">Savings calculator</a>
            </nav>
            <div className="ft-col ft-reach">
              <h4>Contact</h4>
              <a href="tel:+18005550199"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>(800) 555-0199</a>
              <a href="https://wa.me/18005550199" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" /></svg>WhatsApp</a>
              <a href="mailto:hello@ramgreen.example"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>hello@ramgreen.example</a>
              <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Mon to Sat, 9am to 6pm</span>
              <a href="https://www.google.com/maps/search/?api=1&query=Ram%20Green%20Solar%201200%20Solar%20Way%2C%20Suite%204%20Austin%2C%20TX%2078701" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>1200 Solar Way, Austin, TX</a>
            </div>
          </div>
          <p className="ft-word" aria-hidden="true">RAM GREEN</p>
          <div className="ft-base"><span>© 2026 Ram Green Energy</span><span>Licensed electrical contractor</span></div>
        </div>
      </footer>
    </>
  );
}
