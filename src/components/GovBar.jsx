import { useEffect, useState } from 'react';
import { mergedGovernments } from '../data/governments.js';
import { partyColor, partyName } from '../data/parties.js';

const toT = (iso) => new Date(iso + 'T12:00:00').getTime();

// Año que se está leyendo: el de la última sección cuyo inicio ya ha pasado por
// debajo de la barra fija de arriba (sirve también con el orden invertido).
function useCurrentYear(years) {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = document.querySelector('.controls');
      const line = (bar ? bar.getBoundingClientRect().bottom : 0) + 80;
      let found = null;
      document.querySelectorAll('.timeline > .year').forEach((sec) => {
        if (sec.getBoundingClientRect().top <= line) found = sec.id.slice(1);
      });
      setCurrent(found);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [years.join()]);
  return current;
}

// Barra de años con los gobiernos: un bloque por presidente y partido, juntando
// sus legislaturas seguidas. Al pulsar un bloque o un año se salta a ese año.
export default function GovBar({ from, to, years }) {
  const start = toT(`${from}-01-01`);
  const end = toT(`${to}-12-31`);
  const span = end - start;
  const pct = (t) => ((Math.min(Math.max(t, start), end) - start) / span) * 100;
  const present = new Set(years);
  const current = useCurrentYear(years);

  const go = (y) => {
    const target = [...years].sort().find((x) => x >= String(y));
    if (target) document.getElementById(`y${target}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  const govs = mergedGovernments().filter((g) => !g.to || toT(g.to) > start);
  const ticks = [];
  for (let y = Number(from); y <= Number(to); y += 1) ticks.push(y);

  return (
    <nav className="govbar" aria-label="Gobiernos y años">
      <div className="gov-blocks">
        {govs.map((g) => {
          const a = pct(toT(g.from));
          const b = g.to ? pct(toT(g.to)) : 100;
          const y1 = Math.max(Number(g.from.slice(0, 4)), Number(from));
          const y2 = g.to ? g.to.slice(0, 4) : 'hoy';
          return (
            <button
              key={g.from}
              className="gov"
              style={{ left: `${a}%`, width: `${b - a}%`, '--party': partyColor(g.party) }}
              onClick={() => go(y1)}
              title={`${partyName(g.party)} · ${g.leader}: ${y1} – ${y2}`}
            >
              <span className="gov-years">
                {y1} – {y2}
              </span>
              <span className="gov-bar">
                {g.party} · {g.leader}
              </span>
            </button>
          );
        })}
      </div>
      <div className="gov-ticks">
        {ticks.map((y) => (
          <button
            key={y}
            className={`tick ${present.has(String(y)) ? '' : 'off'} ${current === String(y) ? 'current' : ''}`}
            aria-current={current === String(y) ? 'true' : undefined}
            style={{ left: `${pct(toT(`${y}-01-01`))}%` }}
            onClick={() => go(y)}
            disabled={!present.has(String(y))}
          >
            {y}
          </button>
        ))}
      </div>
    </nav>
  );
}
