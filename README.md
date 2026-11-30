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

Las propuestas electorales de PP y PSOE y el balance de cada legislatura (promesas cumplidas, parciales o no cumplidas y las 3 noticias principales) están en [`src/data/legislaturas.js`](src/data/legislaturas.js), con sus fuentes. Los gobiernos de la barra de años están en [`src/data/governments.js`](src/data/governments.js).

La pestaña **Estadísticas** muestra por año el precio de la vivienda, la inmigración, la inflación, el paro, la deuda pública y los casos de corrupción. Los datos están en [`src/data/stats.js`](src/data/stats.js) (series oficiales de INE, Banco de España y Ministerio de Vivienda, contrastadas en noviembre de 2026).

Las elecciones generales llevan además un objeto `election` con los resultados `[partido, escaños, % voto, candidato]`. Los colores de los partidos están en `src/data/parties.js`.

Los datos se han recopilado de fuentes públicas; conviene contrastarlos antes de citarlos.
