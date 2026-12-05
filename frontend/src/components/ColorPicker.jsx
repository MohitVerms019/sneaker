import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PART_HINTS, PART_LABELS, PICKER_PALETTE } from '../data/presets.js';

const HEX = /^#[0-9A-Fa-f]{6}$/;

const clampByte = (value) => Math.max(0, Math.min(255, Math.round(value)));

const hexToRgb = (hex) => {
  const safe = HEX.test(hex || '') ? hex : '#FFFFFF';
  return {
    r: parseInt(safe.slice(1, 3), 16),
    g: parseInt(safe.slice(3, 5), 16),
    b: parseInt(safe.slice(5, 7), 16),
  };
};

const rgbToHex = ({ r, g, b }) =>
  `#${[r, g, b].map((channel) => clampByte(channel).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

export default function ColorPicker({ part, value, defaultValue, onChange, active = false, onSelect }) {
  const [draft, setDraft] = useState(value);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    setDraft(value);
    setInvalid(false);
  }, [value]);

  const rgb = hexToRgb(value);
  const label = PART_LABELS[part] ?? part;

  const commit = (next) => {
    if (HEX.test(next)) {
      onChange(next.toUpperCase());
      setInvalid(false);
    } else {
      setInvalid(true);
    }
  };

  const setChannel = (channel, raw) => {
    const next = { ...rgb, [channel]: clampByte(Number(raw) || 0) };
    onChange(rgbToHex(next));
  };

  return (
    <div
      onClick={() => onSelect?.()}
      onFocusCapture={() => onSelect?.()}
      className={`rounded-2xl border bg-white p-2.5 transition ${
        active
          ? 'border-ink shadow-[0_10px_30px_-24px_rgba(0,0,0,0.55)] ring-1 ring-ink/10'
          : 'border-black/[0.07] hover:border-black/20'
      }`}
    >
      <div className="flex items-center gap-3">
        <label
          className="relative h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-black/10 shadow-inner"
          style={{ backgroundColor: value }}
          title={`Choose ${label} colour`}
        >
          <input
            type="color"
            value={value}
            onChange={(event) => onChange(event.target.value.toUpperCase())}
            aria-label={`${label} colour picker`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[12px] font-bold uppercase tracking-[0.12em]">{label}</p>
            {defaultValue && defaultValue.toUpperCase() !== value ? (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onChange(defaultValue.toUpperCase());
                }}
                className="inline-flex shrink-0 items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-400 transition hover:text-ink"
                title={`Reset ${label} to default`}
              >
                <RotateCcw className="h-2.5 w-2.5" />
                Default
              </button>
            ) : null}
          </div>
          <p className="truncate text-[10px] text-neutral-400">{PART_HINTS[part] ?? 'Customisable part'}</p>
        </div>

        <div className="flex shrink-0 items-center">
          <span className={`mr-1 text-xs ${invalid ? 'text-red-500' : 'text-neutral-300'}`}>#</span>
          <input
            value={draft.replace('#', '').toUpperCase()}
            onChange={(event) => {
              const next = `#${event.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 6)}`;
              setDraft(next);
              setInvalid(false);
              if (HEX.test(next)) onChange(next.toUpperCase());
            }}
            onBlur={() => commit(draft)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') commit(draft);
            }}
            maxLength={6}
            spellCheck={false}
            aria-label={`${label} hex value`}
            className={`w-[72px] rounded-lg border bg-paper px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider outline-none ${
              invalid ? 'border-red-400 text-red-600' : 'border-black/10 text-neutral-600 focus:border-black/30'
            }`}
          />
        </div>
      </div>

      {active ? (
        <div className="mt-2.5 border-t border-black/[0.06] pt-2.5">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${label} preset palette`}>
            {PICKER_PALETTE.map((hex) => {
              const selected = hex.toUpperCase() === (value || '').toUpperCase();
              return (
                <button
                  key={hex}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onChange(hex);
                  }}
                  aria-label={`Set ${label} to ${hex}`}
                  aria-pressed={selected}
                  title={hex}
                  className={`h-5 w-5 rounded-full border transition hover:scale-110 ${
                    selected ? 'border-ink ring-2 ring-volt/60' : 'border-black/10'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              );
            })}
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {['r', 'g', 'b'].map((channel) => (
              <label
                key={channel}
                className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-paper px-2 py-1.5 focus-within:border-black/30"
              >
                <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-400">
                  {channel}
                </span>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rgb[channel]}
                  onChange={(event) => setChannel(channel, event.target.value)}
                  aria-label={`${label} ${channel.toUpperCase()} value`}
                  className="w-full bg-transparent font-mono text-[11px] text-neutral-600 outline-none"
                />
              </label>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
