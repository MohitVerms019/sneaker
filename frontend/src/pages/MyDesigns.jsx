import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Loader2, Plus, Sparkles, Trash2, X } from 'lucide-react';
import DesignCard from '../components/DesignCard.jsx';
import { EmptyState, ErrorState, PageLoader } from '../components/States.jsx';
import { useDesign } from '../context/DesignContext.jsx';
import { deleteDesign, errorMessage, getDesigns } from '../services/api.js';

export default function MyDesigns() {
  const { notify } = useDesign();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setDesigns(await getDesigns());
    } catch (error) {
      setLoadError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!pendingDelete) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape' && !deleting) setPendingDelete(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pendingDelete, deleting]);

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteDesign(pendingDelete._id);
      setDesigns((current) => current.filter((design) => design._id !== pendingDelete._id));
      notify(`“${pendingDelete.name}” deleted.`);
      setPendingDelete(null);
    } catch (error) {
      setDeleteError(errorMessage(error));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="container-page pb-10 pt-10 sm:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-neutral-400">The archive</p>
          <h1 className="mt-3 font-display text-[clamp(2.8rem,7vw,5.5rem)] font-black uppercase leading-[0.82] tracking-[-0.05em]">
            My designs<span className="text-volt">.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500">
            Every colourway you have saved, ready to preview, edit or remove. Designs persist in MongoDB.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-black/10 bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
            {designs.length} saved
          </span>
          <Link
            to="/studio/air-force-1"
            className="inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-ink hover:text-paper"
          >
            <Plus className="h-4 w-4" />
            New design
          </Link>
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <PageLoader label="Loading your designs" />
        ) : loadError ? (
          <ErrorState
            title="Could not load your designs"
            message={loadError}
            onRetry={load}
            action={
              <Link
                to="/collection"
                className="rounded-full border border-black/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-ink"
              >
                Browse collection
              </Link>
            }
          />
        ) : designs.length === 0 ? (
          <EmptyState
            icon={<Sparkles className="h-6 w-6" />}
            title="No designs yet"
            message="Pick a silhouette, build a colourway and save it. Your saved designs will show up here."
            action={
              <Link
                to="/studio/air-force-1"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-paper transition hover:bg-neutral-800"
              >
                <Plus className="h-4 w-4" />
                Create your first design
              </Link>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {designs.map((design) => (
              <DesignCard key={design._id} design={design} onDelete={setPendingDelete} />
            ))}
          </div>
        )}
      </div>

      {pendingDelete ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-md rounded-3xl border border-black/10 bg-paper p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-red-100 text-red-600">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <button
                type="button"
                onClick={() => !deleting && setPendingDelete(null)}
                aria-label="Close dialog"
                className="grid h-8 w-8 place-items-center rounded-full text-neutral-400 transition hover:bg-black/5 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h2 id="delete-title" className="mt-4 font-display text-2xl font-black tracking-[-0.02em]">
              Delete this design?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              <span className="font-semibold text-ink">“{pendingDelete.name}”</span> will be permanently removed from
              the archive. This cannot be undone.
            </p>

            {deleteError ? (
              <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-700">
                {deleteError}
              </p>
            ) : null}

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                disabled={deleting}
                className="rounded-full border border-black/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-600 transition hover:border-ink hover:text-ink disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                {deleting ? 'Deleting…' : 'Delete design'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
