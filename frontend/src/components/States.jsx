import { AlertTriangle, Loader2 } from 'lucide-react';

export function PageLoader({ label = 'Loading' }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-neutral-500">
      <Loader2 className="h-7 w-7 animate-spin" />
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">{label}</p>
    </div>
  );
}

export function SkeletonGrid({ count = 3 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-[1.75rem] border border-black/[0.07] bg-white">
          <div className="aspect-[4/3] animate-pulse bg-black/[0.055]" />
          <div className="space-y-3 p-6">
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-black/[0.07]" />
            <div className="h-3 w-full animate-pulse rounded-full bg-black/[0.05]" />
            <div className="h-3 w-2/3 animate-pulse rounded-full bg-black/[0.05]" />
            <div className="h-9 w-full animate-pulse rounded-full bg-black/[0.06]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', message, onRetry, action }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-red-100 bg-red-50/60 px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-red-100 text-red-600">
        <AlertTriangle className="h-6 w-6" />
      </span>
      <h2 className="mt-4 font-display text-2xl font-black">{title}</h2>
      {message ? <p className="mt-2 text-sm leading-relaxed text-neutral-600">{message}</p> : null}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-full bg-ink px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-paper transition hover:bg-neutral-800"
          >
            Try again
          </button>
        ) : null}
        {action}
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, message, action }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-dashed border-black/15 bg-white/60 px-6 py-14 text-center">
      {icon ? (
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-black/[0.04] text-neutral-500">{icon}</span>
      ) : null}
      <h2 className="mt-5 font-display text-2xl font-black">{title}</h2>
      {message ? <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-500">{message}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
