import { useEffect, useRef, useState } from "react";
import { api } from "./api.js";
import { preparePhoto } from "./photo.js";
import { Field, Icon, Money } from "./ui.jsx";
import { asset } from "../content/index.js";
import { KIND_ICONS, SERVICE_ICONS } from "../content/icons.jsx";
import { setIn } from "../content/edit.js";
import { ACTIONS, CATS, ICONS, KINDS, MAX, TEXT_GROUPS } from "../content/rules.js";

const when = (d) => new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });

export function HomePage({ go, draft, photos, version, onSignOut }) {
  const [last, setLast] = useState(null);
  useEffect(() => { api("history").then((r) => setLast(r.items.slice(0, 3)), () => setLast([])); }, [version]);
  const shown = (part) => draft[part].filter((p) => p.show);
  const tile = (key, title, pictures, note) => (
    <button key={key} onClick={() => go(key)}>
      <span className="tile-top"><Icon name={key} /><b>{title}</b>{note && <em>{note}</em>}</span>
      <span className="thumbs">{pictures.filter(Boolean).slice(0, 6).map((x) => <img key={x} src={photos[x] || asset(x)} alt="" />)}</span>
    </button>
  );
  const count = (part) => `${shown(part).length} on the website`;
  return (
    <>
      <h1>What do you want to change?</h1>
      <p className="lead">Choose here, or click it on the website preview.</p>
      <div className="tiles">
        <button className="tile-banner" onClick={() => go("banner")}>
          {draft.banner.photos[0] && <img src={photos[draft.banner.photos[0]] || asset(draft.banner.photos[0])} alt="" />}
          <span><b>Home banner</b><small>{draft.texts.heroWord}</small></span>
        </button>
        {tile("services", "Services", shown("services").map((x) => x.photo), count("services"))}
        {tile("projects", "Projects", shown("projects").map((x) => x.photos[0]), count("projects"))}
        {tile("products", "Products", shown("products").map((x) => x.photo), count("products"))}
        <button onClick={() => go("plans")}>
          <span className="tile-top"><Icon name="plans" /><b>Prices</b></span>
          <span className="lines">{draft.plans.map((p) => <span key={p.id}>{p.name}<b>{p.buy}</b></span>)}</span>
        </button>
        <button onClick={() => go("contact")}>
          <span className="tile-top"><Icon name="contact" /><b>Contact details</b></span>
          <span className="lines"><span>Phone<b>{draft.contact.phone}</b></span><span>WhatsApp<b>{draft.contact.whatsapp}</b></span></span>
        </button>
      </div>
      <div className="page-head recent"><h2>Last changes</h2>{last?.length > 0 && <button className="btn" onClick={() => go("history")}>See all</button>}</div>
      {last?.length === 0 && <p className="lead">Nothing published yet.</p>}
      <ol className="history">{last?.map((h) => <li key={h.id}><div><b>{when(h.date)}</b><p>{h.note}</p></div></li>)}</ol>
      <button className="btn only-phone" onClick={onSignOut}>Sign out</button>
    </>
  );
}

const Problems = ({ bad, at }) => bad.filter((b) => b.key === at).map((b, i) => <p key={i} className="error">{b.message}</p>);

