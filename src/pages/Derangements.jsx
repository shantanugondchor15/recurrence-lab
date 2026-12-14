import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import SequenceChart from '../components/SequenceChart';
import StepTable from '../components/StepTable';
import MathRenderer from '../components/MathRenderer';
import { getDerangementSequence, generatePermutationsAndDerangements } from '../algorithms/derangements';
import { useApp } from '../context/AppContext';

export default function Derangements() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/derangements', 'Derangements');
  }, []);

  const [n, setN] = useState(4);
  const [sequence, setSequence] = useState([]);
  const [permData, setPermData] = useState({ all: [], derangements: [] });

  useEffect(() => {
    const valN = Math.min(Math.max(Number(n) || 0, 0), 12);
    setSequence(getDerangementSequence(valN));
    setPermData(generatePermutationsAndDerangements(Math.min(valN, 4)));
  }, [n]);

  const currentTerm = sequence[sequence.length - 1];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Derangements Calculator (!n)"
        subtitle="Permutations of an n-element set where no element appears in its original position. Application of Inclusion-Exclusion (PIE)."
        formula="D(n) = (n-1)(D(n-1) + D(n-2)), \quad D(0)=1, D(1)=0"
        badge="Unit 4 & Unit 3"
      />

      {/* Control & Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-between">
          <label className="text-xs text-slate-400 font-mono block mb-2">Set Size (n):</label>
          <input
            type="number"
            min="0"
            max="12"
            value={n}
            onChange={(e) => setN(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-lg focus:outline-hidden focus:border-indigo-500"
          />
          <p className="text-[11px] text-slate-400 mt-2">Special cases: D(0)=1 (vacuous), D(1)=0</p>
        </div>

        <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 shadow-xs flex flex-col justify-center">
          <span className="text-xs font-mono text-indigo-400 font-semibold mb-1">
            Exact Derangements D({n}):
          </span>
          <div className="text-3xl font-extrabold text-white font-mono">
            {currentTerm ? currentTerm.value : '0'}
          </div>
          <span className="text-[11px] text-slate-300 font-mono mt-1">
            Asymptotic approx: [n!/e] = {currentTerm ? currentTerm.approx : 'N/A'}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-center">
          <span className="text-xs font-mono text-slate-400 block mb-1">Inclusion-Exclusion Connection:</span>
          <p className="text-xs text-slate-300 leading-relaxed">
            D(n) = n! · [1 - 1/1! + 1/2! - 1/3! + ... + (-1)^n/n!]. As n &rarr; &infin;, the ratio D(n)/n! &rarr; 1/e &asymp; 36.7879%.
          </p>
        </div>
      </div>

      {/* Small Set Permutation vs Derangement Visualizer */}
      {n >= 1 && n <= 4 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-bold text-white">
              Permutations vs Derangements for S = {'{' + Array.from({ length: n }, (_, i) => i + 1).join(', ') + '}'}
            </h3>
            <span className="text-xs font-mono text-emerald-400">
              {permData.derangements.length} / {permData.all.length} permutations are valid derangements
            </span>
          </div>
          <p className="text-xs text-slate-400 mb-4">
            Items highlighted in green contain zero fixed points (i.e. position i &ne; value i for all indices):
          </p>

          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
            {permData.all.map((p, idx) => {
              const isDerange = p.every((val, i) => val !== i + 1);
              return (
                <div
                  key={idx}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${
                    isDerange
                      ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-300 font-bold'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400'
                  }`}
                >
                  ({p.join(', ')})
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Growth Chart & Calculation Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SequenceChart
          data={sequence}
          title={`Derangements Growth Curve (0 to ${n})`}
          dataKey="numValue"
          color="#ec4899"
        />
        <StepTable
          steps={sequence}
          termLabel="D"
        />
      </div>
    </div>
  );
}
