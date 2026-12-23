import {ArrowTopRightOnSquareIcon, PlayIcon} from '@heroicons/react/24/outline';
import Image from 'next/image';
import {FC, memo, MouseEvent, useCallback, useRef, useState} from 'react';

import {portfolioItems, SectionId} from '../../data/data';
import {PortfolioItem} from '../../data/dataDef';
import GithubIcon from '../Icon/GithubIcon';
import Section from '../Layout/Section';
import ProjectDialog from './ProjectDialog';

interface OpenProject {
  item: PortfolioItem;
  origin: HTMLElement;
}

const Portfolio: FC = memo(() => {
  const [openProject, setOpenProject] = useState<OpenProject | null>(null);
  const handleClose = useCallback(() => setOpenProject(null), []);

  return (
    <Section className="bg-neutral-800" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-8">
        <h2 className="self-center text-center text-2xl font-bold text-white">Projects</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map(item => (
            <ProjectCard item={item} key={item.title} onOpen={setOpenProject} />
          ))}
        </div>
      </div>
      {openProject && <ProjectDialog {...openProject} onClose={handleClose} />}
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

const ProjectCard: FC<{item: PortfolioItem; onOpen: (project: OpenProject) => void}> = memo(({item, onOpen}) => {
  const {appUrl, opensInNewTab = false, repoUrl, title, description, technologies, image} = item;

  const cardRef = useRef<HTMLElement>(null);

  const handleClick = useCallback(
    (event: MouseEvent) => {
      // Keep "open in new tab" shortcuts working
      if (opensInNewTab || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!cardRef.current) return;
      event.preventDefault();
      onOpen({item, origin: cardRef.current});
    },
    [item, onOpen, opensInNewTab],
  );

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-neutral-900 shadow-lg shadow-black/30 ring-1 ring-white/10 transition duration-300 focus-within:ring-orange-500 hover:ring-orange-500 motion-safe:hover:-translate-y-1"
      ref={cardRef}>
      <div className="relative overflow-hidden">
        <Image
          alt=""
          className="aspect-video w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
          placeholder="blur"
          sizes="(min-width: 1024px) 325px, (min-width: 768px) 50vw, 100vw"
          src={image}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex items-center gap-x-1.5 rounded-full bg-neutral-900/90 px-3 py-1.5 text-xs font-medium text-white transition-colors group-hover:bg-orange-700">
          {opensInNewTab ? <ArrowTopRightOnSquareIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
          Open app
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-y-3 p-5">
        <h3 className="font-bold text-white group-hover:text-orange-500">
          <a
            aria-haspopup={opensInNewTab ? undefined : 'dialog'}
            className="after:absolute after:inset-0 focus:outline-none"
            href={appUrl}
            onClick={handleClick}
            rel="noopener noreferrer"
            target={opensInNewTab ? '_blank' : undefined}>
            {title}
          </a>
        </h3>
        <p className="flex-1 text-sm text-neutral-300">{description}</p>
        <ul className="flex flex-wrap gap-2">
          {technologies.map(technology => (
            <li className="rounded-full bg-neutral-700 px-2.5 py-0.5 text-xs text-neutral-200" key={technology}>
              {technology}
            </li>
          ))}
        </ul>
        <a
          aria-label={`${title} source code on GitHub`}
          className="relative z-10 flex w-max items-center gap-x-2 rounded-md py-1 text-sm font-medium text-neutral-300 hover:text-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          href={repoUrl}
          rel="noopener noreferrer"
          target="_blank">
          <GithubIcon className="h-4 w-4" />
          Source code
        </a>
      </div>
    </article>
  );
});

ProjectCard.displayName = 'ProjectCard';
