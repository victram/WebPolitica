import { useEffect, useMemo, useState } from 'react';
import { EVENTS } from './data/events.js';
import { CATEGORIES, CATEGORY_ORDER } from './data/categories.js';
import EventCard from './components/EventCard.jsx';
import Logo from './components/Logo.jsx';

const norm = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

function readTheme() {
  try {
    return localStorage.getItem('theme') || 'auto';
  } catch {
    return 'auto';
  }
}

export default function App() {
  const [active, setActive] = useState(() => new Set(CATEGORY_ORDER));
  const [scope, setScope] = useState('all');
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState('asc');
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* sin almacenamiento */
    }
  }, [theme]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    const list = EVENTS.filter((e) => {
      if (!active.has(e.cat)) return false;
      const sc = e.scope || 'es';
      if (scope !== 'all' && sc !== scope) return false;
      if (!q) return true;
      const hay = norm(
        [e.title, e.desc, e.election?.outcome, ...(e.election?.results || []).map((r) => r[3])].join(' '),
      );
      return hay.includes(q);
    });
    list.sort((a, b) => (order === 'asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
    return list;
  }, [active, scope, query, order]);

  const byYear = useMemo(() => {
    const m = new Map();
    filtered.forEach((e) => {
      const y = e.date.slice(0, 4);
      if (!m.has(y)) m.set(y, []);
      m.get(y).push(e);
    });
    return [...m.entries()];
  }, [filtered]);

  const counts = useMemo(() => {
    const c = {};
    EVENTS.forEach((e) => (c[e.cat] = (c[e.cat] || 0) + 1));
    return c;
  }, []);

  const toggle = (cat) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });

  const only = (cat) => setActive(new Set([cat]));
  const all = () => setActive(new Set(CATEGORY_ORDER));

  const firstYear = EVENTS.reduce((m, e) => (e.date < m ? e.date : m), '9999').slice(0, 4);
  const lastYear = EVENTS.reduce((m, e) => (e.date > m ? e.date : m), '0000').slice(0, 4);

  let idx = 0;

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <div className="brand">
            <Logo size={96} />
          </div>
          <p className="kicker">Cronología · España {firstYear}–{lastYear}</p>
          <h1>Crónica Política</h1>
          <p className="lede">
            Elecciones con sus resultados, tramas de corrupción, encarcelamientos, dimisiones, pactos, atentados y
            accidentes que marcaron la política española del siglo XXI.
          </p>
          <div className="hero-stats">
            <div>
              <strong>{EVENTS.length}</strong>
              <span>hechos</span>
            </div>
            <div>
              <strong>{counts.elecciones || 0}</strong>
              <span>elecciones</span>
            </div>
            <div>
              <strong>{(counts.corrupcion || 0) + (counts.justicia || 0)}</strong>
              <span>corrupción y condenas</span>
            </div>
            <div>
              <strong>{counts.dimision || 0}</strong>
              <span>dimisiones</span>
            </div>
          </div>
        </div>
      </header>

      <div className="controls">
        <div className="controls-inner">
          <div className="row">
            <input
              type="search"
              placeholder="Buscar: Gürtel, Sánchez, Angrois, amnistía…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar en la cronología"
            />
            <div className="seg" role="group" aria-label="Ámbito">
              {[
                ['all', 'Todo'],
                ['es', 'España'],
                ['int', 'Internacional'],
              ].map(([v, l]) => (
                <button key={v} className={scope === v ? 'on' : ''} onClick={() => setScope(v)}>
                  {l}
                </button>
              ))}
            </div>
            <button className="ghost" onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}>
              {order === 'asc' ? '↓ Más antiguo primero' : '↑ Más reciente primero'}
            </button>
            <button
              className="ghost icon"
              title="Cambiar tema"
              onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'auto' : 'dark')}
            >
              {theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🌓'}
            </button>
          </div>
          <div className="chips">
            <button className={`chip all ${active.size === CATEGORY_ORDER.length ? 'on' : ''}`} onClick={all}>
              Todas
            </button>
            {CATEGORY_ORDER.map((c) => (
              <button
                key={c}
                className={`chip ${active.has(c) ? 'on' : ''}`}
                style={{ '--cat': CATEGORIES[c].color }}
                onClick={() => toggle(c)}
                onDoubleClick={() => only(c)}
                title="Clic: activar/desactivar · Doble clic: ver solo esta categoría"
              >
                <span>{CATEGORIES[c].icon}</span> {CATEGORIES[c].label}
                <em>{counts[c] || 0}</em>
              </button>
            ))}
          </div>
          <nav className="years" aria-label="Saltar a año">
            {byYear.map(([y]) => (
              <a key={y} href={`#y${y}`}>
                {y}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <main className="timeline">
        {byYear.length === 0 && <p className="empty">No hay resultados con estos filtros.</p>}
        {byYear.map(([year, evs]) => (
          <section key={year} id={`y${year}`} className="year">
            <h2 className="year-label">
              <span>{year}</span>
            </h2>
            {evs.map((ev) => (
              <EventCard key={ev.date + ev.title} ev={ev} side={idx++ % 2 === 0 ? 'left' : 'right'} />
            ))}
          </section>
        ))}
      </main>

      <footer className="foot">
        Cronología elaborada a partir de datos públicos (resultados oficiales del Ministerio del Interior y
        parlamentos autonómicos, prensa). Los porcentajes están redondeados. Si detectas un error, edita{' '}
        <code>src/data/events.js</code>.
      </footer>
    </div>
  );
}
