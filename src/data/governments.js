// Gobiernos por legislatura. La barra de años junta en un solo bloque los
// periodos seguidos del mismo partido y presidente (p. ej. Sánchez 2018–hoy).
export const GOVERNMENTS = [
  { party: 'PP', leader: 'Aznar', from: '1996-05-05', to: '2000-04-27' },
  { party: 'PP', leader: 'Aznar', from: '2000-04-27', to: '2004-04-17' },
  { party: 'PSOE', leader: 'Zapatero', from: '2004-04-17', to: '2008-04-12' },
  { party: 'PSOE', leader: 'Zapatero', from: '2008-04-12', to: '2011-12-21' },
  { party: 'PP', leader: 'Rajoy', from: '2011-12-21', to: '2016-10-31' },
  { party: 'PP', leader: 'Rajoy', from: '2016-10-31', to: '2018-06-02' },
  { party: 'PSOE', leader: 'Sánchez', from: '2018-06-02', to: '2020-01-08' },
  { party: 'PSOE', leader: 'Sánchez', from: '2020-01-08', to: '2023-11-17' },
  { party: 'PSOE', leader: 'Sánchez', from: '2023-11-17', to: null },
];

/** Junta los periodos consecutivos del mismo partido y líder. */
export function mergedGovernments(list = GOVERNMENTS) {
  const out = [];
  for (const g of list) {
    const last = out[out.length - 1];
    if (last && last.party === g.party && last.leader === g.leader && last.to === g.from) {
      last.to = g.to;
    } else {
      out.push({ ...g });
    }
  }
  return out;
}
