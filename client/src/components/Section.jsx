import { motion } from 'framer-motion';

/** Section wrapper with a terminal-style heading ("// 02 · skills") and scroll reveal. */
export default function Section({ id, index, kicker, title, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section-pad outline-none ${className}`}>
      <div className="container-x">
        <motion.header
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-a1">
            {'// '}{String(index).padStart(2, '0')} · {kicker}
          </p>
          <h2 id={`${id}-title`} className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        </motion.header>
        {children}
      </div>
    </section>
  );
}

/** Staggered reveal for grid children. */
export const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay: Math.min(i * 0.07, 0.4) },
});
