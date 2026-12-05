import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useGLTF } from '@react-three/drei';
import {
  ArrowLeft,
  Check,
  Loader2,
  MousePointerClick,
  Palette,
  RefreshCw,
  RotateCw,
  Save,
  Sparkles,
} from 'lucide-react';
import ColorPicker from '../components/ColorPicker.jsx';
import { ErrorState, PageLoader } from '../components/States.jsx';
import { FALLBACK_SNEAKERS } from '../data/fallbackSneakers.js';
import { PART_LABELS, PRESETS } from '../data/presets.js';
import { useDesign } from '../context/DesignContext.jsx';
import SneakerViewer from '../three/SneakerViewer.jsx';
import {
  createDesign,
  errorMessage,
  getDesign,
  getSneaker,
  updateDesign,
} from '../services/api.js';

const HEX = /^#[0-9A-Fa-f]{6}$/;
const EMPTY_PARTS = [];
const STORAGE_KEY = 'nike3d:customisations:v1';

const readCustomisations = () => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

const mergeSavedColors = (sneaker, saved) => {
  const next = { ...sneaker.defaultColors };
  if (!saved || typeof saved !== 'object') return next;
  for (const part of sneaker.customizableParts ?? Object.keys(sneaker.defaultColors)) {
    if (typeof saved[part] === 'string' && HEX.test(saved[part])) next[part] = saved[part].toUpperCase();
  }
  return next;
};


