import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import SequenceChart from '../components/SequenceChart';
import StepTable from '../components/StepTable';
import MathRenderer from '../components/MathRenderer';
import { getCatalanSequence, generateBalancedParentheses } from '../algorithms/catalan';
import { useApp } from '../context/AppContext';

export default function CatalanExplorer() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/catalan', 'Catalan Numbers');
  }, []);

  const [n, setN] = useState(4);
  const [sequence, setSequence] = useState([]);
  const [parenthesesList, setParenthesesList] = useState([]);

  useEffect(() => {
    const valN = Math.min(Math.max(Number(n) || 0, 0), 12);
    setSequence(getCatalanSequence(valN));
    setParenthesesList(generateBalancedParentheses(Math.min(valN, 4)));
  }, [n]);

  const currentTerm = sequence[sequence.length - 1];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Catalan Numbers Explorer"
        subtitle="Explore the fundamental counting sequence for balanced parentheses, binary trees, polygon triangulations, and Dyck paths."
        formula="C(n) = \frac{1}{n+1}\binom{2n}{n} = \sum_{i=0}^{n-1} C(i)C(n-1-i)"
        badge="Unit 4 & Unit 2"
      />

      {/* Control Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-between">
          <label className="text-xs text-slate-400 font-mono block mb-2">Catalan Index (n):</label>
          <input
            type="number"
            min="0"
            max="12"
            value={n}
            onChange={(e) => setN(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-lg focus:outline-hidden focus:border-indigo-500"
          />
          <p className="text-[11px] text-slate-400 mt-2">Combinatorial explosion: C(12) = 208,012</p>
        </div>

        <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 shadow-xs flex flex-col justify-center">
          <span className="text-xs font-mono text-indigo-400 font-semibold mb-1">
            Calculated Catalan Number C({n}):
          </span>
          <div className="text-3xl font-extrabold text-white font-mono">
            {currentTerm ? currentTerm.value : '1'}
          </div>
          <span className="text-[11px] text-indigo-300 font-mono mt-1">
            (2·{n})! / (({n}+1)! · {n}!)
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-center">
          <span className="text-xs font-mono text-slate-400 block mb-1">Convolution Recurrence:</span>
          <div className="text-xs font-mono text-slate-200">
            C(n+1) = C(0)C(n) + C(1)C(n-1) + ... + C(n)C(0)
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Transforms directly into the algebraic quadratic equation x·C(x)^2 - C(x) + 1 = 0
          </p>
        </div>
      </div>

      {/* Combinatorial Structures Demonstration: Balanced Parentheses */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-white">
            Combinatorial Manifestation: Balanced Parentheses for n = {Math.min(n, 4)}
          </h3>
          <span className="text-xs font-mono text-indigo-400">
            Count: {parenthesesList.length} patterns
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          Each expression below consists of {Math.min(n, 4)} pairs of matching parentheses without prefix violation:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
          {parenthesesList.map((expr, idx) => (
            <div
              key={idx}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono text-sm text-indigo-300 tracking-wider shadow-xs"
            >
              {expr || '∅'}
            </div>
          ))}
        </div>
      </div>

      {/* Sequence Chart and Derivation Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SequenceChart
          data={sequence}
          title={`Catalan Sequence Growth (0 to ${n})`}
          dataKey="numValue"
          color="#a855f7"
        />
        <StepTable
          steps={sequence}
          termLabel="C"
        />
      </div>
    </div>
  );
}
