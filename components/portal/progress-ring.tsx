"use client";

import { useId } from "react";

export function ProgressRing({
  value,
  size = 88,
  stroke = 7,
}: {
  value: number;
  size?: number;
  stroke?: number;
}) {
  const gradientId = useId().replace(/:/g, "");
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      aria-label={`Progreso ${pct}%`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--surface-container-highest)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--gradient-violet)" />
            <stop offset="50%" stopColor="var(--gradient-magenta)" />
            <stop offset="100%" stopColor="var(--gradient-pink)" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute font-[family-name:var(--font-display)] text-xl font-bold tabular-nums text-[var(--text-primary)]">
        {pct}
        <span className="text-sm font-semibold text-[var(--on-surface-variant)]">
          %
        </span>
      </span>
    </div>
  );
}
