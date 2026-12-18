"use client";

import { useEffect, useState } from "react";

export function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(value);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 700, 1);
      setShown(Math.round(value * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{shown}</>;
}

/** Website submissions per day; hover or focus a bar to read it. */
export function TrendChart({ days }: { days: { label: string; total: number; parts: string }[] }) {
  const [active, setActive] = useState(days.length - 1);
  const max = Math.max(1, ...days.map((d) => d.total));
  const day = days[active];

  return (
    <div>
      <p className="mb-3 text-sm text-gray-600" aria-live="polite">
        <span className="font-semibold text-gray-900">{day.label}:</span> {day.total} {day.total === 1 ? "submission" : "submissions"}
        {day.parts && <span className="text-gray-500"> ({day.parts})</span>}
      </p>
      <div className="flex h-44 items-end gap-1.5 border-b border-amber-100">
        {days.map((d, i) => (
          <button key={d.label} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} aria-label={`${d.label}: ${d.total}`}
            className="flex h-full flex-1 flex-col justify-end">
            <span style={{ height: `${Math.max((d.total / max) * 100, d.total ? 4 : 1)}%` }}
              className={`block w-full rounded-t-md transition-all duration-500 ${i === active ? "bg-gradient-to-t from-amber-600 to-yellow-400" : "bg-amber-200"}`} />
          </button>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-gray-400">
        <span>{days[0].label}</span><span>Today</span>
      </div>
    </div>
  );
}
