import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);
export const ACCENTS = [
  { id: 'aervis', label: 'AERVIS Blue', swatch: ['#3B82F6', '#22D3EE'] },
  { id: 'nebula', label: 'Nebula Purple', swatch: ['#A78BFA', '#3B82F6'] },
  { id: 'glacier', label: 'Glacier Cyan', swatch: ['#22D3EE', '#A78BFA'] },
];

// localStorage can throw (private mode, blocked data): always guard it.
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } };

export function ThemeProvider({ children }) {
  const root = document.documentElement;
  const [theme, setThemeState] = useState(root.dataset.theme || 'dark');
  const [accent, setAccentState] = useState(root.dataset.accent || 'aervis');

  useEffect(() => { root.dataset.theme = theme; }, [theme, root]);
  useEffect(() => { root.dataset.accent = accent; }, [accent, root]);

  const setTheme = useCallback((t) => { setThemeState(t); write('theme', t); }, []);
  const setAccent = useCallback((a) => { setAccentState(a); write('accent', a); }, []);
  const toggleTheme = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme]);

  const value = useMemo(() => ({ theme, accent, setTheme, setAccent, toggleTheme }), [theme, accent, setTheme, setAccent, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
