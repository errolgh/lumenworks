import type { Svc } from './pricing';
// The service pages: address, link text and "from" price. Used by the homepage, footer and each page's links.
// path is the English address; the Spanish page is at /es + path.
export const PAGES = {
  move: { path: '/move-out-cleaning/', en: 'Move-out cleaning', es: 'Limpieza de mudanza', svc: 'move' },
  deep: { path: '/deep-cleaning/', en: 'Deep cleaning', es: 'Limpieza profunda', svc: 'deep' },
  turn: { path: '/rental-turnover-cleaning/', en: 'Rental turnovers and Airbnb flips', es: 'Limpieza de rentas y Airbnb', svc: 'turn' },
  recurring: { path: '/recurring-cleaning/', en: 'Recurring cleaning', es: 'Limpieza regular', svc: 'std' },
  cost: { path: '/move-out-cleaning-cost/', en: 'Move-out cleaning cost', es: 'Cuánto cuesta una limpieza de mudanza', svc: 'move' },
} satisfies Record<string, { path: string; en: string; es: string; svc: Svc }>;
export type PageId = keyof typeof PAGES;
