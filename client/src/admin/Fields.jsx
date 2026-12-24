import { useState } from 'react';
import { inputCls, useToast } from './ui';
import { useAuth } from './AuthContext';
import { CloseIcon } from '../components/icons';

/**
 * Schema-driven form fields. A field is { name, label, type, ...options }.
 * Types: text url email number textarea checkbox select tags lines image images repeater
 */

/** Comma- or line-separated list editor. Keeps raw text locally so typing separators isn't swallowed. */
function ListText({ id, value, onChange, separator, rows, placeholder }) {
  const join = separator === ',' ? ', ' : '\n';
  const [raw, setRaw] = useState((value || []).join(join));
  const commit = (text) => {
    setRaw(text);
    onChange(text.split(separator === ',' ? ',' : '\n').map((s) => s.trim()).filter(Boolean));
  };
  return rows ? (
    <textarea id={id} rows={rows} className={`${inputCls} resize-y`} value={raw} onChange={(e) => commit(e.target.value)} placeholder={placeholder} />
  ) : (
    <input id={id} className={inputCls} value={raw} onChange={(e) => commit(e.target.value)} placeholder={placeholder} />
  );
}

/** Image or PDF URL field with an upload button and preview. */
function ImageInput({ id, value, onChange, allowPdf = false }) {
  const { upload } = useAuth();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const isPdf = typeof value === 'string' && /\.pdf(?:$|[?#])/i.test(value);
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try { const { url } = await upload(file); onChange(url); toast('Image uploaded'); }
    catch (err) { toast(err.message, 'error'); }
    finally { setBusy(false); }
  };
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input id={id} className={inputCls} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="https://… or upload" />
        <label className={`btn-ghost shrink-0 cursor-pointer ${busy ? 'opacity-60' : ''}`}>
          {busy ? 'Uploading…' : 'Upload'}
          <input type="file" accept={allowPdf ? 'image/jpeg,image/png,image/webp,application/pdf' : 'image/jpeg,image/png,image/webp'} className="sr-only" onChange={pick} disabled={busy} />
        </label>
      </div>
      {value && (allowPdf && isPdf
        ? <iframe src={value} title="Certificate PDF preview" className="h-64 w-full rounded-lg border border-line/15" />
        : <img src={value} alt="Preview" className="h-24 rounded-lg border border-line/15 object-cover" />)}
    </div>
  );
}

/** Multiple images (project screenshots). */
function ImagesInput({ value = [], onChange }) {
  const { upload } = useAuth();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const add = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try { const { url } = await upload(file); onChange([...value, url]); }
    catch (err) { toast(err.message, 'error'); }
    finally { setBusy(false); }
  };
  return (
    <div className="space-y-2">
      <ul className="flex flex-wrap gap-2">
        {value.map((src, i) => (
          <li key={src} className="relative">
            <img src={src} alt={`Screenshot ${i + 1}`} className="h-20 w-28 rounded-lg border border-line/15 object-cover" />
            <button type="button" aria-label={`Remove screenshot ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))} className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-hot text-onaccent"><CloseIcon size={14} /></button>
          </li>
        ))}
      </ul>
      <label className={`btn-ghost inline-flex cursor-pointer ${busy ? 'opacity-60' : ''}`}>
        {busy ? 'Uploading…' : 'Add screenshot'}
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={add} disabled={busy} />
      </label>
    </div>
  );
}

/** Repeating group of sub-fields (socials, services, stats). */
function Repeater({ field, value = [], onChange }) {
  const blank = () => Object.fromEntries(field.fields.map((f) => [f.name, '']));
  const update = (i, name, v) => onChange(value.map((row, j) => (j === i ? { ...row, [name]: v } : row)));
  return (
    <div className="space-y-3">
      {value.map((row, i) => (
        <div key={i} className="rounded-xl border border-line/15 p-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {field.fields.map((f) => (
              <div key={f.name} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
                <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-muted" htmlFor={`${field.name}-${i}-${f.name}`}>{f.label}</label>
                {f.type === 'textarea'
                  ? <textarea id={`${field.name}-${i}-${f.name}`} rows={3} className={inputCls} value={row[f.name] || ''} onChange={(e) => update(i, f.name, e.target.value)} />
                  : <input id={`${field.name}-${i}-${f.name}`} className={inputCls} value={row[f.name] || ''} onChange={(e) => update(i, f.name, e.target.value)} placeholder={f.placeholder} />}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="mt-2 font-mono text-xs text-hot">Remove</button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, blank()])} className="btn-ghost">+ Add {field.itemLabel || 'item'}</button>
    </div>
  );
}

function Field({ field, value, onChange, idPrefix }) {
  const id = `${idPrefix}-${field.name}`;
  switch (field.type) {
    case 'textarea':
      return <textarea id={id} rows={field.rows || 4} className={`${inputCls} resize-y`} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />;
    case 'number':
      return <input id={id} type="number" min={field.min} max={field.max} className={inputCls} value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} placeholder={field.placeholder} />;
    case 'checkbox':
      return (
        <label className="flex min-h-[44px] items-center gap-3">
          <input id={id} type="checkbox" className="h-5 w-5 accent-[rgb(var(--a1))]" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="text-sm text-muted">{field.hint || 'Enabled'}</span>
        </label>
      );
    case 'select':
      return (
        <select id={id} className={inputCls} value={value || ''} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    case 'tags': return <ListText id={id} value={value} onChange={onChange} separator="," placeholder={field.placeholder || 'comma, separated'} />;
    case 'lines': return <ListText id={id} value={value} onChange={onChange} separator={'\n'} rows={field.rows || 5} placeholder={field.placeholder || 'One item per line'} />;
    case 'image': return <ImageInput id={id} value={value} onChange={onChange} allowPdf={field.allowPdf} />;
    case 'images': return <ImagesInput value={value} onChange={onChange} />;
    case 'repeater': return <Repeater field={field} value={value} onChange={onChange} />;
    default:
      return <input id={id} type={field.type === 'url' ? 'url' : field.type === 'email' ? 'email' : 'text'} className={inputCls} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} required={field.required} />;
  }
}

export function FormFields({ fields, values, setValues, idPrefix = 'f', errors = {} }) {
  const set = (name) => (v) => setValues((cur) => ({ ...cur, [name]: v }));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
          <label htmlFor={`${idPrefix}-${f.name}`} className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
            {f.label}{f.required && <span className="text-hot"> *</span>}
          </label>
          <Field field={f} value={values[f.name]} onChange={set(f.name)} idPrefix={idPrefix} />
          {f.help && <p className="mt-1 text-xs text-muted">{f.help}</p>}
          {errors[f.name] && <p role="alert" className="mt-1 text-xs text-hot">{errors[f.name]}</p>}
        </div>
      ))}
    </div>
  );
}
