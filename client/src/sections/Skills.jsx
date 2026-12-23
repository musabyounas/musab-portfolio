import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';

/** Skills grouped by category. Only skills with a `level` set in the admin panel get a progress bar. */
export default function Skills({ data }) {
  const groups = data.skills.reduce((acc, s) => {
    (acc[s.category || 'Other'] ||= []).push(s);
    return acc;
  }, {});
  const order = ['Frontend', 'Backend', 'Database', 'Tools', 'Soft Skills'];
  const names = Object.keys(groups).sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99);

  return (
    <Section id="skills" index={2} kicker="skills" title="Tools I build with">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {names.map((cat, i) => (
          <motion.div key={cat} {...reveal(i)}>
            <GlowCard className="h-full p-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-a1">{cat}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {groups[cat].filter((s) => s.level == null).map((s) => <li key={s._id} className="chip text-ink">{s.name}</li>)}
              </ul>
              <ul className="mt-2 space-y-3">
                {groups[cat].filter((s) => s.level != null).map((s) => (
                  <li key={s._id}>
                    <div className="flex justify-between text-sm"><span>{s.name}</span><span className="font-mono text-xs text-muted">{s.level}%</span></div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line/10" role="progressbar" aria-valuenow={s.level} aria-valuemin="0" aria-valuemax="100" aria-label={s.name}>
                      <motion.div
                        initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="h-full rounded-full" style={{ backgroundImage: 'linear-gradient(90deg, rgb(var(--a1)), rgb(var(--a2)))' }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
