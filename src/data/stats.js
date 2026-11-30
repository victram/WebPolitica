// Indicadores anuales de los temas más polémicos (2000-2025).
//
// Contrastados el 30/11/2026 con las series oficiales:
// - Vivienda: Ministerio (valor tasado medio de la vivienda libre, €/m²), tal como lo
//   publica el Banco de España (tabla si_1_5). Media de los cuatro trimestres.
// - Inmigración: INE, Padrón a 1 de enero (población de nacionalidad extranjera).
// - Inflación: INE, variación media anual del IPC (serie recogida por el Banco Mundial).
// - Paro: INE, EPA base 2021, media de los cuatro trimestres (serie EPA452434).
//   2000 y 2001 no están en la serie homogénea actual: se usa la estimación nacional
//   anterior (Banco Mundial a partir del INE), con metodología algo distinta.
// - Deuda: Banco de España (tabla be1101), deuda PDE de diciembre sobre el PIB de los
//   últimos cuatro trimestres.
// - Corrupción: elaboración propia con los hechos de esta cronología.

import { EVENTS } from './events.js';

export const YEARS = Array.from({ length: 26 }, (_, i) => 2000 + i);

const series = (values) => Object.fromEntries(YEARS.map((y, i) => [y, values[i]]));

// Hechos de corrupción de la cronología y partido implicado (por fecha del hecho).
// Los hechos judiciales que no son de corrupción (procés, Garzón, Estatut, Torra,
// fiscal general) no se cuentan.
// - Varios: casos que implican a cargos de varios partidos (tarjetas black, Pretoria).
// - CasaReal: caso Nóos.
// - Otros: Malaya (GIL y exconcejales de varios partidos en Marbella) y Villarejo (policía).
const CORRUPTION_PARTY = {
  '2001-06-14': 'PP', // Gescartera: altos cargos de Hacienda del Gobierno del PP
  '2003-06-10': 'PSOE', // Tamayazo: diputados tránsfugas del PSOE
  '2005-02-24': 'CiU', // el "3 %"
  '2006-03-29': 'Otros', // Malaya
  '2009-02-06': 'PP', // Gürtel
  '2009-07-23': 'CiU', // Palau
  '2009-10-27': 'Varios', // Pretoria: PSC y CiU
  '2011-12-29': 'CasaReal', // Nóos
  '2013-01-31': 'PP', // papeles de Bárcenas
  '2013-06-27': 'PP', // Bárcenas, a prisión
  '2013-07-14': 'PP', // "Luis, sé fuerte"
  '2014-07-25': 'CiU', // Pujol
  '2014-10-01': 'Varios', // tarjetas black
  '2014-10-27': 'PP', // Púnica
  '2015-04-16': 'PP', // Rato, detenido
  '2017-02-17': 'CasaReal', // sentencia Nóos
  '2017-02-23': 'Varios', // condenas tarjetas black
  '2017-04-19': 'PP', // Lezo
  '2017-11-03': 'Otros', // Villarejo
  '2018-05-22': 'PP', // Zaplana
  '2018-05-24': 'PP', // sentencia Gürtel
  '2018-06-18': 'CasaReal', // Urdangarin, a prisión
  '2018-10-25': 'PP', // Rato, a prisión
  '2019-11-19': 'PSOE', // ERE de Andalucía
  '2024-02-20': 'PSOE', // Koldo
  '2024-11-21': 'PSOE', // declaración de Aldama
  '2025-06-30': 'PSOE', // Cerdán, a prisión
  '2025-07-16': 'PP', // Montoro
  '2025-11-27': 'PSOE', // Ábalos y Koldo, a prisión
};

// Orden fijo de los colores en la barra apilada (de abajo arriba).
export const CORRUPTION_ORDER = ['PP', 'PSOE', 'CiU', 'Varios', 'CasaReal', 'Otros'];

const corruption = Object.fromEntries(YEARS.map((y) => [y, 0]));
const corruptionByParty = Object.fromEntries(YEARS.map((y) => [y, []]));
EVENTS.forEach((e) => {
  const party = CORRUPTION_PARTY[e.date];
  const y = Number(e.date.slice(0, 4));
  if (!party || !(y in corruption)) return;
  corruption[y] += 1;
  corruptionByParty[y].push({ party, title: e.title });
});

