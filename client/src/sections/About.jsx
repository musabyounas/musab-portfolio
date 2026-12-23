import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';

export default function About({ data }) {
  const { profile, education } = data;
  const current = education?.find((e) => e.current);
  const facts = [
    ['name', profile.name],
    ['location', profile.location],
    current && ['studying', `${current.degree.replace(/ \(.*\)/, '')}, ${current.institution}`],
    ['email', profile.email],
    ['phone', profile.phone],
  ].filter((f) => f && f[1]);

  return (
    <Section id="about" index={1} kicker="about" title="The developer behind the commits">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div {...reveal(0)} className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {(profile.about || profile.summary).split('\n').filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
          {profile.stats?.length > 0 && (
            <dl className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-3">
              {profile.stats.map((s) => (
                <GlowCard key={s.label} className="p-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">{s.label}</dt>
                  <dd className="mt-1 font-display text-3xl font-bold gradient-text">{s.value}</dd>
                </GlowCard>
              ))}
            </dl>
          )}
        </motion.div>
        <motion.div {...reveal(1)}>
          <GlowCard className="p-5 font-mono text-sm">
            <p className="mb-3 text-xs text-muted">profile.json</p>
            <dl className="space-y-2">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[84px_1fr] gap-2">
                  <dt className="text-a1">{k}</dt>
                  <dd className="break-words text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </GlowCard>
        </motion.div>
      </div>
    </Section>
  );
}
