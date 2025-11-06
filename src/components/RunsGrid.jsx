import React from "react";
import RunCard from "./RunCard.jsx";

export default function RunsGrid({ runs, onSelect, selectedId }) {
  if (!runs?.length) {
    return (
      <div className="glass rounded-xl p-8 text-center text-slate-400">
        No runs found. Make sure public/results.json exists in the repo root.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {runs.map((r) => (
        <RunCard
          key={r.run_id}
          run={r}
          onClick={() => onSelect?.(r)}
          active={selectedId === r.run_id}
        />
      ))}
    </div>
  );
}