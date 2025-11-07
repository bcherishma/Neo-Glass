import React from "react";
import { MdClose } from "react-icons/md";
import CpuUsageTable from "./CpuUsageTable";

export default function DetailsPanel({ run, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-30 transition ${
        run ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!run}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-slate-950/60 transition-opacity ${
          run ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-full sm:w-[520px] glass rounded-none sm:rounded-l-2xl p-4 md:p-5 overflow-y-auto transition-transform duration-300 ${
          run ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs text-slate-400">Run</div>
            <div className="text-xl font-extrabold">{run ? run.run_id.slice(0, 8) : "-"}</div>
          </div>
          <button
            onClick={onClose}
            className="pill bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
            aria-label="Close details"
          >
            <MdClose size={18} />
            Close
          </button>
        </div>

        {run && (
          <>
            {run.comments && (
              <p className="mt-3 text-sm text-slate-300">{run.comments}</p>
            )}

            <section className="mt-6">
              <h3 className="text-sm font-semibold text-slate-300 mb-2">Metrics</h3>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(run.metrics || {}).map(([k, v]) => (
                  <div key={k} className="glass rounded-lg p-3">
                    <div className="text-[10px] uppercase tracking-wide text-slate-400">{k}</div>
                    <div className="text-lg font-bold">{String(v)}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <h3 className="text-sm font-semibold text-slate-300 mb-2">Parameters</h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(run.params || {}).map(([k, v]) => (
                  <div key={k} className="glass rounded-lg p-3">
                    <div className="text-[10px] uppercase tracking-wide text-slate-400">{k}</div>
                    <div className="text-base font-semibold">{String(v)}</div>
                  </div>
                ))}
                <div className="glass rounded-lg p-3">
                  <div className="text-[10px] uppercase tracking-wide text-slate-400">git_commit</div>
                  <div className="text-base font-semibold">{run.git_commit || ""}</div>
                </div>
              </div>
            </section>

            <CpuUsageTable predictions={run.predictions} />
          </>
        )}
      </aside>
    </div>
  );
}