// A row that opens to show its form. Opening scrolls it into view (also after a click in the preview).
function Item({ id, open, setOpen, head, side, children }) {
  const ref = useRef(null);
  const on = open === id;
  useEffect(() => { if (on) ref.current.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [on]);
  return (
    <li ref={ref} className={`item ${on ? "open" : ""}`}>
      <div className="item-head"><button className="item-main" aria-expanded={on} onClick={() => setOpen(on ? "" : id)}>{head}</button>{side}</div>
      {on && <div className="item-form">{children}</div>}
    </li>
  );
}

// A list of items that can be opened, moved, hidden and removed. Services, projects, products and contact buttons all use it.
function ItemList({ part, draft, set, open, setOpen, bad, head, children }) {
  const list = draft[part];
  const move = (i, by) => set(part, (all) => { const n = [...all]; [n[i], n[i + by]] = [n[i + by], n[i]]; return n; });
  return (
    <ul className="items">
      {list.map((x, i) => {
        const key = `${part}:${x.id}`, name = x.name ?? x.label;
        const change = (patch) => set(part, (all) => all.map((y) => (y.id === x.id ? { ...y, ...patch } : y)));
        const remove = () => {
          if (!confirm(`Remove ${name || "this"}? You can bring it back with Undo.`)) return;
          set(part, (all) => all.filter((y) => y.id !== x.id));
          setOpen("");
        };
        return (
          <Item key={x.id} id={key} open={open} setOpen={setOpen} head={head(x)}
            side={<span className="order"><button aria-label={`Move ${name} up`} disabled={!i} onClick={() => move(i, -1)}><Icon name="up" /></button><button aria-label={`Move ${name} down`} disabled={i === list.length - 1} onClick={() => move(i, 1)}><Icon name="down" /></button></span>}>
            {children(x, change, (k) => (v) => change({ [k]: v }))}
            <Problems bad={bad} at={key} />
            <div className="row">
              <label className="switch"><input type="checkbox" checked={x.show} onChange={(e) => change({ show: e.target.checked })} /><i />Show on the website</label>
              <button className="btn danger" onClick={remove}>Remove</button>
            </div>
          </Item>
        );
      })}
    </ul>
  );
}

const Head = ({ src, title, note, show }) => (
  <>{src !== undefined && (src ? <img src={src} alt="" /> : <span className="no-photo"><Icon name="banner" /></span>)}<span><b>{title}</b><small>{show ? note : "Hidden from the website"}</small></span></>
);

const Top = ({ title, part, add, draft, button, children }) => (
  <>
    <div className="page-head"><h1>{title}</h1><button className="btn" onClick={() => add(part)} disabled={draft[part].length >= MAX[part]}><Icon name="plus" />{button}</button></div>
    <p className="lead">{children}</p>
  </>
);

const Choice = ({ label, options, icons, value, onChange }) => (
  <fieldset className="kinds"><legend>{label}</legend>{Object.entries(options).map(([k, name]) => (
    <button key={k} type="button" className={value === k ? "on" : ""} aria-pressed={value === k} onClick={() => onChange(k)}>{icons && <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{icons[k]}</svg>}{name}</button>
  ))}</fieldset>
);

const Points = ({ label, value, onChange }) => (
  <label className="field"><span>{label}</span><textarea rows={Math.max(4, value.length + 1)} value={value.join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} /><small>One point on each line, up to {MAX.features}.</small></label>
);

// three small facts, such as "Warranty: 25 years"
const Facts = ({ value, onChange, example }) => (
  <fieldset className="pairs"><legend>Three small facts</legend>
    {[0, 1, 2].map((i) => {
      const row = value[i] || ["", ""];
      const put = (n) => (e) => { const all = [0, 1, 2].map((k) => value[k] || ["", ""]); all[i] = n ? [row[0], e.target.value] : [e.target.value, row[1]]; onChange(all); };
      return <div key={i}><input aria-label={`Fact ${i + 1}`} placeholder={example[0]} maxLength={24} value={row[0]} onChange={put(0)} /><input aria-label={`Fact ${i + 1} value`} placeholder={example[1]} maxLength={24} value={row[1]} onChange={put(1)} /></div>;
    })}
  </fieldset>
);

function PhotoPick({ name, src, onPick, max, onRemove, label = "Add a photo" }) {
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const take = async (file) => {
    if (!file) return;
    setError("");
    try { onPick(await preparePhoto(file, name, max)); } catch (e) { setError(e.message); }
  };
  return (
    <div className="photo-row">
      <label className={`photo ${over ? "over" : ""}`} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}>
        {src && <img src={src} alt="" />}
        <span><b>{src ? "Change photo" : label}</b><small>Click here, or drop a photo</small></span>
        <input type="file" accept="image/*" onChange={(e) => { take(e.target.files[0]); e.target.value = ""; }} />
      </label>
      {onRemove && <button className="photo-x" aria-label="Remove this photo" title="Remove this photo" onClick={onRemove}><Icon name="x" /></button>}
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}

// up to three photos; the first one is the main photo
function PhotoList({ name, value, photos, setPhotos, onChange, max, keepOne }) {
  const put = (i) => ({ path, url }) => { setPhotos((all) => ({ ...all, [path]: url })); onChange(i < value.length ? setIn(value, i, path) : [...value, path]); };
  return (
    <div className="photo-list">
      {value.map((x, i) => <PhotoPick key={x} name={name} max={max} src={photos[x] || asset(x)} onPick={put(i)} onRemove={keepOne && value.length < 2 ? undefined : () => onChange(value.filter((_, k) => k !== i))} />)}
      {value.length < MAX.photos && <PhotoPick key={`new-${value.length}`} name={name} max={max} onPick={put(value.length)} label={value.length ? "Add another photo" : "Add a photo"} />}
    </div>
  );
}

const usePhoto = (photos, setPhotos) => ({
  src: (path) => path && (photos[path] || asset(path)),
  put: (then) => ({ path, url }) => { setPhotos((all) => ({ ...all, [path]: url })); then(path); },
});

export function ServicesPage(props) {
  const { draft, add, photos, setPhotos, bad, seeDetails } = props;
  const photo = usePhoto(photos, setPhotos);
  return (
    <>
      <Top title="Services" part="services" button="Add service" add={add} draft={draft}>You can also drag them on the preview.</Top>
      <Problems bad={bad} at="services" />
      <ItemList {...props} part="services" head={(s) => <Head src={photo.src(s.photo)} title={s.name || "New service"} note={s.sub} show={s.show} />}>
        {(s, change, on) => (
          <>
            <h3>On the card</h3>
            <PhotoPick name={s.name} src={photo.src(s.photo)} onPick={photo.put((path) => change({ photo: path }))} />
            <Field label="Name" value={s.name} maxLength={50} onChange={on("name")} />
            <Field label="Short text" value={s.text} maxLength={120} onChange={on("text")} />
            <div className="page-head part"><h3>When a customer opens it</h3><button className="btn" onClick={() => seeDetails(`services:${s.id}`)}>Show me</button></div>
            <Field label="Small line under the name" value={s.sub} maxLength={60} onChange={on("sub")} />
            <Facts value={s.facts} onChange={on("facts")} example={["Price from", "Rs. 45,000"]} />
            <Points label="What is included" value={s.features} onChange={on("features")} />
            <Steps value={s.steps} onChange={on("steps")} />
            <Choice label="Icon" options={ICONS} icons={SERVICE_ICONS} value={s.icon} onChange={on("icon")} />
          </>
        )}
      </ItemList>
    </>
  );
}

const Steps = ({ value, onChange }) => (
  <fieldset className="steps"><legend>How it works, step by step</legend>
    {value.map((step, i) => (
      <div key={i}>
        <input aria-label={`Step ${i + 1}`} placeholder="Site visit" maxLength={40} value={step[0]} onChange={(e) => onChange(setIn(value, `${i}.0`, e.target.value))} />
        <input aria-label={`Step ${i + 1} time`} placeholder="Day 1" maxLength={20} value={step[2]} onChange={(e) => onChange(setIn(value, `${i}.2`, e.target.value))} />
        <input className="long" aria-label={`Step ${i + 1} text`} placeholder="What happens in this step" maxLength={90} value={step[1]} onChange={(e) => onChange(setIn(value, `${i}.1`, e.target.value))} />
        <button type="button" aria-label={`Remove step ${i + 1}`} onClick={() => onChange(value.filter((_, k) => k !== i))}><Icon name="x" /></button>
      </div>
    ))}
    {value.length < MAX.steps && <button type="button" className="btn" onClick={() => onChange([...value, ["", "", ""]])}><Icon name="plus" />Add step</button>}
  </fieldset>
);

export function ProjectsPage(props) {
  const { draft, add, photos, setPhotos, bad, seeDetails } = props;
  const photo = usePhoto(photos, setPhotos);
  return (
    <>
      <Top title="Projects" part="projects" button="Add project" add={add} draft={draft}>The first project shows in the middle. Use the arrows to change the order.</Top>
      <Problems bad={bad} at="projects" />
      <ItemList {...props} part="projects" head={(p) => <Head src={photo.src(p.photos[0]) || ""} title={p.name || "New project"} note={[p.loc, p.size].filter(Boolean).join(" · ") || "No place yet"} show={p.show} />}>
        {(p, change, on) => (
          <>
            <fieldset className="plain"><legend>Photos (the first is the main photo)</legend><PhotoList name={p.name} value={p.photos} photos={photos} setPhotos={setPhotos} onChange={on("photos")} /></fieldset>
            <Field label="Name" value={p.name} maxLength={50} onChange={on("name")} />
            <div className="two"><Field label="Place" placeholder="Nilaveli, Trincomalee" value={p.loc} maxLength={60} onChange={on("loc")} /><Field label="System size" placeholder="10 kW + battery" value={p.size} maxLength={40} onChange={on("size")} /></div>
            <Choice label="Group" options={CATS} value={p.cat} onChange={on("cat")} />
            <div className="page-head part"><h3>When a customer opens it</h3><button className="btn" onClick={() => seeDetails(`projects:${p.id}`)}>Show me</button></div>
            <Field label="Kind of work and date" placeholder="Home install · March 2026" value={p.work} maxLength={60} onChange={on("work")} />
            <Field label="System label" placeholder="10 kW SOLAR | BATTERY" value={p.badge} maxLength={60} onChange={on("badge")} />
            <Points label="What was done" value={p.features} onChange={on("features")} />
            <Facts value={p.facts} onChange={on("facts")} example={["Bill now", "Rs. 2,500"]} />
          </>
        )}
      </ItemList>
    </>
  );
}

export function ProductsPage(props) {
  const { draft, add, photos, setPhotos, bad } = props;
  const photo = usePhoto(photos, setPhotos);
  return (
    <>
      <Top title="Products" part="products" button="Add product" add={add} draft={draft}>The first 6 products also show their photo on the website.</Top>
      <Problems bad={bad} at="products" />
      <ItemList {...props} part="products" head={(p) => <Head src={photo.src(p.photo)} title={p.name || "New product"} note={p.price || "No price shown"} show={p.show} />}>
        {(p, change, on) => (
          <>
            <PhotoPick name={p.name} src={photo.src(p.photo)} onPick={photo.put((path) => change({ photo: path }))} />
            <Field label="Name" value={p.name} maxLength={60} onChange={on("name")} />
            <Money label="Price" hint="Leave empty to let customers ask on WhatsApp." value={p.price} onChange={on("price")} />
            <Choice label="Type" options={KINDS} icons={KIND_ICONS} value={p.kind} onChange={on("kind")} />
          </>
        )}
      </ItemList>
    </>
  );
}

export function PlansPage({ draft, set, open, setOpen, bad }) {
  const change = (id, patch) => set("plans", (all) => all.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  return (
    <>
      <h1>Prices</h1>
      <p className="lead">Type only the number. The Rs. and commas are added for you.</p>
      <Problems bad={bad} at="plans" />
      <ul className="items">
        {draft.plans.map((p) => {
          const key = `plans:${p.id}`;
          const on = (k) => (v) => change(p.id, { [k]: v });
          return (
            <Item key={p.id} id={key} open={open} setOpen={setOpen} head={<span><b>{p.name}</b><small>{p.buy} · {p.month} {p.monthNote}</small></span>}>
              <h3>Price</h3>
              <div className="two"><Money label="Full price" value={p.buy} onChange={on("buy")} /><Money label="Monthly price" value={p.month} onChange={on("month")} /></div>
              <div className="two"><Field label="Note beside full price" value={p.buyNote} maxLength={40} onChange={on("buyNote")} /><Field label="Note beside monthly price" value={p.monthNote} maxLength={40} onChange={on("monthNote")} /></div>
              <h3>Words on the card</h3>
              <Field label="Plan name" value={p.name} maxLength={40} onChange={on("name")} />
              <Field label="Short description" value={p.desc} maxLength={120} onChange={on("desc")} />
              <Points label="What the customer gets" value={p.features} onChange={on("features")} />
              <Field label="Button text" value={p.button} maxLength={40} onChange={on("button")} />
              <Problems bad={bad} at={key} />
            </Item>
          );
        })}
      </ul>
    </>
  );
}

function ActionButtons(props) {
  const { draft, add } = props;
  return (
    <>
      <div className="page-head recent"><h2>Buttons</h2><button className="btn" disabled={draft.actions.length >= MAX.actions} onClick={() => add("actions")}><Icon name="plus" />Add button</button></div>
      <p className="lead">You can also drag them on the preview.</p>
      <ItemList {...props} part="actions" head={(a) => <Head title={a.label || "New button"} note={ACTIONS[a.type]} show={a.show} />}>
        {(a, change, on) => (
          <>
            <Field label="Button text" value={a.label} maxLength={24} onChange={on("label")} />
            <label className="field"><span>What it does</span><select value={a.type} onChange={(e) => change({ type: e.target.value })}>{Object.entries(ACTIONS).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
            {a.type === "link" && <Field label="Link" type="url" placeholder="https://facebook.com/yourpage" value={a.url} maxLength={300} onChange={on("url")} />}
          </>
        )}
      </ItemList>
    </>
  );
}

// boxes for the single texts of one or more places on the website
function Texts({ groups, draft, set, open, setOpen, bad }) {
  const form = useRef(null);
  useEffect(() => { form.current.querySelector(".picked")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [open]);
  return (
    <div className="card" ref={form}>
      {groups.map((g) => {
        const [title, fields] = TEXT_GROUPS[g];
        return [<h3 key={g}>{title}</h3>, ...Object.entries(fields).map(([k, [label, maxLength]]) => {
          const key = `texts:${k}`, pick = open === key ? "picked" : "";
          const props = { value: draft.texts[k], maxLength, onFocus: () => open !== key && setOpen(key) };
          const onChange = (v) => set("texts", (all) => ({ ...all, [k]: v }));
          return (
            <div key={k}>
              {maxLength > 120 ? <label className={`field ${pick}`}><span>{label}</span><textarea rows={4} {...props} onChange={(e) => onChange(e.target.value)} /></label> : <Field label={label} className={pick} {...props} onChange={onChange} />}
              <Problems bad={bad} at={key} />
            </div>
          );
        })];
      })}
    </div>
  );
}

export function TextsPage(props) {
  return (
    <>
      <h1>Headings</h1>
      <p className="lead">The big words and button texts. To place them left, center or right, click them on the preview.</p>
      <Texts {...props} groups={["services", "projects", "products", "plans", "contact"]} />
    </>
  );
}

export function BannerPage(props) {
  const { draft, set, photos, setPhotos, bad } = props;
  return (
    <>
      <h1>Home banner</h1>
      <p className="lead">The first thing visitors see. They can switch between the photos.</p>
      <div className="card banner-photos">
        <h3>Photos</h3>
        <p className="lead">Use wide photos. A bright photo works best first, darker ones after it.</p>
        <PhotoList name="banner" max={2000} keepOne value={draft.banner.photos} photos={photos} setPhotos={setPhotos} onChange={(list) => set("banner", { photos: list })} />
        <Problems bad={bad} at="banner" />
      </div>
      <Texts {...props} groups={["banner", "numbers"]} />
    </>
  );
}

export function ContactPage(props) {
  const { draft, set, bad } = props;
  const c = draft.contact;
  const on = (k) => (v) => set("contact", (all) => ({ ...all, [k]: v }));
  return (
    <>
      <h1>Contact details</h1>
      <p className="lead">Every button and link on the website uses these.</p>
      <div className="card">
        <h3>Phone and email</h3>
        <div className="two"><Field label="Phone number" type="tel" value={c.phone} maxLength={30} onChange={on("phone")} /><Field label="WhatsApp number" type="tel" value={c.whatsapp} maxLength={30} onChange={on("whatsapp")} hint="With the country code, like +94" /></div>
        <Field label="Email" type="email" value={c.email} maxLength={120} onChange={on("email")} />
        <h3>Office</h3>
        <Field label="Street" value={c.street} maxLength={160} onChange={on("street")} />
        <Field label="City and country" value={c.city} maxLength={80} onChange={on("city")} />
        <Field label="Opening hours" value={c.hours} maxLength={80} onChange={on("hours")} />
        <Field label="Company name" value={c.name} maxLength={80} onChange={on("name")} />
        <Problems bad={bad} at="contact" />
      </div>
      <ActionButtons {...props} />
    </>
  );
}

export function HistoryPage({ version, unsaved, busy, onRestore }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("history").then((r) => setItems(r.items), (e) => setError(e.message)); }, [version]);
  const restore = (h) => {
    if (confirm(`Bring back the website content from ${when(h.date)}?${unsaved ? " Changes you have not published will be lost." : ""}`)) onRestore(h.id);
  };
  return (
    <>
      <h1>History</h1>
      <p className="lead">Every publish is kept here. Restore brings back all words, photos and prices from that time.</p>
      {error && <p className="error">{error}</p>}
      {!items && !error && <p>Loading…</p>}
      {items?.length === 0 && <p>Nothing published yet. Your first publish will show here.</p>}
      <ol className="history">
        {items?.map((h, i) => (
          <li key={h.id}>
            <div><b>{when(h.date)}</b><small>{h.who}</small><p>{h.note}</p></div>
            {i === 0 ? <span className="now">On the website</span> : <button className="btn" disabled={busy} onClick={() => restore(h)}>Restore</button>}
          </li>
        ))}
      </ol>
    </>
  );
}
