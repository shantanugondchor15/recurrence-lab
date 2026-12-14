import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import MathRenderer from '../components/MathRenderer';
import { GENERATING_FUNCTION_CATALOG, expandOGFCoefficients } from '../algorithms/generatingFunctions';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight, BookOpen, Layers } from 'lucide-react';

export default function GeneratingFunctions() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/generating-functions', 'Generating Functions');
  }, []);

  const [selectedId, setSelectedId] = useState('fibonacci');
  const [numTerms, setNumTerms] = useState(8);

  const selectedEntry = GENERATING_FUNCTION_CATALOG.find(e => e.id === selectedId) || GENERATING_FUNCTION_CATALOG[0];
  const coefficients = expandOGFCoefficients(selectedId, numTerms);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Generating Functions Lab"
        subtitle="Translate discrete recurrence sequences into formal power series, rational algebraic fractions, and counting mechanisms."
        formula="A(x) = \sum_{n=0}^\infty a_n x^n = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \dots"
        badge="Unit 4: Primary Syllabus Focus"
      />

      {/* Model Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {GENERATING_FUNCTION_CATALOG.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`p-3.5 rounded-xl text-left border transition ${
              selectedId === item.id
                ? 'bg-indigo-950/60 border-indigo-500 text-indigo-300 shadow-xs'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <span className="text-[10px] font-mono text-indigo-400 font-bold block mb-1">OGF</span>
            <div className="text-xs font-bold truncate">{item.title}</div>
            <div className="text-[10px] text-slate-400 font-mono mt-1 truncate">{item.sequenceName}</div>
          </button>
        ))}
      </div>

      {/* Selected OGF Detailed Walkthrough */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-white">{selectedEntry.title}</h3>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Recurrence: <MathRenderer math={selectedEntry.recurrence} />
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] font-mono text-slate-400 block mb-1">Closed-Form OGF:</span>
            <div className="text-sm font-bold text-indigo-400">
              <MathRenderer math={selectedEntry.ogf} />
            </div>
          </div>
        </div>

        {/* Algebraic Derivation Steps */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
            Step-by-Step Algebraic Derivation:
          </h4>
          <div className="space-y-2">
            {selectedEntry.derivationSteps.map((step, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3">
                <span className="text-xs font-mono font-bold text-indigo-400 w-5 mt-0.5 shrink-0">
                  {idx + 1}.
                </span>
                <div className="text-xs font-mono text-slate-200">
                  <MathRenderer math={step} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Power Series Expansion Preview */}
        <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-indigo-400 font-bold">
              Power Series Maclaurin Expansion [x^0 to x^{numTerms - 1}]:
            </span>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Terms:</span>
              <input
                type="number"
                min="4"
                max="12"
                value={numTerms}
                onChange={(e) => setNumTerms(Number(e.target.value))}
                className="w-14 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white text-center font-mono"
              />
            </div>
          </div>
          <div className="font-mono text-sm text-white overflow-x-auto py-2">
            {coefficients.map((val, idx) => (
              <span key={idx}>
                {idx > 0 && " + "}
                <strong className="text-emerald-400">{val}</strong>
                {idx === 1 ? "x" : idx > 1 ? `x^${idx}` : ""}
              </span>
            ))}
            {" + \\dots"}
          </div>
        </div>

        {/* Counting Application */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-xs font-bold text-indigo-400 block mb-1">
            Application in Combinatorial Counting:
          </span>
          <p className="text-xs text-slate-300 leading-relaxed">
            {selectedEntry.countingApplication}
          </p>
        </div>
      </div>
    </div>
  );
}
