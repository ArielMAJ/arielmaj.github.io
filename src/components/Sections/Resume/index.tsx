import {useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {certifications, degrees, jobs, SectionId, spokenLanguages} from '../../../data/content';
import {richText} from '../../../i18n/richText';
import Section from '../../Layout/Section';
import Highlights from './Highlights';
import ResumeSection from './ResumeSection';
import Skills from './Skills';
import TimelineItem from './TimelineItem';

const Resume: FC = memo(() => {
  const t = useTranslations('resume');
  return (
    <Section className="bg-surface-alt" sectionId={SectionId.Resume}>
      <Highlights />
      <div className="flex flex-col divide-y-2 divide-line">
        <ResumeSection title={t('work')}>
          {jobs.map(({id, bullets, ...job}) => (
            <TimelineItem key={id} place={t(`jobs.${id}.place`)} title={t(`jobs.${id}.title`)} {...job}>
              <ul>
                {bullets.map(bullet => (
                  <li key={bullet}>{t.rich(`jobs.${bullet}`, richText)}</li>
                ))}
              </ul>
            </TimelineItem>
          ))}
        </ResumeSection>
        <ResumeSection title={t('education')}>
          {degrees.map(({id, ...degree}) => (
            <TimelineItem key={id} place={t(`degrees.${id}.place`)} title={t(`degrees.${id}.title`)} {...degree}>
              <p>{t.rich(`degrees.${id}.description`, richText)}</p>
            </TimelineItem>
          ))}
        </ResumeSection>
        <ResumeSection title={t('skills')}>
          <Skills />
        </ResumeSection>
        <ResumeSection title={t('languages')}>
          <LineList items={spokenLanguages.map(language => t(`languageList.${language}`))} />
        </ResumeSection>
        <ResumeSection title={t('certifications')}>
          <LineList items={certifications} />
        </ResumeSection>
      </div>
    </Section>
  );
});

Resume.displayName = 'Resume';
export default Resume;

const LineList: FC<{items: string[]}> = memo(({items}) => (
  <ul className="flex flex-col gap-y-1 text-body">
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
  </ul>
));

LineList.displayName = 'LineList';
