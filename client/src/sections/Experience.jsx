import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';

/** Experience shown as a `git log` style history: a vertical graph line with one node per role. */
export default function Experience({ data }) {
  return (
    <Section id="experience" index={3} kicker="experience" title="git log --career">
      <ol className="relative space-y-8 border-l border-line/20 pl-6 sm:pl-10">
        {data.experience.map((e, i) => (
          <motion.li key={e._id} {...reveal(i)} className="relative">
            <span aria-hidden="true" className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-a1 shadow-[0_0_14px_rgb(var(--a1))] sm:-left-[47px]" />
            <GlowCard className="p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  {i === 0 && <span className="chip mb-2 border-a1/40 text-a1">HEAD</span>}
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{e.role}</h3>
                  <p className="text-muted">{e.company}{e.location ? ` · ${e.location}` : ''}</p>
                </div>
                <p className="font-mono text-xs text-a1">{e.startDate} → {e.current ? 'present' : e.endDate}</p>
              </div>
              <ul className="mt-5 space-y-2.5">
                {e.bullets.map((b, j) => (
                  <li key={j} className="grid grid-cols-[16px_1fr] gap-2 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="font-mono text-a1">+</span><span>{b}</span>
                  </li>
                ))}
              </ul>
              {e.tech?.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                  {e.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              )}
            </GlowCard>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
