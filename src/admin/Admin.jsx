import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api, isLocal, session } from "./api.js";
import { clearDraft, loadDraft, saveDraft } from "./draft.js";
import { changes, clean, fill, MAX, onBannerPage, photosIn, problems } from "../content/rules.js";
import { addItem, mapPhotos, moveItem, removeItem, setIn } from "../content/edit.js";
import { BannerPage, ContactPage, HistoryPage, HomePage, PlansPage, ProductsPage, ProjectsPage, ServicesPage, TextsPage } from "./pages.jsx";
import { asMoney, Icon } from "./ui.jsx";
import Lamp from "./Lamp.jsx";

const BLANK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'/%3E";
const PAGES = { home: "Home", banner: "Banner", services: "Services", projects: "Projects", products: "Products", plans: "Prices", texts: "Headings", contact: "Contact", history: "History" };

export default function Admin() {
  const [signedIn, setSignedIn] = useState(() => !!session.get());
  return signedIn
    ? <Editor onSignOut={() => { session.clear(); setSignedIn(false); }} />
    : <SignIn onDone={() => setSignedIn(true)} />;
}

function SignIn({ onDone }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [see, setSee] = useState(false);
  const [lit, setLit] = useState(true);
  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setError("");
    try { session.set(await api("login", { email: f.get("email"), password: f.get("password") })); onDone(); }
    catch (err) { setError(err.message); setBusy(false); }
  };
  return (
    <main className={`night ${lit ? "lit" : ""}`}>
      <div className="night-lamp">
        <Lamp on={lit} onPull={() => setLit(!lit)} />
        <p className="night-brand">Ram Green</p>
      </div>
      <form onSubmit={submit}>
        <h1>Welcome back</h1>
        <p className="lead">Sign in to change your website.</p>
        <label className="field"><span>Email</span><input name="email" type="email" autoComplete="username" required /></label>
        <label className="field"><span>Password</span>
          <span className="with-btn"><input name="password" type={see ? "text" : "password"} autoComplete="current-password" required /><button type="button" onClick={() => setSee(!see)}>{see ? "Hide" : "Show"}</button></span>
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn main" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <small>Forgot the password? Your developer can set a new one.</small>
      </form>
    </main>
  );
}

