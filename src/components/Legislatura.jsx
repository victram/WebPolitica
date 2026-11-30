import { partyColor, partyName } from '../data/parties.js';
import { STATUS } from '../data/legislaturas.js';
import { EVENTS } from '../data/events.js';
import Connector from './Connector.jsx';

const fmtShort = (iso) =>
  new Date(iso + 'T12:00:00')
    .toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
    .replace('.', '');

const year = (iso) => iso.slice(0, 4);

function Sources({ list }) {
  if (!list?.length) return null;
  return (
    <details className="sources">
      <summary>Fuentes</summary>
      <ul>
        {list.map((u) => (
          <li key={u}>
            <a href={u} target="_blank" rel="noreferrer">
              {new URL(u).hostname.replace('www.', '')}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Proposals({ leg }) {
  return (
    <article className="event is-block" style={{ '--cat': 'var(--ink)' }}>
      <Connector vertical />
      <div className="card leg">
        <p className="leg-kicker">Propuestas electorales · inicio de legislatura</p>
        <h3>Qué prometieron los dos grandes partidos</h3>
        {leg.note && <p className="leg-note">{leg.note}</p>}
        <div className="prop-grid">
          {leg.proposals.map((p) => (
            <section key={p.party} className="prop-col" style={{ '--party': partyColor(p.party) }}>
              <header>
                <span className="swatch" />
                <strong>{partyName(p.party)}</strong>
                <span className="prop-leader">{p.leader}</span>
                {leg.winner === p.party && <span className="prop-win">Gobierna</span>}
              </header>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <Sources list={leg.sources} />
      </div>
    </article>
  );
}

export function Balance({ leg }) {
  const counts = { si: 0, parcial: 0, no: 0 };
  leg.balance.forEach((b) => (counts[b.status] += 1));
  const news = leg.news.map((d) => EVENTS.find((e) => e.date === d)).filter(Boolean);
  return (
    <article className="event is-block" style={{ '--cat': partyColor(leg.winner) }}>
      <Connector vertical />
      <div className="card leg">
        <p className="leg-kicker">
          Balance · fin de legislatura {year(leg.election)} – {year(leg.end)}
        </p>
        <div className="bal-head">
          <h3>¿Cumplió el {partyName(leg.winner)} lo que prometió?</h3>
          <div className="bal-counts">
            {Object.entries(counts)
              .filter(([, n]) => n > 0)
              .map(([k, n]) => (
                <span key={k} style={{ color: STATUS[k].color }}>
                  {n} {STATUS[k].label.toLowerCase()}
                  {n > 1 && k !== 'parcial' ? 's' : ''}
                  {n > 1 && k === 'parcial' ? 'es' : ''}
                </span>
              ))}
          </div>
        </div>
        <ul className="bal-list">
          {leg.balance.map((b) => (
            <li key={b.text}>
              <span className="bal-status" style={{ background: STATUS[b.status].color }}>
                {STATUS[b.status].label}
              </span>
              <strong>{b.text}</strong>
              <span className="bal-note">{b.note}</span>
            </li>
          ))}
        </ul>
        {news.length > 0 && (
          <>
            <p className="leg-kicker news-kicker">Las 3 noticias de la legislatura</p>
            <ol className="news-list">
              {news.map((n) => (
                <li key={n.date}>
                  <a href={`#ev-${n.date}`}>
                    <time>{fmtShort(n.date)}</time>
                    <strong>{n.title}</strong>
                  </a>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </article>
  );
}
