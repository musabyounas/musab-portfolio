import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SECTIONS, scrollToSection } from '../lib/sections';
import { useTheme, ACCENTS } from '../context/ThemeContext';
import { API_URL } from '../lib/api';
import { SearchIcon } from './icons';

/** Ctrl/Cmd+K palette: jump to sections and run quick actions. Also serves as the mobile menu. */
export default function CommandBar({ open, onClose, profile, sections = SECTIONS }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const input = useRef(null);
  const listRef = useRef(null);
  const { theme, toggleTheme, setAccent } = useTheme();

  const items = useMemo(() => {
    const nav = sections.map((s) => ({ id: `go-${s.id}`, group: 'Go to', label: s.label, hint: `/${s.cmd}`, run: () => scrollToSection(s.id) }));
    const actions = [
      { id: 'theme', group: 'Actions', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`, hint: 'theme', run: toggleTheme },
      ...ACCENTS.map((a) => ({ id: `acc-${a.id}`, group: 'Actions', label: `Accent: ${a.label}`, hint: 'accent', run: () => setAccent(a.id) })),
      { id: 'resume', group: 'Actions', label: 'Download resume', hint: 'resume', run: () => window.open(`${API_URL}/profile/resume`, '_blank', 'noopener') },
    ];
    const links = (profile?.socials || []).filter((s) => s.url).map((s) => ({ id: `soc-${s.key}`, group: 'Links', label: `Open ${s.label}`, hint: s.key, run: () => window.open(s.url, '_blank', 'noopener') }));
    return [...nav, ...actions, ...links];
  }, [theme, toggleTheme, setAccent, profile, sections]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  useEffect(() => { setIndex(0); }, [query, open]);
  useEffect(() => {
    if (open) { setQuery(''); setTimeout(() => input.current?.focus(), 30); }
  }, [open]);
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  const choose = (item) => { onClose(); setTimeout(item.run, 120); };

  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && results[index]) choose(results[index]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-start justify-center bg-bg/70 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label="Command bar"
            initial={{ y: -16, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, opacity: 0 }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line/15 bg-panel shadow-2xl"
            onKeyDown={onKey}
          >
            <div className="flex items-center gap-3 border-b border-line/10 px-4">
              <SearchIcon className="shrink-0 text-muted" />
              <input
                ref={input} value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or run a command…" aria-label="Search commands"
                role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
                className="h-14 w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted"
              />
              <kbd className="hidden rounded border border-line/20 px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">esc</kbd>
            </div>
            <ul id="cmd-list" role="listbox" ref={listRef} className="thin-scroll max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center font-mono text-sm text-muted">command not found</li>}
              {results.map((r, i) => (
                <li key={r.id} id={`cmd-${r.id}`} role="option" aria-selected={i === index} data-active={i === index}>
                  <button
                    onClick={() => choose(r)} onMouseMove={() => setIndex(i)} tabIndex={-1}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm ${i === index ? 'bg-a1/15 text-a1' : 'text-ink'}`}
                  >
                    <span>{r.label}</span>
                    <span className="font-mono text-xs text-muted">{r.group} · {r.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
