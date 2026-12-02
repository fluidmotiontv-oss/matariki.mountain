import React, { useState, useMemo } from 'react';
import { QUIZ_QUESTIONS } from '../data/matarikiData';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

export const QuizSection: React.FC = () => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  const categories = ['All', 'Star Cluster', 'Biodynamics', 'Harmonics', 'History & Lore'];

  const activeQuestions = useMemo(() => {
    if (categoryFilter === 'All') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === categoryFilter);
  }, [categoryFilter]);

  const question = activeQuestions[currentIdx] || activeQuestions[0];

  const handleCategoryChange = (cat: string) => {
    setCategoryFilter(cat);
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
    setIsAnswered(false);
  };

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < activeQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
    setIsAnswered(false);
  };

  return (
    <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-100">
      <div className="mb-8">
        <p className="text-xs font-mono tracking-wider uppercase text-amber-400 mb-2">
          Whakamātau Mātauranga
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Kōkorangi, Biodynamics & Harmonics Quiz
        </h2>
        <p className="text-slate-400 mt-1.5 max-w-2xl text-sm sm:text-base">
          Test your understanding across the 9 stars, lunar biodynamics, celestial harmonic cycles, and Māori astronomical history.
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 rounded-lg border border-slate-800 mt-6 w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {showResult ? (
        <div className="bg-[#0B0E17] border border-slate-800 rounded-2xl p-8 sm:p-12 text-center">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">Assessment Complete</p>
          <h3 className="text-3xl font-bold text-white mb-3">
            Score: <span className="font-mono tabular-nums text-amber-400">{score}</span> /{' '}
            <span className="font-mono tabular-nums">{activeQuestions.length}</span>
          </h3>
          <p className="text-sm text-slate-300 mb-8 max-w-md mx-auto leading-relaxed">
            {score === activeQuestions.length
              ? 'Ka rawe. Complete mastery across all selected Kōkorangi questions.'
              : 'Tino pai. Revisit the Star Cluster, Biodynamics, Harmonics, or History sections to deepen your study.'}
          </p>
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart Quiz</span>
          </button>
        </div>
      ) : (
        <div className="bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-10">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-6 pb-4 border-b border-slate-800">
            <span className="tabular-nums">
              Question {currentIdx + 1} of {activeQuestions.length} · {question.category}
            </span>
            <span className="tabular-nums text-amber-400">Score: {score}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 leading-snug">
            {question.question}
          </h3>

          <div className="space-y-3 mb-6">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctIndex;
              let btnStyle =
                'bg-[#07090E] border-slate-800 text-slate-200 hover:border-slate-600';

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                } else {
                  btnStyle = 'bg-[#07090E] border-slate-800/60 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between text-sm sm:text-base cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1.5">
                Explanation
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">{question.explanation}</p>
            </div>
          )}

          {isAnswered && (
            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-semibold transition-colors cursor-pointer"
              >
                {currentIdx + 1 < activeQuestions.length ? 'Next Question' : 'View Results'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
