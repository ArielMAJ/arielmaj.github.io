import {ArrowTopRightOnSquareIcon, XMarkIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, memo, SyntheticEvent, useCallback, useLayoutEffect, useRef, useState} from 'react';

import {PortfolioItem} from '../../data/dataDef';
import {useModalDialog} from '../../hooks/useModalDialog';
import GithubIcon from '../Icon/GithubIcon';

const ANIMATION_MS = 500;

const actionClass =
  'flex shrink-0 items-center gap-x-1.5 rounded-md p-2 text-sm font-medium text-neutral-200 hover:bg-neutral-700 hover:text-white focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-500';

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
const ProjectDialog: FC<{item: PortfolioItem; origin: HTMLElement; onClose: () => void}> = memo(
  ({item: {title, appUrl, repoUrl}, origin, onClose}) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const closingRef = useRef(false);
    const [closing, setClosing] = useState(false);
    const [loaded, setLoaded] = useState(false);
    useModalDialog(dialogRef, true);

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
          className="fixed top-[1vh] left-[1vw] flex h-[98vh] w-[98vw] flex-col overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl ring-1 ring-white/10 supports-[height:1dvh]:top-[1dvh] supports-[height:1dvh]:h-[98dvh]"
          ref={panelRef}>
          <div className="flex items-center gap-x-1 border-b border-white/10 py-2 pr-2 pl-4">
            <h2 className="min-w-0 flex-1 truncate font-bold text-white">{title}</h2>
            <a className={actionClass} href={repoUrl} rel="noopener noreferrer" target="_blank">
              <span className="sr-only md:not-sr-only">Source code</span>
              <GithubIcon className="h-5 w-5" />
            </a>
            <a className={actionClass} href={appUrl} rel="noopener noreferrer" target="_blank">
              <span className="sr-only md:not-sr-only">Open in new tab</span>
              <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-5 w-5" />
            </a>
            <button aria-label="Close" className={actionClass} onClick={handleClose} type="button">
              <XMarkIcon aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex-1 overflow-hidden">
            {!loaded && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-y-4 text-sm font-medium text-neutral-300"
                role="status">
                <span
                  aria-hidden="true"
                  className="h-10 w-10 animate-spin rounded-full border-4 border-white/15 border-t-orange-500"
                />
                Loading {title}...
              </div>
            )}
            <iframe
              className={classNames(
                'absolute inset-0 h-full w-full border-0 transition-opacity duration-300',
                loaded ? 'bg-white opacity-100' : 'opacity-0',
              )}
              onLoad={handleLoad}
              src={appUrl}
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
