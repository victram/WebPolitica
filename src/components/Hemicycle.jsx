import { useMemo } from 'react';
import { partyColor, partyName } from '../data/parties.js';

// Distribuye `total` escaños en filas concéntricas de un semicírculo.
function layout(total) {
  const rows = total > 300 ? 11 : total > 120 ? 8 : total > 60 ? 6 : 5;
  const r0 = 0.38;
  const r1 = 1;
  const radii = Array.from({ length: rows }, (_, i) => r0 + ((r1 - r0) * i) / (rows - 1));
  const sum = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.round((total * r) / sum));
  counts[rows - 1] += total - counts.reduce((a, b) => a + b, 0);

  const seats = [];
  radii.forEach((r, i) => {
    const n = counts[i];
    for (let j = 0; j < n; j++) {
      const a = n === 1 ? Math.PI / 2 : Math.PI * (1 - j / (n - 1));
      seats.push({ x: r * Math.cos(a), y: -r * Math.sin(a), a });
    }
  });
  seats.sort((p, q) => q.a - p.a);
  const dot = ((r1 - r0) / (rows - 1)) * 0.42;
  return { seats, dot };
}

export default function Hemicycle({ results, total }) {
  const { seats, dot } = useMemo(() => layout(total), [total]);

  const colored = useMemo(() => {
    const out = [];
    let k = 0;
    results.forEach(([party, n]) => {
      for (let i = 0; i < n && k < seats.length; i++, k++) {
        out.push({ ...seats[k], party });
      }
    });
    return out;
  }, [results, seats]);

  return (
    <svg
      className="hemicycle"
      viewBox="-1.08 -1.08 2.16 1.14"
      role="img"
      aria-label={results.map(([p, n]) => `${partyName(p)} ${n}`).join(', ')}
    >
      {colored.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={dot} fill={partyColor(s.party)}>
          <title>{partyName(s.party)}</title>
        </circle>
      ))}
      <text x="0" y="-0.06" textAnchor="middle" className="hemi-total">
        {total}
      </text>
    </svg>
  );
}
