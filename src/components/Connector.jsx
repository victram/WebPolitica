// Conector "metaball": la línea de color del borde de la tarjeta se une al punto
// de la línea del tiempo con un cuello de curvas cóncavas.
//
// Geometría (en px): el borde de la tarjeta está en x = 0 y el centro del punto a 34 px.
// Cuello de 8 px, curvas de 12 px junto al borde y de 16 px junto al punto (radio 13).

// Versión lateral: tarjeta a la izquierda y punto a la derecha (se refleja con CSS).
const SIDE =
  'M-2 4 L0 4 A12 12 0 0 0 12 16 L13 16 A16 16 0 0 0 24.59 11.03 A13 13 0 1 1 24.59 28.97 ' +
  'A16 16 0 0 0 13 24 L12 24 A12 12 0 0 0 0 36 L-2 36 Z';

// Versión vertical: tarjeta abajo y punto arriba (bloques centrados).
const UP =
  'M4 50 L4 48 A12 12 0 0 0 16 36 L16 35 A16 16 0 0 0 11.03 23.41 A13 13 0 1 1 28.97 23.41 ' +
  'A16 16 0 0 0 24 35 L24 36 A12 12 0 0 0 36 48 L36 50 Z';

export default function Connector({ vertical = false }) {
  return (
    <>
      <svg className="conn conn-side" viewBox="-2 0 50 40" width="50" height="40" aria-hidden="true">
        <path d={SIDE} />
        <circle cx="34" cy="20" r="11" />
      </svg>
      {vertical && (
        <svg className="conn conn-up" viewBox="0 0 40 50" width="40" height="50" aria-hidden="true">
          <path d={UP} />
          <circle cx="20" cy="14" r="11" />
        </svg>
      )}
    </>
  );
}
