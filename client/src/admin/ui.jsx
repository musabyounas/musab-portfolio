import { createContext, useCallback, useContext, useState } from 'react';
import Modal from '../components/Modal';

/* Toasts ------------------------------------------------------------ */
const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((message, kind = 'ok') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);
  return (
    <ToastContext.Provider value={push}>
      {children}
      <div role="status" aria-live="polite" className="fixed bottom-4 left-1/2 z-[140] flex -translate-x-1/2 flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className={`rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur ${t.kind === 'error' ? 'border-hot/50 bg-panel text-hot' : 'border-a1/50 bg-panel text-a1'}`}>{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/* Confirm dialog ----------------------------------------------------- */
export function ConfirmModal({ open, title, message, confirmLabel = 'Delete', onConfirm, onCancel, busy }) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button className="btn-ghost" onClick={onCancel}>Cancel</button>
        <button className="btn bg-hot text-onaccent disabled:opacity-60" onClick={onConfirm} disabled={busy}>{busy ? 'Working…' : confirmLabel}</button>
      </div>
    </Modal>
  );
}

export const inputCls = 'w-full rounded-xl border border-line/20 bg-bg/60 px-3 py-2.5 text-base outline-none transition placeholder:text-muted/60 focus:border-a1 sm:text-sm';
export const PageTitle = ({ title, children }) => (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
    <h1 className="font-display text-2xl font-bold sm:text-3xl">{title}</h1>
    <div className="flex gap-2">{children}</div>
  </div>
);
