import { useEffect, useState } from 'react';
import { FormFields } from './Fields';
import { PageTitle, useToast } from './ui';
import { useAuth } from './AuthContext';
import { API_URL } from '../lib/api';

const SOCIAL_KEYS = 'github, linkedin, instagram, x, tiktok';
const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', required: true, half: true },
  { name: 'title', label: 'Headline', type: 'text', half: true },
  { name: 'roles', label: 'Rotating hero roles', type: 'tags', help: 'Typed one after another in the hero' },
  { name: 'summary', label: 'Summary', type: 'textarea', rows: 4 },
  { name: 'about', label: 'About text', type: 'textarea', rows: 6, help: 'Blank line = new paragraph' },
  { name: 'location', label: 'Location', type: 'text', half: true },
  { name: 'email', label: 'Email', type: 'email', half: true },
  { name: 'phone', label: 'Phone', type: 'text', half: true },
  { name: 'whatsapp', label: 'WhatsApp number', type: 'text', half: true, help: 'Digits with country code, e.g. 923341686292' },
  { name: 'avatarUrl', label: 'Avatar photo', type: 'image' },
  { name: 'socials', label: 'Social links', type: 'repeater', itemLabel: 'link', help: `Key must be one of: ${SOCIAL_KEYS}. Leave the URL empty to show an inert icon.`,
    fields: [{ name: 'key', label: 'Key', placeholder: 'github' }, { name: 'label', label: 'Label', placeholder: 'GitHub' }, { name: 'url', label: 'URL', placeholder: 'https://…' }] },
  { name: 'services', label: 'Services', type: 'repeater', itemLabel: 'service',
    fields: [{ name: 'title', label: 'Title' }, { name: 'description', label: 'Description', type: 'textarea' }] },
  { name: 'stats', label: 'Stats', type: 'repeater', itemLabel: 'stat', help: 'Only add numbers that are true. They show in the About section.',
    fields: [{ name: 'label', label: 'Label', placeholder: 'Projects delivered' }, { name: 'value', label: 'Value', placeholder: '10+' }] },
];

/** Profile editor + resume upload. */
export default function ProfileEditor() {
  const { call, upload } = useAuth();
  const toast = useToast();
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => call('/profile').then(setValues).catch((e) => (e.status === 404 ? setValues({ name: '', socials: [], services: [], stats: [], roles: [] }) : toast(e.message, 'error')));
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async (e) => {
    e.preventDefault();
    setSaving(true); setErrors({});
    try {
      const saved = await call('/profile', { method: 'PUT', body: values });
      setValues(saved); toast('Profile saved');
    } catch (err) { setErrors(err.errors || {}); toast(err.message, 'error'); }
    finally { setSaving(false); }
  };

  const uploadResume = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try { await upload(file, '/profile/resume'); toast('Resume uploaded'); load(); }
    catch (err) { toast(err.message, 'error'); }
    finally { setUploading(false); }
  };

  if (!values) return <p className="font-mono text-sm text-muted" role="status">loading…</p>;

  return (
    <>
      <PageTitle title="Profile" />
      <section className="panel mb-6 p-5">
        <h2 className="font-display text-lg font-bold">Resume (PDF)</h2>
        <p className="mt-1 text-sm text-muted">
          {values.resumeUrl ? <>Current file is live. <a className="text-a1 underline" href={`${API_URL}/profile/resume`} target="_blank" rel="noopener noreferrer">Test download</a> (counts as a download). </> : 'No resume uploaded yet: the Resume buttons on the site will show an error until you add one. '}
          Downloads so far: <strong className="text-ink">{values.resumeDownloads || 0}</strong>
        </p>
        <label className={`btn-primary mt-4 inline-flex cursor-pointer ${uploading ? 'opacity-60' : ''}`}>
          {uploading ? 'Uploading…' : values.resumeUrl ? 'Replace PDF' : 'Upload PDF'}
          <input type="file" accept="application/pdf" className="sr-only" onChange={uploadResume} disabled={uploading} />
        </label>
      </section>

      <form onSubmit={save} className="panel space-y-6 p-5 sm:p-6">
        <FormFields fields={FIELDS} values={values} setValues={setValues} errors={errors} idPrefix="profile" />
        <div className="flex justify-end border-t border-line/10 pt-4">
          <button type="submit" className="btn-primary disabled:opacity-60" disabled={saving}>{saving ? 'Saving…' : 'Save profile'}</button>
        </div>
      </form>
    </>
  );
}
