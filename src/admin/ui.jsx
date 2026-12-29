const PATHS = {
  home: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /></>,
  banner: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 16 5-5 4 4 3-3 6 5" /></>,
  services: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.500-2.4-.6-.6-2.400z" />,
  projects: <><path d="M4 20V9l8-5 8 5v11" /><path d="M9 20v-6h6v6M2 20h20" /></>,
  products: <><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
  plans: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="7.5" r="1.3" /></>,
  contact: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  history: <><path d="M4 12a8 8 0 1 0 2.5-5.8L4 8.5" /><path d="M4 4v4.5h4.5M12 8v4.5l3 2" /></>,
  out: <path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4" />,
  site: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  texts: <path d="M5 6V4h14v2M12 4v16M9 20h6" />,
  lamp: <><path d="M12 2v6M5 17a7 7 0 0 1 14 0z" /><path d="M10 17a2 2 0 0 0 4 0" /></>,
  back: <path d="M20 12H5M11 6l-6 6 6 6" />,
  undo: <><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></>,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
};
export const Icon = ({ name }) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;

export function Field({ label, hint, value, onChange, className = "", ...rest }) {
  return <label className={`field ${className}`}><span>{label}</span><input value={value} onChange={(e) => onChange(e.target.value)} {...rest} />{hint && <small>{hint}</small>}</label>;
}

// "45000" becomes "Rs. 45,000" when the owner leaves the box; words like "Custom" stay as typed.
export const asMoney = (v) => {
  const m = v.trim().match(/^(?:rs\.?\s*)?([\d,\s]+)$/i);
  const n = m && m[1].replace(/\D/g, "");
  return n ? `Rs. ${Number(n).toLocaleString("en-US")}` : v;
};
export const Money = ({ value, onChange, ...rest }) => <Field value={value} onChange={onChange} onBlur={() => onChange(asMoney(value))} maxLength={30} {...rest} />;
