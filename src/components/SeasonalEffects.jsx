import { useEffect, useMemo } from "react";

// Automatic 4-season atmospheric effects based on calendar date:
//   - Dec 1 – Feb 28/29 : Winter (Dec 15 – Dec 31 adds Christmas Santa sleigh)
//   - Mar 1 – May 31    : Spring (floating blossom petals)
//   - Jun 1 – Aug 31    : Summer (warm golden sunbeams & solar motes)
//   - Sep 1 – Nov 30    : Autumn (drifting amber & gold leaves)
function detectSeason(date = new Date()) {
  const m = date.getMonth() + 1; // 1..12
  const d = date.getDate();
  if (m === 12 || m <= 2) {
    return { id: "winter", isXmas: m === 12 && d >= 15 };
  }
  if (m >= 3 && m <= 5) return { id: "spring", isXmas: false };
  if (m >= 6 && m <= 8) return { id: "summer", isXmas: false };
  return { id: "autumn", isXmas: false };
}

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 11) % 96) + 2,
  delay: -((i * 1.37) % 12),
  duration: 9 + (i % 7) * 1.6,
  size: 10 + (i % 5) * 4,
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
}));

export default function SeasonalEffects() {
  const { id: activeId, isXmas } = useMemo(() => detectSeason(new Date()), []);
  const showSanta = activeId === "winter" && isXmas;

  useEffect(() => {
    document.documentElement.dataset.season = activeId;
    return () => { delete document.documentElement.dataset.season; };
  }, [activeId]);

  return (
    <div className={`season-layer is-${activeId}`} aria-hidden="true">
      {activeId === "winter" && <div className="season-frost" />}

      {activeId === "summer" && (
        <div className="season-sunbeams">
          <span className="sun-ray r1" />
          <span className="sun-ray r2" />
          <span className="sun-ray r3" />
        </div>
      )}

      {showSanta && (
        <div className="santa-flight">
          <div className="santa-bob">
            <div className="santa-plane-wrap">
              {/* Fluttering red ribbon tail attached to flagpole */}
              <svg className="santa-ribbon" viewBox="0 0 120 40" aria-hidden="true">
                <path
                  className="santa-ribbon-path"
                  d="M116 12 Q84 2, 54 14 T2 10 L8 22 Q44 28, 76 17 T116 20 Z"
                  fill="#D92626"
                />
              </svg>
              <img src="/assets/santa-plane.png" alt="" className="santa-img" />
              <div className="santa-prop" aria-hidden="true">
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                  <defs>
                    <radialGradient id="propDisc" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#F6E3AE" stopOpacity="0.42" />
                      <stop offset="65%" stopColor="#D99B38" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#D99B38" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="50" cy="50" r="46" fill="url(#propDisc)" />
                  <g className="santa-prop-spin">
                    <ellipse cx="50" cy="24" rx="5.5" ry="24" fill="#E8B968" opacity="0.82" />
                    <ellipse cx="50" cy="76" rx="5.5" ry="24" fill="#E8B968" opacity="0.82" />
                    <ellipse cx="24" cy="50" rx="24" ry="4.5" fill="#F6E3AE" opacity="0.55" />
                    <ellipse cx="76" cy="50" rx="24" ry="4.5" fill="#F6E3AE" opacity="0.55" />
                  </g>
                  <circle cx="50" cy="50" r="8" fill="#C42828" stroke="#F6E3AE" strokeWidth="2.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="season-particles">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`s-part is-${activeId}`}
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              "--sz": `${p.size}px`,
              "--dx": `${p.drift}px`,
            }}
          >
            {activeId === "winter" && "❄"}
            {activeId === "spring" && "🌸"}
            {activeId === "summer" && "✦"}
            {activeId === "autumn" && "🍂"}
          </span>
        ))}
      </div>
    </div>
  );
}
