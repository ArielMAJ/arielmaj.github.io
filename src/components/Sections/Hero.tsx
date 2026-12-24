import {ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {SectionId} from '../../data/content';
import {richText} from '../../i18n/richText';
import heroImage from '../../images/header-background.webp';
import Section from '../Layout/Section';
import Socials from '../Socials';

const actions = [
  {id: 'experience', section: SectionId.Resume, primary: true},
  {id: 'contact', section: SectionId.Contact, primary: false},
] as const;

/** The photo is dark, so the texts over it are light in both modes */
const Hero: FC = memo(() => {
  const t = useTranslations('hero');

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="relative flex h-screen w-full items-center justify-center bg-black">
        <Image alt="" className="absolute z-0 h-full w-full object-cover" placeholder="blur" preload src={heroImage} />
        <div className="z-10 max-w-(--breakpoint-lg) px-4 lg:px-0">
          <div className="flex flex-col items-center gap-y-6 rounded-xl bg-gray-800/40 p-6 text-center shadow-lg backdrop-blur-xs dark:bg-black/50">
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-7xl">{t('title')}</h1>
            <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg [&_strong]:text-stone-100">
              {t.rich('description', richText)}
            </p>
            <div className="flex gap-x-4 text-neutral-100">
              <Socials />
            </div>
            <div className="flex w-full justify-center gap-x-4">
              {actions.map(({id, section, primary}) => (
                <a
                  className={classNames(
                    'flex gap-x-2 rounded-full border-2 bg-none px-4 py-2 text-sm font-medium text-white ring-offset-gray-700/80 hover:bg-gray-700/80 focus:ring-2 focus:ring-offset-2 focus:outline-hidden sm:text-base',
                    primary ? 'border-orange-500 ring-orange-500' : 'border-white ring-white',
                  )}
                  href={`#${section}`}
                  key={id}>
                  {t(id)}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <a
            aria-label={t('scroll')}
            className="rounded-full bg-white p-1 text-neutral-700 ring-white ring-offset-2 ring-offset-gray-700/80 focus:ring-2 focus:outline-hidden sm:p-2"
            href={`#${SectionId.About}`}>
            <ChevronDownIcon className="h-5 w-5 bg-transparent sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
