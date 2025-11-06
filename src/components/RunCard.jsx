import React from "react";
import { FiChevronRight } from "react-icons/fi";

function Metric({ label, value, tone = "default" }) {
  const tones = {
    default: "text-slate-200",
    good: "text-emerald-400",
    warn: "text-amber-400",
  };
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-wide text-slate-400">{label}</span>
      <span className={`text-sm font-semibold ${tones[tone] || tones.default}`}>{value}</span>
    </div>
  );
}

export default function RunCard({ run, onClick, active }) {
  const { metrics, params } = run;
  return (
    <button
      onClick={onClick}
      className={`text-left glass rounded-xl p-4 md:p-5 w-full hover:border-accent-500/50 hover:shadow-xl transition
      ${active ? "ring-2 ring-accent-500/40 border-accent-500/60" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs text-slate-400">Run</div>
          <div className="text-lg font-bold tracking-tight">{run.run_id.slice(0, 8)}</div>
        </div>
        <div className="pill bg-accent-600/20 text-accent-300 border border-accent-600/30">
          {run.git_commit || "no-commit"}
        </div>
      </div>

      {run.comments && (
        <div className="mt-2 text-xs text-slate-300 line-clamp-2">{run.comments}</div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Metric label="RMSE" value={metrics?.rmse} tone="good" />
        <Metric label="MAE" value={metrics?.mae} />
        <Metric label="R2" value={metrics?.r2} tone="good" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(params || {}).map(([k, v]) => (
          <span key={k} className="pill bg-white/5 border border-white/10 text-slate-200">
            {k}:{String(v)}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-end text-accent-400 text-sm font-semibold">
        Details <FiChevronRight className="ml-1" />
      </div>
    </button>
  );
}