export default function Studio() {
  const { sneakerId } = useParams();
  const [searchParams] = useSearchParams();
  const designId = searchParams.get('design');
  const navigate = useNavigate();
  const { notify } = useDesign();

  const [sneaker, setSneaker] = useState(null);
  const [colors, setColors] = useState({});
  const [selectedPart, setSelectedPart] = useState(null);
  const [name, setName] = useState('');
  const [editingDesign, setEditingDesign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [viewMode, setViewMode] = useState('3d');

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      let current;
      try {
        current = await getSneaker(sneakerId);
      } catch (error) {
        // Keep the studio usable offline: resolve the exact requested silhouette
        // from the local catalogue rather than substituting a default sneaker.
        const fallback = FALLBACK_SNEAKERS.find(
          (entry) => entry.slug === sneakerId || entry._id === sneakerId
        );
        if (!fallback) throw error;
        current = fallback;
      }

      let design = null;
      if (designId) design = await getDesign(designId);

      const nextColors = design?.colors
        ? { ...current.defaultColors, ...design.colors }
        : mergeSavedColors(current, readCustomisations()[current.slug]);

      setSneaker(current);
      setColors(nextColors);
      setSelectedPart(current.customizableParts?.[0] ?? null);
      setName(design?.name || '');
      setEditingDesign(design);
      setViewMode('3d');
    } catch (error) {
      setLoadError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [sneakerId, designId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (sneaker?.modelPath) {
      useGLTF.preload(sneaker.modelPath);
    }
  }, [sneaker?.modelPath]);

  const parts = sneaker?.customizableParts ?? EMPTY_PARTS;

  // Keep the persisted per-sneaker colourway in sync as the user paints.
  useEffect(() => {
    if (!sneaker?.slug || !Object.keys(colors).length) return;
    try {
      const all = readCustomisations();
      const entry = {};
      for (const part of sneaker.customizableParts ?? Object.keys(colors)) {
        if (typeof colors[part] === 'string' && HEX.test(colors[part])) {
          entry[part] = colors[part].toUpperCase();
        }
      }
      all[sneaker.slug] = entry;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      /* Storage can be unavailable in private mode; customisation still works. */
    }
  }, [colors, sneaker]);

  useEffect(() => {
    if (!parts.length) return;
    setSelectedPart((current) => (current && parts.includes(current) ? current : parts[0]));
  }, [parts]);


  const activePreset = useMemo(() => {
    if (!sneaker || !parts.length) return null;
    return (
      PRESETS.find((preset) =>
        parts.every(
          (part) =>
            (colors[part] || '').toUpperCase() === (preset.colors[part] || '').toUpperCase()
        )
      )?.id ?? null
    );
  }, [colors, parts, sneaker]);

  const updateColor = (part, value) => {
    setColors((current) => ({ ...current, [part]: value }));
    setViewMode('3d');
    setSaveError('');
  };

  const applyPreset = (preset) => {
    setColors((current) => {
      const next = { ...current };
      for (const part of parts) {
        if (preset.colors[part]) next[part] = preset.colors[part];
      }
      return next;
    });
    setViewMode('3d');
    setSaveError('');
  };

  const resetColors = () => {
    if (!sneaker) return;
    const next = {};
    for (const part of parts) next[part] = sneaker.defaultColors[part];
    setColors(next);
    setViewMode('3d');
    setSaveError('');
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaveError('');

    const trimmed = name.trim();
    if (!trimmed) {
      setSaveError('Give your design a name before saving.');
      return;
    }
    if (trimmed.length > 60) {
      setSaveError('Design names can be at most 60 characters.');
      return;
    }
    if (!sneaker?._id) {
      setSaveError('The catalogue API is unavailable, so this design cannot be saved right now.');
      return;
    }

    setSaving(true);
    try {
      let saved;
      if (editingDesign) {
        saved = await updateDesign(editingDesign._id, { name: trimmed, colors });
        notify('Design updated.');
      } else {
        saved = await createDesign({ name: trimmed, sneakerId: sneaker._id, colors });
        notify('Design saved to My Designs.');
      }
      navigate('/designs', { state: { highlight: saved._id } });
    } catch (error) {
      setSaveError(errorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <PageLoader label="Preparing the studio" />;

  if (loadError) {
    return (
      <div className="container-page py-20">
        <ErrorState
          title="Studio unavailable"
          message={loadError}
          onRetry={load}
          action={
            <Link
              to={designId ? `/studio/${sneakerId}` : '/collection'}
              className="rounded-full border border-black/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-ink"
            >
              {designId ? 'Start a fresh design' : 'Back to collection'}
            </Link>
          }
        />
      </div>
    );
  }

  if (!sneaker) return null;

  return (
    <div className="container-page pb-10 pt-8 sm:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 transition hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Collection
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          {editingDesign ? (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-amber-800">
              Editing saved design
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setAutoRotate((value) => !value);
              setViewMode('3d');
            }}
            aria-pressed={autoRotate}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] transition ${
              autoRotate
                ? 'border-ink bg-ink text-paper'
                : 'border-black/15 text-neutral-600 hover:border-ink hover:text-ink'
            }`}
          >
            <RotateCw className={`h-3.5 w-3.5 ${autoRotate ? 'animate-spin [animation-duration:3s]' : ''}`} />
            Auto-rotate
          </button>
          <button
            type="button"
            onClick={resetColors}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-600 transition hover:border-ink hover:text-ink"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-neutral-400">The studio</p>
          <h1 className="mt-2 font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-black uppercase leading-[0.86] tracking-[-0.045em]">
            {sneaker.name}
            <span className="text-volt">.</span>
          </h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
          Drag to inspect the model. Click any panel on the sneaker, or pick a part below, then recolour it live.
        </p>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-black/[0.08] bg-[#0a0a0c] shadow-[0_40px_90px_-55px_rgba(0,0,0,0.5)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06),transparent_65%)]" />
            <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-black/10 bg-white/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-700 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt ring-2 ring-volt/30" />
              {viewMode === 'video' ? '360° Showcase' : 'Live 3D studio'}
            </div>
            <div className="absolute right-5 top-5 z-10 flex items-center gap-2">
              <div className="flex items-center rounded-full border border-black/10 bg-white/85 p-1 backdrop-blur">
                <button
                  type="button"
                  onClick={() => setViewMode('video')}
                  className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] transition ${
                    viewMode === 'video' ? 'bg-ink text-paper' : 'text-neutral-600 hover:text-ink'
                  }`}
                >
                  Video
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] transition ${
                    viewMode === '3d' ? 'bg-ink text-paper' : 'text-neutral-600 hover:text-ink'
                  }`}
                >
                  3D
                </button>
              </div>
              <div className="rounded-full border border-black/10 bg-white/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-600 backdrop-blur">
                {parts.length} parts
              </div>
            </div>

            <div className="h-[46vh] min-h-[360px] w-full sm:h-[54vh] lg:h-[calc(100vh-11.5rem)]">
              {viewMode === 'video' ? (
                <video
                  key={sneaker.slug}
                  src={`/videos/${sneaker.slug}.mp4`}
                  poster={sneaker.thumbnail}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={`${sneaker.name} showcase video`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <SneakerViewer
                  sneaker={sneaker}
                  colors={colors}
                  autoRotate={autoRotate}
                  showHint
                  turntable
                  selectedPart={selectedPart}
                  onSelectPart={setSelectedPart}
                />
              )}
            </div>

            {viewMode === '3d' ? (
              <button
                type="button"
                onClick={() => setViewMode('video')}
                title="Click to return to full showcase video"
                className="group/pip absolute bottom-14 right-4 z-10 overflow-hidden rounded-xl border border-white/20 bg-[#0a0a0c] shadow-lg transition hover:scale-105 hover:border-volt"
              >
                <video
                  src={`/videos/${sneaker.slug}.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-16 w-24 object-cover opacity-90 transition group-hover/pip:opacity-100 sm:h-20 sm:w-28"
                />
                <span className="block bg-black/80 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.16em] text-white">
                  Reference
                </span>
              </button>
            ) : null}

            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
              <div className="pointer-events-auto flex flex-wrap gap-1">
                {parts.map((part) => (
                  <button
                    key={part}
                    type="button"
                    onClick={() => setSelectedPart(part)}
                    aria-label={`Select ${PART_LABELS[part] ?? part}`}
                    aria-pressed={selectedPart === part}
                    title={`${PART_LABELS[part] ?? part}: ${colors[part]}`}
                    className={`h-5 w-5 rounded-full border-2 shadow transition ${
                      selectedPart === part
                        ? 'scale-110 border-volt ring-2 ring-volt/40'
                        : 'border-white/80 hover:scale-110'
                    }`}
                    style={{ backgroundColor: colors[part] }}
                  />
                ))}
              </div>
              <span className="rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-neutral-500 backdrop-blur">
                {sneaker.name}
              </span>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <section className="rounded-[1.6rem] border border-black/[0.07] bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                <h2 className="text-[11px] font-bold uppercase tracking-[0.18em]">Colourway</h2>
              </div>
              <button
                type="button"
                onClick={resetColors}
                className="text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-400 transition hover:text-ink"
              >
                Reset all
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-black/[0.07] bg-paper/70 px-3 py-2.5">
              <MousePointerClick className="h-4 w-4 shrink-0 text-neutral-400" />
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-400">Selected part</p>
                <p className="truncate text-[13px] font-bold uppercase tracking-[0.08em] text-ink">
                  {PART_LABELS[selectedPart] ?? selectedPart ?? 'Choose a part'}
                </p>
              </div>
              <span
                className="h-7 w-7 shrink-0 rounded-full border border-black/10 shadow-inner"
                style={{ backgroundColor: selectedPart ? colors[selectedPart] : '#FFFFFF' }}
              />
            </div>

            <div className="mt-3 space-y-2">
              {parts.map((part) => (
                <ColorPicker
                  key={part}
                  part={part}
                  value={colors[part]}
                  defaultValue={sneaker.defaultColors?.[part]}
                  active={selectedPart === part}
                  onSelect={() => setSelectedPart(part)}
                  onChange={(value) => updateColor(part, value)}
                />
              ))}
            </div>
          </section>

          <section className="rounded-[1.6rem] border border-black/[0.07] bg-white p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <h2 className="text-[11px] font-bold uppercase tracking-[0.18em]">Presets</h2>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {PRESETS.map((preset) => {
                const active = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`flex items-center gap-2 rounded-xl border p-2 text-left transition ${
                      active
                        ? 'border-ink bg-ink text-paper'
                        : 'border-black/[0.08] bg-paper/60 hover:border-black/25'
                    }`}
                    aria-pressed={active}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-lg border border-black/10"
                      style={{
                        background: `linear-gradient(135deg, ${preset.colors.upper} 0 55%, ${preset.colors.outsole} 55% 100%)`,
                      }}
                    />
                    <span className="min-w-0 flex-1 truncate text-[10px] font-bold uppercase tracking-[0.1em]">
                      {preset.name}
                    </span>
                    {active ? <Check className={`h-3.5 w-3.5 ${active ? 'text-volt' : ''}`} /> : null}
                  </button>
                );
              })}
            </div>
          </section>

          <form onSubmit={handleSave} className="rounded-[1.6rem] border border-black/[0.07] bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                <h2 className="text-[11px] font-bold uppercase tracking-[0.18em]">
                  {editingDesign ? 'Update design' : 'Save design'}
                </h2>
              </div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                {name.trim().length}/60
              </span>
            </div>

            <label htmlFor="design-name" className="mt-4 block text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
              Design name
            </label>
            <input
              id="design-name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setSaveError('');
              }}
              maxLength={60}
              placeholder="e.g. Midnight Concept"
              className="mt-2 w-full rounded-xl border border-black/10 bg-paper px-3.5 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-black/30 focus:bg-white"
            />

            {saveError ? (
              <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-700">
                {saveError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={saving}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-paper transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving…' : editingDesign ? 'Update design' : 'Save to My Designs'}
            </button>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-neutral-400">
              Designs are stored in MongoDB and shared across this studio instance.
            </p>
          </form>
        </aside>
      </div>
    </div>
  );
}
