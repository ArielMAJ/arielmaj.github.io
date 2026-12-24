import classNames from 'classnames';
import {FC, memo, MouseEvent, PropsWithChildren, SyntheticEvent, useCallback, useRef, useState} from 'react';

import {useModalDialog} from '../../hooks/useModalDialog';

/**
 * Side menu for small screens. It slides out before unmounting.
 */
const MobileMenu: FC<PropsWithChildren<{onClose: () => void}>> = memo(({children, onClose}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  useModalDialog(dialogRef, !closing);

  const handleClose = useCallback(() => setClosing(true), []);
  const handleCancel = useCallback((event: SyntheticEvent) => {
    event.preventDefault();
    setClosing(true);
  }, []);
  const handleNavClick = useCallback((event: MouseEvent) => {
    if ((event.target as HTMLElement).closest('a')) setClosing(true);
  }, []);
  const handleAnimationEnd = useCallback(() => {
    if (closing) onClose();
  }, [closing, onClose]);

  return (
    <dialog
      aria-label="Menu"
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 focus:outline-hidden sm:hidden"
      onCancel={handleCancel}
      ref={dialogRef}
      tabIndex={-1}>
      <div
        className={classNames('absolute inset-0 bg-stone-900/75', closing ? 'animate-fade-out' : 'animate-fade-in')}
        onClick={handleClose}
      />
      <div
        className={classNames(
          'relative h-full w-4/5 overflow-y-auto overscroll-contain bg-stone-800',
          closing ? 'animate-slide-out' : 'animate-slide-in',
        )}
        onAnimationEnd={handleAnimationEnd}
        onClick={handleNavClick}>
        {children}
      </div>
    </dialog>
  );
});

MobileMenu.displayName = 'MobileMenu';
export default MobileMenu;
