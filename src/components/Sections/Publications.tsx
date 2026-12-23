import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import {FC, memo} from 'react';

import {publications, SectionId} from '../../data/data';
import {Publication} from '../../data/dataDef';
import Section from '../Layout/Section';

const Publications: FC = memo(() => (
  <Section className="bg-neutral-100" sectionId={SectionId.Publications}>
    <div className="flex flex-col gap-y-8">
      <h2 className="self-center text-center text-2xl font-bold text-neutral-800">Publications</h2>
      <ul className="flex flex-col gap-y-6">
        {publications.map(publication => (
          <PublicationItem key={publication.title} publication={publication} />
        ))}
      </ul>
    </div>
  </Section>
));

Publications.displayName = 'Publications';
export default Publications;

const PublicationItem: FC<{publication: Publication}> = memo(
  ({publication: {title, venue, year, summary, topics, url, Icon}}) => (
    <li className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-neutral-200 transition duration-300 hover:shadow-xl hover:ring-orange-400 motion-safe:hover:-translate-y-1 sm:flex-row">
      <div className="flex shrink-0 items-center gap-3 bg-gradient-to-br from-neutral-800 to-neutral-900 px-6 py-4 sm:w-36 sm:flex-col sm:justify-center">
        <span className="bg-orange-500/15 rounded-xl p-2.5 text-orange-400 ring-1 ring-orange-400/30">
          <Icon aria-hidden="true" className="h-6 w-6" />
        </span>
        <span className="text-2xl font-bold text-white">{year}</span>
      </div>
      <div className="flex flex-1 flex-col gap-y-3 p-6">
        <p className="text-sm font-semibold text-orange-700">{venue}</p>
        <h3 className="text-lg font-bold leading-snug text-neutral-800">{title}</h3>
        <p className="text-neutral-600">{summary}</p>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <ul className="flex flex-wrap gap-2">
            {topics.map(topic => (
              <li className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700" key={topic}>
                {topic}
              </li>
            ))}
          </ul>
          {url && (
            <a
              aria-label={`Read paper: ${title}`}
              className="flex items-center gap-x-1.5 rounded-full bg-neutral-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              href={url}
              rel="noopener noreferrer"
              target="_blank">
              Read paper
              <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </li>
  ),
);

PublicationItem.displayName = 'PublicationItem';
