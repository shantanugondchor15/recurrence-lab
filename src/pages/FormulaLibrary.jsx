import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import FormulaCard from '../components/FormulaCard';
import { FORMULA_LIBRARY } from '../data/formulas';
import { useApp } from '../context/AppContext';
import { Search, Filter, Bookmark } from 'lucide-react';

export default function FormulaLibrary() {
  const { recordModuleVisit, bookmarks, toggleBookmark } = useApp();
  useEffect(() => {
    recordModuleVisit('/formulas', 'Formula Library');
  }, []);

  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const topics = ['All', 'Recurrence Relations', 'Combinatorics', 'Generating Functions', 'Linear Recurrences'];

  const filtered = FORMULA_LIBRARY.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.latex.toLowerCase().includes(search.toLowerCase()) ||
      f.explanation.toLowerCase().includes(search.toLowerCase());
    const matchesTopic = selectedTopic === 'All' || f.topic.includes(selectedTopic);
    const matchesBookmark = !onlyBookmarked || bookmarks.includes(f.id);
    return matchesSearch && matchesTopic && matchesBookmark;
  });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Formula Library & Quick Reference"
        subtitle="Searchable repository of discrete mathematics recurrence relations, closed-form solutions, and generating functions."
        badge="Knowledge Vault"
      />

      {/* Search & Filter Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:flex-1">
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search formulas by name, equation, or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-hidden focus:border-indigo-500"
            />
          </div>

          <button
            onClick={() => setOnlyBookmarked(!onlyBookmarked)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border transition shrink-0 ${
              onlyBookmarked
                ? 'bg-amber-950/60 border-amber-500/60 text-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Bookmark size={15} fill={onlyBookmarked ? 'currentColor' : 'none'} />
            {onlyBookmarked ? 'Bookmarked Only' : 'Show All'}
          </button>
        </div>

        {/* Topic Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <span className="text-xs text-slate-400 mr-2 flex items-center gap-1 font-mono">
            <Filter size={12} /> Filter Topic:
          </span>
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTopic(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedTopic === t
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Formulas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((formula) => (
          <FormulaCard
            key={formula.id}
            formula={formula}
            isBookmarked={bookmarks.includes(formula.id)}
            onToggleBookmark={toggleBookmark}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-slate-400 text-sm italic">
          No matching formulas found. Try adjusting your search query or topic filter.
        </div>
      )}
    </div>
  );
}
