import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import Image from 'next/image';
import {FC, memo} from 'react';

import {portfolioItems, SectionId} from '../../data/data';
import {PortfolioItem} from '../../data/dataDef';
import Section from '../Layout/Section';

const Portfolio: FC = memo(() => {
  return (
    <Section className="bg-neutral-800" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-8">
        <h2 className="self-center text-center text-2xl font-bold text-white">Projects</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map(item => (
            <ProjectCard item={item} key={item.title} />
          ))}
        </div>
      </div>
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

const ProjectCard: FC<{item: PortfolioItem}> = memo(({item: {url, title, description, technologies, image}}) => (
  <a
    className="group flex flex-col overflow-hidden rounded-lg bg-neutral-900 shadow-lg shadow-black/30 ring-1 ring-white/10 transition-shadow duration-300 hover:ring-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
    href={url}
    rel="noopener noreferrer"
    target="_blank">
    <Image
      alt=""
      className="aspect-video w-full object-cover object-top"
      placeholder="blur"
      sizes="(min-width: 1024px) 325px, (min-width: 768px) 50vw, 100vw"
      src={image}
    />
    <div className="flex flex-1 flex-col gap-y-3 p-4">
      <h3 className="flex items-start justify-between gap-x-2 font-bold text-white group-hover:text-orange-500">
        {title}
        <ArrowTopRightOnSquareIcon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
      </h3>
      <p className="flex-1 text-sm text-neutral-300">{description}</p>
      <ul className="flex flex-wrap gap-2">
        {technologies.map(technology => (
          <li className="rounded-full bg-neutral-700 px-2.5 py-0.5 text-xs text-neutral-200" key={technology}>
            {technology}
          </li>
        ))}
      </ul>
    </div>
  </a>
));

ProjectCard.displayName = 'ProjectCard';
