// Drop photos into src/assets/photos/ and import them here.
// Before/after pairs: leave the array empty to show placeholder sliders.
// Captions: describe the job, never the city it was in.
//
// import kBefore from '../assets/photos/kitchen-before.jpg';
// import kAfter from '../assets/photos/kitchen-after.jpg';

export const BEFORE_AFTER: { before?: ImageMetadata; after?: ImageMetadata; caption: string }[] = [
  // { before: kBefore, after: kAfter, caption: 'Kitchen deep clean' },
];

export const PLACEHOLDER_PAIRS = ['Kitchen deep clean', 'Bathroom reset', 'Move-out clean'];

// Optional photos for the hero and service rows. Leave undefined to show the brand art panel.
export const HERO_PHOTO: ImageMetadata | undefined = undefined;
export const HOMES_PHOTO: ImageMetadata | undefined = undefined;
export const RENTALS_PHOTO: ImageMetadata | undefined = undefined;
