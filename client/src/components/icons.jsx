import { siGithub, siInstagram, siX, siTiktok, siWhatsapp, siLinkedin } from 'simple-icons';

/**
 * Brand icons in their original colors. GitHub and X are black/near-black brand marks,
 * which vanish on the dark theme, so those two follow the text color instead.
 */
const BRANDS = {
  github: { path: siGithub.path, color: null },
  x: { path: siX.path, color: null },
  instagram: { path: siInstagram.path, color: '#E4405F' },
  tiktok: { path: siTiktok.path, color: null, accentPair: ['#25F4EE', '#FE2C55'] },
  linkedin: { path: siLinkedin.path, color: '#0A66C2' },
  whatsapp: { path: siWhatsapp.path, color: '#25D366' },
};

export function BrandIcon({ name, size = 20, className = '' }) {
  const b = BRANDS[name];
  if (!b) return null;
  const style = b.color ? { color: b.color } : undefined;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className} style={style}>
      {b.accentPair && (
        // TikTok's signature cyan/red offset behind the white/black mark
        <>
          <path d={b.path} fill={b.accentPair[0]} transform="translate(-0.6 -0.5)" />
          <path d={b.path} fill={b.accentPair[1]} transform="translate(0.6 0.5)" />
        </>
      )}
      <path d={b.path} />
    </svg>
  );
}

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
const I = (children) => ({ size = 20, className = '' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} {...base}>{children}</svg>
);

export const SunIcon = I(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>);
export const MoonIcon = I(<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />);
export const SearchIcon = I(<><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>);
export const MailIcon = I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>);
export const PhoneIcon = I(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />);
export const PinIcon = I(<><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>);
export const DownloadIcon = I(<><path d="M12 3v12M7 11l5 5 5-5M4 21h16" /></>);
export const ArrowIcon = I(<path d="M5 12h14M13 6l6 6-6 6" />);
export const CloseIcon = I(<path d="M6 6l12 12M18 6L6 18" />);
export const ExternalIcon = I(<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />);
export const MenuIcon = I(<path d="M4 7h16M4 12h16M4 17h16" />);
export const PaletteIcon = I(<><path d="M12 3a9 9 0 100 18c1.1 0 1.7-.9 1.4-1.8-.4-1.2.4-2.2 1.6-2.2H17a4 4 0 004-4c0-5-4-10-9-10z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="15" cy="7.5" r="1" /></>);
export const CertIcon = I(<><circle cx="12" cy="9" r="5" /><path d="M9 13.5L8 21l4-2 4 2-1-7.5" /></>);
