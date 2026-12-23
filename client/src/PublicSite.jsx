import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DataProvider, useData } from './context/DataContext';
import Boot from './components/Boot';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Rail from './components/Rail';
import CommandBar from './components/CommandBar';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import { visibleSections } from './lib/sections';

function Splash({ error, onRetry }) {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      {error ? (
        <div role="alert">
          <p className="font-mono text-sm text-hot">connection refused</p>
          <p className="mt-2 max-w-sm text-muted">Could not reach the API: {error.message}. Check that the server is running and VITE_API_URL is correct.</p>
          <button onClick={onRetry} className="btn-primary mt-6">Retry</button>
        </div>
      ) : (
        <p className="font-mono text-sm text-a1" role="status">loading<span className="caret">_</span></p>
      )}
    </div>
  );
}

function Site() {
  const { status, data, error, reload } = useData();
  const [cmdOpen, setCmdOpen] = useState(false);
  const openCmd = useCallback(() => setCmdOpen(true), []);

  // Ctrl/Cmd + K toggles the command bar
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmdOpen((o) => !o); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="fixed left-3 top-3 z-[130] -translate-y-20 rounded-lg bg-a1 px-4 py-2 text-sm font-semibold text-onaccent focus:translate-y-0">Skip to content</a>
      <Boot />
      <Cursor />
      <ScrollProgress />
      {status !== 'ready' ? (
        <Splash error={error} onRetry={reload} />
      ) : (
        <>
          <Rail name={data.profile.name} sections={visibleSections(data)} onOpenCommand={openCmd} />
          <CommandBar open={cmdOpen} onClose={() => setCmdOpen(false)} profile={data.profile} sections={visibleSections(data)} />
          <WhatsAppButton number={data.profile.whatsapp} />
          <main className="lg:pl-16">
            <Home data={data} />
          </main>
        </>
      )}
    </MotionConfig>
  );
}

/** The public portfolio. The data provider lives here so /admin never loads public content or counts a visit. */
export default function PublicSite() {
  return (
    <DataProvider>
      <Site />
    </DataProvider>
  );
}
