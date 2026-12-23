import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';

export default function Services({ data }) {
  const services = data.profile.services || [];
  if (!services.length) return <span id="services" />;
  return (
    <Section id="services" index={7} kicker="services" title="How I can help">
      <div className="grid gap-4 md:grid-cols-3">
        {services.map((s, i) => (
          <motion.div key={s.title} {...reveal(i)}>
            <GlowCard className="h-full p-6">
              <p className="font-mono text-xs text-a1">0{i + 1}</p>
              <h3 className="mt-3 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
