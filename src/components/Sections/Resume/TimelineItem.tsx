import {FC, memo} from 'react';

import type {TimelineItem} from '../../../data/dataDef';

const TimelineItem: FC<{item: TimelineItem}> = memo(({item}) => {
  const {title, date, location, content} = item;
  return (
    <div className="flex flex-col pb-8 last:pb-0">
      <div className="flex flex-col pb-4">
        <h3 className="text-xl font-bold text-neutral-800">{title}</h3>
        <div className="flex flex-wrap items-center gap-x-2">
          <span className="text-sm font-medium italic">{location}</span>
          <span aria-hidden="true">•</span>
          <span className="text-sm">{date}</span>
        </div>
      </div>
      <div className="prose max-w-none prose-neutral prose-p:my-0 prose-ul:my-0">{content}</div>
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
