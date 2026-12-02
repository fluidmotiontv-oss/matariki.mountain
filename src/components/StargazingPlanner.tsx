import React, { useState } from 'react';
import { Loader2, Star } from 'lucide-react';

export const StargazingPlanner: React.FC = () => {
  const [location, setLocation] = useState('Auckland, Aotearoa New Zealand');
  const [focusArea, setFocusArea] = useState('Matariki Stargazing');
  const [question, setQuestion] = useState('What are the best tips to spot Matariki at dawn in June?');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [aiResponse, setAiResponse] = useState<string>(
    'Kia ora. Ask about spotting the 9 stars of Matariki in your region, aligning māra kai gardens with Maramataka biodynamics, orbital harmonic ratios, or traditional Māori astronomical history and pūrākau.'
  );

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/star-wisdom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location, focusArea, question }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to retrieve star guidance.');
      }

      setAiResponse(data.text || 'No response received.');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to reach the server.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const focusAreas = [
    'Matariki Stargazing',
    'Biodynamics & Maramataka',
    'Harmonic Alignments',
    'History & Pūrākau',
  ];

  const presetQuestions = [
    {
      focus: 'Matariki Stargazing',
      text: 'What are the best tips to spot Matariki at dawn in June?',
    },
    {
      focus: 'Biodynamics & Maramataka',
      text: 'How do Rakaunui and Tangaroa lunar nights guide biodynamic planting and fishing?',
    },
    {
      focus: 'Harmonic Alignments',
      text: 'Explain how the 19-year Metonic cycle connects the Maramataka to solar seasons.',
    },
    {
      focus: 'History & Pūrākau',
      text: 'How did tohunga kōkorangi preserve Matariki lore across generations?',
    },
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-100">
      <div className="mb-10">
        <p className="text-xs font-mono tracking-wider uppercase text-cyan-400 mb-2">
          Kōrero ki ngā Whetū · AI Astronomical Advisor
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          AI Star Wisdom & Stargazing Planner
        </h2>
        <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
          Request tailored viewing bearings, Maramataka biodynamic planning, harmonic mechanics, or cultural context for your region in Aotearoa.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Form Panel */}
        <div className="lg:col-span-5 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label htmlFor="region-input" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Region / Observation Site
              </label>
              <input
                id="region-input"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Wellington, Rotorua, Tekapō"
                className="w-full px-4 py-2.5 rounded-lg bg-[#07090E] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                required
              />
            </div>

            <div>
              <span className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Focus Domain
              </span>
              <div className="grid grid-cols-2 gap-2">
                {focusAreas.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setFocusArea(area)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-left transition-colors cursor-pointer ${
                      focusArea === area
                        ? 'bg-amber-400/15 border-amber-400 text-amber-300'
                        : 'bg-[#07090E] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="question-input" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Your Question
              </label>
              <textarea
                id="question-input"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={4}
                placeholder="Ask about star bearings, biodynamic planting windows, harmonic ratios, or legends..."
                className="w-full px-4 py-3 rounded-lg bg-[#07090E] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                required
              />
            </div>

            <div>
              <span className="block text-xs font-mono text-slate-400 mb-2">Sample Inquiries</span>
              <div className="space-y-1.5">
                {presetQuestions.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setFocusArea(preset.focus);
                      setQuestion(preset.text);
                    }}
                    className="w-full text-left text-xs px-3 py-2 rounded-lg bg-slate-900/70 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {preset.text}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Guidance...</span>
                </>
              ) : (
                <span>Ask AI Star Wisdom</span>
              )}
            </button>
          </form>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-7 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-amber-400 uppercase tracking-wider mb-4 pb-3 border-b border-slate-800">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5" />
                <span>Astronomical & Cultural Guidance</span>
              </span>
              <span className="text-slate-400">{focusArea}</span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 space-y-3">
                <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                <p className="text-slate-400 text-sm">Calculating celestial and cultural guidance...</p>
              </div>
            ) : errorMsg ? (
              <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-800 text-rose-200 text-sm">
                <p className="font-semibold mb-1">Request Error</p>
                <p>{errorMsg}</p>
              </div>
            ) : (
              <div className="text-slate-200 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                {aiResponse}
              </div>
            )}
          </div>

          <div className="pt-5 mt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Region: {location}</span>
            <span>matariki.Mountain Observatory</span>
          </div>
        </div>
      </div>
    </section>
  );
};
