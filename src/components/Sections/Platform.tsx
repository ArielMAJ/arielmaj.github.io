import classNames from 'classnames';
import {useTranslations} from 'next-intl';
import {FC, memo, PropsWithChildren} from 'react';

import {backoffice, featuredProjects, platformServices} from '../../data/content';
import type {PlatformService} from '../../data/types';
import GithubIcon from '../Icon/GithubIcon';

const cardClass = 'flex flex-col gap-y-2 rounded-xl bg-card p-4 shadow-lg ring-1 shadow-black/30 ring-line';

/** A thin line in the middle of the space on each side */
const dividersClass =
  'relative lg:before:absolute lg:before:inset-y-0 lg:before:-left-7 lg:before:w-px lg:before:bg-line lg:after:absolute lg:after:inset-y-0 lg:after:-right-7 lg:after:w-px lg:after:bg-line';

/** The apps, what they share, and what controls it: side by side on a computer, and one below the other on a phone */
const Platform: FC = memo(() => {
  const t = useTranslations('projects.platform');
  return (
    <div className="flex flex-col gap-y-5">
      <p className="mx-auto max-w-2xl text-center text-sm text-balance text-body">{t('intro')}</p>
      <div className="flex flex-col gap-y-6 lg:grid lg:grid-cols-[12.5rem_1fr_15rem] lg:gap-x-14">
        <Column label={t('usedBy')}>
          <ul className="grid flex-1 grid-cols-2 gap-3 lg:auto-rows-fr lg:grid-cols-1">
            {featuredProjects.map(({id, title, Icon}) => (
              <li className={classNames(cardClass, 'lg:justify-center')} key={id}>
                <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
                <span className="text-sm font-bold text-heading">{title}</span>
                <span className="text-xs text-muted">{t(`apps.${id}`)}</span>
              </li>
            ))}
          </ul>
        </Column>
        <Column className={dividersClass} label={t('services')}>
          <ul className="grid flex-1 grid-cols-1 gap-3 sm:auto-rows-fr sm:grid-cols-2">
            {platformServices.map(service => (
              <Service key={service.id} service={service} />
            ))}
          </ul>
        </Column>
        <Column label={t('control')}>
          <ul className="grid flex-1 grid-cols-1 gap-3 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-1">
            {backoffice.map(service => (
              <Service key={service.id} service={service} />
            ))}
          </ul>
        </Column>
      </div>
    </div>
  );
});

Platform.displayName = 'Platform';
export default Platform;

const Column: FC<PropsWithChildren<{label: string; className?: string}>> = memo(({label, className, children}) => (
  <div className={classNames('flex flex-col', className)}>
    <h4 className="h-7 text-center text-xs font-medium tracking-wide text-muted uppercase">{label}</h4>
    {children}
  </div>
));

const Service: FC<{service: PlatformService}> = memo(({service: {id, name, technologies, repoUrl, Icon}}) => {
  const t = useTranslations('projects');
  return (
    <li
      className={classNames(
        cardClass,
        'group relative transition duration-300 focus-within:ring-orange-500 hover:ring-orange-500',
      )}>
      <span className="flex items-center gap-x-2 font-bold text-heading group-hover:text-accent">
        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
        <a
          aria-label={t('sourceOf', {title: name})}
          className="text-sm after:absolute after:inset-0 focus:outline-hidden"
          href={repoUrl}
          rel="noopener noreferrer"
          target="_blank">
          {name}
        </a>
        <GithubIcon className="ml-auto h-4 w-4 shrink-0 text-muted" />
      </span>
      <p className="flex-1 text-sm text-body">{t(`platform.items.${id}`)}</p>
      <p className="text-xs text-muted">{technologies.join(' · ')}</p>
    </li>
  );
});

Column.displayName = 'Column';
Service.displayName = 'Service';
