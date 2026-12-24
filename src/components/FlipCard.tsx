'use client';

import {ArrowPathIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {useTranslations} from 'next-intl';
import {FC, memo, MouseEvent, PointerEvent, ReactNode, useCallback, useState} from 'react';

const faceClass =
  'relative col-start-1 row-start-1 flex min-w-0 flex-col overflow-hidden rounded-2xl shadow-md transition-shadow duration-300 backface-hidden group-hover:shadow-xl';

interface FlipCardProps {
  label: string;
  front: ReactNode;
  frontClassName: string;
  /** Gets whether the card is showing its back, to animate its content */
  back: (flipped: boolean) => ReactNode;
  backClassName: string;
  /** Color of the flip icon on the front. On the back it is always white */
  iconClassName?: string;
}

/**
 * Flips on hover (mouse) and on click, tap or keyboard. The outer element listens for the pointer and never moves;
 * only its child rotates. If the rotating element itself listened, it would leave the cursor halfway and flicker.
 */
const FlipCard: FC<FlipCardProps> = memo(
  ({label, front, frontClassName, back, backClassName, iconClassName = 'text-neutral-400'}) => {
    const t = useTranslations('skills');
    const [hovered, setHovered] = useState(false);
    const [pinned, setPinned] = useState(false);
    const flipped = hovered || pinned;

    const handleEnter = useCallback((event: PointerEvent) => {
      if (event.pointerType === 'mouse') setHovered(true);
    }, []);
    const handleLeave = useCallback(() => setHovered(false), []);
    // Clicks on the button bubble up to here too, so it works with the keyboard
    const handleClick = useCallback((event: MouseEvent) => {
      if ((event.target as HTMLElement).closest('a')) return;
      setPinned(current => !current);
    }, []);

    return (
      <div
        className="group relative grid cursor-pointer touch-manipulation perspective-distant"
        onClick={handleClick}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}>
        <div
          className={classNames(
            'grid transition-transform duration-700 ease-[cubic-bezier(0.34,1.3,0.64,1)] transform-3d motion-reduce:transition-none',
            {'rotate-y-180': flipped},
          )}>
          <div className={classNames(faceClass, frontClassName)}>
            {front}
            <FlipIcon className={iconClassName} flipped={flipped} />
          </div>
          <div className={classNames(faceClass, 'rotate-y-180', backClassName)}>
            {back(flipped)}
            <FlipIcon className="text-white/70" flipped={flipped} />
          </div>
        </div>
        {/* Only for the keyboard and screen readers. The icons are on the faces, so they turn with the card */}
        <button
          aria-label={t('flip', {name: label})}
          aria-pressed={pinned}
          className="absolute top-3 right-3 h-8 w-8 cursor-pointer rounded-full focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500"
          type="button"
        />
      </div>
    );
  },
);

FlipCard.displayName = 'FlipCard';
export default FlipCard;

/** Each face has one. Besides turning with the card, it spins */
const FlipIcon: FC<{className: string; flipped: boolean}> = memo(({className, flipped}) => (
  <ArrowPathIcon
    aria-hidden="true"
    className={classNames(
      'absolute top-5 right-5 h-4 w-4 transition-transform duration-700 motion-reduce:transition-none',
      className,
      {'rotate-180': flipped},
    )}
  />
));

FlipIcon.displayName = 'FlipIcon';
