import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PageHeader from '../components/PageHeader';
import {
  Layers,
  CheckCircle2,
  Bookmark,
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import { FORMULA_LIBRARY } from '../data/formulas';

export default function Dashboard() {
  const { stats, bookmarks } = useApp();

  const totalModules = 14;
  const visitedCount = stats.visitedModules.length;
  const progressPercent = Math.min(100, Math.round((visitedCount / totalModules) * 100));
  const accuracy = stats.quizzesAttempted > 0 
    ? Math.round((stats.quizzesCorrect / stats.quizzesAttempted) * 100) 
    : 0;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Student Dashboard"
        subtitle="Track your exploration progress, review formula bookmarks, and check quiz mastery across Discrete Mathematics."
        badge="Activity Center"
      />

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Modules Explored</span>
            <Layers size={18} className="text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{visitedCount}</span>
            <span className="text-xs text-slate-400 font-mono">/ {totalModules}</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Practice Accuracy</span>
            <Award size={18} className="text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{accuracy}%</span>
            <span className="text-xs text-slate-400 font-mono">
              ({stats.quizzesCorrect}/{stats.quizzesAttempted})
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            {stats.quizzesAttempted === 0 ? "No questions attempted yet" : "Based on submitted solutions"}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Bookmarked Formulas</span>
            <Bookmark size={18} className="text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{bookmarks.length}</span>
            <span className="text-xs text-slate-400">saved</span>
          </div>
          <Link
            to="/formulas"
            className="text-[11px] text-amber-400 hover:text-amber-300 font-medium mt-3 inline-block"
          >
            Review all in library &rarr;
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Target Syllabus</span>
            <Sparkles size={18} className="text-purple-400" />
          </div>
          <div className="text-lg font-bold text-white">Unit 4: Recurrences</div>
          <p className="text-[11px] text-slate-400 mt-2">
            Units 1, 2, 3, 5, 6 supporting features active
          </p>
        </div>
      </div>

      {/* Continue Learning and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white">Recommended Next Labs</h3>
              <span className="text-xs text-indigo-400 font-mono">Curated Roadmap</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/playground"
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/40 transition group"
              >
                <span className="text-xs font-mono text-indigo-400 font-bold block mb-1">01 • CORE</span>
                <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition">
                  Recurrence Playground
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Formulate custom linear recurrences, adjust starting indices, and observe step tables.
                </p>
              </Link>

              <Link
                to="/hanoi"
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/40 transition group"
              >
                <span className="text-xs font-mono text-indigo-400 font-bold block mb-1">02 • ANIMATION</span>
                <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition">
                  Tower of Hanoi Simulator
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Visualize disk movements, inspect minimum moves T(n) = 2^n - 1, and step through recursion.
                </p>
              </Link>

              <Link
                to="/trees"
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/40 transition group"
              >
                <span className="text-xs font-mono text-indigo-400 font-bold block mb-1">03 • GRAPH THEORY</span>
                <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition">
                  Recursion Trees
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Inspect tree depth, repeated subproblems, and leaf node distribution visually.
                </p>
              </Link>

              <Link
                to="/linear-solver"
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/40 transition group"
              >
                <span className="text-xs font-mono text-indigo-400 font-bold block mb-1">04 • ALGEBRA</span>
                <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition">
                  Linear Recurrence Solver
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Characteristic equations, distinct & repeated real root analysis, and closed-form constants.
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* Bookmarked quick review list */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Bookmark size={16} className="text-amber-400" /> Bookmarks
              </h3>
              <Link to="/formulas" className="text-xs text-indigo-400 hover:underline">
                View all
              </Link>
            </div>

            {bookmarks.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No formulas bookmarked yet.</p>
            ) : (
              <div className="space-y-3">
                {FORMULA_LIBRARY.filter(f => bookmarks.includes(f.id)).slice(0, 4).map(f => (
                  <div key={f.id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 uppercase">{f.topic}</span>
                    <h5 className="text-xs font-bold text-white">{f.name}</h5>
                    <p className="text-[11px] font-mono text-indigo-300 mt-1 truncate">{f.latex}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/practice"
            className="mt-6 w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs text-center flex items-center justify-center gap-2 transition"
          >
            Launch Practice Arena <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
