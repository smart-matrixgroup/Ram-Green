// Home screen: top nav, RAM GREEN wordmark over the house photo, glass cards and band.
import { useContent, waLink } from "../content/index.js";
import { ButtonTag, heading } from "../content/Editable.jsx";

export default function Hero() {
  const content = useContent();
  const { contact, texts: t } = content;
  const h = (key) => heading(content, key);
  return (
    <>
      <div className="nav-slot">
          <nav className="nav" id="nav" aria-label="Main">
            <a href="#top" className="logo" aria-label="Ram Green home">
              <svg viewBox="0 0 56 56" className="logo-mark" aria-hidden="true">
                <defs>
                  <clipPath id="leafClip"><path d="M9 47C9 24 24 9 49 8C49 33 34 47 9 47Z" /></clipPath>
                  <linearGradient id="leafGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#1F7A4D" /><stop offset="1" stopColor="#3DBE6E" /></linearGradient>
                </defs>
                <g stroke="#FFC61A" strokeWidth="2.6" strokeLinecap="round">
                  <line x1="17" y1="2" x2="17" y2="6" /><line x1="5" y1="14" x2="9" y2="14" /><line x1="8.5" y1="5.5" x2="11.3" y2="8.3" /><line x1="25.5" y1="5.5" x2="22.7" y2="8.3" />
                </g>
                <circle cx="17" cy="14" r="6.5" fill="#FFC61A" />
                <path d="M9 47C9 24 24 9 49 8C49 33 34 47 9 47Z" fill="url(#leafGrad)" />
                <g clipPath="url(#leafClip)" stroke="rgba(255,255,255,.75)" strokeWidth="1.4">
                  <path d="M14 20 46 52M22 12 54 44M6 28 38 60" />
                  <path d="M6 40 40 6M14 50 50 14" />
                </g>
                <path d="M9 47 31 25" stroke="#0A2342" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
              <span className="logo-word"><b>RAM</b> <i>GREEN</i></span>
            </a>
            <ul className="nav-links" id="navLinks">
              <li><a href="#solutions"><svg className="nav-ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>Solutions</a></li>
              <li><a href="#services"><svg className="nav-ic" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" /></svg>Services</a></li>
              <li><a href="#projects"><svg className="nav-ic" viewBox="0 0 24 24"><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></svg>Projects</a></li>
              <li><a href="#about"><svg className="nav-ic" viewBox="0 0 24 24"><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></svg>Products</a></li>
              <li><a href="#pricing"><svg className="nav-ic" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="7.5" r="1.3" /></svg>Pricing</a></li>
            </ul>
            <a
              href={waLink(contact, "Hi Ram Green Solar, I'd like a solar quote.")}
              target="_blank"
              rel="noopener"
              className="btn btn-navy nav-cta nav-wa"
              aria-label="Chat with Ram Green on WhatsApp"
            >
              <svg className="wa-brand-ic" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.98 9.98 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02A10.03 10.03 0 0 0 12.04 2Zm5.82 14.23c-.25.7-1.44 1.33-2 1.41-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z"
                />
              </svg>
              WhatsApp
            </a>
            <button className="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span></button>
          </nav>
        </div>



      <header className="hero" id="top" data-sm="banner">
        <div className="hero-bg" aria-hidden="true"></div>
        <div className="hero-sky" aria-hidden="true"></div>

        <h1 className="hero-word" id="heroWord" aria-label={t.heroWord} {...h("heroWord")}>{t.heroWord}</h1>

  
        <ButtonTag type="button" className="frost-light pill-installed reveal" id="bgSwitch" style={{ "--d": ".5s" }} aria-label="Show the next photo">
          <span className="pill-thumb" id="bgThumb" data-pass="" aria-hidden="true"><span className="swap-ic"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 0 1-13.7 5.7L4 15.4M4 20v-4.6h4.6" /></svg></span></span>
          <span className="pill-copy"><strong {...h("heroCount")}>{t.heroCount}</strong><span {...h("heroCountText")}>{t.heroCountText}</span></span>
        </ButtonTag>

  
        <div className="live-stack reveal" style={{ "--d": ".65s" }}>
          <button type="button" className="card-live" id="liveCard" aria-pressed="false" aria-controls="liveMore">
            <span className="live-label"><i className="dot"></i> Live Production <svg className="live-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg></span>
            <span className="live-row">
              <span className="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
              <span className="live-val"><strong><span id="liveKw">24.8</span> kW</strong><span>Generating Now</span></span>
            </span>
            <span className="live-more" id="liveMore">
              <span className="live-more-in">
                <span><strong>142 kWh</strong>Today</span>
                <span><strong>6.8 kW</strong>Peak</span>
                <span><strong>58 kg</strong>CO₂ saved</span>
              </span>
            </span>
          </button>
        </div>

      </header>

      <div className="band-stage" id="bandStage">
      <div className="band-wrap">
  
        <div className="hero-band">
          <div className="band-glass band-gl" aria-hidden="true"></div>
          <div className="band-glass band-gr" aria-hidden="true"></div>
          <svg className="band-shape band-l" viewBox="0 0 484 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 200 L0 24 Q0 0 24 0 L300 0 C336 0 356 12 372 40 L448 176 C456 192 466 200 484 200 Z" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg className="band-shape band-r" viewBox="916 0 524 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1440 200 L1440 24 Q1440 0 1416 0 L1100 0 C1064 0 1044 12 1028 40 L952 176 C944 192 934 200 916 200 Z" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>


          <div className="band-grid">
            <div className="band-left">
              <div className="band-icons">
                <span className="ico ico-navy"><svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" /><path d="M5 19 13 11" /></svg></span>
                <span className="ico ico-sun"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg></span>
              </div>
              <p {...h("heroText")}>{t.heroText}</p>
              <a href="#solutions" className="link-under" {...h("heroLink")}>{t.heroLink}</a>
            </div>
            <div className="band-center">
              <h2><span {...h("heroTitle1")}>{t.heroTitle1}</span><br /><span {...h("heroTitle2")}>{t.heroTitle2}</span></h2>
              <div className="band-btns">
                <a href="#calculator" className="btn btn-sun btn-lg"><span {...h("heroButton")}>{t.heroButton}</span> <svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                <ButtonTag type="button" data-open-cost className="btn btn-glass btn-lg"><svg className="ic" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5" /><path d="M8.5 7h7M8.5 11h1M12 11h1M15.5 11h0M8.5 14.5h1M12 14.5h1M8.5 18h1M12 18h1M15.5 14.5V18" /></svg><span {...h("heroButton2")}>{t.heroButton2}</span></ButtonTag>
              </div>
            </div>
            <div className="band-right">
              <h3>CLIENT REVIEWS</h3>
              <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote>“Professional service, clean installation and excellent results.”</blockquote>
              <p className="who">James Carter — Homeowner</p>
              <a href="#reviews" data-g-write className="g-review" aria-label="Rated on Google. Write a review">
                <span className="g-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z" /><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z" /><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z" /></svg></span>
                <span className="g-text"><strong><span data-g-rating>4.9</span> <em>★★★★★</em></strong><small>Write a review</small></span>
                <span className="g-pen" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg></span>
              </a>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
