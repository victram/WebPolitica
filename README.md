# Crónica Política

Cronología interactiva de la política española desde el año 2000: elecciones generales (con ganador, escaños, porcentaje y hemiciclo), tramas de corrupción, encarcelamientos y condenas, dimisiones, pactos, atentados y accidentes.

Hecha con React + Vite.

## Uso

```bash
npm install
npm run dev     # http://localhost:5180
npm run build   # genera dist/
```

## Datos

Todos los hechos están en [`src/data/events.js`](src/data/events.js). Para añadir uno:

```js
{
  date: '2025-01-01',
  cat: 'corrupcion', // elecciones | corrupcion | justicia | dimision | pacto | gobierno | atentado | accidente
  title: 'Título',
  desc: 'Descripción breve.',
}
```

Las elecciones generales llevan además un objeto `election` con los resultados `[partido, escaños, % voto, candidato]`. Los colores de los partidos están en `src/data/parties.js`.

Los datos se han recopilado de fuentes públicas; conviene contrastarlos antes de citarlos.
