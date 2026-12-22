/**
 * Decorative winter snowfall — mixes delicate crystalline flakes with soft
 * distant snow motes for gentle depth. Pointer-events are disabled so clicks
 * always pass through.
 */

type Flake = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  kind: 'crystal' | 'mote';
};

const FLAKES: Flake[] = [
  // Delicate foreground/midground ice crystals
  { left: '4%', size: 16, duration: 21, delay: -2, drift: 18, opacity: 0.42, kind: 'crystal' },
  { left: '13%', size: 13, duration: 18, delay: -9, drift: -14, opacity: 0.36, kind: 'crystal' },
  { left: '23%', size: 20, duration: 25, delay: -5, drift: 22, opacity: 0.34, kind: 'crystal' },
  { left: '34%', size: 15, duration: 19, delay: -13, drift: -16, opacity: 0.44, kind: 'crystal' },
  { left: '46%', size: 18, duration: 23, delay: -7, drift: 15, opacity: 0.38, kind: 'crystal' },
  { left: '57%', size: 14, duration: 17, delay: -15, drift: -18, opacity: 0.45, kind: 'crystal' },
  { left: '68%', size: 21, duration: 26, delay: -4, drift: 20, opacity: 0.32, kind: 'crystal' },
  { left: '78%', size: 15, duration: 20, delay: -11, drift: -12, opacity: 0.42, kind: 'crystal' },
  { left: '88%', size: 17, duration: 22, delay: -16, drift: 16, opacity: 0.38, kind: 'crystal' },
  { left: '95%', size: 13, duration: 19, delay: -8, drift: -15, opacity: 0.4, kind: 'crystal' },

  // Soft distant snow motes
  { left: '8%', size: 4, duration: 16, delay: -6, drift: 12, opacity: 0.35, kind: 'mote' },
  { left: '18%', size: 5, duration: 20, delay: -14, drift: -10, opacity: 0.28, kind: 'mote' },
  { left: '29%', size: 3.5, duration: 15, delay: -3, drift: 14, opacity: 0.32, kind: 'mote' },
  { left: '39%', size: 5.5, duration: 22, delay: -10, drift: -14, opacity: 0.26, kind: 'mote' },
  { left: '51%', size: 4, duration: 17, delay: -1, drift: 10, opacity: 0.34, kind: 'mote' },
  { left: '63%', size: 5, duration: 21, delay: -12, drift: -12, opacity: 0.28, kind: 'mote' },
  { left: '73%', size: 3.5, duration: 16, delay: -7, drift: 13, opacity: 0.34, kind: 'mote' },
  { left: '83%', size: 4.5, duration: 19, delay: -17, drift: -11, opacity: 0.3, kind: 'mote' },
  { left: '92%', size: 4, duration: 18, delay: -5, drift: 9, opacity: 0.32, kind: 'mote' },
];

const CrystalSvg = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <g
      fill="none"
      stroke="#E0F2FE"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Six main crystalline arms */}
      <path d="M50 4 V96 M10.2 27 L89.8 73 M10.2 73 L89.8 27" />

      {/* Primary branches on every arm */}
      <path
        d="
        M50 4 L39 18 M50 4 L61 18
        M50 96 L39 82 M50 96 L61 82

        M10.2 27 L27 28 M10.2 27 L17 43
        M89.8 73 L73 72 M89.8 73 L83 57

        M10.2 73 L27 72 M10.2 73 L17 57
        M89.8 27 L73 28 M89.8 27 L83 43
      "
      />

      {/* Fine inner branches */}
      <path
        d="
        M50 19 L44 26 M50 19 L56 26
        M50 81 L44 74 M50 81 L56 74

        M23 35 L32 36
        M77 65 L68 64
        M23 65 L32 64
        M77 35 L68 36
      "
      />
    </g>
    <circle cx="50" cy="50" r="3" fill="#F0F9FF" />
  </svg>
);

const Snowfall = () => (
  <div className="snowfall" aria-hidden="true">
    {FLAKES.map((flake, index) => (
      <span
        key={`${flake.kind}-${flake.left}`}
        className="snowfall-flake"
        style={{
          left: flake.left,
          width: flake.size,
          height: flake.size,
          opacity: flake.opacity,
          animationDuration: `${flake.duration}s`,
          animationDelay: `${flake.delay}s`,
          ['--snowfall-drift' as string]: `${flake.drift}px`,
        }}
      >
        {flake.kind === 'crystal' ? (
          <span
            className="snowfall-crystal"
            style={{
              animationDuration: `${12 + (index % 5) * 4}s`,
            }}
          >
            <CrystalSvg />
          </span>
        ) : (
          <span className="snowfall-mote" />
        )}
      </span>
    ))}
  </div>
);

export default Snowfall;
