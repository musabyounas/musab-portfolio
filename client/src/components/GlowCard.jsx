import { useRef } from 'react';

/**
 * Panel with a gradient glow border that follows the pointer on hover (see .glow-card in index.css).
 * Renders a <button> when onClick is given so it is keyboard accessible.
 */
export default function GlowCard({ as, onClick, className = '', children, ...rest }) {
  const ref = useRef(null);
  const Tag = as || (onClick ? 'button' : 'div');

  const move = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={move}
      onClick={onClick}
      type={Tag === 'button' ? 'button' : undefined}
      className={`glow-card panel text-left ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
