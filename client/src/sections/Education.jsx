import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';

export default function Education({ data }) {
  return (
    <Section id="education" index={5} kicker="education" title="Where I study">
      <div className="grid gap-4 md:grid-cols-3">
        {data.education.map((e, i) => (
          <motion.div key={e._id} {...reveal(i)}>
            <GlowCard className="h-full p-5">
              <p className="font-mono text-xs text-a1">
                {e.startYear}{e.startYear && (e.endYear || e.current) ? ' – ' : ''}{e.current ? 'Continued' : e.endYear}
              </p>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug">{e.degree}</h3>
              {e.field && <p className="mt-1 text-sm text-muted">{e.field}</p>}
              {e.institution && <p className="mt-1 text-sm text-ink">{e.institution}</p>}
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
