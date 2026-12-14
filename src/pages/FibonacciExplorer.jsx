import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import SequenceChart from '../components/SequenceChart';
import StepTable from '../components/StepTable';
import MathRenderer from '../components/MathRenderer';
import { getFibonacciSequence, getFibonacciIterative, getFibonacciCallCount } from '../algorithms/fibonacci';
import { analyzeFibonacciComplexities } from '../algorithms/complexity';
import { useApp } from '../context/AppContext';
import { Zap, Clock, ShieldCheck, Cpu } from 'lucide-react';

export default function FibonacciExplorer() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/fibonacci', 'Fibonacci Explorer');
  }, []);

  const [n, setN] = useState(10);
  const [mod, setMod] = useState('');
  const [sequence, setSequence] = useState([]);
  const [complexities, setComplexities] = useState([]);

  useEffect(() => {
    const valN = Math.min(Math.max(Number(n) || 0, 0), 40);
    const seq = getFibonacciSequence(valN, mod ? Number(mod) : null);
    setSequence(seq);
    setComplexities(analyzeFibonacciComplexities(valN));
  }, [n, mod]);

  const currentTerm = sequence[sequence.length - 1];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Fibonacci Explorer"
        subtitle="Analyze growth, compare exponential recursion with dynamic programming, and observe modular sequences (Pisano periods)."
        formula="F(n) = F(n-1) + F(n-2), \quad F(0)=0, F(1)=1"
        badge="Unit 4 & Unit 5"
      />

      {/* Control Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-between">
          <label className="text-xs text-slate-400 font-mono block mb-2">Target Index (n):</label>
          <input
            type="number"
            min="0"
            max="40"
            value={n}
            onChange={(e) => setN(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-lg focus:outline-hidden focus:border-indigo-500"
          />
          <p className="text-[11px] text-slate-400 mt-2">Safe calculation up to n=40</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-between">
          <label className="text-xs text-slate-400 font-mono block mb-2">Optional Modulo (m):</label>
          <input
            type="number"
            min="2"
            placeholder="No modulus (Exact)"
            value={mod}
            onChange={(e) => setMod(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-lg focus:outline-hidden focus:border-indigo-500"
          />
          <p className="text-[11px] text-slate-400 mt-2">Modular arithmetic reveals cyclic Pisano periods</p>
        </div>

        <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 shadow-xs flex flex-col justify-center">
          <span className="text-xs font-mono text-indigo-400 font-semibold mb-1">
            Calculated Term F({n}):
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono truncate">
            {currentTerm ? currentTerm.value : '0'}
          </div>
          {mod && (
            <span className="text-[11px] text-indigo-300 font-mono mt-1">
              (mod {mod})
            </span>
          )}
        </div>
      </div>

      {/* Algorithmic Paradigms Comparison Cards */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <Cpu size={18} className="text-indigo-400" /> Algorithmic Paradigm Comparison for F({n})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {complexities.map((c, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-xs font-bold text-white block mb-1">{c.name}</span>
              <div className="space-y-1 text-xs font-mono text-slate-400">
                <p>Time: <span className="text-indigo-400 font-semibold">{c.timeComplexity}</span></p>
                <p>Space: <span className="text-purple-400 font-semibold">{c.spaceComplexity}</span></p>
                <p>Operations: <span className="text-emerald-400 font-bold">{c.operations.toLocaleString()}</span></p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-800">
                <pre className="text-[10px] text-slate-400 font-mono whitespace-pre-wrap">{c.pseudocode}</pre>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart and Steps Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SequenceChart
          data={sequence}
          title={`Fibonacci Sequence Growth (0 to ${n})`}
          dataKey="numValue"
          color="#818cf8"
        />
        <StepTable
          steps={sequence}
          termLabel="F"
        />
      </div>
    </div>
  );
}
