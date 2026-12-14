import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { getPartitionCountDP, generatePartitions, getPartitionDPTable } from '../algorithms/partitions';
import { useApp } from '../context/AppContext';
import { Box, Layers, Grid } from 'lucide-react';

export default function IntegerPartitions() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/partitions', 'Integer Partitions');
  }, []);

  const [n, setN] = useState(5);
  const [partitionCount, setPartitionCount] = useState(7n);
  const [explicitPartitions, setExplicitPartitions] = useState([]);
  const [dpMatrix, setDpMatrix] = useState([]);

  useEffect(() => {
    const valN = Math.min(Math.max(Number(n) || 0, 0), 25);
    setPartitionCount(getPartitionCountDP(valN));
    setExplicitPartitions(generatePartitions(Math.min(valN, 10)));
    setDpMatrix(getPartitionDPTable(Math.min(valN, 6)));
  }, [n]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Integer Partitions Explorer p(n)"
        subtitle="Express an integer as an unordered sum of positive integers. Unrestricted partitions, Ferrers block representations, and DP."
        formula="\sum_{n=0}^\infty p(n)x^n = \prod_{k=1}^\infty \frac{1}{1 - x^k}"
        badge="Unit 4: Generating Functions & Counting"
      />

      {/* Control & Stat Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-between">
          <label className="text-xs text-slate-400 font-mono block mb-2">Target Integer (n):</label>
          <input
            type="number"
            min="0"
            max="25"
            value={n}
            onChange={(e) => setN(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-lg focus:outline-hidden focus:border-indigo-500"
          />
          <p className="text-[11px] text-slate-400 mt-2">Euler Pentagonal Theorem allows rapid DP evaluation</p>
        </div>

        <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 shadow-xs flex flex-col justify-center">
          <span className="text-xs font-mono text-indigo-400 font-semibold mb-1">
            Total Partitions p({n}):
          </span>
          <div className="text-3xl font-extrabold text-white font-mono">
            {partitionCount.toString()}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1">
            Unordered positive integer compositions
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs flex flex-col justify-center">
          <span className="text-xs font-mono text-slate-400 block mb-1">Partitions vs Compositions:</span>
          <p className="text-xs text-slate-300 leading-relaxed">
            Partitions are <strong>order-independent</strong> (3+1 and 1+3 are the same). Compositions are <strong>order-dependent</strong>, giving 2^(n-1) total possibilities.
          </p>
        </div>
      </div>

      {/* Explicit Partition List with Visual Blocks */}
      {n <= 10 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Box size={18} className="text-indigo-400" /> Explicit Partitions of {n} ({explicitPartitions.length} combinations)
            </h3>
            <span className="text-xs font-mono text-slate-400">Sum = {n}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {explicitPartitions.map((p, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2"
              >
                <div className="font-mono text-sm font-bold text-indigo-300">
                  {p.join(' + ')}
                </div>
                {/* Visual blocks */}
                <div className="flex flex-col gap-1 items-end">
                  {p.map((part, pIdx) => (
                    <div key={pIdx} className="flex gap-0.5">
                      {Array.from({ length: part }).map((_, bIdx) => (
                        <div key={bIdx} className="w-2 h-2 rounded-xs bg-indigo-500/70" />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic Programming Subproblem Table */}
      {dpMatrix.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
          <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
            <Grid size={18} className="text-purple-400" /> Dynamic Programming Table dp[part][sum]
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            dp[i][j] represents the number of partitions of sum j using parts no larger than i:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-center text-xs font-mono border-collapse">
              <thead>
                <tr className="bg-slate-950 text-indigo-400">
                  <th className="p-2 border border-slate-800">Part \ Sum</th>
                  {dpMatrix[0].map((_, sumIdx) => (
                    <th key={sumIdx} className="p-2 border border-slate-800 font-bold">{sumIdx}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {dpMatrix.map((row, partIdx) => (
                  <tr key={partIdx} className="hover:bg-slate-800/40">
                    <td className="p-2 border border-slate-800 bg-slate-950 text-indigo-400 font-bold">
                      part &le; {partIdx}
                    </td>
                    {row.map((val, j) => (
                      <td
                        key={j}
                        className={`p-2 border border-slate-800 ${
                          j === row.length - 1 && partIdx === dpMatrix.length - 1
                            ? 'bg-indigo-600/30 text-emerald-400 font-bold'
                            : ''
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
