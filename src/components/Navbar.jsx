import React from 'react';
import { Menu, Sun, Moon, BookOpen, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export default function Navbar({ onToggleSidebar }) {
  const { theme, toggleTheme, stats } = useApp();

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>MDM Core Simulator active</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Practice status button */}
        <Link
          to="/practice"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
        >
          <span className="text-indigo-400 font-semibold">{stats.quizzesAttempted}</span>
          <span className="hidden sm:inline">Questions Solved</span>
        </Link>

        {/* Formulas Shortcut */}
        <Link
          to="/formulas"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-950/60 border border-indigo-700/50 hover:bg-indigo-900/60 text-indigo-300 transition"
        >
          <BookOpen size={14} />
          <span className="hidden sm:inline">Formula Quick Reference</span>
        </Link>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          aria-label="Toggle color theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
