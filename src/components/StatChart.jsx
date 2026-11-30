import { useRef, useState } from 'react';
import { YEARS } from '../data/stats.js';
import { GOVERNMENTS } from '../data/governments.js';
import { partyColor, partyName } from '../data/parties.js';

const W = 560;
const H = 230;
const M = { l: 46, r: 14, t: 18, b: 40 };
const PW = W - M.l - M.r;
const PH = H - M.t - M.b;
const BAND = PW / YEARS.length;

// Gobierno a mitad de cada año.
export function govAt(year) {
  const mid = `${year}-07-01`;
  return GOVERNMENTS.find((g) => g.from <= mid && (!g.to || g.to > mid));
}

function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(raw));
  const f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}

function scale(values) {
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values);
  const step = niceStep((hi - lo) / 4);
  const min = Math.floor(lo / step) * step;
  const max = Math.ceil(hi / step) * step;
  const ticks = [];
  for (let v = min; v <= max + step / 2; v += step) ticks.push(Math.round(v * 100) / 100);
  return { min, max, ticks };
}

// Barra con el extremo de datos redondeado y el lado de la base recto.
function barPath(x, w, yBase, yVal) {
  const h = Math.abs(yBase - yVal);
  const r = Math.min(4, w / 2, h);
  if (yVal <= yBase) {
    return `M${x} ${yBase} V${yVal + r} Q${x} ${yVal} ${x + r} ${yVal} H${x + w - r} Q${x + w} ${yVal} ${x + w} ${yVal + r} V${yBase} Z`;
  }
  return `M${x} ${yBase} V${yVal - r} Q${x} ${yVal} ${x + r} ${yVal} H${x + w - r} Q${x + w} ${yVal} ${x + w} ${yVal - r} V${yBase} Z`;
}

const short = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });

