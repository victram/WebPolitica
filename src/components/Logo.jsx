// Logo de Crónica Política: hemiciclo en blanco y negro.
// Usa currentColor, así que se adapta al tema claro y oscuro.
const FILLED = [[50.0,80.0],[55.7,62.4],[70.7,51.5],[89.3,51.5],[36.0,80.0],[39.3,63.2],[48.9,48.9],[63.2,39.3],[80.0,36.0],[22.0,80.0],[24.3,63.7],[31.2,48.6],[42.0,36.2],[55.9,27.2],[71.7,22.6],[88.3,22.6],[8.0,80.0],[9.8,64.0],[15.1,48.8],[23.7,35.1],[35.1,23.7],[48.8,15.1],[64.0,9.8],[80.0,8.0],[96.0,9.8]];
const HOLLOW = [[104.3,62.4],[110.0,80.0],[96.8,39.3],[111.1,48.9],[120.7,63.2],[124.0,80.0],[104.1,27.2],[118.0,36.2],[128.8,48.6],[135.7,63.7],[138.0,80.0],[111.2,15.1],[124.9,23.7],[136.3,35.1],[144.9,48.8],[150.2,64.0],[152.0,80.0]];

export default function Logo({ size = 56, title = 'Crónica Política' }) {
  return (
    <svg
      className="logo"
      width={size}
      height={(size * 104) / 172}
      viewBox="-6 2 172 104"
      role="img"
      aria-label={title}
    >
      {FILLED.map(([x, y]) => (
        <circle key={`f${x}-${y}`} cx={x} cy={y} r="5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      ))}
      {HOLLOW.map(([x, y]) => (
        <circle key={`h${x}-${y}`} cx={x} cy={y} r="5" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
      ))}
      <rect x="0" y="92" width="160" height="3" fill="currentColor" />
    </svg>
  );
}
