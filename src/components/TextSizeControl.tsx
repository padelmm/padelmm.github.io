import { TEXT_SIZES } from '../lib/text-size';
import { useTextSize } from '../lib/use-text-size';

/**
 * Four-step Text size slider. The labels under the track are buttons
 * too, so the level can be picked with one tap as well as by dragging.
 * The whole app re-renders at the new size immediately.
 */
export default function TextSizeControl() {
  const { size, setSize } = useTextSize();
  const index = Math.max(
    0,
    TEXT_SIZES.findIndex((s) => s.id === size),
  );
  const current = TEXT_SIZES[index]!;

  return (
    <div className="glass flex flex-col gap-2 rounded-2xl p-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-slate-200">Text size</h3>
        <span className="text-3xs uppercase tracking-widest text-slate-500">{current.label}</span>
      </div>

      <div className="flex items-center gap-3">
        <span aria-hidden className="text-xs font-semibold text-slate-400">
          A
        </span>
        <input
          type="range"
          min={0}
          max={TEXT_SIZES.length - 1}
          step={1}
          value={index}
          onChange={(e) => setSize(TEXT_SIZES[Number(e.target.value)]!.id)}
          aria-label="Text size"
          aria-valuetext={current.label}
          className="h-8 min-w-0 flex-1 accent-cyan-500"
        />
        <span aria-hidden className="text-xl font-semibold text-slate-200">
          A
        </span>
      </div>

      <div className="flex justify-between gap-1">
        {TEXT_SIZES.map((s) => {
          const active = s.id === size;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSize(s.id)}
              aria-pressed={active}
              className={
                'rounded-lg px-1.5 py-1 text-3xs font-medium transition active:scale-[0.97] ' +
                (active ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-400 hover:bg-white/5')
              }
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <p className="text-3xs text-slate-500">
        Bigger names and small labels on this phone. Scores and the court layout keep their size.
      </p>
    </div>
  );
}
