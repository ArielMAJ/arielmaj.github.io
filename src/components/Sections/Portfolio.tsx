'use client';

import {PlayIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image, {StaticImageData} from 'next/image';
import {useLocale, useTranslations} from 'next-intl';
import {FC, memo, MouseEvent, PropsWithChildren, useCallback, useRef, useState} from 'react';

import {earlierProjects, featuredProjects, SectionId} from '../../data/content';
import {pictures} from '../../data/pictures';
import type {EarlierProject, FeaturedProject, Project} from '../../data/types';
import GithubIcon from '../Icon/GithubIcon';
import Section from '../Layout/Section';
import Platform from './Platform';
import ProjectDialog from './ProjectDialog';

interface OpenProject {
  project: Project;
  origin: HTMLElement;
}

const Portfolio: FC = memo(() => {
  const t = useTranslations('projects');
  const [openProject, setOpenProject] = useState<OpenProject | null>(null);
  const handleClose = useCallback(() => setOpenProject(null), []);

  return (
    <Section className="charcoal bg-surface" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-8">
        <h2 className="self-center text-center text-2xl font-bold text-heading">{t('title')}</h2>
        <Group name={t('groups.featured')}>
          <div className="flex flex-col gap-6">
            {featuredProjects.map((project, index) => (
              <FeaturedCard key={project.id} onOpen={setOpenProject} project={project} reverse={index % 2 === 1} />
            ))}
          </div>
        </Group>
        <Group name={t('groups.platform')}>
          <Platform />
        </Group>
        <Group name={t('groups.earlier')}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {earlierProjects.map(project => (
              <EarlierCard key={project.id} onOpen={setOpenProject} project={project} />
            ))}
          </div>
        </Group>
      </div>
      {openProject && <ProjectDialog {...openProject} onClose={handleClose} />}
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

const Group: FC<PropsWithChildren<{name: string}>> = memo(({name, children}) => (
  <div className="flex flex-col gap-y-4">
    <h3 className="flex items-center gap-x-4 text-center text-lg font-bold text-heading before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
      {name}
    </h3>
    {children}
  </div>
));

/** The whole card opens the app over the page, growing from it */
const useOpen = (project: Project, onOpen: (project: OpenProject) => void) => {
  const cardRef = useRef<HTMLElement>(null);
  const handleClick = useCallback(
    (event: MouseEvent) => {
      // Keep "open in new tab" shortcuts working
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!cardRef.current) return;
      event.preventDefault();
      onOpen({project, origin: cardRef.current});
    },
    [project, onOpen],
  );
  return {cardRef, handleClick};
};

const cardClass =
  'group relative flex overflow-hidden rounded-2xl bg-card shadow-lg ring-1 shadow-black/30 ring-line transition duration-300 focus-within:ring-orange-500 hover:ring-orange-500 motion-safe:hover:-translate-y-1';

interface CardProps<T extends Project> {
  project: T;
  onOpen: (project: OpenProject) => void;
}

const FeaturedCard: FC<CardProps<FeaturedProject> & {reverse: boolean}> = memo(({project, onOpen, reverse}) => {
  const t = useTranslations('projects');
  const {id, technologies} = project;
  const picture = pictures[id][useLocale()];
  const {cardRef, handleClick} = useOpen(project, onOpen);

  return (
    <article
      className={classNames(cardClass, 'flex-col', reverse ? 'lg:flex-row-reverse' : 'lg:flex-row')}
      ref={cardRef}>
      <div className="relative overflow-hidden lg:w-7/12 lg:shrink-0">
        {/* Both are here because the server doesn't know the mode. The browser only downloads the one that shows. */}
        <Picture className="aspect-video dark:hidden" src={picture.light} />
        <Picture className="hidden aspect-video dark:block" src={picture.dark} />
        <OpenLabel />
      </div>
      <div className="flex flex-1 flex-col gap-y-3 p-5 lg:justify-center lg:p-6">
        <TitleLink className="text-xl" onClick={handleClick} project={project} />
        <p className="text-sm text-body">{t(`items.${id}`)}</p>
        <Technologies names={technologies} />
        <SourceLink project={project} />
      </div>
    </article>
  );
});

const EarlierCard: FC<CardProps<EarlierProject>> = memo(({project, onOpen}) => {
  const t = useTranslations('projects');
  const {id, technologies, year} = project;
  const picture = pictures[id][useLocale()];
  const {cardRef, handleClick} = useOpen(project, onOpen);

  return (
    <article className={classNames(cardClass, 'flex-col')} ref={cardRef}>
      <div className="relative overflow-hidden">
        <Picture className="aspect-5/2 dark:hidden" src={picture.light} />
        <Picture className="hidden aspect-5/2 dark:block" src={picture.dark} />
        <OpenLabel />
      </div>
      <div className="flex flex-1 flex-col gap-y-2 p-4">
        <div className="flex items-baseline justify-between gap-x-3">
          <TitleLink onClick={handleClick} project={project} />
          <span className="text-sm text-muted">{year}</span>
        </div>
        <p className="flex-1 text-sm text-body">{t(`items.${id}`)}</p>
        <Technologies names={technologies} />
        <SourceLink project={project} />
      </div>
    </article>
  );
});

const OpenLabel: FC = memo(() => {
  const t = useTranslations('projects');
  return (
    <span
      aria-hidden="true"
      className="absolute right-3 bottom-3 flex items-center gap-x-1.5 rounded-full bg-neutral-900/90 px-3 py-1.5 text-xs font-medium text-white transition-colors group-hover:bg-orange-700">
      <PlayIcon className="h-4 w-4" />
      {t('open')}
    </span>
  );
});

const TitleLink: FC<{project: Project; onClick: (event: MouseEvent) => void; className?: string}> = memo(
  ({project: {appUrl, title}, onClick, className}) => (
    <h4 className={classNames('font-bold text-heading group-hover:text-accent', className)}>
      <a
        aria-haspopup="dialog"
        className="after:absolute after:inset-0 focus:outline-hidden"
        href={appUrl}
        onClick={onClick}
        rel="noopener noreferrer">
        {title}
      </a>
    </h4>
  ),
);

const Technologies: FC<{names: string[]}> = memo(({names}) => (
  <ul className="flex flex-wrap gap-2">
    {names.map(name => (
      <li className="rounded-full bg-chip px-2.5 py-0.5 text-xs text-body" key={name}>
        {name}
      </li>
    ))}
  </ul>
));

const SourceLink: FC<{project: Project}> = memo(({project: {repoUrl, title}}) => {
  const t = useTranslations('projects');
  return (
    <a
      aria-label={t('sourceOf', {title})}
      className="relative z-10 flex w-max items-center gap-x-2 rounded-md py-1 text-sm font-medium text-body hover:text-accent focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500"
      href={repoUrl}
      rel="noopener noreferrer"
      target="_blank">
      <GithubIcon className="h-4 w-4" />
      {t('source')}
    </a>
  );
});

const Picture: FC<{className: string; src: StaticImageData}> = memo(({className, src}) => (
  <Image
    alt=""
    className={`w-full object-cover object-left-top transition-transform duration-500 motion-safe:group-hover:scale-105 lg:h-full ${className}`}
    placeholder="blur"
    sizes="(min-width: 1024px) 580px, 100vw"
    src={src}
  />
));

Picture.displayName = 'Picture';
Group.displayName = 'Group';
FeaturedCard.displayName = 'FeaturedCard';
EarlierCard.displayName = 'EarlierCard';
OpenLabel.displayName = 'OpenLabel';
TitleLink.displayName = 'TitleLink';
Technologies.displayName = 'Technologies';
SourceLink.displayName = 'SourceLink';
