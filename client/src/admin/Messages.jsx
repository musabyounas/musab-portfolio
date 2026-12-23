import { useCallback, useEffect, useState } from 'react';
import { ConfirmModal, PageTitle, useToast } from './ui';
import { useAuth } from './AuthContext';

const when = (d) => new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export default function Messages() {
  const { call } = useAuth();
  const toast = useToast();
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => call('/messages').then(setItems).catch((e) => setError(e.message)), [call]);
  useEffect(() => { load(); }, [load]);

  const setRead = async (m, read) => {
    setItems((list) => list.map((x) => (x._id === m._id ? { ...x, read } : x))); // optimistic
    try { await call(`/messages/${m._id}/read`, { method: 'PATCH', body: { read } }); }
    catch (e) { toast(e.message, 'error'); load(); }
  };

  const toggle = (m) => {
    const opening = openId !== m._id;
    setOpenId(opening ? m._id : null);
    if (opening && !m.read) setRead(m, true);
  };

  const remove = async () => {
    setBusy(true);
    try { await call(`/messages/${toDelete._id}`, { method: 'DELETE' }); toast('Message deleted'); setToDelete(null); load(); }
    catch (e) { toast(e.message, 'error'); }
    finally { setBusy(false); }
  };

  const unread = items?.filter((m) => !m.read).length || 0;

  return (
    <>
      <PageTitle title={`Inbox${unread ? ` (${unread} unread)` : ''}`} />
      {error && <p role="alert" className="text-hot">{error}</p>}
      {!items && !error && <p className="font-mono text-sm text-muted" role="status">loading…</p>}
      {items?.length === 0 && <p className="panel p-8 text-center text-muted">No messages yet.</p>}

      <ul className="space-y-2">
        {items?.map((m) => (
          <li key={m._id} className={`panel overflow-hidden ${m.read ? '' : 'border-a1/50'}`}>
            <button onClick={() => toggle(m)} aria-expanded={openId === m._id} className="flex w-full items-center gap-3 p-4 text-left">
              <span aria-label={m.read ? 'Read' : 'Unread'} className={`h-2.5 w-2.5 shrink-0 rounded-full ${m.read ? 'bg-line/30' : 'bg-a1 shadow-[0_0_8px_rgb(var(--a1))]'}`} />
              <span className="min-w-0 flex-1">
                <span className={`block truncate ${m.read ? '' : 'font-semibold'}`}>{m.name} <span className="font-normal text-muted">· {m.subject || '(no subject)'}</span></span>
                <span className="block truncate text-sm text-muted">{m.message}</span>
              </span>
              <span className="hidden shrink-0 font-mono text-xs text-muted sm:block">{when(m.createdAt)}</span>
            </button>
            {openId === m._id && (
              <div className="border-t border-line/10 p-4">
                <p className="font-mono text-xs text-muted">{m.name} &lt;{m.email}&gt; · {when(m.createdAt)}{m.emailed ? ' · emailed to you' : ''}</p>
                <p className="mt-3 whitespace-pre-wrap leading-relaxed">{m.message}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a className="btn-primary" href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || 'your message'}`)}`}>Reply by email</a>
                  <button className="btn-ghost" onClick={() => setRead(m, false)}>Mark unread</button>
                  <button className="btn-ghost hover:!border-hot/60 hover:!text-hot" onClick={() => setToDelete(m)}>Delete</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
      <ConfirmModal open={!!toDelete} busy={busy} onCancel={() => setToDelete(null)} onConfirm={remove} title="Delete message?" message={`The message from ${toDelete?.name || ''} will be removed permanently.`} />
    </>
  );
}
