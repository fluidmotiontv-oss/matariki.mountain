import React, { useState } from 'react';
import { MATARIKI_STARS } from '../data/matarikiData';
import { MatarikiStar } from '../types';
import { ChevronRight } from 'lucide-react';

export const StarClusterExplorer: React.FC = () => {
  const [selectedStar, setSelectedStar] = useState<MatarikiStar>(MATARIKI_STARS[0]);
  const [viewMode, setViewMode] = useState<'map' | 'grid'>('map');

  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-100">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <p className="text-xs font-mono tracking-wider uppercase text-cyan-400 mb-1.5">
            Ngā Whetū o Matariki
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            The Nine Stars of Matariki
          </h2>
          <p className="text-slate-400 mt-1.5 max-w-xl text-sm sm:text-base">
            Each star in the Pleiades cluster governs a distinct ecological, atmospheric, biodynamic, or ancestral domain.
          </p>
        </div>

        {/* Segmented View Mode Control */}
        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800 self-start md:self-auto">
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'map' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Interactive Star Map
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'grid' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Detailed Grid
          </button>
        </div>
      </div>

      {viewMode === 'map' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Cluster Map */}
          <div className="lg:col-span-7 relative min-h-[460px] sm:h-[520px] rounded-2xl bg-[#0B0E17] border border-slate-800 p-6 overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

            {/* Constellation Vector Lines */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
              <polyline
                points="12,25 30,35 50,45 70,35 88,25"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="0.4"
                strokeDasharray="1.5 1.5"
              />
              <polyline
                points="20,60 38,75 50,45 62,75 80,55"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="0.4"
                strokeDasharray="1.5 1.5"
              />
            </svg>

            {MATARIKI_STARS.map((star) => {
              const isSelected = selectedStar.id === star.id;
              return (
                <button
                  key={star.id}
                  onClick={() => setSelectedStar(star)}
                  style={{ left: `${star.coordinates.x}%`, top: `${star.coordinates.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none cursor-pointer"
                >
                  <div
                    className={`relative flex items-center justify-center rounded-full transition-transform duration-150 ${
                      isSelected ? 'scale-125' : 'hover:scale-110'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        isSelected ? 'ring-2 ring-amber-300 ring-offset-2 ring-offset-[#0B0E17]' : ''
                      }`}
                      style={{ backgroundColor: isSelected ? '#fbbf24' : star.color }}
                    >
                      <span className="text-[10px] font-bold text-slate-950">{star.name.charAt(0)}</span>
                    </div>
                  </div>

                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-2 py-0.5 rounded text-[11px] font-medium whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 font-semibold'
                        : 'bg-slate-900/90 text-slate-300 border border-slate-800 group-hover:text-white'
                    }`}
                  >
                    {star.name}
                  </div>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 text-xs font-mono text-slate-400">
              Select any star node to inspect its domain and biodynamic correspondence.
            </div>
          </div>

          {/* Selected Star Details */}
          <div className="lg:col-span-5 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                  <span>{selectedStar.element}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Mag {selectedStar.magnitude.toFixed(2)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-cyan-400">{selectedStar.biodynamicZone}</span>
                </div>
                <h3 className="text-3xl font-bold text-white">{selectedStar.name}</h3>
                <p className="text-sm text-amber-400 mt-0.5">{selectedStar.englishName}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-4 text-sm text-slate-300">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-1">
                    Domain & Governance
                  </h4>
                  <p className="leading-relaxed">{selectedStar.domain}</p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1">
                    Traditional Description
                  </h4>
                  <p className="leading-relaxed">{selectedStar.description}</p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
                    Cultural & Ecological Significance
                  </h4>
                  <p className="leading-relaxed">{selectedStar.culturalSignificance}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Cluster: M45 Pleiades</span>
              <span className="tabular-nums">
                XY ({selectedStar.coordinates.x}, {selectedStar.coordinates.y})
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MATARIKI_STARS.map((star) => (
            <div
              key={star.id}
              onClick={() => {
                setSelectedStar(star);
                setViewMode('map');
              }}
              className="group bg-[#0B0E17] border border-slate-800 hover:border-amber-400/60 rounded-2xl p-6 transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span>{star.element}</span>
                  <span className="font-mono tabular-nums">Mag {star.magnitude.toFixed(2)}</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {star.name}
                </h3>
                <p className="text-xs text-cyan-400 mb-3">{star.englishName}</p>
                <p className="text-sm text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                  {star.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
                <span>{star.biodynamicZone}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                  <span>View on Map</span>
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
