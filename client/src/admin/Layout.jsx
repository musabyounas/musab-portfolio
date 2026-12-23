import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useTheme } from '../context/ThemeContext';
import { MenuIcon, MoonIcon, SunIcon, CloseIcon } from '../components/icons';

const NAV = [
  ['/admin', 'Dashboard', true], ['/admin/profile', 'Profile'], ['/admin/projects', 'Projects'], ['/admin/skills', 'Skills'],
  ['/admin/experience', 'Experience'], ['/admin/education', 'Education'], ['/admin/certificates', 'Certificates'],
  ['/admin/testimonials', 'Testimonials'], ['/admin/posts', 'Learning Journey'], ['/admin/messages', 'Inbox'], ['/admin/settings', 'Settings'],
];

export default function Layout() {
  const { call, logout, admin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  // refresh the unread badge when navigating
  useEffect(() => { call('/analytics/summary').then((s) => setUnread(s.unreadMessages)).catch(() => {}); }, [call, pathname]);

  const link = ({ isActive }) => `flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm transition ${isActive ? 'bg-a1/15 font-semibold text-a1' : 'text-muted hover:text-ink'}`;

  const nav = (
    <nav aria-label="Admin" className="flex h-full flex-col">
      <p className="hidden px-4 pb-4 pt-2 font-display text-lg font-bold gradient-text lg:block">Command Center</p>
      <ul className="flex-1 space-y-1 overflow-y-auto">
        {NAV.map(([to, label, end]) => (
          <li key={to}>
            <NavLink to={to} end={end} className={link}>
              {label}
              {label === 'Inbox' && unread > 0 && <span className="rounded-full bg-hot px-2 py-0.5 font-mono text-[11px] text-onaccent" aria-label={`${unread} unread`}>{unread}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="space-y-1 border-t border-line/10 pt-3">
        <a href="/" target="_blank" rel="noopener noreferrer" className={link({ isActive: false })}>View site ↗</a>
        <button onClick={toggleTheme} className={`${link({ isActive: false })} w-full`}>{theme === 'dark' ? 'Light mode' : 'Dark mode'}{theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}</button>
        <button onClick={logout} className={`${link({ isActive: false })} w-full`}>Sign out</button>
        <p className="truncate px-4 pt-1 font-mono text-[11px] text-muted">{admin?.email}</p>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-line/10 bg-panel/40 p-3 lg:block">{nav}</aside>

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line/10 bg-bg/85 px-4 py-2 backdrop-blur lg:hidden">
        <p className="font-display font-bold gradient-text">Command Center</p>
        <button onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-xl text-muted">{open ? <CloseIcon /> : <MenuIcon />}</button>
      </header>
      {open && <div className="fixed inset-x-0 bottom-0 top-[57px] z-30 overflow-y-auto bg-bg p-3 lg:hidden">{nav}</div>}

      <main id="admin-main" className="mx-auto w-full max-w-4xl p-4 sm:p-8"><Outlet /></main>
    </div>
  );
}
