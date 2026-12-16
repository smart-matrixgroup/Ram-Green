// Project split view and service drawer (filled in by site.js).
export default function Overlays() {
  return (
    <>
      <div className="spread" id="spread" role="dialog" aria-modal="true" aria-labelledby="spTitle" hidden>
        <div className="spread-bg" id="spreadBg"></div>
        <div className="spread-stage">
          <div className="sp-half sp-left" aria-hidden="true"><i></i></div>
          <div className="sp-half sp-right" aria-hidden="true"><i></i></div>
          <article className="sp-card" id="spCard"></article>
        </div>
        <button type="button" className="sp-close" id="spClose" aria-label="Close project"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
      </div>


      <div className="drawer-backdrop" id="drawerBackdrop" hidden></div>
      <aside className="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" hidden>
        <header className="drawer-top">
          <h2 id="drawerTitle">Service details</h2>
          <button type="button" className="drawer-x" id="drawerClose" aria-label="Close details"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </header>
        <div className="drawer-body" id="drawerBody"></div>
        <footer className="drawer-foot">
          <button type="button" className="drawer-btn-ghost" id="drawerCancel" aria-label="Close">✕</button>
          <a href="#quote" className="drawer-btn-go" id="drawerBook">Book this service</a>
        </footer>
      </aside>
    </>
  );
}
