import React from "react";

/**
 * Mehndi House preloader — v3 (3 Dec 2026), original code. The v2 staged
 * ceremony (petals blooming one by one, a paisley stroke, a turning seal
 * of text, gold dust, letter-by-letter rise, arch-mask exit) looked
 * broken mid-load — a half-built mandala and uneven letters read as a
 * glitch, not a ceremony. v3 is deliberately plain and professional:
 * parchment stage, one small static gold mandala mark that fades in
 * once as a whole, "MEHNDI HOUSE" in Cinzel fading in once as a whole,
 * tagline + "EST. 2012 · LAHORE", one thin gold progress line with a
 * 0–100% counter, then a gentle fade-out. Total ~1.8s + 0.5s exit.
 * Nothing rotates, nothing draws itself in stages, nothing flies.
 * Reduced motion skips it entirely. The stage removes itself from the
 * DOM when done, so it can never block clicks; the template's GSAP
 * animations underneath are untouched. Palette and ornaments are the
 * site's own (parchment #f3e8d4, maroon #5a181c, gold #c69a48).
 */
const PETALS_1 = Array.from({ length: 16 }, (_, i) => i * 22.5);
const ROSETTE = Array.from({ length: 8 }, (_, i) => i * 45);

export default function Preloader() {
  const [count, setCount] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [gone, setGone] = React.useState(false);
  const started = React.useRef(false);

  React.useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    const t0 = performance.now();
    const DUR = 1800;
    let raf = 0;
    let timer = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / DUR);
      const e = 1 - Math.pow(1 - t, 2);
      setCount(Math.round(e * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        timer = window.setTimeout(() => {
          document.body.style.overflow = "";
          setGone(true);
        }, 500);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div className={"mh-pl-wrap" + (done ? " is-done" : "")} aria-hidden="true">
      <div className="mh-pl" role="status" aria-label="Loading Mehndi House">
        <div className="mh-pl-in">
          {/* One static gold mandala mark — fully rendered, fades in once. */}
          <div className="mh-pl-ring">
            <svg viewBox="0 0 200 200" width="180" height="180" aria-hidden="true">
              <circle cx="100" cy="100" r="96" fill="none" stroke="#c69a48" strokeWidth="1" opacity="0.8" />
              <circle cx="100" cy="100" r="88" fill="none" stroke="#c69a48" strokeWidth="1" strokeDasharray="0.5 7" opacity="0.6" />
              {PETALS_1.map((a) => (
                <path
                  key={a}
                  d="M100,20 C103,28 103,36 100,42 C97,36 97,28 100,20 Z"
                  fill="#c69a48"
                  fillOpacity="0.5"
                  transform={`rotate(${a} 100 100)`}
                />
              ))}
              <circle cx="100" cy="100" r="58" fill="none" stroke="#c69a48" strokeWidth="1" opacity="0.8" />
              <g>
                {ROSETTE.map((a) => (
                  <path
                    key={a}
                    d="M100,52 C102,58 102,64 100,68 C98,64 98,58 100,52 Z"
                    fill="#c69a48"
                    fillOpacity="0.55"
                    transform={`rotate(${a} 100 100)`}
                  />
                ))}
                <circle cx="100" cy="100" r="18" fill="none" stroke="#c69a48" strokeWidth="1" />
                <circle cx="100" cy="100" r="4" fill="#5a181c" />
              </g>
            </svg>
          </div>

          <p className="mh-pl-word">MEHNDI HOUSE</p>

          <div className="mh-pl-tag">
            <i />
            <span>Organic Henna Atelier</span>
            <i />
          </div>
          <p className="mh-pl-est">Est. 2012 · Lahore</p>

          <div className="mh-pl-bar">
            <i style={{ width: `${count}%` }} />
          </div>
          <p className="mh-pl-count">{count}%</p>
        </div>
      </div>
    </div>
  );
}
