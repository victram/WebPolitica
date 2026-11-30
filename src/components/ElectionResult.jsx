import Hemicycle from './Hemicycle.jsx';
import { partyColor, partyName } from '../data/parties.js';

const fmtPct = (n) => n.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function ElectionResult({ election }) {
  const { chamber, total, majority, results, outcome, noMajority } = election;
  const [winParty, winSeats, winPct, winLeader] = results[0];
  const absolute = !noMajority && winSeats >= majority;
  const second = results[1];
  const lead = second ? winSeats - second[1] : null;

  return (
    <div className="election">
      <div className="winner" style={{ '--party': partyColor(winParty) }}>
        <div className="winner-label">Ganador</div>
        <div className="winner-main">
          <span className="winner-party">{partyName(winParty)}</span>
          {winLeader && <span className="winner-leader">{winLeader}</span>}
        </div>
        <div className="winner-stats">
          <div className="stat">
            <strong>{winSeats}</strong>
            <span>escaños de {total}</span>
          </div>
          {winPct != null && (
            <div className="stat">
              <strong>{fmtPct(winPct)} %</strong>
              <span>de los votos</span>
            </div>
          )}
          {lead != null && (
            <div className="stat">
              <strong>+{lead}</strong>
              <span>sobre {partyName(second[0])}</span>
            </div>
          )}
        </div>
        {!noMajority && (
          <div className={`majority ${absolute ? 'yes' : 'no'}`}>
            {absolute
              ? `Mayoría absoluta (${majority})`
              : `Sin mayoría absoluta: le faltan ${majority - winSeats} para ${majority}`}
          </div>
        )}
      </div>

      <div className="election-body">
        <div className="hemi-wrap">
          <Hemicycle results={results} total={total} />
          <div className="chamber">{chamber}</div>
        </div>

        <ul className="party-list">
          {results.map(([p, seats, pct, leader]) => (
            <li key={p}>
              <span className="swatch" style={{ background: partyColor(p) }} />
              <span className="pname">
                {partyName(p)}
                {leader && <small>{leader}</small>}
              </span>
              <span className="pbar">
                <span style={{ width: `${(seats / total) * 100}%`, background: partyColor(p) }} />
              </span>
              <span className="pseats">{seats}</span>
              <span className="ppct">{pct != null ? `${fmtPct(pct)} %` : ''}</span>
            </li>
          ))}
        </ul>
      </div>

      {outcome && (
        <p className="outcome">
          <span>Resultado político →</span> {outcome}
        </p>
      )}
    </div>
  );
}
