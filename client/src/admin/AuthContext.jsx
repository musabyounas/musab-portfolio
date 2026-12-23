import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, uploadFile } from '../lib/api';

const AuthContext = createContext(null);
const KEY = 'admin_token';

// localStorage may throw (private mode / blocked): fall back to memory for the session.
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* ignore */ } };

export function AuthProvider({ children }) {
  const [token, setToken] = useState(read);
  const [admin, setAdmin] = useState(null);
  const [status, setStatus] = useState(token ? 'checking' : 'out'); // checking | in | out

  const logout = useCallback(() => { write(null); setToken(null); setAdmin(null); setStatus('out'); }, []);

  // Verify a stored token once on load.
  useEffect(() => {
    if (!token || status !== 'checking') return;
    api('/auth/me', { token }).then((a) => { setAdmin(a); setStatus('in'); }).catch(() => logout());
  }, [token, status, logout]);

  const login = useCallback(async (email, password) => {
    const res = await api('/auth/login', { method: 'POST', body: { email, password } });
    write(res.token); setToken(res.token); setAdmin(res.admin); setStatus('in');
  }, []);

  /** Authenticated API call. A 401 anywhere logs the admin out (expired or revoked token). */
  const call = useCallback(
    (path, opts = {}) => api(path, { ...opts, token }).catch((e) => { if (e.status === 401 && path !== '/auth/password') logout(); throw e; }),
    [token, logout]
  );
  const upload = useCallback(
    (file, path = '/uploads') => uploadFile(path, file, token).catch((e) => { if (e.status === 401) logout(); throw e; }),
    [token, logout]
  );

  const value = useMemo(() => ({ status, admin, login, logout, call, upload }), [status, admin, login, logout, call, upload]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
