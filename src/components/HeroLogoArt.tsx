import { LHC_LETTERS } from "@/lib/lhc-lettering";

const WORD = LHC_LETTERS.join(" ");
// Horizontal bands used by the glitch: [top, height, shift].
const BANDS = [
  [14, 14, -14],
  [28, 11, 18],
  [39, 13, -9],
  [52, 9, 22],
  [61, 12, -20],
  [73, 14, 11],
];
// Integer hash: scattered, yet identical on the server and in the browser.
const scatter = (n: number) => {
  let h = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return (((h ^ (h >>> 15)) >>> 0) % 1000) / 1000;
};
const SPARKS = Array.from({ length: 28 }, (_, i) => ({
  x: 32 + scatter(i * 3 + 1) * 186,
  y: 22 + scatter(i * 3 + 2) * 58,
  r: 0.45 + scatter(i * 3 + 3) * 0.8,
}));

/** Decorative looping animation of the LHC lettering, drawn behind the home headline. */
export function HeroLogoArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 260 100" focusable="false">
        <defs>
          <linearGradient id="hero-art-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="hero-art-stop-top" />
            <stop offset="1" className="hero-art-stop-bottom" />
          </linearGradient>
          <radialGradient id="hero-art-glow">
            <stop offset="0" stopColor="var(--primary-glow)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          {BANDS.map(([y, h], i) => (
            <clipPath key={y} id={`hero-art-band-${i}`}>
              <rect x="-40" y={y} width="340" height={h} />
            </clipPath>
          ))}
        </defs>

        <ellipse
          className="hero-art-flash"
          cx="124"
          cy="50"
          rx="125"
          ry="52"
          fill="url(#hero-art-glow)"
        />
        <ellipse className="hero-art-ring" cx="124" cy="50" rx="108" ry="40" />

        <g className="hero-art-word">
          {LHC_LETTERS.map((d, i) => (
            <g key={d} className={`hero-art-letter hero-art-letter-${i}`}>
              <path d={d} className="hero-art-fill" fill="url(#hero-art-fill)" />
              <path d={d} pathLength={100} className="hero-art-line hero-art-halo-wide" />
              <path d={d} pathLength={100} className="hero-art-line hero-art-halo" />
              <path d={d} pathLength={100} className="hero-art-line hero-art-edge" />
              <path d={d} pathLength={100} className="hero-art-runner" />
            </g>
          ))}
        </g>

        <g className="hero-art-glitch">
          {BANDS.map(([y, , shift], i) => (
            <g key={y} clipPath={`url(#hero-art-band-${i})`}>
              <g style={{ transform: `translateX(${shift}px)` }}>
                <path d={WORD} className="hero-art-ghost" transform="translate(-2.5 0)" />
                <path
                  d={WORD}
                  className="hero-art-ghost hero-art-ghost-alt"
                  transform="translate(2.5 0)"
                />
                <path d={WORD} fill="url(#hero-art-fill)" />
              </g>
            </g>
          ))}
        </g>

        <g className="hero-art-sparks">
          {SPARKS.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} />
          ))}
        </g>
      </svg>
    </div>
  );
}
