import { useState } from 'react';
import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';
import Modal from '../components/Modal';

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** "Learning Journey": published posts from the admin panel. Hidden entirely while there are none. */
export default function Journey({ data }) {
  const [open, setOpen] = useState(null);
  const posts = data.posts || [];
  if (!posts.length) return null;

  return (
    <Section id="journey" index={9} kicker="learning journey" title="What I'm learning">
      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((p, i) => (
          <motion.div key={p._id} {...reveal(i)}>
            <GlowCard onClick={() => setOpen(p)} className="flex h-full w-full flex-col p-6">
              <time dateTime={p.createdAt} className="font-mono text-xs text-a1">{fmt(p.createdAt)}</time>
              <h3 className="mt-2 font-display text-xl font-bold leading-snug">{p.title}</h3>
              {p.excerpt && <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.excerpt}</p>}
              {p.tags?.length > 0 && <ul className="mt-4 flex flex-wrap gap-1.5">{p.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>}
            </GlowCard>
          </motion.div>
        ))}
      </div>
      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title || ''} wide>
        {open && (
          <article>
            {open.coverUrl && <img src={open.coverUrl} alt="" loading="lazy" className="mb-4 w-full rounded-xl border border-line/15" />}
            <p className="whitespace-pre-wrap leading-relaxed text-muted">{open.content || open.excerpt}</p>
          </article>
        )}
      </Modal>
    </Section>
  );
}