function Editor({ onSignOut }) {
  const [live, setLive] = useState(null); // { content, version } as published
  const [draft, setDraft] = useState(null);
  const [photos, setPhotos] = useState({}); // new photos: path -> data URL
  const [base, setBase] = useState(""); // the published version the draft started from
  const [dialog, setDialog] = useState(null); // publish | conflict
  const [job, setJob] = useState(null); // { state: sending | building | live | failed, text, id }
  const [failed, setFailed] = useState("");
  const [past, setPast] = useState([]); // earlier drafts, for Undo
  const [bright, setBright] = useState(() => localStorage.getItem("rg-admin-bright") === "1");
  useEffect(() => { document.documentElement.classList.toggle("bright", bright); localStorage.setItem("rg-admin-bright", bright ? "1" : ""); }, [bright]);
  const last = useRef({ tag: "", at: 0 });
  const work = useRef(null);
  const frame = useRef(null);
  // Where the owner is. Kept in the browser history, so Back (ours or the phone's) returns to the same spot.
  // page, open = the opened item ("products:panels"), see = the preview fills the phone screen, still = do not scroll the preview
  const [place, setPlace] = useState(() => (history.state?.rg ? history.state : { rg: true, page: "home", open: "", see: false, still: true, from: null }));
  const { page, open, see } = place;

  const load = useCallback(async () => {
    setFailed("");
    try {
      const now = await api("content");
      const kept = await loadDraft();
      setLive({ ...now, content: clean(now.content) });
      setDraft(clean(kept ? fill(kept.content, now.content) : now.content));
      setPast([]);
      setPhotos(kept?.photos || {});
      setBase(kept?.base || now.version);
    } catch (e) { if (e.status === 401) onSignOut(); else setFailed(e.message); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const diff = useMemo(() => (live && draft ? changes(live.content, clean(draft)) : []), [live, draft]);
  const bad = useMemo(() => (draft ? problems(clean(draft)) : []), [draft]);

  useEffect(() => {
    if (!draft) return;
    const t = setTimeout(() => (diff.length ? saveDraft({ content: draft, photos, base }) : clearDraft()), 300);
    return () => clearTimeout(t);
  }, [draft, photos, base, diff.length]);

  // online, the website is rebuilt after a publish: ask until it is ready
  useEffect(() => {
    if (job?.state !== "building") return;
    const started = Date.now();
    const t = setInterval(async () => {
      try {
        const { state } = await api(`status?id=${job.id}`);
        if (state === "live") setJob({ state: "live", text: "Your website is updated." });
        else if (state === "failed") setJob({ state: "failed", text: "Saved, but the website could not be updated. It still shows the old version. Tell your developer." });
        else if (Date.now() - started > 10 * 60e3) setJob({ state: "failed", text: "Saved, but the update is taking too long. Check the website again later." });
      } catch { /* try again on the next round */ }
    }, isLocal ? 500 : 8000);
    return () => clearInterval(t);
  }, [job]);

  const accept = (saved, text) => {
    setLive({ content: saved.content, version: saved.version });
    setDraft(saved.content); setPhotos({}); setBase(saved.version); setPast([]); clearDraft();
    setJob({ state: "building", id: saved.id, text });
  };
  const fail = (e) => {
    if (e.status === 401) { alert("Please sign in again. Your changes are kept on this device."); return onSignOut(); }
    if (e.status === 409) { setJob(null); return setDialog("conflict"); }
    setJob({ state: "failed", text: e.message });
  };
  const publish = async (force) => {
    setDialog(null); setJob({ state: "sending", text: "Publishing…" });
    const content = clean(draft);
    const used = Object.fromEntries(Object.entries(photos).filter(([p]) => photosIn(content).includes(p)).map(([p, url]) => [p, url.split(",")[1]]));
    try { accept(await api("publish", { content, photos: used, version: base, force }), "Published. Your website is updating…"); } catch (e) { fail(e); }
  };
  const restore = async (id) => {
    setJob({ state: "sending", text: "Restoring…" });
    try { accept(await api("restore", { id, version: live.version }), "Restored. Your website is updating…"); return true; } catch (e) { fail(e); return false; }
  };
  const undoAll = () => { if (confirm("Throw away all changes you have not published?")) { setDraft(live.content); setPhotos({}); setBase(live.version); setPast([]); setDialog(null); } };

  // ---- moving around ----
  const go = (key, { still = false, see: nextSee = false, typing = false } = {}) => {
    const [part, id] = key.split(":");
    const next = { rg: true, page: part === "actions" ? "contact" : part === "texts" && onBannerPage(id) ? "banner" : part, open: id ? key : "", see: nextSee, still, typing, from: { page, see } };
    const here = next.page === page && next.open === open && next.see === see;
    // clicking from text to text in the preview is one step, so Back returns to where the owner was before
    if (here || (typing && place.typing)) next.from = place.from;
    else history.replaceState({ ...place, scroll: work.current?.scrollTop, view: frame.current?.contentWindow?.scrollY }, "");
    history[here || (typing && place.typing) ? "replaceState" : "pushState"](next, "");
    setPlace(next);
  };
  const setOpen = (key) => { const next = { ...place, open: key, still: false, typing: false }; history.replaceState(next, ""); setPlace(next); };
  useEffect(() => {
    if (!history.state?.rg) history.replaceState(place, "");
    const back = (e) => {
      if (!e.state?.rg) return;
      setPlace({ ...e.state, still: true });
      setTimeout(() => {
        work.current?.scrollTo(0, e.state.scroll || 0);
        if (e.state.view !== undefined) frame.current?.contentWindow?.scrollTo({ top: e.state.view, behavior: "instant" });
      }, 60);
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  useEffect(() => {
    if (!open) work.current?.scrollTo(0, 0);
    document.querySelector(".side [aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" }); // the phone menu scrolls sideways
  }, [page]);

  // ---- changing ----
  const now = useRef(draft);
  now.current = draft;
  // one Undo step per action; typing in the same box counts as one
  const edit = (fn, tag) => {
    const before = now.current, t = Date.now();
    const joined = tag && tag === last.current.tag && t - last.current.at < 1500;
    last.current = { tag, at: t };
    now.current = fn(before);
    setDraft(now.current);
    if (!joined) setPast((p) => [...p, before].slice(-60));
  };
  const set = (part, value) => edit((d) => ({ ...d, [part]: typeof value === "function" ? value(d[part]) : value }), `${part} ${open} ${document.activeElement?.closest?.("label")?.textContent || Math.random()}`);
  const undo = () => { setDraft(past.at(-1)); setPast(past.slice(0, -1)); last.current = { tag: "", at: 0 }; };

  const add = (group) => {
    const id = `n-${Date.now().toString(36)}`;
    const [part, planId] = group.replace(".features", "").split(":");
    const list = planId ? draft[part].find((x) => x.id === planId).features : draft[part];
    const NEW = {
      products: { name: "", kind: "panel", price: "", photo: "" },
      services: { name: "", text: "", sub: "", icon: "survey", photo: "", features: [], facts: [], steps: [] },
      projects: { name: "", cat: "home", loc: "", size: "", work: "", badge: "", photos: [], features: [], facts: [] },
      actions: { type: "link", label: "New button", url: "" },
    };
    const max = planId ? MAX.features : MAX[part], what = planId ? "points" : part === "actions" ? "contact buttons" : part;
    const item = planId ? "New point" : { id, ...NEW[part], show: true };
    if (list.length >= max) return alert(`The website fits at most ${max} ${what}. Remove one first.`);
    edit((d) => addItem(d, group, item));
    if (typeof item === "string") setTell({ rg: "typeLast", group }); // type it right there
    else go(`${group}:${id}`, { still: true });
  };
  const [tell, setTell] = useState(null); // one message for the preview
  const seeDetails = (key) => {
    if (innerWidth <= 1080) go(key, { still: true, see: true });
    setTell({ rg: "show", key, still: true, details: true });
  };

  // everything the owner does on the website preview
  const fromPreview = (m) => {
    if (m.rg === "edit") go(m.key, { still: true, see: see && m.typing, typing: m.typing });
    if (m.rg === "form") go(m.key, { still: true });
    if (m.rg === "add") add(m.group);
    if (m.rg === "move") edit((d) => m.moves.reduce((c, [id, over]) => moveItem(c, m.group, id, over), d));
    if (m.rg === "align") edit((d) => { const align = { ...d.align, [m.key]: m.side }; if (!m.side) delete align[m.key]; return { ...d, align }; });
    if (m.rg === "remove") {
      edit((d) => removeItem(d, m.group, m.id));
      if (open === `${m.group}:${m.id}`) setOpen("");
    }
    if (m.rg === "type") {
      const [part, id] = m.key.split(":");
      const name = m.field.split(".")[0];
      const value = ["buy", "month", "price"].includes(name) ? asMoney(m.value) : m.value;
      if (part === "contact" || part === "texts") return edit((d) => ({ ...d, [part]: { ...d[part], [name]: value } }));
      edit((d) => ({ ...d, [part]: d[part].map((x) => {
        if (x.id !== id) return x;
        const next = setIn(x, m.field, value);
        return name === "features" ? { ...next, features: next.features.filter(Boolean) } : next;
      }) }));
    }
  };

  if (failed) return <main className="signin"><div><h1>The admin could not open</h1><p className="error">{failed}</p><button className="btn main" onClick={load}>Try again</button><button className="btn" onClick={onSignOut}>Sign out</button></div></main>;
  if (!draft) return <main className="signin"><p>Opening your website…</p></main>;

  const props = { draft, set, add, seeDetails, open, setOpen, photos, setPhotos, bad };
  const sending = job?.state === "sending";
  return (
    <div className={`shell ${see ? "see-preview" : ""}`}>
      <nav className="side" aria-label="Admin">
        <p className="brand">Ram Green</p>
        {Object.entries(PAGES).map(([k, label]) => (
          <button key={k} className={page === k ? "on" : ""} aria-current={page === k ? "page" : undefined} onClick={() => go(k)}><Icon name={k} />{label}</button>
        ))}
        <a href={import.meta.env.BASE_URL} target="_blank" rel="noopener"><Icon name="site" />Open website</a>
        <button onClick={() => setBright(!bright)}><Icon name="lamp" />{bright ? "Dark screen" : "Light screen"}</button>
        <button className="out" onClick={onSignOut}><Icon name="out" />Sign out</button>
      </nav>

      <header className="bar">
        <p role="status" className={job ? `job ${job.state}` : diff.length ? "waiting" : "live"}>
          {job && !(job.state === "live" && diff.length) ? job.text : diff.length ? `${diff.length} ${diff.length === 1 ? "change" : "changes"} not published yet` : "Your website is up to date"}
        </p>
        <button className="btn only-phone" onClick={() => (see && place.from ? history.back() : go(open || page, { still: true, see: !see }))}>{see ? "Forms" : "Preview"}</button>
        {past.length > 0 && <button className="btn" onClick={undo} disabled={sending} aria-label="Undo the last change"><Icon name="undo" /><span className="wide">Undo</span></button>}
        <button className="btn main" disabled={!diff.length || sending} onClick={() => setDialog("publish")}>Publish</button>
      </header>

      <main className="work" ref={work}>
        {place.from && <button className="back" onClick={() => history.back()}><Icon name="back" />{place.from.see ? "Back to the website preview" : `Back to ${PAGES[place.from.page]}`}</button>}
        {isLocal && <p className="local">Test mode: publishing changes the website on this computer only.</p>}
        {page === "home" && <HomePage go={go} draft={draft} photos={photos} version={live.version} onSignOut={onSignOut} />}
        {page === "banner" && <BannerPage {...props} />}
        {page === "services" && <ServicesPage {...props} />}
        {page === "projects" && <ProjectsPage {...props} />}
        {page === "products" && <ProductsPage {...props} />}
        {page === "plans" && <PlansPage {...props} />}
        {page === "texts" && <TextsPage {...props} />}
        {page === "contact" && <ContactPage {...props} />}
        {page === "history" && <HistoryPage version={live.version} unsaved={diff.length > 0} busy={sending} onRestore={restore} />}
      </main>

      <Preview frame={frame} draft={draft} photos={photos} focus={open || page} still={place.still} tell={tell} onMessage={fromPreview} />

      {dialog === "publish" && (
        <Dialog title={bad.length ? "Fix this first" : "Put these changes on the website?"} onClose={() => setDialog(null)}>
          {bad.length ? (
            <ul className="fix">{bad.map((b, i) => <li key={i}><button onClick={() => { setDialog(null); go(b.key); }}>{b.message}</button></li>)}</ul>
          ) : (
            <><ul className="diff">{diff.map((c, i) => <Change key={i} c={c} />)}</ul>
              <div className="row"><button className="btn main" onClick={() => publish(false)}>Publish</button><button className="btn" onClick={() => setDialog(null)}>Keep editing</button><button className="btn danger" onClick={undoAll}>Throw all away</button></div></>
          )}
        </Dialog>
      )}
      {dialog === "conflict" && (
        <Dialog title="The website was changed on another device" onClose={() => setDialog(null)}>
          <p>You can load the newest version and make your changes again, or publish yours and replace the other changes. Every version stays in History.</p>
          <div className="row"><button className="btn main" onClick={async () => { await clearDraft(); setDialog(null); load(); }}>Load the newest version</button>
            {diff.length > 0 && <button className="btn" onClick={() => publish(true)}>Publish mine</button>}</div>
        </Dialog>
      )}
    </div>
  );
}

const Change = ({ c }) => (
  <li><b>{c.what}</b>{c.from !== undefined && <span><del>{c.from}</del> → <ins>{c.to}</ins></span>}</li>
);

function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="dialog-in"><button className="x" aria-label="Close" onClick={() => ref.current.close()}><Icon name="x" /></button><h2>{title}</h2>{children}</div>
    </dialog>
  );
}

function Preview({ frame, draft, photos, focus, still, tell, onMessage }) {
  const [ready, setReady] = useState(0);
  const [size, setSize] = useState(() => (innerWidth >= 1280 ? "computer" : "phone"));
  const act = useRef(null);
  act.current = onMessage;
  const send = (msg) => frame.current?.contentWindow?.postMessage(msg, location.origin);

  useEffect(() => {
    const hear = (e) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data?.rg === "ready") setReady((n) => n + 1);
      else if (e.data?.rg) act.current(e.data);
    };
    addEventListener("message", hear);
    return () => removeEventListener("message", hear);
  }, []);
  useEffect(() => {
    if (!ready) return;
    // items that are not finished yet must not break the page
    const content = mapPhotos(draft, (path) => photos[path] || path || BLANK);
    if (!content.products.some((p) => p.show)) content.products.push({ id: "none", name: "No product shown", kind: "other", price: "", photo: BLANK, show: true });
    send({ rg: "content", content });
  }, [ready, draft, photos]);
  useEffect(() => { if (tell) send(tell); }, [tell]); // after the content above
  useEffect(() => {
    if (ready && !["home", "history"].includes(focus)) send({ rg: "show", key: focus, still });
  }, [ready, focus]);

  return (
    <section className="preview" aria-label="Preview">
      <div className="preview-head"><p><b>Click words to change them. Drag to move.</b> On a phone, hold and then drag.</p>
        <div className="seg">{["phone", "computer"].map((s) => <button key={s} className={size === s ? "on" : ""} aria-pressed={size === s} onClick={() => setSize(s)}>{s === "phone" ? "Phone" : "Computer"}</button>)}</div>
      </div>
      <Scaled size={size}><iframe ref={frame} title="Website preview" src={`${import.meta.env.BASE_URL}?sm-preview`} /></Scaled>
    </section>
  );
}

// Shows the website at a real phone or computer width, shrunk to fit.
function Scaled({ size, children }) {
  const box = useRef(null);
  const [b, setB] = useState({ w: 400, h: 700 });
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setB({ w: e.contentRect.width, h: e.contentRect.height }));
    o.observe(box.current);
    return () => o.disconnect();
  }, []);
  const width = size === "phone" ? 390 : 1100;
  const k = Math.min(1, b.w / width);
  return <div className="stage" ref={box}><div className={`screen ${size}`} style={{ width, height: b.h / k, transform: `translateX(${(b.w - width * k) / 2}px) scale(${k})` }}>{children}</div></div>;
}
