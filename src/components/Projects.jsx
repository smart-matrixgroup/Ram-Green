// Recent installations coverflow with the dancing mascot.
export default function Projects() {
  return (
    <>
      <section className="projects" id="projects">
        <div className="wrap">
          <div className="sec-head center pf-head" data-reveal="up">
            <img className="pf-mascot" src="/assets/mascot.png" alt="" width="1240" height="1268" loading="lazy" />
            <h2>Recent installations</h2>
            <div className="filters" role="tablist" aria-label="Filter projects">
              <button className="f-btn is-on" data-f="all" role="tab" aria-selected="true">All</button>
              <button className="f-btn" data-f="home" role="tab" aria-selected="false">Homes</button>
              <button className="f-btn" data-f="biz" role="tab" aria-selected="false">Business</button>
            </div>
          </div>
          <div className="pf" id="projFlow">
            <div className="pf-caption" aria-live="polite"><strong id="pfName">Lakeview Residence</strong><span id="pfMeta">Austin, Texas · 12.4 kW + battery</span></div>
            <div className="pf-stage" id="pfStage" tabIndex="0" aria-label="Recent installations. Use left and right arrow keys to browse, Enter to open.">
              <figure className="pf-card" data-cat="home" data-name="Lakeview Residence" data-meta="Austin, Texas · 12.4 kW + battery" style={{ "--img": "url('/assets/projects/waterfront.jpg')" }}>
                <button type="button" className="proj-open" data-project="lakeview" aria-haspopup="dialog" aria-label="Open project: Lakeview Residence" tabIndex="-1"><span>View project</span></button>
              </figure>
              <figure className="pf-card" data-cat="biz" data-name="Harbor Logistics" data-meta="Port district · 840 kW rooftop" style={{ "--img": "url('/assets/projects/port-warehouse.jpg')" }}>
                <button type="button" className="proj-open" data-project="harbor" aria-haspopup="dialog" aria-label="Open project: Harbor Logistics" tabIndex="-1"><span>View project</span></button>
              </figure>
              <figure className="pf-card" data-cat="home" data-name="Maple Street Home" data-meta="Denver · 8.2 kW + EV charger" style={{ "--img": "url('/assets/projects/modern-front.jpg')" }}>
                <button type="button" className="proj-open" data-project="maple" aria-haspopup="dialog" aria-label="Open project: Maple Street Home" tabIndex="-1"><span>View project</span></button>
              </figure>
              <figure className="pf-card" data-cat="biz" data-name="Greenfield Farm Co-op" data-meta="Greenfield Valley · 1.2 MW ground mount" style={{ "--img": "url('/assets/projects/farm-sunrise.jpg')" }}>
                <button type="button" className="proj-open" data-project="greenfield" aria-haspopup="dialog" aria-label="Open project: Greenfield Farm Co-op" tabIndex="-1"><span>View project</span></button>
              </figure>
              <figure className="pf-card" data-cat="home" data-name="Sunridge Villa" data-meta="Scottsdale, Arizona · 15 kW + pool heating" style={{ "--img": "url('/assets/projects/pool-sunset.jpg')" }}>
                <button type="button" className="proj-open" data-project="sunridge" aria-haspopup="dialog" aria-label="Open project: Sunridge Villa" tabIndex="-1"><span>View project</span></button>
              </figure>
              <figure className="pf-card" data-cat="home" data-name="Oak Park Family Home" data-meta="Portland · 9.6 kW + EV charger" style={{ "--img": "url('/assets/projects/garden-home.jpg')" }}>
                <button type="button" className="proj-open" data-project="oakpark" aria-haspopup="dialog" aria-label="Open project: Oak Park Family Home" tabIndex="-1"><span>View project</span></button>
              </figure>
            </div>
            <div className="pf-ctrl">
              <button className="circle-btn" id="pfPrev" aria-label="Previous project"><svg className="ic" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
              <span className="pf-hint">Click a project to bring it to the middle, click again to open</span>
              <button className="circle-btn" id="pfNext" aria-label="Next project"><svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
