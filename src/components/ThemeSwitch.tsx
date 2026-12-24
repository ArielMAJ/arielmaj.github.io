'use client';

import {MoonIcon, SunIcon} from '@heroicons/react/20/solid';
import {useTranslations} from 'next-intl';
import {useTheme} from 'next-themes';
import {FC, memo, PointerEvent, useCallback, useRef, useSyncExternalStore} from 'react';

/** How far the thumb goes, in pixels: the same as `translate-x-8` */
const travel = 32;
/** Moving less than this is a click */
const dragThreshold = 4;

const subscribe = () => () => {};

/**
 * The thumb is over the sun or the moon, whichever mode is on. It can be clicked or dragged.
 *
 * CSS places the thumb, as the server doesn't know the mode.
 */
const ThemeSwitch: FC = memo(() => {
  const t = useTranslations('nav');
  const {resolvedTheme, setTheme} = useTheme();
  const isMounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isDark = isMounted && resolvedTheme === 'dark';

  const thumbRef = useRef<HTMLSpanElement>(null);
  const dragRef = useRef<{startX: number; offset: number; moved: boolean} | null>(null);
  const skipClickRef = useRef(false);

  const moveTo = useCallback(
    (dark: boolean, from: number) => {
      const thumb = thumbRef.current;
      if (thumb) {
        thumb.style.translate = '';
        // An animation, as next-themes turns the transitions off while it changes the colors
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          thumb.animate([{translate: `${from}px`}, {translate: `${dark ? travel : 0}px`}], {
            duration: 200,
            easing: 'ease-out',
          });
        }
      }
      setTheme(dark ? 'dark' : 'light');
    },
    [setTheme],
  );

  const handleClick = useCallback(() => {
    if (skipClickRef.current) {
      skipClickRef.current = false;
      return;
    }
    moveTo(!isDark, isDark ? travel : 0);
  }, [isDark, moveTo]);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      skipClickRef.current = false;
      if (event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      dragRef.current = {startX: event.clientX, offset: isDark ? travel : 0, moved: false};
    },
    [isDark],
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      const drag = dragRef.current;
      if (!drag || !thumbRef.current) return;
      const distance = event.clientX - drag.startX;
      if (Math.abs(distance) >= dragThreshold) drag.moved = true;
      if (!drag.moved) return;
      drag.offset = Math.min(travel, Math.max(0, (isDark ? travel : 0) + distance));
      thumbRef.current.style.translate = `${drag.offset}px`;
    },
    [isDark],
  );

  const handlePointerUp = useCallback(() => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    // The browser sends a click after the drag
    skipClickRef.current = true;
    moveTo(drag.offset > travel / 2, drag.offset);
  }, [moveTo]);

  const handlePointerCancel = useCallback(() => {
    dragRef.current = null;
    if (thumbRef.current) thumbRef.current.style.translate = '';
  }, []);

  return (
    <button
      aria-checked={isDark}
      aria-label={t('theme')}
      className="relative h-8 w-16 shrink-0 cursor-pointer touch-pan-y rounded-full bg-heading/10 ring-1 ring-heading/20 select-none ring-inset hover:bg-heading/15 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500"
      onClick={handleClick}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      role="switch"
      type="button">
      <span
        className="absolute top-0.5 left-0.5 h-7 w-7 rounded-full bg-orange-500 shadow-md dark:translate-x-8"
        ref={thumbRef}
      />
      <SunIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-5 w-5 text-neutral-900 dark:text-muted"
      />
      <MoonIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 h-5 w-5 text-muted dark:text-neutral-900"
      />
    </button>
  );
});

ThemeSwitch.displayName = 'ThemeSwitch';
export default ThemeSwitch;
