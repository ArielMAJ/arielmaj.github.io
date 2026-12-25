'use client';

import {PlayIcon} from '@heroicons/react/24/outline';
import Image, {StaticImageData} from 'next/image';
import {useLocale, useTranslations} from 'next-intl';
import {FC, memo, MouseEvent, useCallback, useRef, useState} from 'react';

import {projects, SectionId} from '../../data/content';
import {pictures} from '../../data/pictures';
import type {Project} from '../../data/types';
import GithubIcon from '../Icon/GithubIcon';
import Section from '../Layout/Section';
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
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map(project => (
            <ProjectCard key={project.id} onOpen={setOpenProject} project={project} />
          ))}
        </div>
      </div>
      {openProject && <ProjectDialog {...openProject} onClose={handleClose} />}
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

const ProjectCard: FC<{project: Project; onOpen: (project: OpenProject) => void}> = memo(({project, onOpen}) => {
  const t = useTranslations('projects');
  const {id, appUrl, repoUrl, title, technologies} = project;
  const picture = pictures[id][useLocale()];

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

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-lg ring-1 shadow-black/30 ring-line transition duration-300 focus-within:ring-orange-500 hover:ring-orange-500 motion-safe:hover:-translate-y-1"
      ref={cardRef}>
      <div className="relative overflow-hidden">
        {/* Both are here because the server doesn't know the mode. The browser only downloads the one that shows. */}
        <Picture className="dark:hidden" src={picture.light} />
        <Picture className="hidden dark:block" src={picture.dark} />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 flex items-center gap-x-1.5 rounded-full bg-neutral-900/90 px-3 py-1.5 text-xs font-medium text-white transition-colors group-hover:bg-orange-700">
          <PlayIcon className="h-4 w-4" />
          {t('open')}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-y-3 p-5">
        <h3 className="font-bold text-heading group-hover:text-accent">
          <a
            aria-haspopup="dialog"
            className="after:absolute after:inset-0 focus:outline-hidden"
            href={appUrl}
            onClick={handleClick}
            rel="noopener noreferrer">
            {title}
          </a>
        </h3>
        <p className="flex-1 text-sm text-body">{t(`items.${id}`)}</p>
        <ul className="flex flex-wrap gap-2">
          {technologies.map(technology => (
            <li className="rounded-full bg-chip px-2.5 py-0.5 text-xs text-body" key={technology}>
              {technology}
            </li>
          ))}
        </ul>
        <a
          aria-label={t('sourceOf', {title})}
          className="relative z-10 flex w-max items-center gap-x-2 rounded-md py-1 text-sm font-medium text-body hover:text-accent focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500"
          href={repoUrl}
          rel="noopener noreferrer"
          target="_blank">
          <GithubIcon className="h-4 w-4" />
          {t('source')}
        </a>
      </div>
    </article>
  );
});

const Picture: FC<{className: string; src: StaticImageData}> = memo(({className, src}) => (
  <Image
    alt=""
    className={`aspect-video w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105 ${className}`}
    placeholder="blur"
    sizes="(min-width: 1024px) 500px, (min-width: 768px) 50vw, 100vw"
    src={src}
  />
));

Picture.displayName = 'Picture';
ProjectCard.displayName = 'ProjectCard';
