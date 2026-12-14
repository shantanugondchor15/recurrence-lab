import React, { useState, useEffect, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import MathRenderer from '../components/MathRenderer';
import { generateHanoiMoves, getHanoiMinMoves } from '../algorithms/towerOfHanoi';
import { useApp } from '../context/AppContext';
import { Play, Pause, RotateCcw, StepForward, StepBack, AlertTriangle } from 'lucide-react';

export default function TowerOfHanoi() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/hanoi', 'Tower of Hanoi');
  }, []);

  const [diskCount, setDiskCount] = useState(3);
  const [moves, setMoves] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0 to moves.length
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(700); // ms per move

  // Peg state: A, B, C with array of disk sizes [largest ... smallest]
  const [pegs, setPegs] = useState({ A: [], B: [], C: [] });

  const timerRef = useRef(null);

  // Initialize moves and pegs when diskCount changes
  useEffect(() => {
    const n = Math.min(Math.max(Number(diskCount) || 1, 1), 7);
    const generated = generateHanoiMoves(n, 'A', 'C', 'B');
    setMoves(generated);
    setCurrentStepIndex(0);
    setIsPlaying(false);

    // Initial peg configuration
    const initialDisks = Array.from({ length: n }, (_, i) => n - i);
    setPegs({
      A: initialDisks,
      B: [],
      C: []
    });
  }, [diskCount]);

  // Recalculate pegs state up to currentStepIndex
  const rebuildPegsUpTo = (stepIdx) => {
    const n = diskCount;
    const currentPegs = {
      A: Array.from({ length: n }, (_, i) => n - i),
      B: [],
      C: []
    };

    for (let i = 0; i < stepIdx; i++) {
      const move = moves[i];
      if (move) {
        const disk = currentPegs[move.from].pop();
        currentPegs[move.to].push(disk);
      }
    }
    setPegs(currentPegs);
  };

  // Animation player loop
  useEffect(() => {
    if (isPlaying) {
      if (currentStepIndex >= moves.length) {
        setIsPlaying(false);
        return;
      }

      timerRef.current = setTimeout(() => {
        const nextIdx = currentStepIndex + 1;
        setCurrentStepIndex(nextIdx);
        rebuildPegsUpTo(nextIdx);
      }, speed);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentStepIndex, moves, speed]);

  const handleNext = () => {
    if (currentStepIndex < moves.length) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      rebuildPegsUpTo(nextIdx);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      rebuildPegsUpTo(prevIdx);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    rebuildPegsUpTo(0);
  };

  const minMoves = getHanoiMinMoves(diskCount);

  // Color generator for disks
  const getDiskColor = (disk) => {
    const colors = [
      'bg-indigo-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-amber-500',
      'bg-emerald-500',
      'bg-cyan-500',
      'bg-rose-500'
    ];
    return colors[(disk - 1) % colors.length];
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Tower of Hanoi Simulator"
        subtitle="Animated verification of the recurrence relation T(n) = 2T(n-1) + 1 with guaranteed legal disk transitions."
        formula="T(n) = 2T(n-1) + 1 \implies T(n) = 2^n - 1"
        badge="Unit 4 & Unit 6"
      />

      {/* Control Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <label className="text-xs text-slate-300 font-mono flex items-center gap-2">
              <span>Disks (1 to 7):</span>
              <input
                type="number"
                min="1"
                max="7"
                value={diskCount}
                onChange={(e) => setDiskCount(Number(e.target.value))}
                className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-center focus:outline-hidden focus:border-indigo-500"
              />
            </label>

            <label className="text-xs text-slate-300 font-mono flex items-center gap-2 ml-4">
              <span>Speed:</span>
              <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-hidden"
              >
                <option value={1200}>Slow (1.2s)</option>
                <option value={700}>Normal (0.7s)</option>
                <option value={300}>Fast (0.3s)</option>
              </select>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentStepIndex === 0 || isPlaying}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40 transition"
              title="Previous Move"
            >
              <StepBack size={18} />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-2 shadow-xs transition"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              {isPlaying ? 'Pause' : currentStepIndex >= moves.length ? 'Restart' : 'Auto Play'}
            </button>

            <button
              onClick={handleNext}
              disabled={currentStepIndex >= moves.length || isPlaying}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40 transition"
              title="Next Move"
            >
              <StepForward size={18} />
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
              title="Reset"
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>

        {/* Status indicators */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 gap-4">
          <div>
            Current Move: <span className="text-indigo-400 font-bold text-sm">{currentStepIndex}</span> / {minMoves.toString()}
          </div>
          <div>
            Minimum Moves Required (2^{diskCount} - 1): <span className="text-emerald-400 font-bold text-sm">{minMoves.toString()}</span>
          </div>
          {currentStepIndex > 0 && currentStepIndex <= moves.length && (
            <div className="text-slate-300">
              Last Action: Move disk <span className="text-indigo-400 font-bold">{moves[currentStepIndex - 1].disk}</span> from Peg <span className="text-white font-bold">{moves[currentStepIndex - 1].from}</span> &rarr; Peg <span className="text-white font-bold">{moves[currentStepIndex - 1].to}</span>
            </div>
          )}
        </div>
      </div>

      {/* Visual Pegs & Disks Board */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xs">
        <div className="grid grid-cols-3 gap-6 sm:gap-12 min-h-72 items-end justify-items-center">
          {['A', 'B', 'C'].map((pegId) => {
            const pegDisks = pegs[pegId] || [];
            return (
              <div key={pegId} className="w-full flex flex-col items-center relative">
                {/* Peg Vertical Rod */}
                <div className="w-3 h-56 bg-slate-700/80 rounded-t-full absolute bottom-0 z-0 shadow-inner" />

                {/* Stacked Disks on this Peg */}
                <div className="w-full flex flex-col-reverse items-center z-10 pb-0 gap-1.5 mb-1">
                  {pegDisks.map((d) => {
                    const widthPercent = 30 + ((d / diskCount) * 60);
                    return (
                      <div
                        key={d}
                        style={{ width: `${widthPercent}%` }}
                        className={`h-7 rounded-lg ${getDiskColor(d)} shadow-lg flex items-center justify-center text-[11px] font-mono font-bold text-white transition-all duration-300`}
                      >
                        {d}
                      </div>
                    );
                  })}
                </div>

                {/* Peg Base Plate */}
                <div className="w-full h-3 bg-slate-800 border-t border-slate-700 rounded-full mt-1 flex items-center justify-center shadow-md">
                  <span className="text-xs font-mono font-bold text-slate-400 -bottom-6 absolute">
                    Peg {pegId} {pegId === 'A' ? '(Source)' : pegId === 'B' ? '(Auxiliary)' : '(Target)'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mathematical Inductive Proof Walkthrough */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-white">Mathematical Proof by Induction (Unit 1 & Unit 4)</h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          <strong>Base Step:</strong> For n = 1, T(1) = 2^1 - 1 = 1 move (move disk 1 directly to target). Holds true.
        </p>
        <p className="text-xs text-slate-300 leading-relaxed">
          <strong>Inductive Hypothesis:</strong> Assume T(k) = 2^k - 1 for some k &ge; 1.
        </p>
        <p className="text-xs text-slate-300 leading-relaxed">
          <strong>Inductive Step:</strong> To move k + 1 disks:
          <br />1. Move the top k disks from Source to Auxiliary: takes <code className="text-indigo-400">T(k)</code> moves.
          <br />2. Move the largest disk (k+1) from Source to Target: takes <code className="text-indigo-400">1</code> move.
          <br />3. Move the k disks from Auxiliary to Target: takes <code className="text-indigo-400">T(k)</code> moves.
          <br />Total = <code className="text-indigo-400">2·T(k) + 1 = 2(2^k - 1) + 1 = 2^(k+1) - 2 + 1 = 2^(k+1) - 1</code>.
        </p>
        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs font-mono text-emerald-400">
          Q.E.D. By the principle of mathematical induction, T(n) = 2^n - 1 for all integers n &ge; 1.
        </div>
      </div>
    </div>
  );
}
