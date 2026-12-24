import {useFormatter, useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import type {PartialDate, Period as PeriodDates} from '../../../data/types';

/** Such as "Jan 2025 - Aug 2026", with the months in the language of the page */
const Period: FC<PeriodDates> = memo(({start, end}) => {
  const t = useTranslations('resume');
  const format = useFormatter();

  const formatDate = (date: PartialDate) => {
    const [year, month] = date.split('-').map(Number);
    if (!month) return String(year);
    return format.dateTime(Date.UTC(year, month - 1), {month: 'short', timeZone: 'UTC', year: 'numeric'});
  };

  return (
    <span>
      {formatDate(start)} - {end ? formatDate(end) : t('present')}
    </span>
  );
});

Period.displayName = 'Period';
export default Period;
