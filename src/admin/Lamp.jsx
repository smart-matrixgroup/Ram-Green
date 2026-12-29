// The hanging lamp on the sign-in page. Pulling its cord switches the light on and off.
export default function Lamp({ on, onPull }) {
  return (
    <div className="lamp">
      <svg viewBox="0 0 320 330" aria-hidden="true">
        <defs>
          <linearGradient id="lampShade" x1="0" x2="1"><stop offset="0" stopColor="#3B2A14" /><stop offset=".28" stopColor="#B98A45" /><stop offset=".46" stopColor="#E9C583" /><stop offset=".7" stopColor="#8A6230" /><stop offset="1" stopColor="#2C1F0F" /></linearGradient>
          <radialGradient id="lampInside" cx=".5" cy=".35" r=".6"><stop offset="0" stopColor="#FFF6DC" /><stop offset=".5" stopColor="#FFD27A" /><stop offset="1" stopColor="#B9781F" /></radialGradient>
        </defs>
        <path d="M160 0V128" stroke="#5A4526" strokeWidth="4" />
        <rect x="146" y="122" width="28" height="26" rx="6" fill="url(#lampShade)" />
        <path d="M128 160c4-10 14-14 32-14s28 4 32 14c50 14 84 54 90 104H38c6-50 40-90 90-104z" fill="url(#lampShade)" />
        <ellipse cx="160" cy="264" rx="122" ry="19" fill="#1B130A" />
        <ellipse className="lamp-lit" cx="160" cy="264" rx="116" ry="15" fill="url(#lampInside)" />
        <ellipse className="lamp-lit" cx="160" cy="269" rx="24" ry="15" fill="#FFFBEF" />
      </svg>
      <button type="button" className="cord" onClick={onPull} aria-pressed={on} aria-label={on ? "Switch the lamp off" : "Switch the lamp on"} title="Pull the cord"><i /></button>
    </div>
  );
}
