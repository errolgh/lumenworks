// Photos. Files live in src/assets/photos/ (EXIF stripped, max 1600px).
// Captions describe the job, never the city it was in.
import b13 from '../assets/photos/pair13_before.jpg';
import a13 from '../assets/photos/pair13_after.jpg';
import b15 from '../assets/photos/pair15_before.jpg';
import a15 from '../assets/photos/pair15_after.jpg';
import b16 from '../assets/photos/pair16_before.jpg';
import a16 from '../assets/photos/pair16_after.jpg';
import b30 from '../assets/photos/pair30_before.jpg';
import a30 from '../assets/photos/pair30_after.jpg';

// Before/after sliders. The Recent work section only shows when this has entries.
export const BEFORE_AFTER: { before?: ImageMetadata; after?: ImageMetadata; caption: string; captionEs: string }[] = [
  { before: b15, after: a15, caption: 'Kitchen and living area, move-out clean', captionEs: 'Cocina y sala, limpieza de mudanza' },
  { before: b16, after: a16, caption: 'Hallway and hardwood floors', captionEs: 'Pasillo y pisos de madera' },
  { before: b30, after: a30, caption: 'Bedroom, carpet and baseboards', captionEs: 'Recámara, alfombra y zócalos' },
  { before: b13, after: a13, caption: 'Sunroom reset', captionEs: 'Limpieza a fondo del solárium' },
];

// Optional photos for the hero and service rows. Undefined shows the green brand panel.
export const HERO_PHOTO: ImageMetadata | undefined = a15;
export const HOMES_PHOTO: ImageMetadata | undefined = a16;
export const RENTALS_PHOTO: ImageMetadata | undefined = a30;
