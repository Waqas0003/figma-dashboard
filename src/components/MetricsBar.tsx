"use client";

import { useState } from "react";
import { toast } from "sonner";

type Metric = { label: string; value: string; accent?: "green" | "red" | "yellow"; icon?: boolean };

export default function MetricsBar({ metrics }: { metrics: Metric[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="flex items-center gap-3 min-w-max">
      {metrics.map((m, idx) => (
        <button
          key={m.label}
          onClick={() => { setActive(idx); toast(`${m.label} — demo only`); }}
          className="text-left transition-opacity hover:opacity-80"
        >
          <div className="text-[10px] font-medium text-zinc-500 mb-0.5">
            {m.label}
          </div>
          <div className="flex items-center gap-1.5">
            {m.icon && (
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <circle 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  fill="none" 
                  stroke="#27272a" 
                  strokeWidth="2.5"
                />
                <circle 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  fill="none" 
                  stroke="#f97316" 
                  strokeWidth="2.5"
                  strokeDasharray="63"
                  strokeDashoffset="16"
                  strokeLinecap="round"
                  transform="rotate(-90 12 12)"
                />
              </svg>
            )}
            <div
              className={`text-[13px] font-semibold ${
                m.accent === "green"
                  ? "text-emerald-400"
                  : m.accent === "red"
                  ? "text-red-400"
                  : "text-white"
              }`}
            >
              {m.value}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
