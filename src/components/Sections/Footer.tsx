import {ChevronUpIcon} from '@heroicons/react/24/outline';
import {useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {SectionId} from '../../data/content';
import Socials from '../Socials';

const Footer: FC = memo(() => {
  const t = useTranslations('footer');
  return (
    <footer className="relative bg-neutral-900 px-4 pt-12 pb-6 sm:px-8 sm:pt-14 sm:pb-8">
      <div className="absolute inset-x-0 -top-4 flex justify-center sm:-top-6">
        <a
          aria-label={t('top')}
          className="rounded-full bg-neutral-100 p-1 text-neutral-700 ring-white ring-offset-2 ring-offset-gray-700/80 focus:ring-2 focus:outline-hidden sm:p-2"
          href={`#${SectionId.Hero}`}>
          <ChevronUpIcon className="h-6 w-6 bg-transparent sm:h-8 sm:w-8" />
        </a>
      </div>
      <div className="flex flex-col items-center gap-y-6">
        <div className="flex gap-x-4 text-neutral-400">
          <Socials />
        </div>
        <span className="text-sm text-neutral-400">{t('copyright', {year: String(new Date().getFullYear())})}</span>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
export default Footer;
