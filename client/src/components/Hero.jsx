import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ParticleField from './ParticleField';
import Terminal from './Terminal';
import Magnetic from './Magnetic';
import SocialBar from './SocialBar';
import { ArrowIcon, DownloadIcon } from './icons';
import { scrollToSection } from '../lib/sections';
import { API_URL } from '../lib/api';

/** Types and deletes each role in turn. Static text when motion is reduced. */
function useRotatingText(words) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (!words?.length) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(words[0]); return undefined; }
    let w = 0, c = 0, deleting = false, t;
    const step = () => {
      const word = words[w];
      c += deleting ? -1 : 1;
      setText(word.slice(0, c));
      let delay = deleting ? 35 : 75;
      if (!deleting && c === word.length) { deleting = true; delay = 1600; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      t = setTimeout(step, delay);
    };
    t = setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function Avatar({ profile }) {
  if (profile.avatarUrl) {
    return <img src={profile.avatarUrl} alt={`Portrait of ${profile.name}`} width="72" height="72" className="h-[72px] w-[72px] rounded-2xl object-cover ring-2 ring-a1/60" />;
  }
  const initials = profile.name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <div aria-hidden="true" className="grid h-[72px] w-[72px] place-items-center rounded-2xl font-display text-2xl font-bold text-onaccent" style={{ backgroundImage: 'linear-gradient(135deg, rgb(var(--a1)), rgb(var(--a2)))' }}>
      {initials}
    </div>
  );
}

export default function Hero({ data }) {
  const { profile } = data;
  const role = useRotatingText(profile.roles);
  const [first, ...rest] = profile.name.split(' ');

  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 outline-none lg:pt-12">
      <ParticleField />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
          <div className="flex items-center gap-4">
            <Avatar profile={profile} />
            <span className="chip border-a1/40 text-a1"><span className="mr-2 h-2 w-2 rounded-full bg-a1 shadow-[0_0_8px_rgb(var(--a1))]" />Seeking opportunities</span>
          </div>
          <p className="mt-8 font-mono text-sm text-a1">$ whoami</p>
          <h1 className="mt-2 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            {first}<br /><span className="gradient-text">{rest.join(' ')}</span>
          </h1>
          <p className="mt-5 h-8 font-mono text-lg text-ink sm:text-xl" aria-live="off">
            <span className="text-muted">&gt; </span>{role}<span className="caret ml-0.5 inline-block h-5 w-2 translate-y-1 bg-a1" />
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.title}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic><button onClick={() => scrollToSection('projects')} className="btn-primary">View projects <ArrowIcon size={16} /></button></Magnetic>
            <Magnetic><a href={`${API_URL}/profile/resume`} className="btn-ghost"><DownloadIcon size={16} /> Resume</a></Magnetic>
            <Magnetic><button onClick={() => scrollToSection('contact')} className="btn-ghost">Hire me</button></Magnetic>
          </div>
          <SocialBar socials={profile.socials} className="mt-8" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
          <Terminal data={data} />
        </motion.div>
      </div>
    </section>
  );
}
