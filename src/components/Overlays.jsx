// Project split view and service drawer. site.js opens and closes them.
import { useContent, asset } from "../content/index.js";
import { useDetail } from "../content/detail.js";
import { AddHere, draggable } from "../content/Editable.jsx";
import { SERVICE_ICONS } from "../content/icons.jsx";

const photo = (path) => ({ "--img": `url("${asset(path)}")` });
const Points = ({ item, part, ...rest }) => (
  <>
    <ul {...rest}>{item.features.map((f, i) => <li key={i} data-edit={`features.${i}`} {...draggable(`${part}:${item.id}.features`, i)}>{f}</li>)}</ul>
    <AddHere group={`${part}:${item.id}.features`}>Add point</AddHere>
  </>
);
const Facts = ({ item, ...rest }) => (
  <div {...rest}>{item.facts.map(([k, v], i) => <div key={i}><span data-edit={`facts.${i}.0`}>{k}</span><strong data-edit={`facts.${i}.1`}>{v}</strong></div>)}</div>
);

export default function Overlays() {
  const { services, projects } = useContent();
  const open = useDetail();
  const s = services.find((x) => x.id === open.services);
  const p = projects.find((x) => x.id === open.projects);
  // "Lakeview Residence" is written as a big first word and a small rest
  const names = p ? p.name.split(" ") : [];
  const cut = names.length > 3 ? 2 : 1;
  return (
    <>
      <div className="spread" id="spread" role="dialog" aria-modal="true" aria-labelledby="spTitle" hidden>
        <div className="spread-bg" id="spreadBg" style={p && photo(p.photos[0])}></div>
        <div className="spread-stage">
          <div className="sp-half sp-left" aria-hidden="true"><i style={p && photo(p.photos[0])}></i></div>
          <div className="sp-half sp-right" aria-hidden="true"><i style={p && photo(p.photos[0])}></i></div>
          <article className="sp-card" id="spCard" data-sm={p && `projects:${p.id}`}>
            {p && (
              <>
                <div className="sp-l">
                  <p className="sp-script">{names.slice(0, cut).join(" ")}<small>{names.slice(cut).join(" ")}</small></p>
                  {p.badge && <span className="sp-badge" data-edit="badge">{p.badge}</span>}
                  <p className="sp-loc"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg><span data-edit="loc">{p.loc}</span></p>
                  <div className="sp-film">{p.photos.map((f) => <span key={f} style={photo(f)}></span>)}</div>
                </div>
                <div className="sp-r">
                  <h3 id="spTitle" data-edit="name">{p.name}</h3>
                  {p.work && <span className="sp-role" data-edit="work">{p.work}</span>}
                  <Points item={p} part="projects" className="sp-checks" />
                  <Facts item={p} className="sp-stats" />
                  <a href="#quote" className="btn btn-navy" id="spBook" data-pass="">Get a system like this <svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
              </>
            )}
          </article>
        </div>
        <button type="button" className="sp-close" id="spClose" aria-label="Close project"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
      </div>


      <div className="drawer-backdrop" id="drawerBackdrop" hidden></div>
      <aside className="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" hidden>
        <header className="drawer-top">
          <h2 id="drawerTitle">{s ? s.name : "Service details"}</h2>
          <button type="button" className="drawer-x" id="drawerClose" aria-label="Close details"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </header>
        <div className="drawer-body" id="drawerBody" data-sm={s && `services:${s.id}`}>
          {s && (
            <>
              <div className="d-who"><span className="svc-ic"><svg viewBox="0 0 24 24">{SERVICE_ICONS[s.icon]}</svg></span><div><strong data-edit="name">{s.name}</strong>{s.sub && <span data-edit="sub">{s.sub}</span>}</div></div>
              <div className="d-img" style={photo(s.photo)}></div>
              {s.facts.length > 0 && <Facts item={s} className="d-facts" />}
              {s.features.length > 0 && <div className="d-card"><h4>What's included</h4><Points item={s} part="services" className="d-list" /></div>}
              {s.steps.length > 0 && <p className="d-day">How it works</p>}
              {s.steps.length > 0 && <div className="d-steps">{s.steps.map(([title, text, when], i) => <div key={i} className="d-step"><div><strong data-edit={`steps.${i}.0`}>{title}</strong><p data-edit={`steps.${i}.1`}>{text}</p></div>{when && <span className="d-tag" data-edit={`steps.${i}.2`}>{when}</span>}</div>)}</div>}
            </>
          )}
        </div>
        <footer className="drawer-foot">
          <button type="button" className="drawer-btn-ghost" id="drawerCancel" aria-label="Close">✕</button>
          <a href="#quote" className="drawer-btn-go" id="drawerBook">Book this service</a>
        </footer>
      </aside>
    </>
  );
}
