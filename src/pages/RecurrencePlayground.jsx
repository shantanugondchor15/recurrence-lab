import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import SequenceChart from '../components/SequenceChart';
import StepTable from '../components/StepTable';
import MathRenderer from '../components/MathRenderer';
import { RECURRENCE_PRESETS } from '../algorithms/recurrenceEngine';
import { generateLinearSequence } from '../algorithms/linearRecurrence';
import { RotateCcw, Play, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function RecurrencePlayground() {
  const { recordModuleVisit } = useApp();

  useEffect(() => {
    recordModuleVisit('/playground', 'Recurrence Playground');
  }, []);

  const [mode, setMode] = useState('preset'); // 'preset' or 'custom'
  const [selectedPresetId, setSelectedPresetId] = useState('fibonacci');
  const [termCount, setTermCount] = useState(12);
  const [modulus, setModulus] = useState('');

  // Custom linear recurrence state: a(n) = c1*a(n-1) + c2*a(n-2)
  const [customC1, setCustomC1] = useState(2);
  const [customC2, setCustomC2] = useState(1);
  const [customA0, setCustomA0] = useState(1);
  const [customA1, setCustomA1] = useState(3);

  const [sequenceData, setSequenceData] = useState([]);
  const [stepsData, setStepsData] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  // Calculate results on input change
  useEffect(() => {
    setErrorMsg('');
    try {
      if (mode === 'preset') {
        const preset = RECURRENCE_PRESETS.find(p => p.id === selectedPresetId);
        if (preset) {
          const count = Math.min(Math.max(Number(termCount) || 5, 2), 40);
          const data = preset.generator(count, modulus ? Number(modulus) : null);
          setSequenceData(data);
          setStepsData(data);
        }
      } else {
        // Custom linear order 2
        const count = Math.min(Math.max(Number(termCount) || 5, 2), 35);
        const c1 = Number(customC1);
        const c2 = Number(customC2);
        const a0 = Number(customA0);
        const a1 = Number(customA1);

        if (isNaN(c1) || isNaN(c2) || isNaN(a0) || isNaN(a1)) {
          setErrorMsg("Please enter valid numerical coefficients and initial conditions.");
          return;
        }

        const res = generateLinearSequence([c1, c2], [a0, a1], count);
        const formatted = res.sequence.map((val, idx) => ({
          n: idx,
          value: val.toString(),
          numValue: val,
          formula: res.steps[idx].formula,
          explanation: res.steps[idx].formula
        }));
        setSequenceData(formatted);
        setStepsData(formatted);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Calculation error: " + err.message);
    }
  }, [mode, selectedPresetId, termCount, modulus, customC1, customC2, customA0, customA1]);

  const currentPreset = RECURRENCE_PRESETS.find(p => p.id === selectedPresetId);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Recurrence Playground"
        subtitle="Explore discrete recurrence patterns, model sequence transformations, and inspect term-by-term derivations."
        badge="Central Simulator"
      />

      {/* Control Panel Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
        {/* Mode selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMode('preset')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                mode === 'preset'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Predefined Mathematical Presets
            </button>
            <button
              onClick={() => setMode('custom')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                mode === 'custom'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Custom Linear Recurrence
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <label className="flex items-center gap-2 text-slate-300">
              <span>Terms (N):</span>
              <input
                type="number"
                min="3"
                max="35"
                value={termCount}
                onChange={(e) => setTermCount(e.target.value)}
                className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-center font-mono focus:outline-hidden focus:border-indigo-500"
              />
            </label>
            <label className="flex items-center gap-2 text-slate-300">
              <span>Optional Mod (m):</span>
              <input
                type="number"
                min="2"
                placeholder="None"
                value={modulus}
                onChange={(e) => setModulus(e.target.value)}
                className="w-20 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-center font-mono focus:outline-hidden focus:border-indigo-500"
              />
            </label>
          </div>
        </div>

        {/* Inputs depending on mode */}
        <div className="pt-6">
          {mode === 'preset' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {RECURRENCE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPresetId(p.id)}
                  className={`p-3 rounded-xl text-left border transition ${
                    selectedPresetId === p.id
                      ? 'bg-indigo-950/60 border-indigo-500 text-indigo-300 shadow-xs'
                      : 'bg-slate-950/50 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-mono text-indigo-400 block mb-0.5">{p.unit}</span>
                  <div className="text-xs font-bold truncate">{p.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1 truncate">{p.equation}</div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
              <div>
                <label className="block text-slate-400 font-mono mb-1">Coefficient c1 (for a[n-1]):</label>
                <input
                  type="number"
                  value={customC1}
                  onChange={(e) => setCustomC1(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-mono mb-1">Coefficient c2 (for a[n-2]):</label>
                <input
                  type="number"
                  value={customC2}
                  onChange={(e) => setCustomC2(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-mono mb-1">Initial a(0):</label>
                <input
                  type="number"
                  value={customA0}
                  onChange={(e) => setCustomA0(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-mono mb-1">Initial a(1):</label>
                <input
                  type="number"
                  value={customA1}
                  onChange={(e) => setCustomA1(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
            </div>
          )}
        </div>

        {/* Current Recurrence Formula Banner */}
        <div className="mt-6 p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono">Active Equation:</span>
            <div className="font-mono text-sm text-indigo-400 font-bold">
              {mode === 'preset' && currentPreset ? (
                <MathRenderer math={currentPreset.equation} />
              ) : (
                <MathRenderer math={`a(n) = ${customC1}a(n-1) + ${customC2}a(n-2)`} />
              )}
            </div>
          </div>
          {currentPreset && mode === 'preset' && (
            <p className="text-xs text-slate-400 max-w-md">{currentPreset.description}</p>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle size={16} />
          {errorMsg}
        </div>
      )}

      {/* Visualizations: Chart + Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SequenceChart
          data={sequenceData}
          title="Sequence Growth Plot"
          dataKey="numValue"
          color="#6366f1"
        />
        <StepTable
          steps={stepsData}
          termLabel={mode === 'preset' && selectedPresetId === 'fibonacci' ? 'F' : 'a'}
        />
      </div>
    </div>
  );
}
