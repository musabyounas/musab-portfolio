/** Single source of truth for navigation, the rail and the command bar. */
export const SECTIONS = [
  { id: 'home', label: 'Home', cmd: 'home' },
  { id: 'about', label: 'About', cmd: 'about' },
  { id: 'skills', label: 'Skills', cmd: 'skills' },
  { id: 'experience', label: 'Experience', cmd: 'experience' },
  { id: 'projects', label: 'Projects', cmd: 'projects' },
  { id: 'education', label: 'Education', cmd: 'education' },
  { id: 'certificates', label: 'Awards', cmd: 'awards' },
  { id: 'services', label: 'Services', cmd: 'services' },
  { id: 'testimonials', label: 'Testimonials', cmd: 'testimonials' },
  { id: 'journey', label: 'Journey', cmd: 'journey' },
  { id: 'contact', label: 'Contact', cmd: 'contact' },
];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  // move focus for keyboard / screen-reader users without scrolling again
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  return true;
}

/** Hide nav entries for sections that have no content yet. */
export function visibleSections(data) {
  const empty = {
    services: !data.profile?.services?.length,
    testimonials: !data.testimonials?.length,
    journey: !data.posts?.length,
  };
  return SECTIONS.filter((s) => !empty[s.id]);
}
