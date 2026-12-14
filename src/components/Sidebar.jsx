import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PlayCircle,
  Binary,
  Layers,
  GitBranch,
  FolderTree,
  Repeat,
  Sigma,
  Box,
  Split,
  Sparkles,
  Swords,
  BookOpen,
  GraduationCap,
  Info,
  X
} from 'lucide-react';

export const NAV_ITEMS = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Recurrence Playground', path: '/playground', icon: PlayCircle },
  { name: 'Fibonacci Explorer', path: '/fibonacci', icon: Binary },
  { name: 'Tower of Hanoi', path: '/hanoi', icon: Layers },
  { name: 'Recursion Trees', path: '/trees', icon: GitBranch },
  { name: 'Catalan Numbers', path: '/catalan', icon: FolderTree },
  { name: 'Derangements (!n)', path: '/derangements', icon: Repeat },
  { name: 'Integer Partitions', path: '/partitions', icon: Box },
  { name: 'Linear Solver', path: '/linear-solver', icon: Sigma },
  { name: 'Generating Functions', path: '/generating-functions', icon: Sparkles },
  { name: 'Complexity Lab', path: '/complexity', icon: Split },
  { name: 'Practice Arena', path: '/practice', icon: Swords },
  { name: 'Formula Library', path: '/formulas', icon: BookOpen },
  { name: 'Syllabus Coverage', path: '/syllabus', icon: GraduationCap },
  { name: 'About Project', path: '/about', icon: Info },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-900/50">
          <NavLink to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg">
              R
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-white block leading-none">
                Recurrence<span className="text-indigo-400">Lab</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                DISCRETE MATH
              </span>
            </div>
          </NavLink>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Exploration Modules
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 font-semibold shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                <span className="truncate">{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Footer info badge */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="rounded-xl bg-indigo-950/40 border border-indigo-800/40 p-3">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-300 mb-1">
              <span>Course Project</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                SDG 4
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Discrete Mathematics: Recurrence Relations & Counting.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
