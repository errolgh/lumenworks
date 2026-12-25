import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://getlumenworks.com',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/thanks/'), i18n: { defaultLocale: 'en', locales: { en: 'en-US', es: 'es-US' } } })],
});
