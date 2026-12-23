import { siWhatsapp } from 'simple-icons';

/** Floating WhatsApp button. Hidden when the profile has no WhatsApp number. */
export default function WhatsAppButton({ number }) {
  const digits = String(number || '').replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent('Hi Musab, I found your portfolio and would like to talk.');
  return (
    <a
      href={`https://wa.me/${digits}?text=${text}`} target="_blank" rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-lg shadow-black/30 transition hover:scale-105 sm:bottom-6 sm:right-6"
    >
      {/* white glyph on the brand-green circle */}
      <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" aria-hidden="true"><path d={siWhatsapp.path} /></svg>
    </a>
  );
}
