import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import {FC, memo} from 'react';

import {publications, SectionId} from '../../data/data';
import {Publication} from '../../data/dataDef';
import Section from '../Layout/Section';

const Publications: FC = memo(() => (
  <Section className="bg-neutral-100" sectionId={SectionId.Publications}>
    <div className="flex flex-col gap-y-8">
      <h2 className="self-center text-center text-2xl font-bold text-neutral-800">Publications</h2>
      <ul className="flex flex-col gap-y-4">
        {publications.map(publication => (
          <PublicationItem key={publication.title} publication={publication} />
        ))}
      </ul>
    </div>
  </Section>
));

Publications.displayName = 'Publications';
export default Publications;

const PublicationItem: FC<{publication: Publication}> = memo(({publication: {title, venue, year, summary, url}}) => (
  <li className="flex flex-col gap-y-2 rounded-lg border border-neutral-300 bg-white p-4">
    <h3 className="font-bold text-neutral-800">
      {url ? (
        <a
          className="rounded-sm underline decoration-orange-400 decoration-2 underline-offset-4 hover:text-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          href={url}
          rel="noopener noreferrer"
          target="_blank">
          {title}
          <ArrowTopRightOnSquareIcon aria-hidden="true" className="ml-1.5 inline h-4 w-4" />
        </a>
      ) : (
        title
      )}
    </h3>
    <p className="text-sm">
      <span className="font-medium italic">{venue}</span> <span aria-hidden="true">•</span> {year}
    </p>
    <p className="text-neutral-700">{summary}</p>
  </li>
));

PublicationItem.displayName = 'PublicationItem';
