import { Link } from 'react-router-dom';
import { ArrowUpRight, Box, Palette } from 'lucide-react';

export default function SneakerCard({ sneaker, index = 0 }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-black/[0.07] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]">
      <Link
        to={`/studio/${sneaker.slug}`}
        className="relative block overflow-hidden bg-[#efece4]"
        aria-label={`Open ${sneaker.name} in the 3D studio`}
      >
        <div className="absolute left-4 top-4 z-10 rounded-full bg-black/70 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-600 backdrop-blur">
          <Box className="h-3 w-3" />
          3D
        </div>
        <video
          src={`/videos/${sneaker.slug}.mp4`}
          poster={sneaker.thumbnail}
          autoPlay
          loop
          muted
          playsInline
          aria-label={`${sneaker.name} colourway`}
          className="aspect-[4/3] w-full bg-[#0a0a0c] object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-black leading-[0.95] tracking-[-0.02em]">{sneaker.name}</h3>
          <span className="mt-1 flex shrink-0 items-center gap-1 rounded-full bg-black/[0.04] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-500">
            <Palette className="h-3 w-3" />
            {sneaker.customizableParts?.length ?? 6} parts
          </span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-500">{sneaker.description}</p>

        <div className="mt-5 flex items-center gap-2">
          <Link
            to={`/studio/${sneaker.slug}`}
            className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-paper transition hover:bg-neutral-800"
          >
            Customise
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </Link>
          <Link
            to={`/studio/${sneaker.slug}`}
            className="inline-flex items-center justify-center rounded-full border border-black/15 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-600 transition hover:border-ink hover:text-ink"
          >
            View 3D
          </Link>
        </div>
      </div>
    </article>
  );
}
