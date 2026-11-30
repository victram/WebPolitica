import { CATEGORIES } from '../data/categories.js';
import ElectionResult from './ElectionResult.jsx';
import Connector from './Connector.jsx';

const fmtDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

export default function EventCard({ ev, side }) {
  const cat = CATEGORIES[ev.cat];
  const block = Boolean(ev.election);
  return (
    <article className={`event ${block ? 'is-block' : side}`} style={{ '--cat': cat.color }}>
      <Connector vertical={block} />
      <div className="card">
        <header>
          <time dateTime={ev.date}>{fmtDate(ev.date)}</time>
          <span className="badge">{cat.label}</span>
          {ev.scope === 'int' && <span className="badge intl">Internacional</span>}
        </header>
        <h3>{ev.title}</h3>
        {ev.desc && <p>{ev.desc}</p>}
        {ev.election && <ElectionResult election={ev.election} />}
      </div>
    </article>
  );
}
