import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StarClusterExplorer } from './components/StarClusterExplorer';
import { BiodynamicsExplorer } from './components/BiodynamicsExplorer';
import { HarmonicAlignments } from './components/HarmonicAlignments';
import { HistoryAndLegends } from './components/HistoryAndLegends';
import { StargazingPlanner } from './components/StargazingPlanner';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('cluster');

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-grow">
        {activeTab === 'cluster' && (
          <>
            <Hero
              onExploreClick={() => {
                const el = document.getElementById('cluster-explorer-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onBiodynamicsClick={() => setActiveTab('biodynamics')}
              onHarmonicsClick={() => setActiveTab('harmonics')}
            />
            <div id="cluster-explorer-section">
              <StarClusterExplorer />
            </div>
          </>
        )}

        {activeTab === 'biodynamics' && <BiodynamicsExplorer />}
        {activeTab === 'harmonics' && <HarmonicAlignments />}
        {activeTab === 'history' && <HistoryAndLegends />}
        {activeTab === 'planner' && <StargazingPlanner />}
        {activeTab === 'quiz' && <QuizSection />}
      </main>

      <Footer onNavigate={setActiveTab} />
    </div>
  );
}
