import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    let cursorActivated = false;
    let isVisible = false;

    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const xTo = gsap.quickTo(outer, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(outer, 'y', { duration: 0.22, ease: 'power3.out' });
    const xDot = gsap.quickTo(inner, 'x', { duration: 0.06, ease: 'power3.out' });
    const yDot = gsap.quickTo(inner, 'y', { duration: 0.06, ease: 'power3.out' });

    const showCursor = (x: number, y: number) => {
      if (!cursorActivated) {
        cursorActivated = true;
        document.body.classList.add('custom-cursor-active');
        gsap.set(outer, { x, y });
        gsap.set(inner, { x, y });
      }
      if (!isVisible) {
        isVisible = true;
        outer.style.opacity = '1';
        inner.style.opacity = '1';
      }
    };

    const hideCursor = () => {
      if (isVisible) {
        isVisible = false;
        outer.style.opacity = '0';
        inner.style.opacity = '0';
      }
    };

    const handleMove = (e: PointerEvent) => {
      showCursor(e.clientX, e.clientY);
      xTo(e.clientX);
      yTo(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor-interactive="true"]'
      );
      if (interactive) {
        gsap.to(outer, {
          scale: 1.5,
          borderColor: '#C9A76A',
          duration: 0.16,
          overwrite: 'auto',
        });
      } else {
        gsap.to(outer, {
          scale: 1,
          borderColor: 'rgba(201, 167, 106, 0.6)',
          duration: 0.16,
          overwrite: 'auto',
        });
      }
    };

    const handleDocOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        hideCursor();
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseout', handleDocOut);
    window.addEventListener('blur', hideCursor);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseout', handleDocOut);
      window.removeEventListener('blur', hideCursor);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9A76A]/60 transition-opacity duration-150"
      />
      <div
        ref={innerRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A76A] transition-opacity duration-150"
      />
    </>
  );
}
