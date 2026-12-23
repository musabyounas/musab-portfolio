import { useEffect, useRef } from 'react';

/** Dot + trailing ring cursor. Mounted only for fine pointers and when motion is allowed. */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    document.body.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf;

    const move = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
      const interactive = e.target.closest?.('a,button,input,textarea,[role="button"]');
      ring.current.dataset.hover = interactive ? '1' : '0';
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      document.body.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={dot} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-a1" />
      <div
        ref={ring}
        className="absolute -left-[18px] -top-[18px] h-9 w-9 rounded-full border border-a1/60 transition-[width,height,margin,background-color] duration-200 data-[hover='1']:-left-6 data-[hover='1']:-top-6 data-[hover='1']:h-12 data-[hover='1']:w-12 data-[hover='1']:bg-a1/10"
      />
    </div>
  );
}
