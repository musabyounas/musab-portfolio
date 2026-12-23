import SocialBar from './SocialBar';
import { scrollToSection } from '../lib/sections';
import { ArrowIcon } from './icons';

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-line/10 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="mt-1 font-mono text-xs text-muted">© {new Date().getFullYear()} · {profile.location} · Built with MongoDB, Express, React, Node</p>
        </div>
        <SocialBar socials={profile.socials} />
        <button onClick={() => scrollToSection('home')} className="btn-ghost">
          Back to top <ArrowIcon className="-rotate-90" size={16} />
        </button>
      </div>
    </footer>
  );
}
