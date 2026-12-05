import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CalendarDays, Palette } from 'lucide-react';
import { ErrorState, PageLoader } from '../components/States.jsx';
import DesignThumb from '../components/DesignThumb.jsx';
import { PART_LABELS } from '../data/presets.js';
import SneakerViewer from '../three/SneakerViewer.jsx';
import { errorMessage, getDesign } from '../services/api.js';

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Intl.DateTimeFormat('en', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value));
  } catch {
    return '—';
  }
};

export default function DesignPreview() {
  const { designId } = useParams();
  const [design, setDesign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setDesign(await getDesign(designId));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [designId]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <PageLoader label="Loading design" />;

  if (error) {
    return (
      <div className="container-page py-20">
        <ErrorState
          title="Design not found"
          message={error}
          onRetry={load}
          action={
            <Link
              to="/designs"
              className="rounded-full border border-black/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-ink"
            >
              Back to My Designs
            </Link>
          }
        />
      </div>
    );
  }

  if (!design) return null;

  const sneaker = design.sneakerId;
  const colorEntries = Object.entries(design.colors || {});
  const studioHref = `/studio/${sneaker?.slug || 'air-force-1'}?design=${design._id}`;

  return (
    <div className="container-page pb-10 pt-8 sm:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/designs"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 transition hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          My Designs
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-500">
          <CalendarDays className="h-3 w-3" />
          Saved {formatDate(design.createdAt)}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-neutral-400">
            {sneaker?.name || 'Sneaker design'}
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.6rem,6vw,5rem)] font-black uppercase leading-[0.84] tracking-[-0.045em]">
            {design.name}
            <span className="text-volt">.</span>
          </h1>
        </div>
        <Link
          to={studioHref}
          className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-paper transition hover:bg-neutral-800"
        >
          Open in Studio
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(340px,0.7fr)] lg:items-start">
        <div className="overflow-hidden rounded-[2rem] border border-black/[0.08] bg-[#e9e5da] shadow-[0_40px_90px_-55px_rgba(0,0,0,0.5)]">
          <div className="relative">
            <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-600 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-volt ring-2 ring-volt/30" />
              Saved colourway
            </div>
            <div className="h-[50vh] min-h-[380px] w-full lg:h-[calc(100vh-13rem)]">
              {sneaker ? (
                <SneakerViewer sneaker={sneaker} colors={design.colors} autoRotate showHint />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-sm text-neutral-500">
                  The original sneaker for this design is no longer in the catalogue.
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <section className="rounded-[1.6rem] border border-black/[0.07] bg-white p-5">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              <h2 className="text-[11px] font-bold uppercase tracking-[0.18em]">Colour breakdown</h2>
            </div>
            <ul className="mt-4 space-y-2">
              {colorEntries.map(([part, color]) => (
                <li
                  key={part}
                  className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-paper/60 px-3 py-2.5"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="h-6 w-6 rounded-full border border-black/10 shadow-inner"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em]">
                      {PART_LABELS[part] ?? part}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">{color}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="overflow-hidden rounded-[1.6rem] border border-black/[0.07] bg-white">
            <DesignThumb colors={design.colors} className="w-full bg-[#efece4]" />
            <div className="p-5">
              <p className="text-[10px] leading-relaxed text-neutral-400">
                Previews are rendered from the saved semantic colour values — the same values the studio and database
                use.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to={studioHref}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-paper transition hover:bg-neutral-800"
                >
                  Customise this design
                </Link>
                <Link
                  to="/designs"
                  className="inline-flex items-center justify-center rounded-full border border-black/15 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-600 transition hover:border-ink hover:text-ink"
                >
                  Back
                </Link>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
