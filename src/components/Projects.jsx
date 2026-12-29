// Recent installations coverflow with the dancing mascot.
import { useContent, asset } from "../content/index.js";
import { AddHere, heading } from "../content/Editable.jsx";

export default function Projects() {
  const content = useContent();
  const shown = content.projects.filter((p) => p.show);
  return (
    <>
      <section className="projects" id="projects">
        <div className="wrap">
          <div className="sec-head center pf-head" data-reveal="up">
            <img className="pf-mascot" src="/assets/mascot.png" alt="" width="1240" height="1268" loading="lazy" />
            <h2 {...heading(content, "projTitle")}>{content.texts.projTitle}</h2>
            <div className="filters" role="tablist" aria-label="Filter projects">
              <button className="f-btn is-on" data-f="all" role="tab" aria-selected="true">All</button>
              <button className="f-btn" data-f="home" role="tab" aria-selected="false">Homes</button>
              <button className="f-btn" data-f="biz" role="tab" aria-selected="false">Business</button>
            </div>
          </div>
          <div className="pf" id="projFlow">
            {/* site.js writes the words of the project in the middle here */}
            <div className="pf-caption" id="pfCap" aria-live="polite"><strong id="pfName" data-edit="name"></strong><span><span id="pfLoc" data-edit="loc"></span><span id="pfDot"> · </span><span id="pfSize" data-edit="size"></span></span></div>
            <div className="pf-stage" id="pfStage" tabIndex="0" aria-label="Recent installations. Use left and right arrow keys to browse, Enter to open.">
              {shown.map((p) => (
                <figure key={p.id} className="pf-card" data-cat={p.cat} data-id={p.id} data-name={p.name} data-loc={p.loc} data-size={p.size} data-pass="" data-sm={`projects:${p.id}`} style={{ "--img": `url("${asset(p.photos[0])}")` }}>
                  <button type="button" className="proj-open" aria-haspopup="dialog" aria-label={`Open project: ${p.name}`} tabIndex="-1"><span>View project</span></button>
                </figure>
              ))}
            </div>
            <div className="pf-ctrl">
              <button className="circle-btn" id="pfPrev" aria-label="Previous project"><svg className="ic" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
              <span className="pf-hint">Click a project to bring it to the middle, click again to open</span>
              <button className="circle-btn" id="pfNext" aria-label="Next project"><svg className="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
            </div>
            <AddHere group="projects">Add project</AddHere>
          </div>
        </div>
      </section>
    </>
  );
}
