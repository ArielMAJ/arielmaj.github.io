'use client';

import {ArrowPathIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {useTranslations} from 'next-intl';
import {FC, memo, MouseEvent, PointerEvent, ReactNode, useCallback, useRef, useState} from 'react';

const faceClass =
  'relative col-start-1 row-start-1 flex min-w-0 flex-col overflow-hidden rounded-2xl shadow-md transition-shadow duration-300 backface-hidden group-hover:shadow-xl [&_:is(p,h3,li)]:cursor-text';

/** A click this soon after the card turned by itself was meant to turn it, so it doesn't turn it back */
const HOVER_CLICK_MS = 600;

interface FlipCardProps {
  label: string;
  front: ReactNode;
  frontClassName: string;
  /** Gets whether the card is showing its back, to animate its content */
  back: (flipped: boolean) => ReactNode;
  backClassName: string;
  /** Color of the flip button on the front. On the back it is always white */
  iconClassName?: string;
}

const hasSelection = () => !!window.getSelection()?.toString();

/**
 * Flips on hover (mouse) until the person clicks, taps or uses the keyboard. From then on, it stays on the side that they
 * chose. Selecting text never flips it. The outer element listens for the pointer and never moves; only its child
 * rotates. If the rotating element itself listened, it would leave the cursor halfway and flicker.
 */
const FlipCard: FC<FlipCardProps> = memo(
  ({label, front, frontClassName, back, backClassName, iconClassName = 'text-neutral-400'}) => {
    const t = useTranslations('skills');
    const [flipped, setFlipped] = useState(false);
    const chosen = useRef(false);
    const hoveredAt = useRef(0);
    const hadSelection = useRef(false);

    const handleEnter = useCallback((event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.buttons || chosen.current || hasSelection()) return;
      hoveredAt.current = event.timeStamp;
      setFlipped(true);
    }, []);
    const handleLeave = useCallback((event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.buttons || chosen.current || hasSelection()) return;
      setFlipped(false);
    }, []);
    const handleDown = useCallback(() => {
      hadSelection.current = hasSelection();
    }, []);
    // Clicks on the button bubble up to here too, so it works with the keyboard
    const handleClick = useCallback((event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('a')) return;
      // It was to select text, or to clear what was selected
      if (!target.closest('button') && (hadSelection.current || hasSelection())) return;
      const justHovered = !chosen.current && event.timeStamp - hoveredAt.current < HOVER_CLICK_MS;
      chosen.current = true;
      if (!justHovered || !event.detail) setFlipped(current => !current);
    }, []);

    return (
      <div
        className="group relative grid cursor-pointer touch-manipulation perspective-distant"
        onClick={handleClick}
        onPointerDown={handleDown}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}>
        <div
          className={classNames(
            'grid transition-transform duration-700 ease-[cubic-bezier(0.34,1.3,0.64,1)] transform-3d motion-reduce:transition-none',
            {'rotate-y-180': flipped},
          )}>
          {/* What is on the hidden side can't be selected, or it would be copied together */}
          <div className={classNames(faceClass, frontClassName, {'select-none': flipped})}>
            {front}
            <FlipIcon className={iconClassName} flipped={flipped} />
          </div>
          <div className={classNames(faceClass, 'rotate-y-180', backClassName, {'select-none': !flipped})}>
            {back(flipped)}
            <FlipIcon className="text-white/80" flipped={flipped} />
          </div>
        </div>
        {/* It is over the icons, which are on the faces to turn with the card */}
        <button
          aria-label={t('flip', {name: label})}
          aria-pressed={flipped}
          className="absolute top-2 right-2 h-11 w-11 cursor-pointer rounded-full focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500"
          title={t('flipHint')}
          type="button"
        />
      </div>
    );
  },
);

FlipCard.displayName = 'FlipCard';
export default FlipCard;

/** Each face has one, in the same place, to flip back and forth without moving. Besides turning with the card, it spins */
const FlipIcon: FC<{className: string; flipped: boolean}> = memo(({className, flipped}) => (
  <ArrowPathIcon
    aria-hidden="true"
    className={classNames(
      'absolute top-5 right-5 h-5 w-5 transition-transform duration-700 group-has-[button:hover]:scale-125 motion-reduce:transition-none',
      className,
      {'rotate-180': flipped},
    )}
  />
));

FlipIcon.displayName = 'FlipIcon';
