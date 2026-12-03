import React from "react";

/**
 * Mehndi House preloader — original code. Behaviour inspired by two
 * MIT-licensed 21st.dev preloaders (Hand-Lettered Poster Preloader and
 * Circle Reveal Loader), re-implemented from their described behaviour
 * only — no copied source. A little ceremony on parchment (~2.4s):
 * a gold mandala blooms in stages (scalloped outer ring draws in, two
 * petal rings unfurl, a rosette core blooms), a henna-cone gold stroke
 * pipes a paisley curl across it with a glowing tip, "MEHNDI HOUSE"
 * rises letter by letter in Cinzel and takes a gold shimmer sweep, the
 * tagline and "EST. 2012 · LAHORE" fade in, a seal of circular text
 * turns slowly around the mandala, gold dust drifts, and a 0–100%
 * counter climbs under a thin gold line. At 100% the stage lifts away
 * through a growing Mughal-arch opening (an arch mask), echoing the
 * hero's arch window, with expanding gold rings. Reduced motion skips
 * it entirely. The stage removes itself from the DOM when done, so it
 * can never block clicks; the template's GSAP animations underneath
 * are untouched. Palette and ornaments are the site's own.
 */
const LETTERS = "MEHNDI HOUSE".split("");
const SEAL_TEXT =
  "100% NATURAL HENNA · SINDH LEAF · ROLLED BY HAND · 100% NATURAL HENNA · SINDH LEAF · ROLLED BY HAND · ";

const PETALS_1 = Array.from({ length: 16 }, (_, i) => i * 22.5);
const PETALS_2 = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
const ROSETTE = Array.from({ length: 8 }, (_, i) => i * 45);

/* A henna vine curl sweeping across the mandala, bottom-left to top-right. */
const PAISLEY_PATH =
  "M55,205 C95,255 150,262 195,235 C235,210 262,170 248,130 C240,105 215,98 205,115";

/* Deterministic gold dust — same motes on every load. */
const DUST = [
  { l: 8, t: 18, s: 3, d: 7, dl: 0.2 },
  { l: 18, t: 68, s: 2, d: 6, dl: 1.1 },
  { l: 26, t: 30, s: 2.5, d: 8, dl: 0.6 },
  { l: 34, t: 82, s: 3, d: 7.5, dl: 0.1 },
  { l: 44, t: 12, s: 2, d: 6.5, dl: 1.6 },
  { l: 56, t: 76, s: 2.5, d: 8, dl: 0.9 },
  { l: 63, t: 24, s: 3, d: 7, dl: 0.4 },
  { l: 71, t: 60, s: 2, d: 6, dl: 1.3 },
  { l: 79, t: 36, s: 2.5, d: 7.5, dl: 0.7 },
  { l: 86, t: 70, s: 3, d: 6.5, dl: 0.3 },
  { l: 92, t: 22, s: 2, d: 8, dl: 1.5 },
  { l: 12, t: 48, s: 2, d: 7, dl: 1.0 },
  { l: 48, t: 90, s: 2.5, d: 6, dl: 0.5 },
  { l: 90, t: 52, s: 2, d: 7.5, dl: 1.2 },
];

