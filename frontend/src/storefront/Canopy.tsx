/**
 * The restaurant's ceiling: blossom strands hanging from the top, and two rope
 * lanterns. Drawn once from a fixed seed, so it never changes between visits.
 */
const PETALS = ['#f6d3cf', '#fbeae6', '#eeb4b6'];

function strands() {
  let seed = 7;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return Array.from({ length: 11 }, (_, s) => {
    const x = 10 + s * 24 + rnd() * 9;
    const length = 45 + rnd() * 125;
    const blooms = [];
    for (let y = 4; y < length; y += 5.5) {
      // Strands thin out towards the tip, as wisteria does.
      const spread = 10 * (1 - y / (length + 20));
      blooms.push({
        x: x + (rnd() - 0.5) * spread * 2,
        y: y + rnd() * 3,
        r: 2 + spread * 0.32 * rnd() + rnd(),
        fill: PETALS[Math.floor(rnd() * PETALS.length)]!,
        leaf: rnd() < 0.13,
        turn: Math.round(rnd() * 180),
      });
    }
    return { x, length, blooms };
  });
}

const STRANDS = strands();

function Lantern({ side, drop }: { side: 'start' | 'end'; drop: number }) {
  return (
    <svg className={`sf-lantern sf-lantern-${side}`} width="54" height={drop + 74} viewBox={`0 0 54 ${drop + 74}`} aria-hidden="true">
      <circle cx="27" cy={drop + 46} r="26" className="sf-glow" />
      <path d={`M27 0V${drop}`} className="sf-rope" />
      <path d={`M27 ${drop}L51 ${drop + 62}H3Z M14 ${drop + 34}H40`} className="sf-rope" />
      <ellipse cx="27" cy={drop + 49} rx="7" ry="10" className="sf-bulb" />
    </svg>
  );
}

export function Canopy() {
  return (
    <>
      <svg className="sf-canopy" aria-hidden="true" width="100%" height="100%">
        <defs>
          <pattern id="sf-blossom" width="272" height="240" patternUnits="userSpaceOnUse">
            {STRANDS.map((s) => (
              <g key={s.x}>
                <path d={`M${s.x} 0V${s.length}`} className="sf-vine" />
                {s.blooms.map((b) =>
                  b.leaf ? (
                    <ellipse key={b.y} cx={b.x} cy={b.y} rx={b.r * 1.9} ry={b.r * 0.8} transform={`rotate(${b.turn} ${b.x} ${b.y})`} className="sf-leaf" />
                  ) : (
                    <circle key={b.y} cx={b.x} cy={b.y} r={b.r} fill={b.fill} />
                  ),
                )}
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="240" fill="url(#sf-blossom)" />
      </svg>
      <Lantern side="start" drop={64} />
      <Lantern side="end" drop={108} />
    </>
  );
}
