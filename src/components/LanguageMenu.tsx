'use client';

import {Listbox, ListboxButton, ListboxOption, ListboxOptions} from '@headlessui/react';
import {CheckIcon, ChevronDownIcon} from '@heroicons/react/20/solid';
import {BR, ES, FlagComponent, US} from 'country-flag-icons/react/3x2';
import {useLocale, useTranslations} from 'next-intl';
import {FC, KeyboardEvent, memo, useCallback, useTransition} from 'react';

import {navSections} from '../data/content';
import {useCurrentSection} from '../hooks/useCurrentSection';
import {usePathname, useRouter} from '../i18n/navigation';
import {Locale, localeNames, routing} from '../i18n/routing';

/** Pictures instead of flag emojis, as Windows shows those as letters */
const flags: Record<Locale, FlagComponent> = {en: US, 'pt-BR': BR, es: ES};

const Flag: FC<{locale: Locale}> = memo(({locale}) => {
  const Icon = flags[locale];
  return (
    <span className="block h-4 w-6 shrink-0 overflow-hidden rounded-[3px] shadow-sm ring-1 ring-black/15 dark:ring-white/20">
      <Icon aria-hidden="true" className="block h-full w-full" />
    </span>
  );
});

Flag.displayName = 'Flag';

const LanguageMenu: FC = memo(() => {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const currentSection = useCurrentSection(navSections);
  const [isPending, startTransition] = useTransition();

  const handleChange = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      // The texts have other lengths, so it goes to the same section instead of the same height
      const hash = currentSection ? `#${currentSection}` : '';
      startTransition(() => router.replace(`${pathname}${hash}`, {locale: next}));
    },
    [currentSection, locale, pathname, router],
  );

  // Headless UI opens it with the space bar and the arrows, but not with Enter
  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    event.currentTarget.dispatchEvent(new window.KeyboardEvent('keydown', {key: 'ArrowDown', bubbles: true}));
  }, []);

  return (
    // On phones the list is as wide as the menu that it is in
    <Listbox as="div" className="md:relative" disabled={isPending} onChange={handleChange} value={locale}>
      <ListboxButton
        aria-label={`${t('language')}: ${localeNames[locale]}`}
        className="group flex h-10 cursor-pointer items-center gap-x-2 rounded-lg bg-transparent px-2.5 text-sm font-medium text-heading hover:bg-heading/10 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500 data-disabled:opacity-50 data-open:bg-heading/10"
        onKeyDown={handleKeyDown}>
        <Flag locale={locale} />
        {localeNames[locale]}
        <ChevronDownIcon
          aria-hidden="true"
          className="h-5 w-5 text-muted transition-transform duration-200 group-data-open:rotate-180 motion-reduce:transition-none"
        />
      </ListboxButton>
      <ListboxOptions
        className="absolute inset-x-0 top-full z-10 mt-2 flex origin-top-right flex-col gap-y-0.5 rounded-xl bg-card p-1.5 shadow-xl ring-1 ring-line transition duration-150 ease-out focus:outline-hidden data-closed:scale-95 data-closed:opacity-0 motion-reduce:transition-none md:left-auto md:w-48"
        modal={false}
        transition>
        {routing.locales.map(option => (
          <ListboxOption
            className="group flex cursor-pointer items-center gap-x-3 rounded-lg px-3 py-2.5 text-sm font-medium text-heading select-none data-focus:bg-heading/10 data-selected:font-bold data-selected:text-accent"
            key={option}
            lang={option}
            value={option}>
            <Flag locale={option} />
            {localeNames[option]}
            <CheckIcon aria-hidden="true" className="invisible ml-auto h-5 w-5 group-data-selected:visible" />
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  );
});

LanguageMenu.displayName = 'LanguageMenu';
export default LanguageMenu;
