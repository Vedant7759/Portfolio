import { useEffect, useRef } from 'react';

// Cards that receive the pointer-tracking spotlight glow.
const SPOTLIGHT_SELECTOR = [
  '.project-card',
  '.other-project-card',
  '.certificate-card',
  '.experience-card',
  '.skills-card',
  '.stat',
  '.gh-card',
].join(',');

const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Global visual effects:
 *  - a soft accent glow that follows the cursor
 *  - a spotlight highlight inside whichever card is hovered
 */
const Effects = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    if (!canHover()) return undefined;

    let frame = 0;
    let lastEvent = null;

    const update = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) return;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        glowRef.current.style.opacity = '1';
      }

      const card =
        event.target instanceof Element
          ? event.target.closest(SPOTLIGHT_SELECTOR)
          : null;

      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
      }
    };

    const handleMove = (event) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    const handleLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
};

export default Effects;
