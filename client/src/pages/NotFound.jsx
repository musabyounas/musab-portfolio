import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-a1">$ cd {typeof window !== 'undefined' ? window.location.pathname : '/'}</p>
        <h1 className="mt-3 font-display text-6xl font-bold gradient-text">404</h1>
        <p className="mt-3 text-muted">bash: no such page.</p>
        <Link to="/" className="btn-primary mt-8">Back home</Link>
      </div>
    </main>
  );
}
