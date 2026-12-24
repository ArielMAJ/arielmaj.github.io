import classNames from 'classnames';
import Link from 'next/link';
import {FC, memo, useCallback, useEffect, useMemo, useState} from 'react';

import {SectionId} from '../../data/data';
import {useNavObserver} from '../../hooks/useNavObserver';

export const headerID = 'headerNav';

const Header: FC = memo(() => {
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null);
  const navSections = useMemo(
    () => [SectionId.About, SectionId.Resume, SectionId.Portfolio, SectionId.Publications, SectionId.Contact],
    [],
  );

  const intersectionHandler = useCallback((section: SectionId | null) => {
    if (section) setCurrentSection(section);
  }, []);

  useNavObserver(navSections.map(section => `#${section}`).join(','), intersectionHandler);

  return (
    <>
      <MobileNav currentSection={currentSection} navSections={navSections} />
      <DesktopNav currentSection={currentSection} navSections={navSections} />
    </>
  );
});

const DesktopNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const baseClass =
      '-m-1.5 p-1.5 rounded-md font-bold first-letter:uppercase hover:transition-colors hover:duration-300 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500 sm:hover:text-orange-500 text-neutral-100';
    const activeClass = classNames(baseClass, 'text-orange-500');
    const inactiveClass = classNames(baseClass, 'text-neutral-100');
    return (
      <header className="fixed top-0 z-50 hidden w-full bg-neutral-900/50 p-4 backdrop-blur-sm sm:block" id={headerID}>
        <nav className="flex justify-center gap-x-8">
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
      </header>
    );
  },
);

const barClass = 'absolute left-0 h-0.5 w-6 rounded-full bg-white transition duration-200 ease-out';

/**
 * The menu stays in the page and only fades and scales, so opening it takes a single repaint, and it can be closed
 * again halfway.
 */
const MobileNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleToggle = useCallback(() => setIsOpen(open => !open), []);
    const handleClose = useCallback(() => setIsOpen(false), []);

    useEffect(() => {
      if (!isOpen) return;
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setIsOpen(false);
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const baseClass =
      'block rounded-xl px-4 py-3 text-lg first-letter:uppercase focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500 active:bg-white/10';
    const activeClass = classNames(baseClass, 'bg-orange-500/15 font-bold text-orange-400');
    const inactiveClass = classNames(baseClass, 'font-medium text-neutral-100');
    return (
      <div className="sm:hidden">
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
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className="fixed top-3 right-3 z-50 flex h-12 w-12 touch-manipulation items-center justify-center rounded-xl bg-orange-500 shadow-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white active:bg-orange-600"
          onClick={handleToggle}
          type="button">
          <span aria-hidden="true" className="relative block h-5 w-6">
            <span className={classNames(barClass, isOpen ? 'top-[9px] rotate-45' : 'top-0.5')} />
            <span className={classNames(barClass, 'top-[9px]', isOpen ? 'scale-x-0 opacity-0' : '')} />
            <span className={classNames(barClass, isOpen ? 'top-[9px] -rotate-45' : 'top-4')} />
          </span>
        </button>
        <nav
          className={classNames(
            'fixed top-[4.25rem] right-3 z-50 flex w-60 origin-top-right flex-col gap-y-1 rounded-2xl bg-neutral-900 p-2 shadow-2xl ring-1 ring-white/10 transition duration-200 ease-out will-change-transform motion-reduce:transition-none',
            isOpen ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0',
          )}
          id="mobile-nav"
          inert={!isOpen}
          onClick={handleClose}>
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
      </div>
    );
  },
);

const NavItem: FC<{
  section: string;
  current: boolean;
  activeClass: string;
  inactiveClass: string;
}> = memo(({section, current, inactiveClass, activeClass}) => {
  return (
    <Link className={classNames(current ? activeClass : inactiveClass)} href={`/#${section}`} key={section}>
      {section}
    </Link>
  );
});

Header.displayName = 'Header';
export default Header;
