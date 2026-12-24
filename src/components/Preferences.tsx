'use client';

import {MoonIcon, SunIcon} from '@heroicons/react/24/outline';
import {useLocale, useTranslations} from 'next-intl';
import {useTheme} from 'next-themes';
import {ChangeEvent, FC, memo, useCallback, useTransition} from 'react';

import {navSections} from '../data/content';
import {useCurrentSection} from '../hooks/useCurrentSection';
import {usePathname, useRouter} from '../i18n/navigation';
import {Locale, localeNames, routing} from '../i18n/routing';

const controlClass =
  'h-10 cursor-pointer rounded-lg border-0 bg-transparent text-sm font-medium text-heading hover:bg-heading/10 focus:ring-0 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500';

const LanguageSelect: FC = memo(() => {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const currentSection = useCurrentSection(navSections);
  const [isPending, startTransition] = useTransition();

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      const next = event.target.value as Locale;
      // The texts have other lengths, so it goes to the same section instead of the same height
      const hash = currentSection ? `#${currentSection}` : '';
      startTransition(() => router.replace(`${pathname}${hash}`, {locale: next}));
    },
    [currentSection, pathname, router],
  );

  return (
    <select
      aria-label={t('language')}
      className={`${controlClass} pr-8 pl-3 disabled:opacity-50`}
      disabled={isPending}
      onChange={handleChange}
      value={locale}>
      {routing.locales.map(option => (
        <option className="bg-card text-heading" key={option} lang={option} value={option}>
          {localeNames[option]}
        </option>
      ))}
    </select>
  );
});

LanguageSelect.displayName = 'LanguageSelect';

const ThemeToggle: FC = memo(() => {
  const t = useTranslations('nav');
  const {resolvedTheme, setTheme} = useTheme();
  const handleClick = useCallback(
    () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
    [resolvedTheme, setTheme],
  );

  return (
    <button aria-label={t('theme')} className={`${controlClass} w-10 px-2.5`} onClick={handleClick} type="button">
      {/* CSS picks the icon, as the server doesn't know the mode */}
      <SunIcon aria-hidden="true" className="hidden h-5 w-5 dark:block" />
      <MoonIcon aria-hidden="true" className="h-5 w-5 dark:hidden" />
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

/** The language and the light or dark mode */
const Preferences: FC = memo(() => (
  <div className="flex items-center gap-x-1">
    <LanguageSelect />
    <ThemeToggle />
  </div>
));

Preferences.displayName = 'Preferences';
export default Preferences;
