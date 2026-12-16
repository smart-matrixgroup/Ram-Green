// Services cards (click opens the side drawer).
export default function Services() {
  return (
    <>
      <div className="wave wave-to-navy" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 60 C240 120 480 0 720 40 S1200 120 1440 50 L1440 120 L0 120Z" /></svg>
      </div>


      <section className="services" id="services">
        <div className="wrap">
          <div className="svc-head">
            <h2 data-reveal="left">Complete solar services, from first survey to lifetime care</h2>
            <a href="#quote" className="btn btn-sun" data-reveal="right">Book a free survey <svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
          <div className="svc-grid">
            <article className="svc-box" data-reveal="drop" data-svc-card="survey" style={{ "--rd": "0s", "--img": "url('/assets/services/survey.jpg')" }}>
              <div className="svc-photo" aria-hidden="true"></div>
              <div className="svc-label">
                <span className="svc-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 21h18" /><path d="M5 21V9l7-5 7 5v12" /><circle cx="12" cy="13" r="3" /><path d="m14.2 15.2 2.3 2.3" /></svg></span>
                <div><h3>Site survey &amp; design</h3><p>Drone roof scan, shade modelling, a system sized to your bills.</p></div>
              </div>
              <span className="svc-notch"><button type="button" className="svc-view" data-svc="survey" aria-haspopup="dialog" aria-label="Open Site survey and design details"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg></button></span>
            </article>
            <article className="svc-box" data-reveal="drop" data-svc-card="install" style={{ "--rd": "0.15s", "--img": "url('/assets/services/install.jpg')" }}>
              <div className="svc-photo" aria-hidden="true"></div>
              <div className="svc-label">
                <span className="svc-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 14h18l-3-8H6z" /><path d="M9 6l-1 8M15 6l1 8M4.5 10h15" /><path d="M12 14v6M8 20h8" /></svg></span>
                <div><h3>Panel installation</h3><p>Certified crews, most homes done in one day, permits included.</p></div>
              </div>
              <span className="svc-notch"><button type="button" className="svc-view" data-svc="install" aria-haspopup="dialog" aria-label="Open Panel installation details"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg></button></span>
            </article>
            <article className="svc-box" data-reveal="drop" data-svc-card="battery" style={{ "--rd": "0.3s", "--img": "url('/assets/services/battery-ev.jpg')" }}>
              <div className="svc-photo" aria-hidden="true"></div>
              <div className="svc-label">
                <span className="svc-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="16" height="10" rx="2" /><path d="M21 10v4" /><path d="m11 9-2 3h4l-2 3" /></svg></span>
                <div><h3>Battery &amp; EV charging</h3><p>Store daytime sun for the evening and charge your car from the roof.</p></div>
              </div>
              <span className="svc-notch"><button type="button" className="svc-view" data-svc="battery" aria-haspopup="dialog" aria-label="Open Battery and EV charging details"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg></button></span>
            </article>
            <article className="svc-box" data-reveal="drop" data-svc-card="care" style={{ "--rd": "0.45s", "--img": "url('/assets/services/monitoring.jpg')" }}>
              <div className="svc-photo" aria-hidden="true"></div>
              <div className="svc-label">
                <span className="svc-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h4l2-5 4 10 2-5h6" /></svg></span>
                <div><h3>Monitoring &amp; care</h3><p>Live app tracking, yearly cleaning and fast repairs for 25 years.</p></div>
              </div>
              <span className="svc-notch"><button type="button" className="svc-view" data-svc="care" aria-haspopup="dialog" aria-label="Open Monitoring and care details"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg></button></span>
            </article>
          </div>
        </div>
      </section>

      <div className="wave wave-from-navy" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 0 L1440 0 L1440 60 C1200 120 960 10 720 60 S240 110 0 40Z" /></svg>
      </div>
    </>
  );
}
