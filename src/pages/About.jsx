import React from 'react';
import PageHeader from '../components/PageHeader';
import { Sparkles, Code2, HeartHandshake, ShieldCheck, Cpu } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="About RecurrenceLab"
        subtitle="A Discrete Mathematics (MDM) course project advancing UN Sustainable Development Goal 4: Quality Education."
        badge="Project Overview"
      />

      {/* Mission & Purpose */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles size={20} className="text-indigo-400" /> Mission Statement & Vision
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Recurrence relations and generating functions are foundational pillars of computer science,
          powering algorithmic complexity analysis, divide-and-conquer recurrences, compiler optimization,
          and discrete combinatorial counting. However, traditional textbook presentations often obscure
          the visual beauty and computational intuition behind recursive structures.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          <strong>RecurrenceLab</strong> bridges theoretical discrete mathematics with interactive,
          in-browser algorithmic visualizers, enabling engineering students to formulate, simulate, and verify
          recurrences step by step.
        </p>
      </div>

      {/* UN SDG 4 Alignment */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center font-bold">
            SDG 4
          </div>
          <div>
            <h3 className="text-base font-bold text-white">United Nations Sustainable Development Goal 4</h3>
            <span className="text-xs text-slate-400 font-mono">Ensure inclusive and equitable quality education</span>
          </div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          By providing free, zero-backend, client-side educational simulation tools, RecurrenceLab democratizes
          access to high-quality discrete mathematics visualization without requiring high-bandwidth servers or
          costly proprietary software licenses.
        </p>
      </div>

      {/* Tech Stack Highlights */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Code2 size={18} className="text-indigo-400" /> Technology Architecture
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-indigo-400 font-bold block">Frontend</span>
            <span className="text-slate-300">React 18 + Vite</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-purple-400 font-bold block">Styling</span>
            <span className="text-slate-300">Tailwind CSS 4</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-emerald-400 font-bold block">Mathematics</span>
            <span className="text-slate-300">KaTeX + Exact BigInt</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-pink-400 font-bold block">Visuals</span>
            <span className="text-slate-300">Recharts + SVG Trees</span>
          </div>
        </div>
      </div>
    </div>
  );
}