const pct = (v) => `${v.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;

export const STATS = [
  {
    id: 'vivienda',
    title: 'Precio de la vivienda',
    unit: '€/m²',
    fmt: (v) => `${v.toLocaleString('es-ES')} €/m²`,
    kind: 'line',
    note: 'Valor tasado medio del metro cuadrado de la vivienda libre (media anual).',
    explain:
      'Cuánto cuesta de media cada metro cuadrado de una vivienda según las tasaciones. Si sube más deprisa que los sueldos, comprar casa es más difícil. Tras la burbuja (pico en 2008) bajó hasta 2014; desde 2022 vuelve a subir con fuerza y ya supera el máximo de 2008.',
    source: 'Ministerio de Vivienda y Agenda Urbana, vía Banco de España',
    values: series([
      880, 967, 1119, 1316, 1546, 1761, 1944, 2056, 2071, 1917, 1843, 1740, 1588, 1495, 1459, 1475, 1503, 1539,
      1591, 1641, 1623, 1658, 1741, 1809, 1914, 2128,
    ]),
  },
  {
    id: 'inmigracion',
    title: 'Inmigración',
    unit: '% población',
    fmt: pct,
    kind: 'line',
    note: 'Población de nacionalidad extranjera sobre el total (Padrón a 1 de enero).',
    explain:
      'Qué parte de los empadronados no tiene nacionalidad española. No cuenta a quienes ya se han nacionalizado ni a quien no se empadrona. Creció mucho en el boom (2000-2008), bajó con la crisis porque muchos se fueron o se nacionalizaron, y vuelve a subir desde 2018.',
    source: 'INE, Estadística del Padrón Continuo',
    values: series([
      2.3, 3.3, 4.7, 6.2, 7.0, 8.5, 9.3, 10.0, 11.4, 12.1, 12.2, 12.2, 12.1, 11.8, 10.7, 10.1, 9.9, 9.8, 10.1,
      10.7, 11.5, 11.5, 11.7, 12.7, 13.4, 14.1,
    ]),
  },
  {
    id: 'inflacion',
    title: 'Inflación',
    unit: '% anual',
    fmt: pct,
    kind: 'bar',
    note: 'Variación media anual del IPC.',
    explain:
      'La inflación es cuánto suben los precios de lo que compra una familia (comida, luz, transporte...) respecto al año anterior. Un 3 % significa que lo que costaba 100 € cuesta 103 €: con el mismo sueldo se puede comprar menos. Si es negativa (deflación), los precios bajan. El pico de 2022 vino de la energía tras la invasión de Ucrania.',
    source: 'INE, Índice de Precios de Consumo',
    values: series([
      3.43, 3.59, 3.07, 3.04, 3.04, 3.37, 3.52, 2.79, 4.08, -0.29, 1.8, 3.2, 2.45, 1.41, -0.15, -0.5, -0.2, 1.96,
      1.68, 0.7, -0.32, 3.09, 8.39, 3.53, 2.77, 2.67,
    ]),
  },
  {
    id: 'paro',
    title: 'Trabajo: tasa de paro',
    unit: '% población activa',
    fmt: pct,
    kind: 'line',
    note: 'Media anual de la tasa de paro (2000-2001 con la metodología anterior).',
    explain:
      'De cada 100 personas que trabajan o buscan trabajo (población activa), cuántas no encuentran empleo. No incluye a jubilados ni estudiantes que no buscan. Llegó al 26 % en 2013, en plena crisis financiera, y desde entonces baja, aunque sigue entre las más altas de Europa.',
    source: 'INE, Encuesta de Población Activa (EPA)',
    values: series([
      13.79, 10.35, 11.45, 11.48, 10.96, 9.15, 8.45, 8.23, 11.25, 17.86, 19.86, 21.39, 24.79, 26.1, 24.44, 22.06,
      19.63, 17.22, 15.25, 14.11, 15.53, 14.92, 13.04, 12.18, 11.34, 10.51,
    ]),
  },
  {
    id: 'deuda',
    title: 'Deuda pública',
    unit: '% del PIB',
    fmt: (v) => `${pct(v)} del PIB`,
    kind: 'line',
    note: 'Deuda de las administraciones públicas a final de año (Protocolo de Déficit Excesivo).',
    explain:
      'Todo lo que deben el Estado, las comunidades, los ayuntamientos y la Seguridad Social, comparado con lo que produce el país en un año (PIB). Un 100 % significa que la deuda equivale a un año entero de producción. Crece cuando se gasta más de lo que se ingresa (déficit): se disparó con la crisis de 2008 y con la pandemia de 2020.',
    source: 'Banco de España',
    values: series([
      57.8, 54.1, 51.2, 47.7, 45.3, 42.4, 39.0, 35.7, 39.6, 53.1, 60.3, 69.5, 89.6, 100.0, 104.4, 102.5, 102.0,
      101.2, 99.8, 97.7, 119.3, 115.7, 109.3, 105.3, 101.4, 100.5,
    ]),
  },
  {
    id: 'corrupcion',
    title: 'Casos de corrupción',
    unit: 'hechos',
    fmt: (v) => `${v} ${v === 1 ? 'hecho' : 'hechos'}`,
    kind: 'stack',
    stack: corruptionByParty,
    order: CORRUPTION_ORDER,
    note: 'Tramas, detenciones, condenas y encarcelamientos por corrupción recogidos en esta cronología.',
    explain:
      'Cuántos hechos de corrupción de la cronología ocurren cada año (cuando estalla una trama, una detención, una condena o una entrada en prisión), con el color del partido implicado. Mide la atención mediática y judicial, no la corrupción real: un caso puede tardar años en salir a la luz y aparece varias veces (cuando estalla y cuando se juzga).',
    source: 'Elaboración propia a partir de la cronología de esta web',
    values: corruption,
  },
];
