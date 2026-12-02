import React from 'react';

interface FooterProps {
  onNavigate?: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#07090E] border-t border-slate-800/80 text-slate-400 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-display text-base font-bold text-white tracking-tight">
            matariki<span className="text-amber-400 font-normal">.Mountain</span>
          </span>
          <p className="text-xs text-slate-500 mt-1">
            Māori Astronomy, Biodynamics, Harmonic Alignments & Living Whakapapa
          </p>
        </div>

        {onNavigate && (
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <button onClick={() => onNavigate('cluster')} className="hover:text-white transition-colors cursor-pointer">
              Star Cluster
            </button>
            <button onClick={() => onNavigate('biodynamics')} className="hover:text-white transition-colors cursor-pointer">
              Biodynamics
            </button>
            <button onClick={() => onNavigate('harmonics')} className="hover:text-white transition-colors cursor-pointer">
              Harmonics
            </button>
            <button onClick={() => onNavigate('history')} className="hover:text-white transition-colors cursor-pointer">
              History & Lore
            </button>
            <button onClick={() => onNavigate('planner')} className="hover:text-white transition-colors cursor-pointer">
              AI Star Wisdom
            </button>
          </div>
        )}

        <div className="text-xs text-slate-500">
          Te Tau Hou Māori · Aotearoa
        </div>
      </div>
    </footer>
  );
};
