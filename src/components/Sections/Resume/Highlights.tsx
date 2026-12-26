import {ArrowDownTrayIcon} from '@heroicons/react/24/outline';
import {useLocale, useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {highlights, resumeFiles} from '../../../data/content';

/** The best results in a glance, and the resume to download */
const Highlights: FC = memo(() => {
  const t = useTranslations('resume');
  const locale = useLocale();
  return (
    <div className="flex flex-col items-center gap-y-6 pb-12">
      <ul className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
        {highlights.map(({id, company}) => (
          <li className="flex flex-col rounded-2xl bg-card p-5 shadow-md ring-1 ring-line/60" key={id}>
            <span className="text-3xl font-extrabold tracking-tight text-accent">{t(`highlights.${id}.value`)}</span>
            <span className="pt-1 text-body">{t(`highlights.${id}.label`)}</span>
            <span className="mt-auto pt-3 text-sm font-medium text-muted">{company}</span>
          </li>
        ))}
      </ul>
      <a
        className="flex items-center gap-x-2 rounded-full bg-orange-600 px-6 py-3 text-center font-bold text-white shadow-md transition-colors hover:bg-orange-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
        download
        href={resumeFiles[locale]}>
        <ArrowDownTrayIcon aria-hidden="true" className="h-5 w-5 shrink-0" />
        {t('download')}
      </a>
    </div>
  );
});

Highlights.displayName = 'Highlights';
export default Highlights;
