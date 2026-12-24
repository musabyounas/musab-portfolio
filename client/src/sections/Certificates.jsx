import { useState } from 'react';
import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';
import Modal from '../components/Modal';
import { CertIcon, ExternalIcon } from '../components/icons';

export default function Certificates({ data }) {
  const [open, setOpen] = useState(null);
  const isPdf = (url) => typeof url === 'string' && /\.pdf(?:$|[?#])/i.test(url);
  return (
    <Section id="certificates" index={6} kicker="honours & awards" title="Certifications">
      <div className="grid gap-4 md:grid-cols-2">
        {data.certificates.map((c, i) => (
          <motion.div key={c._id} {...reveal(i)}>
            <GlowCard className="flex h-full flex-col p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-a1/10 text-a1"><CertIcon size={24} /></span>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
              <div className="mt-auto pt-5">
                <button onClick={() => setOpen(c)} className="btn-ghost">View certificate</button>
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title || ''} wide>
        {open && (open.imageUrl ? (
          isPdf(open.imageUrl)
            ? <iframe src={open.imageUrl} title={`${open.title} certificate PDF`} className="h-[70vh] w-full rounded-xl border border-line/15" />
            : <img src={open.imageUrl} alt={`${open.title}, issued by ${open.issuer}`} className="w-full rounded-xl border border-line/15" />
        ) : (
          <div className="rounded-xl border border-dashed border-line/25 p-8 text-center">
            <p className="font-display text-lg">{open.title}</p>
            <p className="mt-1 text-sm text-muted">{open.issuer}</p>
            <p className="mt-4 font-mono text-xs text-hot">Certificate image not uploaded yet. Add it from the admin panel.</p>
          </div>
        ))}
        {open?.credentialUrl && <a className="btn-primary mt-4" href={open.credentialUrl} target="_blank" rel="noopener noreferrer">Verify credential <ExternalIcon size={16} /></a>}
      </Modal>
    </Section>
  );
}
