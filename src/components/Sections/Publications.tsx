'use client';

import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {publications, SectionId} from '../../data/content';
import type {Publication} from '../../data/types';
import {accents} from '../accents';
import FlipCard from '../FlipCard';
import Section from '../Layout/Section';

const Publications: FC = memo(() => {
  const t = useTranslations('publications');
  return (
    <Section className="bg-surface" sectionId={SectionId.Publications}>
      <div className="flex flex-col gap-y-8">
        <h2 className="self-center text-center text-2xl font-bold text-heading">{t('title')}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {publications.map(publication => (
            <PublicationCard key={publication.id} publication={publication} />
          ))}
        </div>
      </div>
    </Section>
  );
});

Publications.displayName = 'Publications';
export default Publications;

/** The front looks like the first page of the paper. The back shows its main result. */
const PublicationCard: FC<{publication: Publication}> = memo(
  ({publication: {id, title, authors, venue, year, topics, accent, url, Icon}}) => {
    const t = useTranslations('publications');
    const shortTitle = t(`items.${id}.shortTitle`);
    const value = t(`items.${id}.value`);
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
              <span
                className={classNames(
                  'block font-extrabold tracking-tight',
                  value.length > 6 ? 'text-5xl' : 'text-6xl',
                )}>
                {value}
              </span>
              <span className="block pt-1 text-lg font-semibold text-balance">{t(`items.${id}.label`)}</span>
            </p>
            <p className="relative pt-4 text-sm leading-relaxed text-white/90">{t(`items.${id}.text`)}</p>
            <ul className="relative mt-auto flex flex-wrap gap-2 pt-6">
              {topics.map(topic => (
                <li className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium ring-1 ring-white/25" key={topic}>
                  {t(`topics.${topic}`)}
                </li>
              ))}
            </ul>
            {url && (
              <a
                aria-label={t('readOf', {title})}
                className="relative mt-4 flex items-center justify-center gap-x-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-neutral-900 transition-colors hover:bg-neutral-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500"
                href={url}
                rel="noopener noreferrer"
                tabIndex={flipped ? 0 : -1}
                target="_blank">
                {t('read')}
                <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </>
        )}
        backClassName={classNames('bg-linear-to-br p-6 text-white', colors.back)}
        front={
          <>
            <p className="flex items-baseline justify-between gap-x-3 border-b-2 border-heading pr-8 pb-2 text-xs font-semibold tracking-wide text-muted uppercase">
              {venue}
              <span className="text-heading">{year}</span>
            </p>
            <h3 className="pt-5 text-center text-xl leading-snug font-bold text-balance text-heading" lang="en">
              {title}
            </h3>
            <p className="pt-3 text-center text-sm text-muted italic">
              {authors.map((author, index) => (
                <span key={author.name}>
                  {index > 0 && ', '}
                  <span className={classNames('whitespace-nowrap', {'font-bold text-heading not-italic': author.me})}>
                    {author.name}
                  </span>
                </span>
              ))}
            </p>
            <p className="pt-4 text-justify text-sm leading-relaxed hyphens-auto text-body">
              <span className="font-bold text-heading italic">{t('inShort')} </span>
              {t(`items.${id}.summary`)}
            </p>
            {/* Lines of text that fade out, as if the page continued */}
            <div
              aria-hidden="true"
              className="mt-4 grid min-h-14 flex-1 grid-cols-2 gap-x-4 mask-b-from-0% *:[background-image:linear-gradient(to_bottom,var(--line)_5px,transparent_5px)] *:[background-size:100%_12px] *:bg-repeat-y">
              <span />
              <span />
            </div>
          </>
        }
        frontClassName="paper bg-card p-6 font-serif ring-1 ring-line"
        iconClassName="text-neutral-600"
        label={shortTitle}
      />
    );
  },
);

PublicationCard.displayName = 'PublicationCard';
