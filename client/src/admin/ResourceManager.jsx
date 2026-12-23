import { useCallback, useEffect, useState } from 'react';
import Modal from '../components/Modal';
import { FormFields } from './Fields';
import { ConfirmModal, PageTitle, useToast } from './ui';
import { useAuth } from './AuthContext';

/** Generic list + create/edit/delete screen driven by a config from resources.js. */
export default function ResourceManager({ config }) {
  const { call } = useAuth();
  const toast = useToast();
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null); // null | { id?, values }
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const load = useCallback(() => {
    setItems(null); setError('');
    call(config.endpoint).then(setItems).catch((e) => setError(e.message));
  }, [call, config.endpoint]);
  useEffect(load, [load]);

  const openNew = () => { setErrors({}); setFormKey((k) => k + 1); setEditing({ values: { ...config.defaults } }); };
  const openEdit = (item) => { setErrors({}); setFormKey((k) => k + 1); setEditing({ id: item._id, values: { ...config.defaults, ...item } }); };

  const setValues = (updater) => setEditing((cur) => ({ ...cur, values: typeof updater === 'function' ? updater(cur.values) : updater }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true); setErrors({});
    try {
      const { values, id } = editing;
      await call(id ? `${config.endpoint}/${id}` : config.endpoint, { method: id ? 'PUT' : 'POST', body: values });
      toast(`${config.singular[0].toUpperCase()}${config.singular.slice(1)} ${id ? 'updated' : 'created'}`);
      setEditing(null); load();
    } catch (err) {
      setErrors(err.errors || {});
      toast(err.message, 'error');
    } finally { setSaving(false); }
  };

  const remove = async () => {
    setSaving(true);
    try {
      await call(`${config.endpoint}/${toDelete._id}`, { method: 'DELETE' });
      toast('Deleted'); setToDelete(null); load();
    } catch (err) { toast(err.message, 'error'); }
    finally { setSaving(false); }
  };

  return (
    <>
      <PageTitle title={config.title}><button className="btn-primary" onClick={openNew}>+ New {config.singular}</button></PageTitle>

      {error && <p role="alert" className="rounded-xl border border-hot/40 p-4 text-hot">{error}</p>}
      {!items && !error && <p className="font-mono text-sm text-muted" role="status">loading…</p>}
      {items?.length === 0 && <p className="panel p-8 text-center text-muted">Nothing here yet. Add your first {config.singular}.</p>}

      <ul className="space-y-2">
        {items?.map((item) => {
          const r = config.row(item);
          return (
            <li key={item._id} className="panel flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="truncate font-medium">{r.title}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                  <span>{r.meta}</span>
                  {r.badges.filter(Boolean).map((b) => <span key={b} className={b === 'placeholder' || b === 'draft' || b === 'hidden' ? 'tag-placeholder' : 'chip border-a1/40 text-a1'}>{b}</span>)}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="btn-ghost" onClick={() => openEdit(item)} aria-label={`Edit ${r.title}`}>Edit</button>
                <button className="btn-ghost hover:!border-hot/60 hover:!text-hot" onClick={() => setToDelete(item)} aria-label={`Delete ${r.title}`}>Delete</button>
              </div>
            </li>
          );
        })}
      </ul>

      <Modal open={!!editing} onClose={() => !saving && setEditing(null)} title={editing?.id ? `Edit ${config.singular}` : `New ${config.singular}`} wide>
        {editing && (
          <form onSubmit={save} className="space-y-6">
            <FormFields key={formKey} fields={config.fields} values={editing.values} setValues={setValues} errors={errors} idPrefix={`res-${formKey}`} />
            <div className="flex justify-end gap-3 border-t border-line/10 pt-4">
              <button type="button" className="btn-ghost" onClick={() => setEditing(null)} disabled={saving}>Cancel</button>
              <button type="submit" className="btn-primary disabled:opacity-60" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmModal
        open={!!toDelete} busy={saving} onCancel={() => setToDelete(null)} onConfirm={remove}
        title={`Delete ${config.singular}?`} message={`"${toDelete ? config.row(toDelete).title : ''}" will be removed permanently.`}
      />
    </>
  );
}
