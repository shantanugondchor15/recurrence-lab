import React from 'react';
import MathRenderer from './MathRenderer';
import { Bookmark, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FormulaCard({ formula, isBookmarked, onToggleBookmark }) {
  return (
    <div className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-xs transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {formula.unit} • {formula.topic}
            </span>
            <h3 className="text-base font-bold text-white mt-1.5">{formula.name}</h3>
          </div>
          <button
            onClick={() => onToggleBookmark(formula.id)}
            className={`p-1.5 rounded-lg transition ${
              isBookmarked
                ? 'text-amber-400 bg-amber-400/10'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            aria-label="Bookmark formula"
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Latex formula presentation */}
        <div className="my-3 py-3 px-4 bg-slate-950/60 rounded-xl border border-slate-800/80 text-center overflow-x-auto">
          <MathRenderer math={formula.latex} block={true} className="text-indigo-300 text-sm" />
        </div>

        <p className="text-xs text-slate-400 leading-relaxed mb-3">
          {formula.explanation}
        </p>

        {formula.example && (
          <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-[11px] font-mono text-slate-300">
            <span className="text-indigo-400 font-semibold">Ex: </span>
            {formula.example}
          </div>
        )}
      </div>

      {formula.relatedModule && (
        <div className="mt-4 pt-3 border-t border-slate-800 flex justify-end">
          <Link
            to={formula.relatedModule}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition"
          >
            Open in Simulator <ExternalLink size={12} />
          </Link>
        </div>
      )}
    </div>
  );
}
