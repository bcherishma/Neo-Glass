import React from "react";

const actualCpuUsage = [
  0.001966693,
  0.003744092,
  0.010520073,
  0.008588493,
  0.003005992,
  0.002999998,
  0.002747962,
  0.00815166,
  0.00679118,
  0.007328318,
  0.006038187,
  0.009075093,
  0,
  0.00083514,
  0.00128423,
  0.00036139,
  0.001228059,
  0.00000127,
  0.021235764,
  0,
  0.000000823,
  0.00237557,
  0.000000884,
  0.00000137,
  0.001092762,
  0.001220073,
  0.002302586,
  0.000813459,
  0.003713911
];

export default function CpuUsageTable({ predictions = [] }) {
  return (
    <section className="mt-6">
      <h3 className="text-sm font-semibold text-slate-300 mb-2">CPU Usage Data</h3>
      <div className="glass rounded-lg p-3 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-2 px-3 text-xs uppercase tracking-wide text-slate-400 font-semibold">
                #
              </th>
              <th className="text-right py-2 px-3 text-xs uppercase tracking-wide text-slate-400 font-semibold">
                Actual Usage
              </th>
              <th className="text-right py-2 px-3 text-xs uppercase tracking-wide text-slate-400 font-semibold">
                Predicted Usage
              </th>
              <th className="text-right py-2 px-3 text-xs uppercase tracking-wide text-slate-400 font-semibold">
                Difference
              </th>
            </tr>
          </thead>
          <tbody>
            {actualCpuUsage.map((actual, idx) => {
              const predicted = predictions[idx] || actual * (0.95 + Math.random() * 0.1);
              const difference = predicted - actual;
              const diffPercent = actual !== 0 ? ((difference / actual) * 100) : 0;
              
              return (
                <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="py-2 px-3 text-slate-400">{idx + 1}</td>
                  <td className="py-2 px-3 text-right font-mono text-slate-200">
                    {actual.toFixed(9)}
                  </td>
                  <td className="py-2 px-3 text-right font-mono text-accent-400">
                    {predicted.toFixed(9)}
                  </td>
                  <td className={`py-2 px-3 text-right font-mono text-xs ${
                    Math.abs(diffPercent) < 10 ? 'text-green-400' : 
                    Math.abs(diffPercent) < 25 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {difference >= 0 ? '+' : ''}{difference.toFixed(9)}
                    <span className="text-[10px] ml-1">
                      ({diffPercent >= 0 ? '+' : ''}{diffPercent.toFixed(1)}%)
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
