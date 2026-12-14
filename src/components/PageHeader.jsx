import React from 'react';
import MathRenderer from './MathRenderer';

export default function PageHeader({ title, subtitle, formula, badge }) {
  return (
    <div className="mb-8 pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2.5 mb-1.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {title}
          </h1>
          {badge && (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {badge}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-400 max-w-2xl">
          {subtitle}
        </p>
      </div>

      {formula && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 shadow-xs flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs text-slate-400 font-mono">Formula:</span>
          <MathRenderer math={formula} className="text-indigo-300 font-medium" />
        </div>
      )}
    </div>
  );
}
