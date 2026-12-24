'use client';

import {CheckBadgeIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {skillGroups} from '../../../data/content';
import type {SkillGroup} from '../../../data/types';
import {accents} from '../../accents';
import FlipCard from '../../FlipCard';

const PREVIEW_SIZE = 3;

const SkillCard: FC<{skillGroup: SkillGroup}> = memo(({skillGroup: {id, skills, accent, Icon}}) => {
  const t = useTranslations('skills');
  const name = t(`groups.${id}.name`);
  const names = skills.map(skill => (typeof skill === 'string' ? skill : t(`terms.${skill.term}`)));
  const remaining = skills.length - PREVIEW_SIZE;
  const colors = accents[accent];

  return (
    <FlipCard
      back={flipped => (
        <>
          <Icon
            aria-hidden="true"
            className={classNames(
              'absolute -right-8 -bottom-8 h-44 w-44 text-white/10 transition-transform duration-1000 ease-out motion-reduce:transition-none',
              flipped ? 'scale-100 rotate-0' : 'scale-50 rotate-45',
            )}
          />
          <p aria-hidden="true" className="relative flex items-center gap-x-2 font-bold">
            <Icon className="h-5 w-5" />
            {name}
          </p>
          <ul className="relative flex flex-wrap gap-2 py-4">
            {names.map((skill, index) => (
              <li
                className={classNames(
                  'rounded-lg bg-white/10 px-2.5 py-1 text-sm font-medium ring-1 ring-white/25 transition duration-300 motion-reduce:transition-none',
                  flipped ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                )}
                key={skill}
                style={{transitionDelay: flipped ? `${250 + index * 45}ms` : '300ms'}}>
                {skill}
              </li>
            ))}
          </ul>
          <p className="relative mt-auto flex items-start gap-x-2 border-t border-white/20 pt-3 text-sm leading-snug text-white/90">
            <CheckBadgeIcon aria-hidden="true" className="h-5 w-5 shrink-0" />
            {t(`groups.${id}.highlight`)}
          </p>
        </>
      )}
      backClassName={classNames('bg-linear-to-br p-5 text-white', colors.back)}
      front={
        <>
          <span
            aria-hidden="true"
            className={classNames(
              'absolute -top-44 -right-44 h-[26rem] w-[26rem] bg-radial to-transparent to-70%',
              colors.glow,
            )}
          />
          <span className={classNames('relative w-max rounded-xl p-2.5 ring-1', colors.icon)}>
            <Icon aria-hidden="true" className="h-7 w-7" />
          </span>
          <h3 className="relative mt-auto pt-6 text-xl font-bold">{name}</h3>
          <p aria-hidden="true" className="relative pt-1 text-sm text-neutral-300">
            {names.slice(0, PREVIEW_SIZE).join(', ')}
            {remaining > 0 && (
              <span className={classNames('font-medium whitespace-nowrap', colors.text)}>
                {' '}
                {t('more', {count: remaining})}
              </span>
            )}
          </p>
        </>
      }
      frontClassName="bg-linear-to-br from-neutral-800 to-neutral-950 p-5 text-white dark:ring-1 dark:ring-line"
      label={name}
    />
  );
});

SkillCard.displayName = 'SkillCard';

const Skills: FC = memo(() => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    {skillGroups.map(skillGroup => (
      <SkillCard key={skillGroup.id} skillGroup={skillGroup} />
    ))}
  </div>
));

Skills.displayName = 'Skills';
export default Skills;
