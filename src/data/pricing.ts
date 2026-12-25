// Port of the LumenWorks pricing calculator formula (project-files pricing/index.html, quote()).
// The site's price table is computed from these numbers at build time.
// RULE: if a rate or room time changes in the calculator, Tally form or auto-quote script,
// change it here too (and vice versa).

export type Svc = 'std' | 'deep' | 'move' | 'turn';

const T: Record<string, Record<Svc, number>> = {
  setup: { std: 0.25, deep: 0.5, move: 0.5, turn: 0.5 },
  kitchen: { std: 1, deep: 2, move: 3, turn: 3 },
  bath: { std: 0.6, deep: 1, move: 1, turn: 1 },
  half: { std: 0.3, deep: 0.4, move: 0.4, turn: 0.4 },
  bed: { std: 0.35, deep: 0.6, move: 0.5, turn: 0.5 },
  common: { std: 0.75, deep: 1, move: 0.8, turn: 0.8 },
  stairs: { std: 0.15, deep: 0.3, move: 0.3, turn: 0.3 },
};
const SIZE = [0.9, 1, 1.1, 1.2, 1.35]; // <1000, 1000-1999, 2000-2999, 3000-3999, 4000+
export const RATE = 55;
export const PM_DISCOUNT = 15;
export const MIN_JOB = 150;
export const REPEAT_PCT = { week: 15, biweek: 10, month: 5 };

export interface Home { beds: number; bath: number; half?: number; stairs?: number; size: number }

export function price(svc: Svc, h: Home): number {
  const half = h.half ?? 0, stairs = h.stairs ?? 0;
  let hrs = T.setup[svc] + T.kitchen[svc] + T.bath[svc] * h.bath + T.half[svc] * half + T.bed[svc] * h.beds + T.common[svc] + T.stairs[svc] * stairs;
  hrs *= SIZE[h.size];
  let base = hrs * RATE;
  if (svc === 'turn') base *= 1 - PM_DISCOUNT / 100;
  return Math.max(Math.ceil(base / 5) * 5, MIN_JOB);
}

export function repeatPrice(h: Home, pct: number): number {
  // Rounds down, like the calculator, so nobody gets less than the advertised %.
  return Math.floor((price('std', h) * (1 - pct / 100)) / 5) * 5;
}

export const HOMES: { label: string; short: string; home: Home }[] = [
  { label: '1 bed, 1 bath', short: '1 bed', home: { beds: 1, bath: 1, size: 0 } },
  { label: '2 bed, 2 bath', short: '2 bed', home: { beds: 2, bath: 2, size: 1 } },
  { label: '3 bed, 2 bath', short: '3 bed', home: { beds: 3, bath: 2, size: 1 } },
  { label: '4 bed, 3 bath', short: '4 bed', home: { beds: 4, bath: 3, size: 2 } },
];
