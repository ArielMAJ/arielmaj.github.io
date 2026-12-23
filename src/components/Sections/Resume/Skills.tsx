import {ArrowPathIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, memo, PointerEvent, useCallback, useState} from 'react';

import {SkillGroup as SkillGroupType} from '../../../data/dataDef';

const PREVIEW_SIZE = 3;

const faceClass =
  'col-start-1 row-start-1 flex flex-col rounded-2xl p-5 shadow-md [backface-visibility:hidden] transition-shadow duration-300 group-hover:shadow-xl';

/**
 * Flips on hover (mouse) and on click, tap or keyboard. The outer element listens for the pointer and never moves;
 * only its child rotates. If the rotating element itself listened, it would leave the cursor halfway and flicker.
 */
export const SkillGroup: FC<{skillGroup: SkillGroupType}> = memo(({skillGroup: {name, skills, Icon}}) => {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const flipped = hovered || pinned;
  const remaining = skills.length - PREVIEW_SIZE;

  const handleEnter = useCallback((event: PointerEvent) => {
    if (event.pointerType === 'mouse') setHovered(true);
  }, []);
  const handleLeave = useCallback(() => setHovered(false), []);
  const handleClick = useCallback(() => setPinned(current => !current), []);

  return (
    <div className="group relative grid [perspective:1200px]" onPointerEnter={handleEnter} onPointerLeave={handleLeave}>
      <div
        className={classNames(
          'grid transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-reduce:transition-none',
          {'[transform:rotateY(180deg)]': flipped},
        )}>
        <div className={classNames(faceClass, 'bg-gradient-to-br from-neutral-800 to-neutral-900 text-white')}>
          <div className="flex items-start justify-between">
            <span className="bg-orange-500/15 rounded-xl p-2.5 text-orange-400 ring-1 ring-orange-400/30">
              <Icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <ArrowPathIcon aria-hidden="true" className="h-4 w-4 text-neutral-400" />
          </div>
          <h3 className="mt-auto pt-6 text-lg font-bold">{name}</h3>
          <p aria-hidden="true" className="pt-1 text-sm text-neutral-300">
            {skills
              .slice(0, PREVIEW_SIZE)
              .map(skill => skill.name)
              .join(', ')}
            {remaining > 0 && <span className="whitespace-nowrap text-orange-400"> +{remaining} more</span>}
          </p>
        </div>
        <div
          className={classNames(
            faceClass,
            'justify-center gap-y-3 border-2 border-orange-400 bg-white [transform:rotateY(180deg)]',
          )}>
          <p aria-hidden="true" className="text-sm font-bold text-neutral-800">
            {name}
          </p>
          <ul className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <li
                className="rounded-full bg-orange-50 px-3 py-1 text-sm text-neutral-800 ring-1 ring-orange-200"
                key={skill.name}>
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        aria-label={`Flip ${name} card`}
        aria-pressed={pinned}
        className="absolute inset-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
        onClick={handleClick}
        type="button"
      />
    </div>
  );
});

SkillGroup.displayName = 'SkillGroup';
