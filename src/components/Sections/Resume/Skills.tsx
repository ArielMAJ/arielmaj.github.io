import {ArrowPathIcon, CheckBadgeIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, memo, PointerEvent, useCallback, useState} from 'react';

import {SkillAccent, SkillGroup as SkillGroupType} from '../../../data/dataDef';

const PREVIEW_SIZE = 3;

const faceClass =
  'relative col-start-1 row-start-1 flex flex-col overflow-hidden rounded-2xl p-5 text-white shadow-md [backface-visibility:hidden] transition-shadow duration-300 group-hover:shadow-xl';

const accents: Record<SkillAccent, {back: string; glow: string; icon: string; text: string}> = {
  emerald: {
    back: 'from-emerald-700 via-emerald-800 to-teal-950',
    glow: 'bg-emerald-500/25',
    icon: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/40',
    text: 'text-emerald-300',
  },
  orange: {
    back: 'from-orange-700 via-orange-800 to-rose-950',
    glow: 'bg-orange-500/25',
    icon: 'bg-orange-500/15 text-orange-300 ring-orange-400/40',
    text: 'text-orange-300',
  },
  sky: {
    back: 'from-sky-700 via-sky-800 to-indigo-950',
    glow: 'bg-sky-500/25',
    icon: 'bg-sky-500/15 text-sky-300 ring-sky-400/40',
    text: 'text-sky-300',
  },
  violet: {
    back: 'from-violet-700 via-violet-800 to-purple-950',
    glow: 'bg-violet-500/25',
    icon: 'bg-violet-500/15 text-violet-300 ring-violet-400/40',
    text: 'text-violet-300',
  },
};

/**
 * Flips on hover (mouse) and on click, tap or keyboard. The outer element listens for the pointer and never moves;
 * only its child rotates. If the rotating element itself listened, it would leave the cursor halfway and flicker.
 */
export const SkillGroup: FC<{skillGroup: SkillGroupType}> = memo(
  ({skillGroup: {name, skills, highlight, accent, Icon}}) => {
    const [hovered, setHovered] = useState(false);
    const [pinned, setPinned] = useState(false);
    const flipped = hovered || pinned;
    const remaining = skills.length - PREVIEW_SIZE;
    const colors = accents[accent];

    const handleEnter = useCallback((event: PointerEvent) => {
      if (event.pointerType === 'mouse') setHovered(true);
    }, []);
    const handleLeave = useCallback(() => setHovered(false), []);
    const handleClick = useCallback(() => setPinned(current => !current), []);

    return (
      <div
        className="group relative grid [perspective:1200px]"
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}>
        <div
          className={classNames(
            'grid transition-transform duration-700 ease-[cubic-bezier(0.34,1.3,0.64,1)] [transform-style:preserve-3d] motion-reduce:transition-none',
            {'[transform:rotateY(180deg)]': flipped},
          )}>
          <div className={classNames(faceClass, 'bg-gradient-to-br from-neutral-800 to-neutral-950')}>
            <span
              aria-hidden="true"
              className={classNames('absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl', colors.glow)}
            />
            <div className="relative flex items-start justify-between">
              <span className={classNames('rounded-xl p-2.5 ring-1', colors.icon)}>
                <Icon aria-hidden="true" className="h-7 w-7" />
              </span>
              <ArrowPathIcon aria-hidden="true" className="h-4 w-4 text-neutral-400" />
            </div>
            <h3 className="relative mt-auto pt-6 text-xl font-bold">{name}</h3>
            <p aria-hidden="true" className="relative pt-1 text-sm text-neutral-300">
              {skills
                .slice(0, PREVIEW_SIZE)
                .map(skill => skill.name)
                .join(', ')}
              {remaining > 0 && (
                <span className={classNames('whitespace-nowrap font-medium', colors.text)}> +{remaining} more</span>
              )}
            </p>
          </div>
          <div className={classNames(faceClass, 'bg-gradient-to-br [transform:rotateY(180deg)]', colors.back)}>
            <Icon
              aria-hidden="true"
              className={classNames(
                'absolute -bottom-8 -right-8 h-44 w-44 text-white/10 transition-transform duration-1000 ease-out motion-reduce:transition-none',
                flipped ? 'rotate-0 scale-100' : 'rotate-45 scale-50',
              )}
            />
            <p aria-hidden="true" className="relative flex items-center gap-x-2 font-bold">
              <Icon className="h-5 w-5" />
              {name}
            </p>
            <ul className="relative flex flex-wrap gap-2 py-4">
              {skills.map((skill, index) => (
                <li
                  className={classNames(
                    'rounded-lg bg-white/10 px-2.5 py-1 text-sm font-medium ring-1 ring-white/25 transition duration-300 motion-reduce:transition-none',
                    flipped ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                  )}
                  key={skill.name}
                  style={{transitionDelay: flipped ? `${250 + index * 45}ms` : '300ms'}}>
                  {skill.name}
                </li>
              ))}
            </ul>
            <p className="relative mt-auto flex items-start gap-x-2 border-t border-white/20 pt-3 text-sm leading-snug text-white/90">
              <CheckBadgeIcon aria-hidden="true" className="h-5 w-5 shrink-0" />
              {highlight}
            </p>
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
  },
);

SkillGroup.displayName = 'SkillGroup';
