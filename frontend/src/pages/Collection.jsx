import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import SneakerCard from '../components/SneakerCard.jsx';
import { ErrorState, SkeletonGrid } from '../components/States.jsx';
import { FALLBACK_SNEAKERS } from '../data/fallbackSneakers.js';
import { errorMessage, getSneakers } from '../services/api.js';

export default function Collection() {
  const [sneakers, setSneakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSneakers();
      setSneakers(data);
      setUsingFallback(false);
    } catch (err) {
      setSneakers(FALLBACK_SNEAKERS);
      setUsingFallback(true);
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="container-page pb-10 pt-10 sm:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-neutral-400">The collection</p>
          <h1 className="mt-3 font-display text-[clamp(2.8rem,7vw,5.5rem)] font-black uppercase leading-[0.82] tracking-[-0.05em]">
            Pick your
            <br />
            silhouette<span className="text-volt">.</span>
          </h1>
        </div>
        <div className="max-w-sm">
          <p className="text-sm leading-relaxed text-neutral-500">
            Four court and street classics, each mapped with twelve independently customisable parts. Choose a model to
            enter the studio.
          </p>
          <Link
            to="/studio/air-force-1"
            className="group mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink"
          >
            Jump straight into the studio
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {usingFallback ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <p>
            The catalogue API is unavailable, so local sample data is being shown. Saving designs needs the backend
            running.
          </p>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] transition hover:bg-amber-100"
          >
            <RefreshCw className="h-3 w-3" />
            Retry
          </button>
        </div>
      ) : null}

      <div className="mt-8">
        {loading ? (
          <SkeletonGrid count={4} />
        ) : error && !sneakers.length ? (
          <ErrorState title="Catalogue unavailable" message={error} onRetry={load} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sneakers.map((sneaker, index) => (
              <SneakerCard key={sneaker.slug} sneaker={sneaker} index={index} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/[0.08] bg-white/60 px-5 py-4">
        <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          All assets are original stylised placeholders · independent educational project
        </p>
        <Link
          to="/designs"
          className="text-[11px] font-bold uppercase tracking-[0.16em] underline decoration-volt decoration-2 underline-offset-4"
        >
          See saved designs
        </Link>
      </div>
    </div>
  );
}
