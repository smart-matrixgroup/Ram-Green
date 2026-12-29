// Services cards (click opens the side drawer).
import { useContent, asset } from "../content/index.js";
import { AddHere, draggable, heading } from "../content/Editable.jsx";
import { SERVICE_ICONS } from "../content/icons.jsx";

export default function Services() {
  const content = useContent();
  const shown = content.services.filter((x) => x.show);
  return (
    <>
      <div className="wave wave-to-navy" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 60 C240 120 480 0 720 40 S1200 120 1440 50 L1440 120 L0 120Z" /></svg>
      </div>


      <section className="services" id="services">
        <div className="wrap">
          <div className="svc-head">
            <h2 data-reveal="left" {...heading(content, "svcTitle")}>{content.texts.svcTitle}</h2>
            <a href="#quote" className="btn btn-sun" data-reveal="right"><span {...heading(content, "svcButton")}>{content.texts.svcButton}</span> <svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
          <div className="svc-grid">
            {shown.map((x, i) => (
              <article key={x.id} className="svc-box" data-reveal="drop" data-svc-card={x.id} data-sm={`services:${x.id}`} {...draggable("services", x.id)} style={{ "--rd": `${(i % 4) * 0.15}s`, "--img": `url("${asset(x.photo)}")` }}>
                <div className="svc-photo" aria-hidden="true"></div>
                <div className="svc-label">
                  <span className="svc-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{SERVICE_ICONS[x.icon]}</svg></span>
                  <div><h3 data-edit="name">{x.name}</h3><p data-edit="text">{x.text}</p></div>
                </div>
                <span className="svc-notch"><button type="button" className="svc-view" data-svc={x.id} data-pass="" aria-haspopup="dialog" aria-label={`Open ${x.name} details`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg></button></span>
              </article>
            ))}
          </div>
          <AddHere group="services">Add service</AddHere>
        </div>
      </section>

      <div className="wave wave-from-navy" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 0 L1440 0 L1440 60 C1200 120 960 10 720 60 S240 110 0 40Z" /></svg>
      </div>
    </>
  );
}
