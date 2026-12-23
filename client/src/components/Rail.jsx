import { useEffect, useState } from 'react';
import { SECTIONS, scrollToSection } from '../lib/sections';
import { useTheme, ACCENTS } from '../context/ThemeContext';
import { MenuIcon, MoonIcon, SearchIcon, SunIcon } from './icons';

/** Tracks which section is under the top third of the viewport. */
function useActiveSection(sections) {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);
  return active;
}

function Logo({ name }) {
  const initials = (name || 'MM').split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <button onClick={() => scrollToSection('home')} aria-label={`${initials}, back to top`} className="grid h-11 w-11 place-items-center rounded-xl font-display text-sm font-bold text-onaccent" style={{ backgroundImage: 'linear-gradient(135deg, rgb(var(--a1)), rgb(var(--a2)))' }}>
      {initials}
    </button>
  );
}

export default function Rail({ name, sections = SECTIONS, onOpenCommand }) {
  const active = useActiveSection(sections);
  const { theme, accent, toggleTheme, setAccent } = useTheme();

  return (
    <>
      {/* Desktop: slim left rail */}
      <nav aria-label="Primary" className="fixed inset-y-0 left-0 z-50 hidden w-16 flex-col items-center justify-between border-r border-line/10 bg-bg/70 py-4 backdrop-blur-xl lg:flex">
        <Logo name={name} />
        <ul className="flex flex-col items-center gap-1">
          {sections.map((s) => (
            <li key={s.id} className="group relative">
              <button
                onClick={() => scrollToSection(s.id)} aria-label={s.label} aria-current={active === s.id ? 'true' : undefined}
                className="grid h-9 w-11 place-items-center"
              >
                <span className={`block rounded-full transition-all duration-300 ${active === s.id ? 'h-6 w-1.5 bg-a1 shadow-[0_0_12px_rgb(var(--a1))]' : 'h-1.5 w-1.5 bg-muted/50 group-hover:bg-a1'}`} />
              </button>
              <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border border-line/15 bg-panel px-2 py-1 font-mono text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                {s.label}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-col" role="group" aria-label="Accent color">
            {ACCENTS.map((a) => (
              <button
                key={a.id} onClick={() => setAccent(a.id)} aria-label={`${a.label} accent`} aria-pressed={accent === a.id} title={a.label}
                className="grid h-7 w-7 place-items-center rounded-full"
              >
                <span
                  className={`block h-4 w-4 rounded-full ring-offset-2 ring-offset-bg transition ${accent === a.id ? 'ring-2 ring-ink/70' : 'opacity-70'}`}
                  style={{ backgroundImage: `linear-gradient(135deg, ${a.swatch[0]}, ${a.swatch[1]})` }}
                />
              </button>
            ))}
          </div>
          <button onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} className="grid h-11 w-11 place-items-center rounded-xl text-muted hover:text-a1">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button onClick={onOpenCommand} aria-label="Open command bar (Ctrl+K)" title="Ctrl+K" className="grid h-11 w-11 place-items-center rounded-xl text-muted hover:text-a1">
            <SearchIcon />
          </button>
        </div>
      </nav>

      {/* Mobile / tablet: top bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-line/10 bg-bg/80 px-4 py-2 backdrop-blur-xl lg:hidden">
        <Logo name={name} />
        <div className="flex items-center gap-1">
          <button onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} className="grid h-11 w-11 place-items-center rounded-xl text-muted">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button onClick={onOpenCommand} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-xl text-muted">
            <MenuIcon />
          </button>
        </div>
      </header>
    </>
  );
}
