import {FC, memo} from 'react';

import {education, experience, resumeLists, SectionId, skills} from '../../../data/data';
import Section from '../../Layout/Section';
import Highlights from './Highlights';
import ResumeSection from './ResumeSection';
import {SkillGroup} from './Skills';
import TimelineItem from './TimelineItem';

const Resume: FC = memo(() => {
  return (
    <Section className="bg-neutral-100" sectionId={SectionId.Resume}>
      <Highlights />
      <div className="flex flex-col divide-y-2 divide-neutral-300">
        <ResumeSection title="Work">
          {experience.map((item, index) => (
            <TimelineItem item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
        <ResumeSection title="Education">
          {education.map((item, index) => (
            <TimelineItem item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
        <ResumeSection title="Skills">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skills.map((skillgroup, index) => (
              <SkillGroup key={`${skillgroup.name}-${index}`} skillGroup={skillgroup} />
            ))}
          </div>
        </ResumeSection>
        {resumeLists.map(({title, items}) => (
          <ResumeSection key={title} title={title}>
            <ul className="flex flex-col gap-y-1 text-neutral-700">
              {items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ResumeSection>
        ))}
      </div>
    </Section>
  );
});

Resume.displayName = 'Resume';
export default Resume;
