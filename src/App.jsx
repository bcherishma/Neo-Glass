import React, { useEffect, useMemo, useState } from "react";
import { FiFilter, FiSearch, FiTrendingDown, FiTrendingUp } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import RunsGrid from "./components/RunsGrid.jsx";
import DetailsPanel from "./components/DetailsPanel.jsx";
import SummaryStats from "./components/SummaryStats.jsx";
import { sampleData } from "./sampleData.js";

export default function App() {
  const [runs, setRuns] = useState([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("rmse"); // rmse|mae|r2
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    // Try to fetch results.json, fallback to sample data
    fetch("/results.json")
      .then(r => {
        if (!r.ok) throw new Error("File not found");
        return r.json();
      })
      .then(data => {
        setRuns(data || sampleData);
        setSelected(data?.[0] || sampleData[0] || null);
      })
      .catch(() => {
        // Use sample data if fetch fails
        console.log("Using sample data - results.json not found");
        setRuns(sampleData);
        setSelected(sampleData[0] || null);
      });
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = runs.filter(r =>
      r.run_id.toLowerCase().includes(q) ||
      (r.comments || "").toLowerCase().includes(q) ||
      Object.entries(r.params || {}).some(([k, v]) =>
        (k + ":" + String(v)).toLowerCase().includes(q)
      )
    );
    return list.sort((a, b) => {
      if (sortBy === "r2") return b.metrics.r2 - a.metrics.r2;
      return a.metrics[sortBy] - b.metrics[sortBy];
    });
  }, [runs, query, sortBy]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 glass">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="flex-1">
            <h1 className="text-xl md:text-2xl font-extrabold">
              MLOps Experiments — Neo Glass
            </h1>
            <p className="text-xs text-slate-400">
              A fresh, glassmorphism dashboard for your ML runs
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="pill bg-accent-600/20 text-accent-500 border border-accent-600/30">
              <FiTrendingDown /> RMSE best: {Math.min(...(runs.map(r => r.metrics.rmse || 0))) || "-"}
            </span>
            <span className="pill bg-flair-600/20 text-flair-500 border border-flair-600/30">
              <FiTrendingUp /> R2 best: {Math.max(...(runs.map(r => r.metrics.r2 || 0))) || "-"}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="glass rounded-xl p-4 md:p-5 mb-4">
          <div className="flex flex-col md:flex-row gap-3 md:items-center">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="Search runs, comments, or params (e.g. n_estimators:200)"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full bg-white/0 border border-white/10 rounded-lg pl-10 pr-3 py-2 outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/30"
              />
              {query && (
                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <MdClose size={18} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="pill bg-white/5 border border-white/10 text-slate-300">
                <FiFilter />
                Sort
              </span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="bg-white/0 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-flair-500 focus:ring-2 focus:ring-flair-500/30"
              >
                <option value="rmse">RMSE (asc)</option>
                <option value="mae">MAE (asc)</option>
                <option value="r2">R2 (desc)</option>
              </select>
            </div>
          </div>
        </div>

        <SummaryStats runs={runs} />
        <RunsGrid runs={filtered} onSelect={setSelected} selectedId={selected?.run_id} />
      </main>

      <DetailsPanel run={selected} onClose={() => setSelected(null)} />
    </div>
  );
}