import { useEffect, useMemo, useState } from 'react';
import { EVENTS } from './data/events.js';
import { LEGISLATURAS } from './data/legislaturas.js';
import EventCard from './components/EventCard.jsx';
import GovBar from './components/GovBar.jsx';
import { Proposals, Balance } from './components/Legislatura.jsx';
import Logo from './components/Logo.jsx';
import Stats from './components/Stats.jsx';

function readTheme() {
  try {
    return localStorage.getItem('theme') || 'auto';
  } catch {
    return 'auto';
  }
}

export default function App() {
  const [order, setOrder] = useState('asc');
  const [theme, setTheme] = useState(readTheme);
  const [view, setView] = useState('timeline');
  const [jump, setJump] = useState(null);

  // Desde las estadísticas: volver a la cronología y saltar al año pulsado.
  const goToYear = (y) => {
    setView('timeline');
    setJump(String(y));
  };
  useEffect(() => {
    if (view !== 'timeline' || !jump) return;
    const el = document.getElementById(`y${jump}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setJump(null);
  }, [view, jump]);

  const switchView = (v) => {
    setView(v);
    const bar = document.querySelector('.controls');
    if (bar && window.scrollY > bar.offsetTop) window.scrollTo({ top: bar.offsetTop });
  };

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

  // Hechos + bloques de legislatura (propuestas tras las elecciones, balance al final).
  // `k` desempata los del mismo día: balance, elecciones, propuestas y el resto.
  const items = useMemo(() => {
    const list = EVENTS.map((e) => ({ kind: 'event', date: e.date, k: e.election ? 1 : 3, ev: e }));
    LEGISLATURAS.forEach((leg) => {
      list.push({ kind: 'proposals', date: leg.election, k: 2, leg });
      if (leg.balance) list.push({ kind: 'balance', date: leg.end, k: 0, leg });
    });
    const cmp = (a, b) => a.date.localeCompare(b.date) || a.k - b.k;
    list.sort((a, b) => (order === 'asc' ? cmp(a, b) : cmp(b, a)));
    return list;
  }, [order]);

  const byYear = useMemo(() => {
    const m = new Map();
    items.forEach((it) => {
      const y = it.date.slice(0, 4);
      if (!m.has(y)) m.set(y, []);
      m.get(y).push(it);
    });
    return [...m.entries()];
  }, [items]);

  const counts = useMemo(() => {
    const c = {};
    EVENTS.forEach((e) => (c[e.cat] = (c[e.cat] || 0) + 1));
    return c;
  }, []);

  const firstYear = EVENTS.reduce((m, e) => (e.date < m ? e.date : m), '9999').slice(0, 4);
  const lastYear = items.reduce((m, e) => (e.date > m ? e.date : m), '0000').slice(0, 4);

  let idx = 0;
  const seen = new Set();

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
            <div className="seg" role="tablist" aria-label="Vista">
              <button
                role="tab"
                aria-selected={view === 'timeline'}
                className={view === 'timeline' ? 'on' : ''}
                onClick={() => switchView('timeline')}
              >
                Cronología
              </button>
              <button
                role="tab"
                aria-selected={view === 'stats'}
                className={view === 'stats' ? 'on' : ''}
                onClick={() => switchView('stats')}
              >
                Estadísticas
              </button>
            </div>
            {view === 'timeline' && <span className="controls-label">Gobiernos</span>}
            {view === 'timeline' && (
              <button className="ghost" onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}>
                {order === 'asc' ? '↓ Más antiguo primero' : '↑ Más reciente primero'}
              </button>
            )}
            <button
              className="ghost icon"
              title="Cambiar tema"
              onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'auto' : 'dark')}
            >
              {theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🌓'}
            </button>
          </div>
          {view === 'timeline' && <GovBar from={firstYear} to={lastYear} years={byYear.map(([y]) => y)} />}
        </div>
      </div>

      {view === 'stats' && <Stats onYear={goToYear} />}

      <main className="timeline" hidden={view !== 'timeline'}>
        {byYear.map(([year, list]) => (
          <section key={year} id={`y${year}`} className="year">
            <h2 className="year-label">
              <span>{year}</span>
            </h2>
            {list.map((it) => {
              if (it.kind === 'proposals') return <Proposals key={`p${it.leg.id}`} leg={it.leg} />;
              if (it.kind === 'balance') return <Balance key={`b${it.leg.id}`} leg={it.leg} />;
              const id = seen.has(it.date) ? undefined : `ev-${it.date}`;
              seen.add(it.date);
              const side = it.ev.election ? 'center' : idx++ % 2 === 0 ? 'left' : 'right';
              return (
                <div key={it.date + it.ev.title} id={id} className="anchor">
                  <EventCard ev={it.ev} side={side} />
                </div>
              );
            })}
          </section>
        ))}
      </main>

      <footer className="foot">
        <p>
          Cronología elaborada a partir de datos públicos (resultados oficiales del Ministerio del Interior, INE,
          Banco de España y prensa). Los porcentajes están redondeados. Las fotos proceden de Wikimedia Commons y
          cada una cita debajo su autor y su licencia.
        </p>
        <p className="foot-2026">
          <strong>Año 2026:</strong> la cronología de 2026 se aplica desde el 1 de enero hasta el cierre del acta
          de las próximas elecciones generales y la formación de un nuevo gobierno.
        </p>
      </footer>
    </div>
  );
}
