import { BrandIcon } from './icons';

/** Brand-colored social icons. Entries without a URL render as inert icons. */
export default function SocialBar({ socials = [], className = '' }) {
  const shown = socials.filter((s) => ['github', 'linkedin', 'instagram', 'x', 'tiktok'].includes(s.key));
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Social links">
      {shown.map((s) => {
        const cls = 'grid h-11 w-11 place-items-center rounded-xl border border-line/15 bg-panel/60 transition hover:-translate-y-0.5 hover:border-a1/60';
        return (
          <li key={s.key}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} title={s.label} className={cls}>
                <BrandIcon name={s.key} />
              </a>
            ) : (
              <span aria-label={`${s.label} (link coming soon)`} title={`${s.label}: coming soon`} className={`${cls} opacity-50`}>
                <BrandIcon name={s.key} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
