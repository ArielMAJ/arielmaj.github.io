'use client';

import {MoonIcon, SunIcon} from '@heroicons/react/24/outline';
import {useTranslations} from 'next-intl';
import {useTheme} from 'next-themes';
import {FC, memo, useCallback} from 'react';

import {controlClass} from './controls';
import LanguageMenu from './LanguageMenu';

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
    <LanguageMenu />
    <ThemeToggle />
  </div>
));

Preferences.displayName = 'Preferences';
export default Preferences;
