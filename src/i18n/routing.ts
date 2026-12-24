import {defineRouting} from 'next-intl/routing';

/**
 * To add a language: add it here, its texts to `src/messages` and its flag to `LanguageMenu`. The build fails while
 * something is missing.
 */
export const routing = defineRouting({
  locales: ['en', 'pt-BR', 'es'],
  defaultLocale: 'en',
  // English stays at the root, so the links that already exist keep working
  localePrefix: {mode: 'as-needed', prefixes: {'pt-BR': '/pt'}},
  // Remembers the language for a year instead of until the browser closes
  localeCookie: {maxAge: 60 * 60 * 24 * 365},
});

export type Locale = (typeof routing.locales)[number];

/** Each language in its own language, as whoever looks for it may not read the current one */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  'pt-BR': 'Português',
  es: 'Español',
};
