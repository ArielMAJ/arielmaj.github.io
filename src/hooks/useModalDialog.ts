import {RefObject, useEffect, useLayoutEffect} from 'react';

/**
 * Opens a native <dialog> as a modal while the component is mounted. The browser keeps the focus inside it and handles
 * the Escape key. The page behind stops scrolling, but stays exactly where it is.
 */
export const useModalDialog = (dialogRef: RefObject<HTMLDialogElement | null>, lockScroll: boolean) => {
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    // Without this, the first link gets the focus, along with its focus ring
    dialog.focus({preventScroll: true});
    return () => dialog.close();
  }, [dialogRef]);

  useEffect(() => {
    if (!lockScroll) return;
    const {style, clientWidth} = document.documentElement;
    const {overflow, paddingRight} = style;
    // Fill the space of the scrollbar, so the page doesn't move sideways
    style.paddingRight = `${window.innerWidth - clientWidth}px`;
    style.overflow = 'hidden';
    return () => {
      style.overflow = overflow;
      style.paddingRight = paddingRight;
    };
  }, [lockScroll]);
};
