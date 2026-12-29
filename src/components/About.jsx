// Products: what Ram Green sells, each one opens WhatsApp with a ready message, plus a diamond grid of product photos.
// The last diamond plays /assets/videos/products.mp4 once that file is added (until then it shows its photo).

import { useContent, asset, waLink } from "../content/index.js";
import { UPLOAD_PATH } from "../content/rules.js";
import { AddHere, draggable, heading } from "../content/Editable.jsx";
import { KIND_ICONS } from "../content/icons.jsx";

const WaIcon = () => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" /></svg>
);

const Photo = ({ product }) => <img src={asset(product.photo)} alt={product.name} />;
// the film shows until the owner uploads an own photo for that product
const ownPhoto = (product) => UPLOAD_PATH.test(product.photo) || product.photo.startsWith("data:");

export default function About() {
  const content = useContent();
  const { products, contact, texts } = content;
  const shown = products.filter((p) => p.show);
  const at = (i) => shown[i % shown.length]; // the six diamonds; fewer products repeat
  const wa = (text) => waLink(contact, text);
  return (
    <>
      <section className="about" id="about">
        <div className="about-shell">
          <div className="about-fx" aria-hidden="true">
            <img className="about-bg-img" src="/assets/about-city-bg.jpg" alt="" />
            <div className="about-bg-scrim" />
          </div>
          <div className="about-copy glass-panel" data-reveal="left">
            <span className="about-eyebrow" {...heading(content, "productsEyebrow")}>{texts.productsEyebrow}</span>
            <h2 {...heading(content, "productsTitle")}>{texts.productsTitle}</h2>
            <p {...heading(content, "productsText")}>{texts.productsText}</p>
            <ul className="about-feats">
              {shown.map((p) => (
                <li key={p.id} data-sm={`products:${p.id}`} {...draggable("products", p.id)}>
                  <a href={wa(`Hi Ram Green, I'd like the price and availability of ${p.name.toLowerCase()}.`)} target="_blank" rel="noopener">
                    <span className="af-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{KIND_ICONS[p.kind]}</svg></span><span><span data-edit="name">{p.name}</span>{p.price && <small className="af-price" data-edit="price">{p.price}</small>}</span>
                  </a>
                </li>
              ))}
            </ul>
            <AddHere group="products">Add product</AddHere>
            <a href={wa("Hi Ram Green, I'd like to buy solar products. Please share prices.")} target="_blank" rel="noopener" className="btn about-btn about-wa">
              <WaIcon /> <span {...heading(content, "productsButton")}>{texts.productsButton}</span>
            </a>
          </div>
          <div className="about-diamonds">
            <div className="dm-grid">
              <figure className="dm dm-big" data-sm={`products:${at(0).id}`} data-reveal="zoom" style={{ "--rd": "0.0s" }}>
                <div className="dm-in">
                  {ownPhoto(at(0)) ? <Photo product={at(0)} /> : <video autoPlay muted loop playsInline preload="metadata" poster={asset(at(0).photo)} aria-label="Ram Green solar products video">
                    <source src="/assets/videos/about-1.mp4" type="video/mp4" />
                  </video>}
                </div>
              </figure>
              <figure className="dm dm-r1" data-sm={`products:${at(1).id}`} data-reveal="zoom" style={{ "--rd": "0.1s" }}>
                <div className="dm-in"><Photo product={at(1)} /></div>
              </figure>
              <figure className="dm dm-r2" data-sm={`products:${at(2).id}`} data-reveal="zoom" style={{ "--rd": "0.2s" }}>
                <div className="dm-in"><Photo product={at(2)} /></div>
              </figure>
              <figure className="dm dm-l1" data-sm={`products:${at(3).id}`} data-reveal="zoom" style={{ "--rd": "0.3s" }}>
                <div className="dm-in"><Photo product={at(3)} /></div>
              </figure>
              <figure className="dm dm-l2" data-sm={`products:${at(4).id}`} data-reveal="zoom" style={{ "--rd": "0.4s" }}>
                <div className="dm-in"><Photo product={at(4)} /></div>
              </figure>
              <figure className="dm dm-b1" data-sm={`products:${at(5).id}`} data-reveal="zoom" style={{ "--rd": "0.5s" }}>
                <div className="dm-in">
                  {ownPhoto(at(5)) ? <Photo product={at(5)} /> : <video muted loop playsInline preload="none" poster={asset(at(5).photo)} aria-label="Ram Green products">
                    <source src="/assets/videos/products.mp4" type="video/mp4" />
                  </video>}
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
