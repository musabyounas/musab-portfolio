import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LINES = [
  'booting portfolio.os v1.0',
  'mounting /profile ............ ok',
  'mounting /projects ........... ok',
  'starting command bar (Ctrl+K) . ok',
  'ready.',
];

/** Short boot sequence on the first visit of a session. Click or press any key to skip. */
export default function Boot() {
  const seen = (() => { try { return sessionStorage.getItem('booted') === '1'; } catch { return false; } })();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [show, setShow] = useState(!seen && !reduce);
  const [count, setCount] = useState(0);

  const finish = () => {
    setShow(false);
    try { sessionStorage.setItem('booted', '1'); } catch { /* ignore */ }
  };

  useEffect(() => {
    if (!show) return undefined;
    const tick = setInterval(() => setCount((c) => c + 1), 260);
    const done = setTimeout(finish, 1700);
    const skip = () => finish();
    window.addEventListener('keydown', skip);
    return () => { clearInterval(tick); clearTimeout(done); window.removeEventListener('keydown', skip); };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status" aria-label="Loading portfolio"
          className="fixed inset-0 z-[120] grid place-items-center bg-bg px-6"
          exit={{ opacity: 0, filter: 'blur(6px)' }} transition={{ duration: 0.45 }}
          onClick={finish}
        >
          <div className="w-full max-w-md font-mono text-xs text-a1 sm:text-sm">
            {LINES.slice(0, count).map((l) => <p key={l} className="py-0.5">{'> '}{l}</p>)}
            <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-a1" />
            <p className="mt-6 text-muted">click or press any key to skip</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
