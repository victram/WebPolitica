import { CATEGORIES } from '../data/categories.js';
import { IMAGES } from '../data/images.js';
import ElectionResult from './ElectionResult.jsx';
import Connector from './Connector.jsx';

const fmtDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

function Photo({ img }) {
  return (
    <figure className="photo">
      <img src={`${import.meta.env.BASE_URL}img/${img.file}`} alt={img.alt} loading="lazy" />
      <figcaption>
        <span>{img.caption}</span>
        <span className="credit">
          Foto: {img.author} ·{' '}
          {img.licenseUrl ? (
            <a href={img.licenseUrl} target="_blank" rel="noopener noreferrer">
              {img.license}
            </a>
          ) : (
            img.license
          )}{' '}
          ·{' '}
          <a href={img.source} target="_blank" rel="noopener noreferrer">
            Wikimedia Commons
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

export default function EventCard({ ev, side }) {
  const cat = CATEGORIES[ev.cat];
  const block = Boolean(ev.election);
  const img = IMAGES[ev.date];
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
        {img && <Photo img={img} />}
        {ev.election && <ElectionResult election={ev.election} />}
      </div>
    </article>
  );
}
