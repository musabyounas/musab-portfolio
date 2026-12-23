import { useEffect, useRef, useState } from 'react';
import { SECTIONS, scrollToSection } from '../lib/sections';
import { useTheme, ACCENTS } from '../context/ThemeContext';
import { API_URL } from '../lib/api';

const CHIPS = ['about', 'skills', 'projects', 'hire --me', 'resume'];

/**
 * Interactive terminal. Typing (or tapping a chip) runs a command that scrolls to a
 * section or changes the theme. Everything it prints comes from the loaded profile data.
 */
export default function Terminal({ data }) {
  const { profile, skills, projects } = data;
  const { setTheme, setAccent, toggleTheme } = useTheme();
  const [lines, setLines] = useState([{ t: 'out', text: 'Welcome. Type "help" or tap a command below.' }]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const input = useRef(null);
  const body = useRef(null);

  useEffect(() => { body.current && (body.current.scrollTop = body.current.scrollHeight); }, [lines]);

  const print = (...texts) => texts.flat().map((text) => ({ t: 'out', text }));

  const run = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const [name, ...args] = cmd.toLowerCase().split(/\s+/);
    const echo = { t: 'cmd', text: cmd };
    let out = [];

    const go = (id, msg) => { scrollToSection(id); out = print(msg); };
    const section = SECTIONS.find((s) => s.cmd === name);

    if (name === 'clear') { setLines([]); return; }
    else if (name === 'help') {
      out = print(
        'about · skills · experience · projects · awards · contact',
        'hire --me     jump to the contact form',
        'resume        download my CV',
        'whoami        who am I',
        'ls            list sections',
        'theme [dark|light]   accent [aervis|nebula|glacier]',
        'github · linkedin    open a profile',
        'clear'
      );
    } else if (name === 'whoami') out = print(`${profile.name}, ${profile.title}`, profile.location);
    else if (name === 'ls') out = print(SECTIONS.map((s) => s.cmd).join('  '));
    else if (name === 'skills' && skills?.length) { go('skills', `→ ${skills.length} skills: ${skills.slice(0, 6).map((s) => s.name).join(', ')}…`); }
    else if (name === 'projects' && projects?.length) { go('projects', `→ ${projects.length} projects`); }
    else if (name === 'hire') go('contact', '→ opening contact. Let\'s talk.');
    else if (section) go(section.id, `→ ${section.label.toLowerCase()}`);
    else if (name === 'resume') { window.open(`${API_URL}/profile/resume`, '_blank', 'noopener'); out = print('→ downloading resume…'); }
    else if (name === 'theme') {
      if (args[0] === 'dark' || args[0] === 'light') { setTheme(args[0]); out = print(`theme set to ${args[0]}`); }
      else { toggleTheme(); out = print('theme toggled'); }
    } else if (name === 'accent') {
      const a = ACCENTS.find((x) => x.id === args[0]);
      out = a ? (setAccent(a.id), print(`accent set to ${a.id}`)) : print('usage: accent aervis | nebula | glacier');
    } else if (name === 'github' || name === 'linkedin') {
      const s = profile.socials?.find((x) => x.key === name && x.url);
      if (s) { window.open(s.url, '_blank', 'noopener'); out = print(`→ opening ${s.label}`); } else out = print(`${name}: link not set`);
    } else out = [{ t: 'err', text: `command not found: ${name}. Try "help".` }];

    setLines((l) => [...l, echo, ...out]);
    setHistory((h) => [cmd, ...h].slice(0, 30));
    setHIndex(-1);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') { run(value); setValue(''); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const i = Math.min(hIndex + 1, history.length - 1); if (history[i] !== undefined) { setHIndex(i); setValue(history[i]); } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); const i = hIndex - 1; setHIndex(i); setValue(i >= 0 ? history[i] : ''); }
  };

  return (
    <div className="panel overflow-hidden shadow-2xl shadow-black/30" onClick={() => input.current?.focus()}>
      <div className="flex items-center gap-2 border-b border-line/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-hot/80" /><span className="h-3 w-3 rounded-full bg-[#FBBF24]/80" /><span className="h-3 w-3 rounded-full bg-a1/80" />
        <span className="ml-2 font-mono text-xs text-muted">musab@portfolio: ~</span>
      </div>
      <div ref={body} role="log" aria-live="polite" className="thin-scroll h-56 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed sm:h-64 sm:text-[13px]">
        {lines.map((l, i) => (
          <p key={i} className={l.t === 'cmd' ? 'text-ink' : l.t === 'err' ? 'text-hot' : 'text-muted'}>
            {l.t === 'cmd' && <span className="text-a1">$ </span>}{l.text}
          </p>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-line/10 px-4 py-2 font-mono text-sm">
        <span className="text-a1" aria-hidden="true">$</span>
        <input
          ref={input} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown}
          aria-label="Terminal command input" autoComplete="off" autoCapitalize="off" spellCheck="false"
          placeholder="type a command…"
          className="h-10 w-full bg-transparent text-base outline-none placeholder:text-muted/70 sm:text-sm"
        />
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line/10 px-4 py-3">
        {CHIPS.map((c) => (
          <button key={c} onClick={() => run(c)} className="chip min-h-[36px] hover:border-a1/60 hover:text-a1">{c}</button>
        ))}
      </div>
    </div>
  );
}
