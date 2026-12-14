import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { analyzeFibonacciComplexities, analyzeHanoiComplexity } from '../algorithms/complexity';
import { useApp } from '../context/AppContext';
import { Split, Zap, Clock, ShieldAlert, Cpu } from 'lucide-react';

export default function ComplexityLab() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/complexity', 'Complexity Lab');
  }, []);

  const [inputVal, setInputVal] = useState(15);
  const [hanoiDisks, setHanoiDisks] = useState(5);

  const fibComplexities = analyzeFibonacciComplexities(inputVal);
  const hanoiAnalysis = analyzeHanoiComplexity(hanoiDisks);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Algorithmic Complexity Lab"
        subtitle="Deterministic operation counts and asymptotic growth rates comparing naive recursion, memoization, and iterative loops."
        badge="Performance & Discrete Algorithms"
      />

      {/* Fibonacci Comparison Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Cpu size={18} className="text-indigo-400" /> Fibonacci Recurrence: O(2^n) vs O(n) vs O(log n)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Demonstrates why repeated subproblems cause exponential blowup in naive trees.
            </p>
          </div>
          <label className="text-xs text-slate-300 font-mono flex items-center gap-2">
            <span>Input n:</span>
            <input
              type="number"
              min="1"
              max="25"
              value={inputVal}
              onChange={(e) => setInputVal(Number(e.target.value))}
              className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-center focus:outline-hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {fibComplexities.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-white block mb-1">{item.name}</span>
                <div className="text-xs font-mono space-y-1 mt-2 text-slate-400">
                  <p>Time: <span className="text-indigo-400 font-semibold">{item.timeComplexity}</span></p>
                  <p>Space: <span className="text-purple-400 font-semibold">{item.spaceComplexity}</span></p>
                  <p>Calculated Ops: <span className="text-emerald-400 font-bold">{item.operations.toLocaleString()}</span></p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800">
                <pre className="text-[10px] text-slate-400 font-mono whitespace-pre-wrap">{item.pseudocode}</pre>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tower of Hanoi Exponential Scale */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap size={18} className="text-amber-400" /> Tower of Hanoi: 2^n - 1 Exponential Inevitability
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Unlike Fibonacci where memoization collapses the work, every Hanoi move MUST be physically performed.
            </p>
          </div>
          <label className="text-xs text-slate-300 font-mono flex items-center gap-2">
            <span>Disks (n):</span>
            <input
              type="number"
              min="1"
              max="30"
              value={hanoiDisks}
              onChange={(e) => setHanoiDisks(Number(e.target.value))}
              className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-center focus:outline-hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 font-mono">Moves Required (2^{hanoiDisks} - 1)</span>
            <div className="text-2xl font-bold text-amber-400 font-mono mt-1">
              {hanoiAnalysis.moves.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 font-mono">Time Complexity</span>
            <div className="text-2xl font-bold text-white font-mono mt-1">
              {hanoiAnalysis.timeComplexity}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 font-mono">Space Complexity (Call Stack)</span>
            <div className="text-2xl font-bold text-indigo-400 font-mono mt-1">
              {hanoiAnalysis.spaceComplexity}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed p-4 rounded-xl bg-amber-950/20 border border-amber-800/40">
          {hanoiAnalysis.explanation}
        </p>
      </div>
    </div>
  );
}
