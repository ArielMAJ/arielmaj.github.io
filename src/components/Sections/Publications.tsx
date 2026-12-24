import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, memo} from 'react';

import {publications, SectionId} from '../../data/data';
import {Publication} from '../../data/dataDef';
import {accents} from '../accents';
import FlipCard from '../FlipCard';
import Section from '../Layout/Section';

const Publications: FC = memo(() => (
  <Section className="bg-neutral-100" sectionId={SectionId.Publications}>
    <div className="flex flex-col gap-y-8">
      <h2 className="self-center text-center text-2xl font-bold text-neutral-800">Publications</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {publications.map(publication => (
          <PublicationCard key={publication.title} publication={publication} />
        ))}
      </div>
    </div>
  </Section>
));

Publications.displayName = 'Publications';
export default Publications;

/** The front looks like the first page of the paper. The back shows its main result. */
const PublicationCard: FC<{publication: Publication}> = memo(
  ({publication: {title, shortTitle, authors, venue, year, summary, result, topics, accent, url, Icon}}) => {
    const colors = accents[accent];

    return (
      <FlipCard
        back={flipped => (
          <>
            <Icon
              aria-hidden="true"
              className={classNames(
                'absolute -right-10 -bottom-10 h-56 w-56 text-white/10 transition-transform duration-1000 ease-out motion-reduce:transition-none',
                flipped ? 'scale-100 rotate-0' : 'scale-50 rotate-45',
              )}
            />
            <p aria-hidden="true" className="relative flex items-center gap-x-2 pr-8 text-sm font-bold">
              <Icon className="h-5 w-5 shrink-0" />
              {shortTitle}
            </p>
            <p
              className={classNames(
                'relative pt-8 transition delay-200 duration-500 motion-reduce:transition-none',
                flipped ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              )}>
              <span className="block text-6xl font-extrabold tracking-tight">{result.value}</span>
              <span className="block pt-1 text-lg font-semibold">{result.label}</span>
            </p>
            <p className="relative pt-4 text-sm leading-relaxed text-white/90">{result.text}</p>
            <ul className="relative mt-auto flex flex-wrap gap-2 pt-6">
              {topics.map(topic => (
                <li className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium ring-1 ring-white/25" key={topic}>
                  {topic}
                </li>
              ))}
            </ul>
            {url && (
              <a
                aria-label={`Read paper: ${title}`}
                className="relative mt-4 flex items-center justify-center gap-x-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-neutral-900 transition-colors hover:bg-neutral-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500"
                href={url}
                rel="noopener noreferrer"
                tabIndex={flipped ? 0 : -1}
                target="_blank">
                Read paper
                <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </>
        )}
        backClassName={classNames('bg-linear-to-br p-6 text-white', colors.back)}
        front={
          <>
            <p className="flex items-baseline justify-between gap-x-3 border-b-2 border-neutral-800 pr-8 pb-2 text-xs font-semibold tracking-wide text-neutral-600 uppercase">
              {venue}
              <span className="text-neutral-900">{year}</span>
            </p>
            <h3 className="pt-5 text-center text-xl leading-snug font-bold text-balance text-neutral-900">{title}</h3>
            <p className="pt-3 text-center text-sm text-neutral-600 italic">
              {authors.map((author, index) => (
                <span key={author.name}>
                  {index > 0 && ', '}
                  <span
                    className={classNames('whitespace-nowrap', {'font-bold text-neutral-900 not-italic': author.me})}>
                    {author.name}
                  </span>
                </span>
              ))}
            </p>
            <p className="pt-4 text-justify text-sm leading-relaxed hyphens-auto text-neutral-700">
              <span className="font-bold text-neutral-900 italic">In short. </span>
              {summary}
            </p>
            {/* Lines of text that fade out, as if the page continued */}
            <div
              aria-hidden="true"
              className="mt-4 grid min-h-14 flex-1 grid-cols-2 gap-x-4 mask-b-from-0% *:[background-image:linear-gradient(to_bottom,var(--color-neutral-300)_5px,transparent_5px)] *:[background-size:100%_12px] *:bg-repeat-y">
              <span />
              <span />
            </div>
          </>
        }
        frontClassName="bg-[#fffdf7] p-6 font-serif ring-1 ring-neutral-300"
        iconClassName="text-neutral-500"
        label={shortTitle}
      />
    );
  },
);

PublicationCard.displayName = 'PublicationCard';
