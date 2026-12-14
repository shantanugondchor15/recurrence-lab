import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { useApp } from '../context/AppContext';
import { Swords, CheckCircle2, XCircle, HelpCircle, RotateCcw } from 'lucide-react';

export default function PracticeArena() {
  const { recordModuleVisit, recordQuizAnswer, stats } = useApp();
  useEffect(() => {
    recordModuleVisit('/practice', 'Practice Arena');
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [numericalInput, setNumericalInput] = useState('');
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentQ = PRACTICE_QUESTIONS[currentIndex];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAnswerSubmitted) return;

    let correct = false;
    if (currentQ.type === 'mcq') {
      correct = selectedOption === currentQ.correctAnswer;
    } else {
      correct = numericalInput.trim() === currentQ.correctAnswer.trim();
    }

    setIsCorrect(correct);
    setIsAnswerSubmitted(true);
    recordQuizAnswer(correct);
  };

  const handleNext = () => {
    setIsAnswerSubmitted(false);
    setSelectedOption('');
    setNumericalInput('');
    setShowHint(false);
    setCurrentIndex((prev) => (prev + 1) % PRACTICE_QUESTIONS.length);
  };

  const handleResetCurrent = () => {
    setIsAnswerSubmitted(false);
    setSelectedOption('');
    setNumericalInput('');
    setShowHint(false);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Practice Arena"
        subtitle="Test your conceptual understanding across Discrete Mathematics recurrence relations, induction, and counting."
        badge="Interactive Evaluation"
      />

      {/* Progress & Stat Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono">
        <div className="flex items-center gap-4">
          <span className="text-indigo-400 font-bold">
            Question {currentIndex + 1} of {PRACTICE_QUESTIONS.length}
          </span>
          <span className="px-2.5 py-0.5 rounded bg-slate-800 text-slate-300">
            {currentQ.unit} • {currentQ.topic}
          </span>
          <span className={`px-2 py-0.5 rounded font-semibold ${
            currentQ.difficulty === 'Beginner' ? 'text-emerald-400 bg-emerald-500/10' :
            currentQ.difficulty === 'Intermediate' ? 'text-amber-400 bg-amber-500/10' :
            'text-rose-400 bg-rose-500/10'
          }`}>
            {currentQ.difficulty}
          </span>
        </div>

        <div className="text-slate-400">
          Accuracy: <span className="text-white font-bold">{stats.quizzesCorrect}</span> / {stats.quizzesAttempted}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
          {currentQ.question}
        </h3>

        {/* Options or Numerical input */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {currentQ.type === 'mcq' ? (
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === opt;
                let optionClasses = "p-4 rounded-xl border text-xs sm:text-sm font-medium transition cursor-pointer flex items-center justify-between ";
                if (isAnswerSubmitted) {
                  if (opt === currentQ.correctAnswer) {
                    optionClasses += "bg-emerald-950/60 border-emerald-500 text-emerald-300 font-bold";
                  } else if (isSelected) {
                    optionClasses += "bg-rose-950/60 border-rose-500 text-rose-300";
                  } else {
                    optionClasses += "bg-slate-950/30 border-slate-800 text-slate-500";
                  }
                } else {
                  optionClasses += isSelected
                    ? "bg-indigo-950/70 border-indigo-500 text-white shadow-xs"
                    : "bg-slate-950/50 border-slate-800 text-slate-300 hover:border-slate-700";
                }

                return (
                  <div
                    key={idx}
                    onClick={() => !isAnswerSubmitted && setSelectedOption(opt)}
                    className={optionClasses}
                  >
                    <span>{opt}</span>
                    {isAnswerSubmitted && opt === currentQ.correctAnswer && (
                      <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                    )}
                    {isAnswerSubmitted && isSelected && opt !== currentQ.correctAnswer && (
                      <XCircle size={18} className="text-rose-400 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="max-w-md">
              <label className="block text-xs text-slate-400 font-mono mb-2">
                Enter numerical answer:
              </label>
              <input
                type="text"
                disabled={isAnswerSubmitted}
                value={numericalInput}
                onChange={(e) => setNumericalInput(e.target.value)}
                placeholder="e.g. 13"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-base focus:outline-hidden focus:border-indigo-500 disabled:opacity-60"
              />
            </div>
          )}

          {/* Action buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-slate-400 hover:text-indigo-400 flex items-center gap-1.5 transition"
            >
              <HelpCircle size={15} />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>

            <div className="flex items-center gap-3">
              {!isAnswerSubmitted ? (
                <button
                  type="submit"
                  disabled={currentQ.type === 'mcq' ? !selectedOption : !numericalInput.trim()}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition disabled:opacity-40"
                >
                  Submit Answer
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetCurrent}
                    className="p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
                    title="Retry this question"
                  >
                    <RotateCcw size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition"
                  >
                    Next Question &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>
        </form>

        {/* Hint Box */}
        {showHint && (
          <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/40 text-xs text-indigo-300">
            <span className="font-bold">Hint: </span>
            {currentQ.hint}
          </div>
        )}

        {/* Explanation Banner when answered */}
        {isAnswerSubmitted && (
          <div className={`p-4 rounded-xl border text-xs space-y-1.5 ${
            isCorrect
              ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-300'
              : 'bg-rose-950/40 border-rose-700/60 text-rose-300'
          }`}>
            <div className="flex items-center gap-2 font-bold text-sm">
              {isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              {isCorrect ? 'Correct Solution!' : `Incorrect. The correct answer was: ${currentQ.correctAnswer}`}
            </div>
            <p className="leading-relaxed font-sans">{currentQ.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
}
