'use client';

import classNames from 'classnames';
import {useTranslations} from 'next-intl';
import {FC, memo, useCallback, useEffect, useState} from 'react';

import {NavSectionId, navSections, SectionId} from '../../data/content';
import {useCurrentSection} from '../../hooks/useCurrentSection';
import {useSmoothScroll} from '../../hooks/useSmoothScroll';
import Preferences from '../Preferences';

const Header: FC = memo(() => {
  const currentSection = useCurrentSection(navSections);
  useSmoothScroll();

  return (
    <>
      <MobileNav currentSection={currentSection} />
      <DesktopNav currentSection={currentSection} />
    </>
  );
});

const DesktopNav: FC<{currentSection: SectionId | null}> = memo(({currentSection}) => {
  const baseClass =
    '-m-1.5 p-1.5 rounded-md font-bold first-letter:uppercase hover:transition-colors hover:duration-300 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500 sm:hover:text-accent';
  const activeClass = classNames(baseClass, 'text-accent');
  const inactiveClass = classNames(baseClass, 'text-heading');
  return (
    <header className="charcoal fixed top-0 z-50 hidden w-full items-center justify-between border-b border-white/10 bg-card/90 px-4 py-2 backdrop-blur-md md:flex lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <nav className="flex gap-x-6 lg:col-start-2 lg:gap-x-8">
        {navSections.map(section => (
          <NavItem
            activeClass={activeClass}
            current={section === currentSection}
            inactiveClass={inactiveClass}
            key={section}
            section={section}
          />
        ))}
      </nav>
      <div className="lg:justify-self-end">
        <Preferences />
      </div>
    </header>
  );
});

const barClass = 'absolute left-0 h-0.5 w-6 rounded-full bg-white transition duration-200 ease-out';

/**
 * The menu stays in the page and only fades and scales, so opening it takes a single repaint, and it can be closed
 * again halfway.
 */
const MobileNav: FC<{currentSection: SectionId | null}> = memo(({currentSection}) => {
  const t = useTranslations('nav');
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleToggle = useCallback(() => setIsOpen(open => !open), []);
  const handleClose = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      // Handled already when it closed the language menu
      if (event.key === 'Escape' && !event.defaultPrevented) setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const baseClass =
    'block rounded-xl px-4 py-3 text-lg first-letter:uppercase focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500 active:bg-heading/10';
  const activeClass = classNames(baseClass, 'bg-orange-500/15 font-bold text-accent');
  const inactiveClass = classNames(baseClass, 'font-medium text-heading');
  return (
    <div className="md:hidden">
      <div
        aria-hidden="true"
        className={classNames(
          'fixed inset-0 z-40 bg-black/50 transition-opacity duration-200',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={handleClose}
      />
      <button
        aria-controls="mobile-nav"
        aria-expanded={isOpen}
        aria-label={isOpen ? t('closeMenu') : t('openMenu')}
        className="fixed top-3 right-3 z-50 flex h-12 w-12 touch-manipulation items-center justify-center rounded-xl bg-orange-500 shadow-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white active:bg-orange-600"
        onClick={handleToggle}
        type="button">
        <span aria-hidden="true" className="relative block h-5 w-6">
          <span className={classNames(barClass, isOpen ? 'top-[9px] rotate-45' : 'top-0.5')} />
          <span className={classNames(barClass, 'top-[9px]', isOpen ? 'scale-x-0 opacity-0' : '')} />
          <span className={classNames(barClass, isOpen ? 'top-[9px] -rotate-45' : 'top-4')} />
        </span>
      </button>
      <div
        className={classNames(
          'charcoal fixed top-[4.25rem] right-3 z-50 flex w-60 origin-top-right flex-col gap-y-1 rounded-2xl bg-card p-2 shadow-2xl ring-1 ring-line transition duration-200 ease-out will-change-transform motion-reduce:transition-none',
          isOpen ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0',
        )}
        id="mobile-nav"
        inert={!isOpen}>
        <nav className="flex flex-col gap-y-1" onClick={handleClose}>
          {navSections.map(section => (
            <NavItem
              activeClass={activeClass}
              current={section === currentSection}
              inactiveClass={inactiveClass}
              key={section}
              section={section}
            />
          ))}
        </nav>
        <div className="flex justify-center border-t border-line pt-2">
          <Preferences />
        </div>
      </div>
    </div>
  );
});

const NavItem: FC<{
  section: NavSectionId;
  current: boolean;
  activeClass: string;
  inactiveClass: string;
}> = memo(({section, current, inactiveClass, activeClass}) => {
  const t = useTranslations('nav');
  return (
    <a
      aria-current={current ? 'location' : undefined}
      className={classNames(current ? activeClass : inactiveClass)}
      href={`#${section}`}
      key={section}>
      {t(section)}
    </a>
  );
});

Header.displayName = 'Header';
export default Header;
