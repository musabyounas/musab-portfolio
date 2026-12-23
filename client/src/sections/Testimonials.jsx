import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';

export default function Testimonials({ data }) {
  const items = data.testimonials;
  if (!items.length) return <span id="testimonials" />;
  return (
    <Section id="testimonials" index={8} kicker="testimonials" title="Kind words">
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((t, i) => (
          <motion.figure key={t._id} {...reveal(i)}>
            <GlowCard className="h-full p-6">
              {t.isPlaceholder && <span className="tag-placeholder">Placeholder</span>}
              <blockquote className="mt-3 text-base leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-4 font-mono text-xs text-muted">
                <span className="text-ink">{t.name}</span>{t.role ? `, ${t.role}` : ''}{t.company ? ` @ ${t.company}` : ''}
              </figcaption>
            </GlowCard>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
