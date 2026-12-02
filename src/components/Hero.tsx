import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onBiodynamicsClick: () => void;
  onHarmonicsClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onBiodynamicsClick,
  onHarmonicsClick,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#07090E] text-slate-100 py-16 lg:py-24 border-b border-slate-800/80">
      {/* Subtle Mountain Ridge Horizon Silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none opacity-35">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full text-slate-900 fill-current">
          <path d="M0,120 L0,78 L180,32 L340,86 L560,18 L760,74 L970,26 L1200,68 L1200,120 Z" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-4">
            Te Tau Hou Māori · Kōkorangi Observatory
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight [text-wrap:balance]">
            Celestial Cycles, Biodynamics & Harmonic Lore of Matariki
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
            Explore the nine stars of Matariki alongside Māori lunar biodynamics (Maramataka), orbital harmonic alignments, and a millennium of Pacific navigation history and pūrākau.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreClick}
              className="px-6 py-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Star Cluster</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onBiodynamicsClick}
              className="px-5 py-3 rounded-lg bg-[#0B0E17] hover:bg-slate-900 text-slate-200 text-sm font-semibold border border-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Biodynamic Lunar Wheel
            </button>

            <button
              onClick={onHarmonicsClick}
              className="px-5 py-3 rounded-lg bg-[#0B0E17] hover:bg-slate-900 text-slate-200 text-sm font-semibold border border-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Harmonic Alignments
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Domain Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          <div className="p-5 rounded-xl bg-[#0B0E17] border border-slate-800">
            <div className="text-2xl font-mono font-semibold text-amber-400 tabular-nums mb-1">09</div>
            <div className="text-sm font-semibold text-white">Sacred Stars</div>
            <div className="text-xs text-slate-400 mt-0.5">Ecological & ancestral domains</div>
          </div>
          <div className="p-5 rounded-xl bg-[#0B0E17] border border-slate-800">
            <div className="text-2xl font-mono font-semibold text-cyan-400 tabular-nums mb-1">29.53 d</div>
            <div className="text-sm font-semibold text-white">Biodynamic Pulse</div>
            <div className="text-xs text-slate-400 mt-0.5">Maramataka sap & tide rhythm</div>
          </div>
          <div className="p-5 rounded-xl bg-[#0B0E17] border border-slate-800">
            <div className="text-2xl font-mono font-semibold text-white tabular-nums mb-1">19 : 235</div>
            <div className="text-sm font-semibold text-white">Harmonic Ratio</div>
            <div className="text-xs text-slate-400 mt-0.5">Metonic lunar-solar alignment</div>
          </div>
          <div className="p-5 rounded-xl bg-[#0B0E17] border border-slate-800">
            <div className="text-2xl font-mono font-semibold text-emerald-400 tabular-nums mb-1">1,000+ yr</div>
            <div className="text-sm font-semibold text-white">Living History</div>
            <div className="text-xs text-slate-400 mt-0.5">Wayfinding & pūrākau lineage</div>
          </div>
        </div>
      </div>
    </section>
  );
};
