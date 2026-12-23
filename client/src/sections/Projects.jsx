import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';
import Modal from '../components/Modal';
import { BrandIcon, ExternalIcon, ArrowIcon } from '../components/icons';
import { track } from '../lib/api';

function ProjectModal({ project, onClose }) {
  return (
    <Modal open={!!project} onClose={onClose} title={project?.title || ''} wide>
      {project && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip border-a1/40 text-a1">{project.category}</span>
            {project.isPlaceholder && <span className="tag-placeholder">Placeholder</span>}
          </div>
          {project.images?.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {project.images.map((src, i) => <img key={src} src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" className="w-full rounded-xl border border-line/15" />)}
            </div>
          )}
          <p className="leading-relaxed text-muted">{project.description || project.summary}</p>
          {project.tech?.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-a1">Tech used</h4>
              <ul className="mt-2 flex flex-wrap gap-2">{project.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            </div>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && <a className="btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ExternalIcon size={16} /></a>}
            {project.githubUrl && <a className="btn-ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><BrandIcon name="github" size={16} /> Source code</a>}
          </div>
        </div>
      )}
    </Modal>
  );
}

export default function Projects({ data }) {
  const { projects } = data;
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [projects]);
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const shown = cat === 'All' ? projects : projects.filter((p) => p.category === cat);

  const openProject = (p) => { setOpen(p); track(`/analytics/projects/${p._id}/view`); };

  return (
    <Section id="projects" index={4} kicker="projects" title="Things I've built">
      <div role="tablist" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`min-h-[44px] rounded-xl border px-4 font-mono text-xs transition ${cat === c ? 'border-transparent text-onaccent' : 'border-line/15 text-muted hover:text-ink'}`}
            style={cat === c ? { backgroundImage: 'linear-gradient(100deg, rgb(var(--a1)), rgb(var(--a2)))' } : undefined}
          >
            {c} <span>({c === 'All' ? projects.length : projects.filter((p) => p.category === c).length})</span>
          </button>
        ))}
      </div>

      <motion.ul layout className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li
              key={p._id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
              className={p.featured && cat === 'All' ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <GlowCard onClick={() => openProject(p)} className="flex h-full w-full flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-a1">{p.category}</span>
                  {p.isPlaceholder && <span className="tag-placeholder">Placeholder</span>}
                  {p.featured && !p.isPlaceholder && <span className="chip border-a1/40 text-a1">featured</span>}
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">{(p.tech || []).slice(0, 4).map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-a1">view details <ArrowIcon size={14} /></span>
              </GlowCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
