import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { SYLLABUS_MODULES } from '../data/syllabus';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export default function SyllabusCoverage() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/syllabus', 'Syllabus Coverage');
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Discrete Mathematics Syllabus Alignment"
        subtitle="Transparent audit of MDM curriculum topics directly implemented with interactive algorithms."
        badge="Quality Assurance"
      />

      <div className="space-y-8">
        {SYLLABUS_MODULES.map((unitGroup, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider block">
                  {unitGroup.unit}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">{unitGroup.title}</h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono flex items-center gap-1.5 self-start sm:self-auto">
                <CheckCircle2 size={13} /> Fully Implemented
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unitGroup.topics.map((t, tIdx) => (
                <div
                  key={tIdx}
                  className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-xs font-bold text-white">{t.name}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                        {t.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">
                      {t.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400">
                      Module: {t.moduleName}
                    </span>
                    <Link
                      to={t.modulePath}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition"
                    >
                      Open <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
