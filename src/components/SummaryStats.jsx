import React, { useMemo } from "react";

export default function SummaryStats({ runs }) {
  const stats = useMemo(() => {
    if (!runs?.length) return null;
    const count = runs.length;
    const bestRmse = runs.reduce((a, b) => (a.metrics.rmse < b.metrics.rmse ? a : b));
    const bestR2 = runs.reduce((a, b) => (a.metrics.r2 > b.metrics.r2 ? a : b));
    return { count, bestRmse, bestR2 };
  }, [runs]);

  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
      <div className="glass rounded-xl p-4">
        <div className="text-[10px] uppercase tracking-wide text-slate-400">Total Runs</div>
        <div className="text-2xl font-extrabold">{stats.count}</div>
      </div>
      <div className="glass rounded-xl p-4">
        <div className="text-[10px] uppercase tracking-wide text-slate-400">Best RMSE</div>
        <div className="text-xl font-extrabold">{stats.bestRmse.metrics.rmse}</div>
        <div className="text-xs text-slate-400">Run {stats.bestRmse.run_id.slice(0, 8)}</div>
      </div>
      <div className="glass rounded-xl p-4">
        <div className="text-[10px] uppercase tracking-wide text-slate-400">Best R2</div>
        <div className="text-xl font-extrabold">{stats.bestR2.metrics.r2}</div>
        <div className="text-xs text-slate-400">Run {stats.bestR2.run_id.slice(0, 8)}</div>
      </div>
    </div>
  );
}