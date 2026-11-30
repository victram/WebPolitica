import { useState } from 'react';
import { STATS, YEARS } from '../data/stats.js';
import { mergedGovernments } from '../data/governments.js';
import { partyColor } from '../data/parties.js';
import StatChart, { govAt } from './StatChart.jsx';

export default function Stats({ onYear }) {
  const [table, setTable] = useState(false);
  const govs = mergedGovernments().filter((g) => !g.to || g.to > '2000-01-01');

  return (
    <section className="stats">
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
                        {y === 2025 ? '*' : ''}
                      </button>
                    </th>
                    <td>
                      <i className="dot-gov" style={{ background: partyColor(g?.party) }} />
                      {g ? `${g.party} · ${g.leader}` : ''}
                    </td>
                    {STATS.map((s) => (
                      <td key={s.id} className="num">
                        {s.values[y].toLocaleString('es-ES', { maximumFractionDigits: 1 })}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="stats-foot">* 2025: dato provisional.</p>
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
              <StatChart stat={s} onYear={onYear} />
              <p className="stat-src">Fuente: {s.source}</p>
            </article>
          ))}
        </div>
      )}

      <p className="stats-foot">
        Cifras aproximadas y redondeadas a partir de las series públicas citadas; 2025 es provisional. Contrástalas
        antes de citarlas. Los datos están en <code>src/data/stats.js</code>.
      </p>
    </section>
  );
}
