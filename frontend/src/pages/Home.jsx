import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, Box, Palette, Save, Sparkles } from 'lucide-react';
import SneakerCard from '../components/SneakerCard.jsx';
import SneakerViewer from '../three/SneakerViewer.jsx';
import { FALLBACK_SNEAKERS } from '../data/fallbackSneakers.js';
import { HERO_SWATCHES } from '../data/presets.js';
import { getSneakers } from '../services/api.js';

const steps = [
  {
    number: '01',
    title: 'Pick your silhouette',
    body: 'Four icons, one studio. Start with the Air Force 1, Air Jordan 1, Dunk Low or Air Max.',
    icon: Box,
  },
  {
    number: '02',
    title: 'Paint every panel',
    body: 'Rotate, zoom and recolour twelve separately mapped parts. Changes render instantly in 3D.',
    icon: Palette,
  },
  {
    number: '03',
    title: 'Save the colourway',
    body: 'Name your design, save it to the database and come back to preview, edit or delete it.',
    icon: Save,
  },
];

export default function Home() {
  const [sneakers, setSneakers] = useState(FALLBACK_SNEAKERS);
  const [heroColors, setHeroColors] = useState(FALLBACK_SNEAKERS[0].defaultColors);
  const [activeSwatch, setActiveSwatch] = useState(HERO_SWATCHES[0].id);
  const [heroMode, setHeroMode] = useState('3d');

  useEffect(() => {
    let alive = true;
    getSneakers()
      .then((data) => {
        if (alive && Array.isArray(data) && data.length) setSneakers(data);
      })
      .catch(() => {
        /* Local fallback data keeps the marketing pages usable. */
      });
    return () => {
      alive = false;
    };
  }, []);

  const heroSneaker = useMemo(
    () => sneakers.find((sneaker) => sneaker.slug === 'air-force-1') || sneakers[0] || FALLBACK_SNEAKERS[0],
    [sneakers]
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(215,255,63,0.2),transparent_38%),radial-gradient(circle_at_12%_10%,rgba(255,255,255,0.9),transparent_45%)]" />
        <div className="container-page relative grid gap-10 pb-10 pt-12 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pb-16 lg:pt-16">
          <div className="lg:col-span-6 xl:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.24em] text-neutral-500 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-volt ring-2 ring-volt/30" />
              Independent concept · 2026
            </p>

            <h1 className="mt-6 font-display text-[clamp(3.2rem,8.4vw,6.8rem)] font-black uppercase leading-[0.82] tracking-[-0.055em]">
              Design
              <br />
              your next
              <br />
              <span className="relative inline-block">
                icon
                <span className="absolute -right-2 top-0 -z-10 h-full w-[0.22em] bg-volt" aria-hidden="true" />
              </span>
              <span className="text-outline">.</span>
            </h1>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-neutral-600">
              Explore four legendary silhouettes in real-time 3D. Recolour every supported panel, spin the model, and
              save your colourway to the studio archive.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/collection"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-paper transition hover:bg-neutral-800"
              >
                Explore collection
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
              <Link
                to="/studio/air-force-1"
                className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/60 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink backdrop-blur transition hover:border-ink"
              >
                Start creating
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-black/10 pt-5">
              {[
                ['04', 'Silhouettes'],
                ['12', 'Custom parts'],
                ['∞', 'Colourways'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl font-black tracking-[-0.03em]">{value}</dt>
                  <dd className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-400">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 xl:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-black/[0.08] bg-[#0a0a0c] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.45)]">
              <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-5">
                <div className="rounded-full border border-black/10 bg-white/80 px-3 py-1.5 backdrop-blur">
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-neutral-500">
                    {heroMode === 'video' ? '360° Showcase' : 'Live 3D preview'}
                  </p>
                  <p className="text-sm font-bold leading-tight text-ink">{heroSneaker.name}</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-full border border-black/10 bg-white/80 p-1 backdrop-blur">
                    <button
                      type="button"
                      onClick={() => setHeroMode('video')}
                      className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] transition ${
                        heroMode === 'video' ? 'bg-ink text-paper' : 'text-neutral-600 hover:text-ink'
                      }`}
                    >
                      Video
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroMode('3d')}
                      className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] transition ${
                        heroMode === '3d' ? 'bg-ink text-paper' : 'text-neutral-600 hover:text-ink'
                      }`}
                    >
                      3D
                    </button>
                  </div>
                  <Link
                    to={`/studio/${heroSneaker.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-paper transition hover:bg-neutral-800"
                  >
                    Customise
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className={`h-[420px] w-full sm:h-[500px] lg:h-[560px] ${heroMode === '3d' ? 'bg-[#e9e5da]' : 'bg-[#0a0a0c]'}`}>
                {heroMode === 'video' ? (
                  <video
                    src={`/videos/${heroSneaker.slug}.mp4`}
                    poster={heroSneaker.thumbnail}
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label={`${heroSneaker.name} 360 showcase`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <SneakerViewer sneaker={heroSneaker} colors={heroColors} autoRotate showHint />
                )}
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5">
                <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/80 p-1.5 backdrop-blur">
                  {HERO_SWATCHES.map((swatch) => (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => {
                        setHeroColors(swatch.colors);
                        setActiveSwatch(swatch.id);
                        setHeroMode('3d');
                      }}
                      aria-label={`Preview ${swatch.label} colourway`}
                      aria-pressed={activeSwatch === swatch.id && heroMode === '3d'}
                      className={`relative h-8 w-8 overflow-hidden rounded-full border transition ${
                        activeSwatch === swatch.id && heroMode === '3d'
                          ? 'scale-110 border-ink ring-2 ring-ink/10'
                          : 'border-black/10 hover:scale-105'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${swatch.colors.upper} 0 52%, ${swatch.colors.outsole} 52% 100%)`,
                      }}
                    >
                      <span className="absolute inset-1 rounded-full border border-white/60" />
                    </button>
                  ))}
                </div>
                <span className="hidden rounded-full border border-black/10 bg-white/80 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-600 backdrop-blur sm:inline">
                  {heroMode === 'video' ? 'Click a swatch for 3D' : 'Drag · rotate · zoom'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-black/10 bg-ink py-3.5 text-paper">
        <div className="marquee flex w-max items-center gap-8 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, group) => (
            <div key={group} className="flex items-center gap-8" aria-hidden={group === 1}>
              {['Rotate', 'Recolour', 'Reset', 'Save', 'Preview', 'Repeat'].map((word) => (
                <span key={`${group}-${word}`} className="flex items-center gap-8">
                  <span className="font-display text-sm font-black uppercase tracking-[0.22em]">{word}</span>
                  <Sparkles className="h-3.5 w-3.5 text-volt" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Collection */}
      <section className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-400">The line-up</p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.03em] sm:text-5xl">
              Four icons.
              <br />
              Your canvas.
            </h2>
          </div>
          <Link
            to="/collection"
            className="group inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-ink"
          >
            View all 4
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sneakers.slice(0, 4).map((sneaker, index) => (
            <SneakerCard key={sneaker.slug} sneaker={sneaker} index={index} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-paper sm:px-10 sm:py-14 lg:px-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-volt/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-volt">Inside the studio</p>
              <h2 className="mt-3 font-display text-4xl font-black uppercase leading-[0.88] tracking-[-0.035em] sm:text-5xl">
                Three steps
                <br />
                to your icon.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
                Built with React Three Fiber, an Express REST API and MongoDB. Every control on screen maps to a real
                mesh part — no fake panels, no dead buttons.
              </p>
              <Link
                to="/studio/air-force-1"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-volt px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-white"
              >
                Enter the studio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <ol className="space-y-3">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.number}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-volt/50 hover:bg-white/[0.07] sm:p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-volt">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-neutral-500">
                        Step {step.number}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-black tracking-[-0.01em]">{step.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-neutral-400">{step.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
