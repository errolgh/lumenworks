import type { Svc } from './pricing';
// Single source for contact info and prices shown on the site.
// PRICES: these must match the pricing calculator, the Tally quote form and the
// lead auto-quote script (Prices tab). Change all of them together.

export const SITE = {
  name: 'LumenWorks Cleaning', // same as on Facebook, Nextdoor and Instagram
  url: 'https://getlumenworks.com',
  phone: '(919) 201-6167',
  phoneHref: 'tel:+19192016167',
  smsHref: 'sms:+19192016167',
  email: 'getlumenworks@gmail.com',
  quoteUrl: 'https://tally.so/r/7X2BaR',
  facebook: 'https://www.facebook.com/profile.php?id=61597212695873',
  nextdoor: 'https://nextdoor.com/page/lumenworks-durham-nc/',
  instagram: 'https://www.instagram.com/lumenworkscleaning',
  areas: ['Durham', 'Chapel Hill', 'Research Triangle Park', 'Morrisville', 'Cary'],
  // When customers can reach us (same as the Google listing), not when cleaners are free.
  hours: 'Open every day, 8 AM to 8 PM',
  hoursEs: 'Abierto todos los días, de 8 a. m. a 8 p. m',
  // IRS 1099-NEC reporting amount for 2027 (Rev. Proc. 2026-35). Changes every year.
  taxFormAmount: '$2,100',
  // Meta Pixel ID from Events Manager (a number). Empty = no Pixel on the site.
  metaPixelId: '1686216886296345',
};

export const PROMO = {
  amount: 50,
  minimum: 200,
  endsLabel: 'January 31',
  endsLabelEs: '31 de enero',
  ends: '2027-01-31', // promo banner hides itself after this date (at build time)
};

export const SERVICES: { id: string; name: string; blurb: string; svc: Svc; includes: string[] }[] = [
  {
    id: 'deep',
    name: 'Deep clean',
    blurb: 'Top to bottom, the first time we visit or any time the house needs a reset. Baseboards are hand-wiped, buildup is scrubbed, and every room gets the full checklist.',
    svc: 'deep',
    includes: ['Kitchen and bathrooms scrubbed and degreased', 'Baseboards, doors and switch plates hand-wiped', 'Dusting high and low, vents and fixtures', 'Floors vacuumed and mopped'],
  },
  {
    id: 'move',
    name: 'Move-in and move-out',
    blurb: 'An empty home cleaned for the walkthrough, the new keys, or the security deposit check. Inside the fridge, oven and cabinets is included.',
    svc: 'move',
    includes: ['Everything in a deep clean', 'Inside fridge, oven and cabinets', 'Closets, shelves and drawers', 'Before and after photos for your records'],
  },
  {
    id: 'turn',
    name: 'Rental and Airbnb turnovers',
    blurb: 'For landlords, property managers and short-term rental hosts. Same move-out scope, priced for repeat clients, with photos and damage notes after every turn.',
    svc: 'turn',
    includes: ['Move-out scope at a repeat-client rate', 'Photo report and damage notes', 'Invoiced after each turnover', 'Scheduled around your check-outs'],
  },
  {
    id: 'recurring',
    name: 'Regular cleaning',
    blurb: 'Weekly, every two weeks or monthly. Your first visit is a full-price clean so we start from a clean slate, then every repeat visit is discounted.',
    svc: 'std',
    includes: ['Kitchen, bathrooms, bedrooms and living areas', 'Same checklist every visit', 'Up to 15% off repeat visits', 'Skip or reschedule with 24 hours notice'],
  },
];

export const EXTRAS = [
  { name: 'Inside fridge', es: 'Interior del refrigerador', price: '$35', note: 'Included in move-outs and turnovers' },
  { name: 'Inside oven', es: 'Interior del horno', price: '$40', note: 'Included in move-outs and turnovers' },
  { name: 'Inside kitchen cabinets', es: 'Interior de los gabinetes de cocina', price: '$50', note: 'Included in move-outs and turnovers' },
  { name: 'Baseboards, hand-wiped', es: 'Zócalos limpiados a mano', price: '$40', note: 'Included in deep cleans, move-outs and turnovers' },
  { name: 'Garage sweep', es: 'Barrido del garaje', price: '$40' },
  { name: 'Patio or balcony', es: 'Patio o balcón', price: '$25' },
  { name: 'Interior windows', es: 'Ventanas por dentro', price: '$8 each' },
  { name: 'Blinds, detailed', es: 'Persianas a detalle', price: '$8 per set' },
  { name: 'Wall spot-washing', es: 'Manchas en las paredes', price: '$15 per room' },
];

export const FEES = {
  areaFee: 20, // Chapel Hill, Morrisville, Cary
  rushFee: 35, // under 48 hours notice
  reservationFee: 50, // applied toward the cleaning
  minimum: 150,
};
