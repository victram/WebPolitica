import { useState } from 'react';
import { STATS, YEARS } from '../data/stats.js';
import { mergedGovernments } from '../data/governments.js';
import { partyColor, partyName } from '../data/parties.js';

// En la tabla, el total de corrupción va con el desglose por partido: "3 (PP 2, PSOE 1)".
function cell(s, y) {
  const v = s.values[y].toLocaleString('es-ES', { maximumFractionDigits: 1 });
  if (s.kind !== 'stack' || !s.values[y]) return v;
  const parts = s.order
    .map((p) => [p, s.stack[y].filter((it) => it.party === p).length])
    .filter(([, n]) => n)
    .map(([p, n]) => `${partyName(p)} ${n}`);
  return `${v} (${parts.join(', ')})`;
}
import StatChart, { govAt } from './StatChart.jsx';

export default function Stats({ onYear }) {
  const [table, setTable] = useState(false);
  const govs = mergedGovernments().filter((g) => !g.to || g.to > '2000-01-01');

  return (
    <section className={`stats ${table ? 'is-table' : ''}`}>
      <div className="stats-head">
        <div>
          <h2>Los temas más polémicos, año a año</h2>
          <p>
            Vivienda, inmigración, inflación, paro, deuda pública y corrupción entre 2000 y 2025. La franja de
            color bajo cada gráfica indica el partido que gobernaba. Pasa el ratón por un año para ver el dato y
            pulsa para ir a ese año en la cronología.
          </p>
          <div className="stats-legend">
            {govs.map((g) => (
              <span key={g.from}>
                <i style={{ background: partyColor(g.party) }} />
                {g.party} · {g.leader}
              </span>
            ))}
          </div>
        </div>
        <button className="ghost" onClick={() => setTable(!table)}>
          {table ? 'Ver gráficas' : 'Ver tabla'}
        </button>
      </div>

      {table ? (
        <div className="stats-table-wrap">
          <table className="stats-table">
            <thead>
              <tr>
                <th>Año</th>
                <th>Gobierno</th>
                {STATS.map((s) => (
                  <th key={s.id}>
                    {s.title}
                    <small>{s.unit}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {YEARS.map((y) => {
                const g = govAt(y);
                return (
                  <tr key={y}>
                    <th>
                      <button className="link" onClick={() => onYear(y)}>
                        {y}
                      </button>
                    </th>
                    <td>
                      <i className="dot-gov" style={{ background: partyColor(g?.party) }} />
                      {g ? `${g.party} · ${g.leader}` : ''}
                    </td>
                    {STATS.map((s) => (
                      <td key={s.id} className="num">
                        {cell(s, y)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="stats-grid">
          {STATS.map((s) => (
            <article key={s.id} className="stat-card">
              <header>
                <h3>{s.title}</h3>
                <span className="stat-unit">{s.unit}</span>
              </header>
              <p className="stat-note">{s.note}</p>
              <p className="stat-explain">
                <strong>¿Qué significa?</strong> {s.explain}
              </p>
              <StatChart stat={s} onYear={onYear} />
              {s.kind === 'stack' && (
                <div className="stack-legend">
                  {s.order.map((p) => (
                    <span key={p}>
                      <i style={{ background: partyColor(p) }} />
                      {partyName(p)}
                    </span>
                  ))}
                </div>
              )}
              <p className="stat-src">Fuente: {s.source}</p>
            </article>
          ))}
        </div>
      )}

      <p className="stats-foot">
        Series oficiales contrastadas en noviembre de 2026 (INE, Banco de España y Ministerio de Vivienda),
        redondeadas a un decimal. El paro de 2000 y 2001 usa la metodología anterior de la EPA.
      </p>
    </section>
  );
}
