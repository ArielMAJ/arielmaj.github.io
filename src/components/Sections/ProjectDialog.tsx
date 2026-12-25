'use client';

import {ArrowTopRightOnSquareIcon, XMarkIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {useLocale, useTranslations} from 'next-intl';
import {useTheme} from 'next-themes';
import {FC, memo, SyntheticEvent, useCallback, useLayoutEffect, useRef, useState} from 'react';

import type {Project} from '../../data/types';
import {useModalDialog} from '../../hooks/useModalDialog';
import GithubIcon from '../Icon/GithubIcon';

const ANIMATION_MS = 500;

const actionClass =
  'flex shrink-0 items-center gap-x-1.5 rounded-md p-2 text-sm font-medium text-body hover:bg-chip hover:text-heading focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500';

const toFrame = ({top, left, width, height}: DOMRect): Keyframe => ({
  height: `${height}px`,
  left: `${left}px`,
  top: `${top}px`,
  width: `${width}px`,
});

const getDuration = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ANIMATION_MS);

/**
 * The clicked card grows to fill the screen and loads the app in an iframe, then shrinks back into place on close.
 */
const ProjectDialog: FC<{project: Project; origin: HTMLElement; onClose: () => void}> = memo(
  ({project: {title, appUrl, repoUrl}, origin, onClose}) => {
    const t = useTranslations('projects');
    const language = useLocale();
    const {resolvedTheme} = useTheme();
    // Only when it opens, as another address would start the app again
    const [address] = useState(() => {
      const url = new URL(appUrl);
      url.searchParams.set('language', language);
      if (resolvedTheme) url.searchParams.set('theme', resolvedTheme);
      return url.href;
    });
    const dialogRef = useRef<HTMLDialogElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const closingRef = useRef(false);
    const [closing, setClosing] = useState(false);
    const [loaded, setLoaded] = useState(false);
    useModalDialog(dialogRef);

    const handleLoad = useCallback(() => setLoaded(true), []);

    useLayoutEffect(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const animation = panel.animate(
        [toFrame(origin.getBoundingClientRect()), toFrame(panel.getBoundingClientRect())],
        {
          duration: getDuration(),
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      );
      return () => animation.cancel();
    }, [origin]);

    const handleClose = useCallback(() => {
      const panel = panelRef.current;
      if (!panel || closingRef.current) return;
      closingRef.current = true;
      setClosing(true);
      const animation = panel.animate(
        [
          {...toFrame(panel.getBoundingClientRect()), opacity: 1},
          {offset: 0.6, opacity: 1},
          {...toFrame(origin.getBoundingClientRect()), opacity: 0},
        ],
        {
          duration: getDuration(),
          easing: 'ease-in-out',
          fill: 'forwards',
        },
      );
      animation.onfinish = onClose;
    }, [onClose, origin]);

    const handleCancel = useCallback(
      (event: SyntheticEvent) => {
        event.preventDefault();
        handleClose();
      },
      [handleClose],
    );

    return (
      <dialog
        aria-label={title}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 focus:outline-hidden"
        onCancel={handleCancel}
        ref={dialogRef}
        tabIndex={-1}>
        <div
          aria-hidden="true"
          className={classNames(
            'fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity duration-500',
            closing ? 'opacity-0' : 'opacity-100',
          )}
          onClick={handleClose}
        />
        <div
          className="fixed top-[1vh] left-[1vw] flex h-[98vh] w-[98vw] flex-col overflow-hidden rounded-2xl bg-card shadow-2xl ring-1 ring-line supports-[height:1dvh]:top-[1dvh] supports-[height:1dvh]:h-[98dvh]"
          ref={panelRef}>
          <div className="flex items-center gap-x-1 border-b border-line py-2 pr-2 pl-4">
            <h2 className="min-w-0 flex-1 truncate font-bold text-heading">{title}</h2>
            <a className={actionClass} href={repoUrl} rel="noopener noreferrer" target="_blank">
              <span className="sr-only md:not-sr-only">{t('source')}</span>
              <GithubIcon className="h-5 w-5" />
            </a>
            <a className={actionClass} href={address} rel="noopener noreferrer" target="_blank">
              <span className="sr-only md:not-sr-only">{t('newTab')}</span>
              <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-5 w-5" />
            </a>
            <button aria-label={t('close')} className={actionClass} onClick={handleClose} type="button">
              <XMarkIcon aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex-1 overflow-hidden">
            {!loaded && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-y-4 text-sm font-medium text-body"
                role="status">
                <span
                  aria-hidden="true"
                  className="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-orange-500"
                />
                {t('loading', {title})}
              </div>
            )}
            <iframe
              className={classNames(
                'absolute inset-0 h-full w-full border-0 transition-opacity duration-300',
                // Where the scroll bar would be, the app doesn't paint
                loaded ? 'bg-neutral-100 opacity-100 dark:bg-[#1c1c1c]' : 'opacity-0',
              )}
              onLoad={handleLoad}
              src={address}
              title={title}
            />
          </div>
        </div>
      </dialog>
    );
  },
);

ProjectDialog.displayName = 'ProjectDialog';
export default ProjectDialog;
