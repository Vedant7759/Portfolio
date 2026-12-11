import { useEffect } from 'react';

/**
 * Locks page scrolling (native + Lenis) while a modal is open
 * and closes it on Escape.
 */
const useModalLock = (open, onClose) => {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.lenis?.stop?.();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.lenis?.start?.();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);
};

export default useModalLock;
