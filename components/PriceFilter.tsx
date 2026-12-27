"use client";

import type { PriceRange } from "@/lib/analytics";

type Props = {
  bounds: PriceRange;
  value: PriceRange;
  onChange: (range: PriceRange) => void;
};

export function PriceFilter({ bounds, value, onChange }: Props) {
  const span = bounds.max - bounds.min;
  const percent = (price: number) => ((price - bounds.min) / span) * 100;
  const isFullRange = value.min === bounds.min && value.max === bounds.max;
  // 두 손잡이가 겹쳤을 때 움직일 여유가 있는 쪽을 위에 둔다.
  const minOnTop = value.min > bounds.min + span / 2;

  return (
    <fieldset className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-line bg-surface px-5 py-4">
      <legend className="sr-only">가격 범위 필터</legend>
      <span className="text-sm font-medium">가격 범위</span>
      <div className="relative h-6 min-w-48 flex-1 sm:max-w-md">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-track" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-accent"
          style={{
            left: `${percent(value.min)}%`,
            right: `${100 - percent(value.max)}%`,
          }}
        />
        <input
          type="range"
          aria-label="최소 가격"
          aria-valuetext={`£${value.min}`}
          className={`range-thumb ${minOnTop ? "z-20" : "z-10"}`}
          min={bounds.min}
          max={bounds.max}
          value={value.min}
          onChange={(e) =>
            onChange({
              ...value,
              min: Math.min(Number(e.target.value), value.max),
            })
          }
        />
        <input
          type="range"
          aria-label="최대 가격"
          aria-valuetext={`£${value.max}`}
          className={`range-thumb ${minOnTop ? "z-10" : "z-20"}`}
          min={bounds.min}
          max={bounds.max}
          value={value.max}
          onChange={(e) =>
            onChange({
              ...value,
              max: Math.max(Number(e.target.value), value.min),
            })
          }
        />
      </div>
      <output className="min-w-24 text-sm font-semibold tabular-nums">
        £{value.min} ~ £{value.max}
      </output>
      <button
        type="button"
        disabled={isFullRange}
        onClick={() => onChange(bounds)}
        className="rounded-lg border border-line px-3 py-1.5 text-sm enabled:cursor-pointer enabled:hover:bg-page disabled:opacity-40"
      >
        초기화
      </button>
    </fieldset>
  );
}
