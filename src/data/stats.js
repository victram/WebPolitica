// Indicadores anuales de los temas más polémicos (2000-2025).
//
// Cifras aproximadas y redondeadas a partir de las series públicas indicadas en
// `source`. 2025 es provisional (último dato o media de lo publicado en el año).
// Conviene contrastarlas antes de citarlas.

import { EVENTS } from './events.js';

export const YEARS = Array.from({ length: 26 }, (_, i) => 2000 + i);

const series = (values) => Object.fromEntries(YEARS.map((y, i) => [y, values[i]]));

// Número de hechos de corrupción y de condenas/encarcelamientos de esta cronología.
const corruption = Object.fromEntries(YEARS.map((y) => [y, 0]));
EVENTS.forEach((e) => {
  const y = Number(e.date.slice(0, 4));
  if ((e.cat === 'corrupcion' || e.cat === 'justicia') && y in corruption) corruption[y] += 1;
});

export const STATS = [
  {
    id: 'vivienda',
    title: 'Precio de la vivienda',
    unit: '€/m²',
    fmt: (v) => `${v.toLocaleString('es-ES')} €/m²`,
    kind: 'line',
    note: 'Valor medio del metro cuadrado de la vivienda libre.',
    source: 'Ministerio de Transportes (antes Fomento), estadística de valor tasado',
    values: series([
      900, 1000, 1150, 1370, 1620, 1830, 1990, 2085, 2070, 1890, 1830, 1720, 1590, 1500, 1460, 1475, 1510,
      1560, 1620, 1640, 1620, 1660, 1730, 1810, 1910, 2050,
    ]),
  },
  {
    id: 'inmigracion',
    title: 'Inmigración',
    unit: '% población',
    fmt: (v) => `${v.toLocaleString('es-ES', { maximumFractionDigits: 1 })} %`,
    kind: 'line',
    note: 'Población extranjera sobre el total (Padrón a 1 de enero).',
    source: 'INE, Estadística del Padrón Continuo',
    values: series([
      2.3, 3.3, 4.7, 6.2, 7.0, 8.5, 9.3, 10.0, 11.4, 12.1, 12.2, 12.2, 12.1, 11.7, 10.7, 10.1, 9.8, 9.8, 10.1,
      10.7, 11.4, 11.4, 11.6, 12.7, 13.4, 14.1,
    ]),
  },
  {
    id: 'inflacion',
    title: 'Inflación',
    unit: '% anual',
    fmt: (v) => `${v.toLocaleString('es-ES', { maximumFractionDigits: 1 })} %`,
    kind: 'bar',
    note: 'Variación media anual del IPC.',
    source: 'INE, Índice de Precios de Consumo',
    values: series([
      3.4, 3.6, 3.1, 3.0, 3.0, 3.4, 3.5, 2.8, 4.1, -0.3, 1.8, 3.2, 2.4, 1.4, -0.2, -0.5, -0.2, 2.0, 1.7, 0.7,
      -0.3, 3.1, 8.4, 3.5, 2.8, 2.7,
    ]),
  },
  {
    id: 'paro',
    title: 'Trabajo: tasa de paro',
    unit: '% población activa',
    fmt: (v) => `${v.toLocaleString('es-ES', { maximumFractionDigits: 1 })} %`,
    kind: 'line',
    note: 'Media anual de la tasa de paro.',
    source: 'INE, Encuesta de Población Activa (EPA)',
    values: series([
      13.9, 10.6, 11.5, 11.5, 11.0, 9.2, 8.5, 8.2, 11.3, 17.9, 19.9, 21.4, 24.8, 26.1, 24.4, 22.1, 19.6, 17.2,
      15.3, 14.1, 15.5, 14.8, 12.9, 12.2, 11.3, 10.5,
    ]),
  },
  {
    id: 'deuda',
    title: 'Deuda pública',
    unit: '% del PIB',
    fmt: (v) => `${v.toLocaleString('es-ES', { maximumFractionDigits: 1 })} % del PIB`,
    kind: 'line',
    note: 'Deuda de las administraciones públicas a final de año (Protocolo de Déficit Excesivo).',
    source: 'Banco de España / Eurostat',
    values: series([
      57.8, 54.2, 51.3, 47.7, 45.4, 42.4, 39.1, 35.8, 39.7, 53.3, 60.5, 69.9, 90.0, 100.5, 105.1, 103.3, 102.8,
      101.9, 100.5, 98.2, 120.3, 116.8, 109.5, 105.1, 101.8, 101.0,
    ]),
  },
  {
    id: 'corrupcion',
    title: 'Casos de corrupción',
    unit: 'hechos',
    fmt: (v) => `${v} ${v === 1 ? 'hecho' : 'hechos'}`,
    kind: 'bar',
    note: 'Tramas, detenciones, condenas y encarcelamientos recogidos en esta cronología.',
    source: 'Elaboración propia a partir de la cronología de esta web',
    values: corruption,
  },
];