export default function StatChart({ stat, onYear }) {
  const [hover, setHover] = useState(null);
  const ref = useRef(null);
  const vals = YEARS.map((y) => stat.values[y]);
  const { min, max, ticks } = scale(vals);
  const yOf = (v) => M.t + PH - ((v - min) / (max - min)) * PH;
  const xOf = (i) => M.l + BAND * i + BAND / 2;
  const base = yOf(Math.max(min, 0));

  const peak = vals.indexOf(Math.max(...vals));
  const last = vals.length - 1;

  const pick = (clientX) => {
    const box = ref.current.getBoundingClientRect();
    const x = ((clientX - box.left) / box.width) * W;
    const i = Math.floor((x - M.l) / BAND);
    setHover(i >= 0 && i < YEARS.length ? i : null);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') setHover((h) => Math.min(YEARS.length - 1, h == null ? 0 : h + 1));
    else if (e.key === 'ArrowLeft') setHover((h) => Math.max(0, h == null ? last : h - 1));
    else if (e.key === 'Enter' && hover != null) onYear?.(YEARS[hover]);
    else return;
    e.preventDefault();
  };

  const linePath = vals.map((v, i) => `${i ? 'L' : 'M'}${xOf(i)} ${yOf(v)}`).join(' ');
  const hv = hover != null ? vals[hover] : null;
  const hg = hover != null ? govAt(YEARS[hover]) : null;

  return (
    <div className="chart-wrap">
      <svg
        ref={ref}
        className="chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${stat.title} por año, de ${YEARS[0]} a ${YEARS[last]}. Flechas para recorrer los años.`}
        tabIndex={0}
        onPointerMove={(e) => pick(e.clientX)}
        onPointerLeave={() => setHover(null)}
        onBlur={() => setHover(null)}
        onKeyDown={onKey}
        onClick={() => hover != null && onYear?.(YEARS[hover])}
      >
        {/* Rejilla y eje Y */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={M.l} x2={W - M.r} y1={yOf(t)} y2={yOf(t)} className={t === 0 ? 'axis-zero' : 'grid'} />
            <text x={M.l - 8} y={yOf(t) + 3.5} className="tick-y">
              {short(t)}
            </text>
          </g>
        ))}

        {/* Gobierno de cada año */}
        {YEARS.map((y, i) => (
          <rect
            key={y}
            x={M.l + BAND * i + 0.5}
            y={H - M.b + 6}
            width={BAND - 1}
            height={4}
            rx={1}
            fill={partyColor(govAt(y)?.party)}
            opacity={hover == null || hover === i ? 0.85 : 0.35}
          />
        ))}
        {YEARS.filter((y) => y % 5 === 0).map((y) => (
          <text key={y} x={xOf(YEARS.indexOf(y))} y={H - M.b + 24} className="tick-x">
            {y}
          </text>
        ))}

        {/* Hairline del año señalado */}
        {hover != null && <line x1={xOf(hover)} x2={xOf(hover)} y1={M.t} y2={H - M.b} className="hair" />}

        {stat.kind === 'stack' ? (
          vals.map((v, i) => {
            const items = stat.stack[YEARS[i]];
            const parts = stat.order
              .map((p) => [p, items.filter((it) => it.party === p).length])
              .filter(([, n]) => n > 0);
            let acc = 0;
            const x = xOf(i) - BAND * 0.32;
            const w = BAND * 0.64;
            return (
              <g key={i} className={`stack ${hover === i ? 'on' : ''}`}>
                {parts.map(([p, n], k) => {
                  const y0 = yOf(acc);
                  acc += n;
                  const y1 = yOf(acc);
                  const top = k === parts.length - 1;
                  // 2 px de separación entre segmentos (color de la superficie)
                  const gap = k > 0 ? 1 : 0;
                  return top ? (
                    <path key={p} d={barPath(x, w, y0 - gap, y1)} fill={partyColor(p)} />
                  ) : (
                    <rect key={p} x={x} y={y1 + 1} width={w} height={Math.max(0, y0 - y1 - 1 - gap)} fill={partyColor(p)} />
                  );
                })}
              </g>
            );
          })
        ) : stat.kind === 'bar' ? (
          vals.map((v, i) => (
            <path
              key={i}
              d={barPath(xOf(i) - BAND * 0.32, BAND * 0.64, base, yOf(v))}
              className={`bar ${hover === i ? 'on' : ''}`}
            />
          ))
        ) : (
          <>
            <path d={linePath} className="line" />
            {hover != null && <circle cx={xOf(hover)} cy={yOf(hv)} r={4.5} className="pt" />}
          </>
        )}

        {/* Etiquetas selectivas: máximo y último año */}
        {[peak, last]
          .filter((i, k, a) => a.indexOf(i) === k && vals[i] !== 0)
          .map((i) => (
            <text
              key={i}
              x={Math.min(xOf(i), W - M.r - 2)}
              y={yOf(vals[i]) - 8}
              className="dlabel"
              textAnchor={i === last ? 'end' : 'middle'}
            >
              {short(vals[i])}
              {i === peak && i !== last ? ` (${YEARS[i]})` : ''}
            </text>
          ))}
      </svg>

      {hover != null && (
        <div
          className="tip"
          style={{
            left: `${(xOf(hover) / W) * 100}%`,
            // En los extremos el cuadro se alinea hacia dentro para no salirse de la tarjeta
            transform: hover < 6 ? 'translateX(-12%)' : hover > YEARS.length - 7 ? 'translateX(-88%)' : 'translateX(-50%)',
          }}
          role="status"
        >
          <strong>{stat.fmt(hv)}</strong>
          <span>{YEARS[hover]}</span>
          {stat.kind === 'stack' &&
            stat.stack[YEARS[hover]].map((it) => (
              <span key={it.title} className="tip-case">
                <i style={{ background: partyColor(it.party) }} />
                <b>{partyName(it.party)}:</b> {it.title}
              </span>
            ))}
          {hg && (
            <span className="tip-gov">
              <i style={{ background: partyColor(hg.party) }} />
              {hg.party} · {hg.leader}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