export default function Preloader() {
  const [count, setCount] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [gone, setGone] = React.useState(false);
  /* Arch-exit scale, driven by rAF (not a CSS transition): transitions do
     not tick on elements that live inside an SVG <mask>, so the growing
     arch hole is advanced frame by frame from JavaScript instead. */
  const [arch, setArch] = React.useState(1);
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
    const DUR = 2400;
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
        /* Grow the arch hole 1 → 9 over 0.8s, eased. */
        const a0 = performance.now();
        const archTick = (now: number) => {
          const at = Math.min(1, (now - a0) / 800);
          const ae = 1 - Math.pow(1 - at, 3);
          setArch(1 + ae * 8);
          if (at < 1) requestAnimationFrame(archTick);
        };
        requestAnimationFrame(archTick);
        timer = window.setTimeout(() => {
          document.body.style.overflow = "";
          setGone(true);
        }, 850);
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
      {/* Arch mask used for the exit: a Mughal arch hole that grows open. */}
      <svg className="mh-pl-maskdef" aria-hidden="true" focusable="false">
        <defs>
          <mask id="mh-pl-archmask" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox" x="0" y="0" width="1" height="1">
            <rect x="0" y="0" width="1" height="1" fill="#ffffff" />
            <path
              className="mh-pl-archhole"
              d="M0.44,1 L0.44,0.62 Q0.44,0.30 0.50,0.24 Q0.56,0.30 0.56,0.62 L0.56,1 Z"
              fill="#000000"
              style={{
                /* Scale about the arch's base centre (0.5, 1) baked into the
                   transform itself: transform-box: fill-box collapses for
                   elements inside a <mask> (no rendered bbox), so the
                   origin must be explicit or the arch scales away out of
                   the mask's 0–1 box and no hole ever appears. */
                transform: `translate(0.5, 1) scale(${arch}) translate(-0.5, -1)`,
              }}
            />
          </mask>
        </defs>
      </svg>
      <span className="mh-pl-expand r1" />
      <span className="mh-pl-expand r2" />
      <span className="mh-pl-expand r3" />
      <div className="mh-pl" role="status" aria-label="Loading Mehndi House">
        {DUST.map((p, i) => (
          <i
            key={i}
            className="mh-pl-dust"
            style={{
              left: p.l + "%",
              top: p.t + "%",
              width: p.s,
              height: p.s,
              animationDuration: p.d + "s",
              animationDelay: p.dl + "s",
            }}
          />
        ))}
        <div className="mh-pl-in">
          <div className="mh-pl-ring">
            <svg viewBox="0 0 320 320" width="250" height="250">
              <defs>
                <filter id="mh-pl-glow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <path id="mh-pl-sealpath" d="M160,10 a150,150 0 1,1 -0.1,0" fill="none" />
              </defs>

              {/* Turning seal of circular text around the mandala. */}
              <g className="mh-pl-seal">
                <text className="mh-pl-sealtext">
                  <textPath href="#mh-pl-sealpath">{SEAL_TEXT}</textPath>
                </text>
              </g>
              <circle cx="160" cy="160" r="156" fill="none" stroke="#c69a48" strokeWidth="0.8" opacity="0.45" className="mh-pl-fadein" />

              {/* Outer scalloped ring: draws itself in. */}
              <circle
                cx="160"
                cy="160"
                r="132"
                fill="none"
                stroke="#c69a48"
                strokeWidth="1.4"
                pathLength={100}
                strokeDasharray="100"
                className="mh-pl-draw"
              />
              <circle cx="160" cy="160" r="140" fill="none" stroke="#c69a48" strokeWidth="1.4" strokeDasharray="0.5 10.6" opacity="0.75" className="mh-pl-fadein" />

              {/* Petal ring 1: sixteen petals unfurling. */}
              {PETALS_1.map((a, i) => (
                <g key={a} transform={`rotate(${a} 160 160)`}>
                  <path
                    className="mh-pl-petal"
                    style={{ animationDelay: `${0.12 + i * 0.04}s` }}
                    d="M160,34 C164,44 164,54 160,62 C156,54 156,44 160,34 Z"
                    fill="#c69a48"
                    fillOpacity="0.5"
                  />
                </g>
              ))}

              {/* Petal ring 2: twelve petals unfurling. */}
              {PETALS_2.map((a, i) => (
                <g key={a} transform={`rotate(${a} 160 160)`}>
                  <path
                    className="mh-pl-petal"
                    style={{ animationDelay: `${0.32 + i * 0.045}s` }}
                    d="M160,64 C163,72 163,80 160,86 C157,80 157,72 160,64 Z"
                    fill="#c69a48"
                    fillOpacity="0.65"
                  />
                </g>
              ))}

              {/* Rosette core: blooms open. */}
              <g className="mh-pl-core">
                {ROSETTE.map((a) => (
                  <path
                    key={a}
                    d="M160,108 C162,116 162,124 160,130 C158,124 158,116 160,108 Z"
                    fill="#c69a48"
                    fillOpacity="0.55"
                    transform={`rotate(${a} 160 160)`}
                  />
                ))}
                <circle cx="160" cy="160" r="26" fill="none" stroke="#c69a48" strokeWidth="1" />
                <circle cx="160" cy="160" r="4.5" fill="#5a181c" />
              </g>

              {/* Henna-cone stroke: a gold paisley curl piped across the mandala. */}
              <path
                d={PAISLEY_PATH}
                fill="none"
                stroke="#c69a48"
                strokeWidth="2.2"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100"
                className="mh-pl-paisley"
              />
              <circle r="4" fill="#ffe9a8" filter="url(#mh-pl-glow)" className="mh-pl-tip">
                <animateMotion dur="0.9s" begin="0.7s" fill="freeze" path={PAISLEY_PATH} />
              </circle>
            </svg>
          </div>

          <p className="mh-pl-word">
            {LETTERS.map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.8 + i * 0.05}s, ${1.75 + i * 0.02}s` }}>
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </p>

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
