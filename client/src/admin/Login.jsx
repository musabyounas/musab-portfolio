import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { inputCls } from './ui';

export default function Login() {
  const { status, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (status === 'in') return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try { await login(email, password); }
    catch (err) { setError(err.status === 429 ? err.message : err.errors ? 'Enter a valid email and password.' : err.message); }
    finally { setBusy(false); }
  };

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="panel w-full max-w-sm space-y-4 p-6 sm:p-8" aria-label="Admin login">
        <p className="font-mono text-sm text-a1">$ sudo admin</p>
        <h1 className="font-display text-3xl font-bold">Sign in</h1>
        <div>
          <label htmlFor="a-email" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">Email</label>
          <input id="a-email" type="email" autoComplete="username" required className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="a-pass" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">Password</label>
          <input id="a-pass" type="password" autoComplete="current-password" required className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p role="alert" className="text-sm text-hot">{error}</p>}
        <button className="btn-primary w-full disabled:opacity-60" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <a href="/" className="block text-center font-mono text-xs text-muted hover:text-a1">← back to portfolio</a>
      </form>
    </main>
  );
}
