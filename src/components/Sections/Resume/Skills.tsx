import {FC, memo} from 'react';

import {SkillGroup as SkillGroupType} from '../../../data/dataDef';

export const SkillGroup: FC<{skillGroup: SkillGroupType}> = memo(({skillGroup: {name, skills}}) => (
  <div className="rounded-lg border border-neutral-300 bg-white p-4">
    <h3 className="pb-3 font-bold text-neutral-800">{name}</h3>
    <ul className="flex flex-wrap gap-2">
      {skills.map(skill => (
        <li className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800" key={skill.name}>
          {skill.name}
        </li>
      ))}
    </ul>
  </div>
));

SkillGroup.displayName = 'SkillGroup';
