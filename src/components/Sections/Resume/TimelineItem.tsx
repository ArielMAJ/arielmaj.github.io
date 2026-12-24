import {useTranslations} from 'next-intl';
import {FC, memo, PropsWithChildren} from 'react';

import type {Period as PeriodDates} from '../../../data/types';
import Period from './Period';

interface TimelineItemProps extends PeriodDates {
  title: string;
  place: string;
  technologies?: string[];
}

const TimelineItem: FC<PropsWithChildren<TimelineItemProps>> = memo(
  ({title, place, start, end, technologies, children}) => {
    const t = useTranslations('resume');
    return (
      <div className="flex flex-col pb-8 last:pb-0">
        <div className="flex flex-col pb-4">
          <h3 className="text-xl font-bold text-heading">{title}</h3>
          <div className="flex flex-wrap items-center gap-x-2 text-sm text-body">
            <span className="font-medium italic">{place}</span>
            <span aria-hidden="true">•</span>
            <Period end={end} start={start} />
          </div>
        </div>
        <div className="prose max-w-none prose-neutral dark:prose-invert prose-p:my-0 prose-ul:my-0">{children}</div>
        {technologies && (
          <ul aria-label={t('technologies')} className="flex flex-wrap gap-2 pt-4">
            {technologies.map(technology => (
              <li
                className="rounded-full bg-card px-3 py-1 text-xs font-medium text-body ring-1 ring-line"
                key={technology}>
                {technology}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  },
);

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
