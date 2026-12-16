// Side rail navigation: slides in from the left once you scroll past the home screen.
export default function SideRail() {
  return (
    <>
      <nav className="side-rail" id="sideRail" aria-label="Page sections" style={{ "--h": "478px" }}>
        <a href="#top" className="rail-logo" aria-label="Ram Green home">
          <svg viewBox="0 0 56 56" aria-hidden="true"><path d="M9 47C9 24 24 9 49 8C49 33 34 47 9 47Z" fill="#FFC61A" /><path d="M12 44 L40 16" stroke="#0A2342" strokeWidth="2.6" strokeLinecap="round" /></svg>
        </a>
        <div className="rail-body">
          <svg className="rail-shape" viewBox="0 0 80 478" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="railGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#17406E" /><stop offset="1" stopColor="#0A2342" /></linearGradient></defs>
            <path d="M0 0 C0 34 64 26 64 72 L64 406 C64 452 0 444 0 478 Z" fill="url(#railGrad)" />
          </svg>
          <span className="rail-bubble" aria-hidden="true"></span>
          <ul>
            <li style={{ "--i": "0" }}><a href="#top" data-sec="top" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="3.5" /><rect x="4" y="13" width="7" height="7" rx="3.5" /><rect x="13" y="13" width="7" height="7" rx="2" /></svg><span className="rail-tip">Home</span></a></li>
            <li style={{ "--i": "1" }}><a href="#solutions" data-sec="solutions" aria-label="Solutions"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg><span className="rail-tip">Solutions</span></a></li>
            <li style={{ "--i": "2" }}><a href="#services" data-sec="services" aria-label="Services"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" /></svg><span className="rail-tip">Services</span></a></li>
            <li style={{ "--i": "3" }}><a href="#projects" data-sec="projects" aria-label="Projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></svg><span className="rail-tip">Projects</span></a></li>
            <li style={{ "--i": "4" }}><a href="#about" data-sec="about" aria-label="Products"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></svg><span className="rail-tip">Products</span></a></li>
            <li style={{ "--i": "5" }}><a href="#pricing" data-sec="pricing" aria-label="Pricing"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="7.5" r="1.3" /></svg><span className="rail-tip">Pricing</span></a></li>
            <li style={{ "--i": "6" }}><a href="#quote" data-sec="quote" aria-label="Contact"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></svg><span className="rail-tip">Contact</span></a></li>
          </ul>
        </div>
      </nav>
    </>
  );
}
