import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {facts, SectionId} from '../../data/content';
import profileImage from '../../images/profilepic.png';
import Section from '../Layout/Section';

const About: FC = memo(() => {
  const t = useTranslations('about');
  return (
    <Section className="charcoal bg-surface" sectionId={SectionId.About}>
      <div className="grid grid-cols-1 gap-y-4 md:grid-cols-4">
        <div className="col-span-1 flex justify-center md:justify-start">
          <div className="relative h-24 w-24 overflow-hidden rounded-xl md:h-32 md:w-32">
            <Image alt="Ariel Menezes" className="h-full w-full object-cover" src={profileImage} />
          </div>
        </div>
        <div className="col-span-1 flex flex-col gap-y-6 md:col-span-3">
          <div className="flex flex-col gap-y-2">
            <h2 className="text-2xl font-bold text-heading">{t('title')}</h2>
            <p className="prose prose-sm text-body sm:prose-base">{t('description')}</p>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {facts.map(({id, Icon}) => (
              <li className="col-span-1 flex items-start gap-x-2" key={id}>
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-heading" />
                <span className="text-sm font-bold text-heading">{t(`facts.${id}.label`)}:</span>
                <span className="text-sm text-body">{t(`facts.${id}.text`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
