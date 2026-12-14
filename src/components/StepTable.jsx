import React from 'react';

export default function StepTable({ steps, termLabel = 'a', maxDisplay = 25 }) {
  if (!steps || steps.length === 0) {
    return null;
  }

  const displayed = steps.slice(0, maxDisplay);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xs">
      <div className="px-5 py-3 border-b border-slate-800 bg-slate-950/40 flex justify-between items-center">
        <h3 className="text-sm font-semibold text-slate-200">
          Step-by-Step Term Derivation
        </h3>
        <span className="text-xs text-slate-400 font-mono">
          Showing {displayed.length} of {steps.length} terms
        </span>
      </div>
      <div className="overflow-x-auto max-h-80 overflow-y-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950/60 text-slate-400 font-mono uppercase text-[11px] sticky top-0 z-10 border-b border-slate-800">
            <tr>
              <th className="py-2.5 px-4 w-16">Index (n)</th>
              <th className="py-2.5 px-4 w-32">Term {termLabel}(n)</th>
              <th className="py-2.5 px-4">Evaluation / Calculation Formula</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 font-mono text-slate-300">
            {displayed.map((step) => (
              <tr key={step.n} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-2.5 px-4 text-indigo-400 font-semibold">{step.n}</td>
                <td className="py-2.5 px-4 font-bold text-white truncate max-w-xs">{step.value}</td>
                <td className="py-2.5 px-4 text-slate-400 text-xs font-sans">
                  {step.explanation || step.formula}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
