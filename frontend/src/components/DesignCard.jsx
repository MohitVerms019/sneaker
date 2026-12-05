import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2, ArrowUpRight } from 'lucide-react';
import DesignThumb from './DesignThumb.jsx';

const formatDate = (value) => {
  if (!value) return '';
  try {
    return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value));
  } catch {
    return '';
  }
};

export default function DesignCard({ design, onDelete }) {
  const sneaker = design.sneakerId;
  const colorEntries = Object.entries(design.colors || {});

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-black/[0.07] bg-white transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-32px_rgba(0,0,0,0.4)]">
      <Link
        to={`/designs/${design._id}`}
        className="relative block overflow-hidden bg-[#efece4]"
        aria-label={`Preview ${design.name}`}
      >
        <DesignThumb colors={design.colors} className="aspect-[16/9] w-full transition duration-500 group-hover:scale-[1.03]" />
        <span className="absolute right-3 top-3 rounded-full border border-black/10 bg-white/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-600 backdrop-blur">
          {sneaker?.name || 'Sneaker'}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-xl font-black tracking-[-0.01em]">{design.name}</h3>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Saved {formatDate(design.createdAt)}
            </p>
          </div>
          <Link
            to={`/designs/${design._id}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/10 text-neutral-500 transition hover:border-ink hover:text-ink"
            aria-label={`Preview ${design.name}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {colorEntries.map(([part, color]) => (
            <span
              key={part}
              title={`${part}: ${color}`}
              className="h-5 w-5 rounded-full border border-black/10 shadow-inner"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-black/[0.06] pt-4">
          <Link
            to={`/designs/${design._id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-paper transition hover:bg-neutral-800"
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </Link>
          <Link
            to={`/studio/${sneaker?.slug || 'air-force-1'}?design=${design._id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-600 transition hover:border-ink hover:text-ink"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(design)}
            className="grid h-8 w-8 place-items-center rounded-full border border-transparent text-neutral-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            aria-label={`Delete ${design.name}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
