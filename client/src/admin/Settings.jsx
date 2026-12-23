import { useState } from 'react';
import { PageTitle, inputCls, useToast } from './ui';
import { useAuth } from './AuthContext';

export default function Settings() {
  const { call, admin } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.newPassword !== form.confirm) return setError('The new passwords do not match.');
    setBusy(true);
    try {
      await call('/auth/password', { method: 'PUT', body: { currentPassword: form.currentPassword, newPassword: form.newPassword } });
      toast('Password updated'); setForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) { setError(err.errors?.newPassword || err.message); }
    finally { setBusy(false); }
    return undefined;
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <PageTitle title="Settings" />
      <form onSubmit={submit} className="panel max-w-md space-y-4 p-5 sm:p-6">
        <p className="text-sm text-muted">Signed in as <span className="text-ink">{admin?.email}</span></p>
        <h2 className="font-display text-lg font-bold">Change password</h2>
        {[['currentPassword', 'Current password', 'current-password'], ['newPassword', 'New password (12+ characters)', 'new-password'], ['confirm', 'Confirm new password', 'new-password']].map(([k, label, ac]) => (
          <div key={k}>
            <label htmlFor={`s-${k}`} className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">{label}</label>
            <input id={`s-${k}`} type="password" autoComplete={ac} required className={inputCls} value={form[k]} onChange={set(k)} />
          </div>
        ))}
        {error && <p role="alert" className="text-sm text-hot">{error}</p>}
        <button className="btn-primary disabled:opacity-60" disabled={busy}>{busy ? 'Saving…' : 'Update password'}</button>
      </form>
    </>
  );
}
