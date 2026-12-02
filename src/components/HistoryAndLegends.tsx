import React, { useState } from 'react';
import { HISTORICAL_TIMELINE, PURAKAU_STORIES } from '../data/matarikiData';
import { PurakauStory, HistoricalEra } from '../types';
import { BookOpen, ArrowLeft, ChevronRight, Clock } from 'lucide-react';

export const HistoryAndLegends: React.FC = () => {
  const [sectionMode, setSectionMode] = useState<'history' | 'legends'>('history');
  const [selectedEra, setSelectedEra] = useState<HistoricalEra>(HISTORICAL_TIMELINE[0]);
  const [selectedStory, setSelectedStory] = useState<PurakauStory | null>(null);

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-100">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <p className="text-xs font-mono tracking-wider uppercase text-amber-400 mb-2">
            Whakapapa & Ngā Pūrākau
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            History & Legends of Matariki
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Trace a millennium of Polynesian wayfinding, lunar observatories, cultural resilience, and the foundational pūrākau explaining the stars.
          </p>
        </div>

        {/* Segmented Control */}
        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800 self-start md:self-auto">
          <button
            onClick={() => {
              setSectionMode('history');
              setSelectedStory(null);
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              sectionMode === 'history'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Historical Timeline
          </button>
          <button
            onClick={() => setSectionMode('legends')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              sectionMode === 'legends'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Pūrākau Legends
          </button>
        </div>
      </div>

      {sectionMode === 'history' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Timeline Selector Rail */}
          <div className="lg:col-span-5 space-y-3">
            {HISTORICAL_TIMELINE.map((era, index) => {
              const isSelected = selectedEra.id === era.id;
              return (
                <button
                  key={era.id}
                  onClick={() => setSelectedEra(era)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors ${
                    isSelected
                      ? 'bg-slate-900 border-amber-400 text-white'
                      : 'bg-[#0B0E17] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className={isSelected ? 'text-amber-400' : 'text-slate-400'}>
                      0{index + 1}. {era.period}
                    </span>
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                  <h3 className="text-base font-bold text-white">{era.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{era.maoriTitle}</p>
                </button>
              );
            })}
          </div>

          {/* Right Era Detail Reading View */}
          <div className="lg:col-span-7 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-400 mb-2">
                <span>{selectedEra.period}</span>
                <span aria-hidden="true">·</span>
                <span className="text-cyan-400">{selectedEra.maoriTitle}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">{selectedEra.title}</h3>
            </div>

            <p className="text-slate-300 text-base leading-relaxed">{selectedEra.summary}</p>

            <div className="pt-4 border-t border-slate-800 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Key Historical Developments
              </h4>
              <ul className="space-y-3 text-sm text-slate-300">
                {selectedEra.keyMilestones.map((milestone, i) => (
                  <li key={i} className="leading-relaxed">
                    • {milestone}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
              <span className="text-slate-300 font-semibold">Lineage & Documentation: </span>
              {selectedEra.primarySourceNote}
            </div>
          </div>
        </div>
      ) : selectedStory ? (
        /* Full Story Reader */
        <div className="bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-12 max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedStory(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold mb-8 hover:border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Pūrākau</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3">
            <span className="text-amber-400">{selectedStory.theme}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedStory.regionOrTradition}</span>
            <span aria-hidden="true">·</span>
            <span className="text-cyan-400">Stars: {selectedStory.linkedStars.join(', ')}</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">{selectedStory.title}</h3>
          <p className="text-slate-400 mb-8 text-base">{selectedStory.subtitle}</p>

          <div className="space-y-5 text-slate-300 text-base leading-relaxed border-t border-slate-800 pt-8">
            {selectedStory.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      ) : (
        /* Pūrākau Stories Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PURAKAU_STORIES.map((story) => (
            <div
              key={story.id}
              onClick={() => setSelectedStory(story)}
              className="bg-[#0B0E17] border border-slate-800 hover:border-amber-400/60 rounded-2xl p-7 cursor-pointer group flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span>{story.theme}</span>
                  <BookOpen className="w-4 h-4 text-amber-400" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-amber-300 transition-colors">
                  {story.title}
                </h3>
                <p className="text-xs text-cyan-400 mb-4">{story.subtitle}</p>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">{story.summary}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
                <span>Linked: {story.linkedStars.join(' · ')}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                  <span>Read Story</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
