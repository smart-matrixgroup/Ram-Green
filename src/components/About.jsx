// Products: what Ram Green sells, each one opens WhatsApp with a ready message, plus a diamond grid of product photos.
// The last diamond plays /assets/videos/products.mp4 once that file is added (until then it shows its photo).

const WHATSAPP = "94705005200"; // Ram Green Energy WhatsApp (+94 70 500 5200)
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const PRODUCTS = [
  { name: "Solar panels", icon: <><rect x="3" y="5" width="18" height="12" rx="1.5" /><path d="M3 11h18M9 5v12M15 5v12M12 17v3M8 20h8" /></> },
  { name: "Hybrid inverters", icon: <><rect x="5" y="3" width="14" height="18" rx="2.5" /><circle cx="12" cy="10" r="3.5" /><path d="M9 17h6" /></> },
  { name: "Lithium batteries", icon: <><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M10 2h4M13 8l-2.5 4h3L11 16" /></> },
  { name: "PV combiner boxes", icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 9v6M11 9v6M15 9v6M19 9v6" /></> },
  { name: "Mounting kits", icon: <><path d="M4 18 20 6" /><path d="M6 20v-4M18 10V4M4 20h4M16 4h4" /></> },
  { name: "Solar street lights", icon: <><path d="M12 21V9" /><path d="M12 9c0-3 2-5 6-5v3c-2 0-3 1-3 2z" /><path d="M8 21h8" /></> },
];

const WaIcon = () => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" /></svg>
);

const Photo = ({ src, alt }) => <img src={src} alt={alt} />;

export default function About() {
  return (
    <>
      <section className="about" id="about">
        <div className="about-shell">
          <div className="about-fx" aria-hidden="true">
            <img className="about-bg-img" src="/assets/about-city-bg.jpg" alt="" />
            <div className="about-bg-scrim" />
          </div>
          <div className="about-copy glass-panel" data-reveal="left">
            <span className="about-eyebrow">DIRECT HARDWARE &amp; SPARES</span>
            <h2>Solar products, ready to order</h2>
            <p>Buy the exact Tier-1 components our engineers install—backed by genuine manufacturer warranties, technical sizing advice, and islandwide delivery. Tap any product below to check live LKR pricing on WhatsApp.</p>
            <ul className="about-feats">
              {PRODUCTS.map((p) => (
                <li key={p.name}>
                  <a href={wa(`Hi Ram Green, I'd like the price and availability of ${p.name.toLowerCase()}.`)} target="_blank" rel="noopener">
                    <span className="af-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{p.icon}</svg></span>{p.name}
                  </a>
                </li>
              ))}
            </ul>
            <a href={wa("Hi Ram Green, I'd like to buy solar products. Please share prices.")} target="_blank" rel="noopener" className="btn about-btn about-wa">
              <WaIcon /> Order on WhatsApp
            </a>
          </div>
          <div className="about-diamonds">
            <div className="dm-grid">
              <figure className="dm dm-big" data-reveal="zoom" style={{ "--rd": "0.0s" }}>
                <div className="dm-in">
                  <video autoPlay muted loop playsInline preload="metadata" poster="/assets/products/solar-panel.jpg" aria-label="Ram Green solar products video">
                    <source src="/assets/videos/about-1.mp4" type="video/mp4" />
                  </video>
                </div>
              </figure>
              <figure className="dm dm-r1" data-reveal="zoom" style={{ "--rd": "0.1s" }}>
                <div className="dm-in"><Photo src="/assets/products/inverter.jpg" alt="Hybrid inverter" /></div>
              </figure>
              <figure className="dm dm-r2" data-reveal="zoom" style={{ "--rd": "0.2s" }}>
                <div className="dm-in"><Photo src="/assets/products/battery.jpg" alt="Lithium battery" /></div>
              </figure>
              <figure className="dm dm-l1" data-reveal="zoom" style={{ "--rd": "0.3s" }}>
                <div className="dm-in"><Photo src="/assets/products/combiner-box.jpg" alt="PV combiner box" /></div>
              </figure>
              <figure className="dm dm-l2" data-reveal="zoom" style={{ "--rd": "0.4s" }}>
                <div className="dm-in"><Photo src="/assets/products/mounting-kit.jpg" alt="Solar mounting kit" /></div>
              </figure>
              <figure className="dm dm-b1" data-reveal="zoom" style={{ "--rd": "0.5s" }}>
                <div className="dm-in">
                  {/* add public/assets/videos/products.mp4 and it plays here */}
                  <video muted loop playsInline preload="none" poster="/assets/products/street-light.jpg" aria-label="Ram Green products">
                    <source src="/assets/videos/products.mp4" type="video/mp4" />
                  </video>
                </div>
              </figure>
              <span className="dm-badge" data-reveal="zoom" style={{ "--rd": ".7s" }} aria-hidden="true">
                <svg viewBox="0 0 56 56"><path d="M9 47C9 24 24 9 49 8C49 33 34 47 9 47Z" fill="#3DBE6E" /><path d="M12 44 L40 16" stroke="#0A2342" strokeWidth="2.4" strokeLinecap="round" /><circle cx="17" cy="14" r="6" fill="#FFC61A" /></svg>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
