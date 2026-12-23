import { createContext, useContext, useEffect, useState } from 'react';
import { api, track } from '../lib/api';

const DataContext = createContext(null);

const ENDPOINTS = {
  profile: '/profile',
  skills: '/skills',
  experience: '/experience',
  education: '/education',
  certificates: '/certificates',
  projects: '/projects',
  testimonials: '/testimonials',
  posts: '/posts',
};

/** Loads all portfolio content from the API once and counts one visit per browser session. */
export function DataProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });

  const load = () => {
    setState({ status: 'loading', data: null, error: null });
    const keys = Object.keys(ENDPOINTS);
    Promise.all(keys.map((k) => api(ENDPOINTS[k])))
      .then((results) => {
        const data = Object.fromEntries(keys.map((k, i) => [k, results[i]]));
        setState({ status: 'ready', data, error: null });
      })
      .catch((error) => setState({ status: 'error', data: null, error }));
  };

  useEffect(() => {
    load();
    try {
      if (!sessionStorage.getItem('viewed')) {
        sessionStorage.setItem('viewed', '1');
        track('/analytics/view');
      }
    } catch {
      track('/analytics/view');
    }
  }, []);

  return <DataContext.Provider value={{ ...state, reload: load }}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
