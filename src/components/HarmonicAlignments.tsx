import React, { useState, useEffect, useRef } from 'react';
import { HARMONIC_ALIGNMENTS } from '../data/matarikiData';
import { HarmonicAlignment } from '../types';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Compass, Star } from 'lucide-react';

export const HarmonicAlignments: React.FC = () => {
  const [selected, setSelected] = useState<HarmonicAlignment>(HARMONIC_ALIGNMENTS[0]);
  const [phaseDeg, setPhaseDeg] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRefs = useRef<OscillatorNode[]>([]);

  // Animate orbital phase smoothly
  useEffect(() => {
    if (!isPlaying) return;
    let frameId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setPhaseDeg((prev) => (prev + dt * 28 * speed) % 2880);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, speed]);

  // Stop Web Audio on unmount or selection change
  const stopAudio = () => {
    oscRefs.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore already stopped
      }
    });
    oscRefs.current = [];
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioPlaying(false);
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const toggleHarmonicAudio = () => {
    if (audioPlaying) {
      stopAudio();
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const baseFreq = 220;
    const [num, den] = selected.frequencyRatio;
    const harmonicFreq = baseFreq * (num / den);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.06, ctx.currentTime);
    masterGain.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc1.connect(masterGain);
    osc1.start();

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(harmonicFreq, ctx.currentTime);
    osc2.connect(masterGain);
    osc2.start();

    oscRefs.current = [osc1, osc2];
    setAudioPlaying(true);
  };

  const handleSelectAlignment = (item: HarmonicAlignment) => {
    if (audioPlaying) stopAudio();
    setSelected(item);
    setPhaseDeg(0);
  };

  // Precompute rose petal chord lines when Venus 8:13 alignment is active
  const venusChords = React.useMemo(() => {
    if (selected.id !== 'venus-pentagram') return [];
    const lines: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    const steps = 64;
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * 2880; // 8 Earth orbits
      const rad1 = ((t * 1.625) * Math.PI) / 180;
      const rad2 = (t * Math.PI) / 180;
      lines.push({
        x1: 160 + 68 * Math.cos(rad1),
        y1: 160 + 68 * Math.sin(rad1),
        x2: 160 + 108 * Math.cos(rad2),
        y2: 160 + 108 * Math.sin(rad2),
      });
    }
    return lines;
  }, [selected.id]);

  const baseFreqHz = 220;
  const pairedFreqHz = Math.round(baseFreqHz * (selected.frequencyRatio[0] / selected.frequencyRatio[1]));

  const celestialGuides = [
    {
      name: 'Te Ikaroa',
      englishName: 'The Long Fish / Milky Way',
      role: 'Celestial Highway',
      description:
        'Te Ikaroa acts as the cosmic river across the sky, guiding kaihautū (wayfinders) across open Pacific swells between Hawaiki and Aotearoa.',
    },
    {
      name: 'Takurua',
      englishName: 'Sirius · The Winter Star',
      role: 'Seasonal Meridian',
      description:
        'Brightest star in the night sky, marking peak midwinter cold and anchoring southern latitude sightings alongside Matariki.',
    },
    {
      name: 'Autahi',
      englishName: 'Canopus',
      role: 'Southern Beacon',
      description:
        'Revered as a noble, solitary star sweeping high over Aotearoa; its dawn appearance heralded seasonal transitions.',
    },
    {
      name: 'Te Punga',
      englishName: 'Southern Cross (Crux)',
      role: 'Polar Anchor',
      description:
        'Literally "The Anchor", pointing directly toward the southern celestial pole to hold course throughout the night.',
    },
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-100 space-y-14">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-mono tracking-wider uppercase text-cyan-400 mb-2">
            Celestial Geometry & Resonance
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Harmonic Alignments & Kāpehu Whetū
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Inspect the orbital resonances, heliacal vectors, and mathematical ratios linking Matariki, the Moon, Venus, and Orion’s Belt (<span className="text-slate-200">Tautoru</span>).
          </p>
        </div>

        {/* Preset Selector */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 rounded-lg border border-slate-800">
          {HARMONIC_ALIGNMENTS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectAlignment(item)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selected.id === item.id
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.title.split(' ')[0]} {item.ratioLabel.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Simulation Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Main Canvas Stage */}
        <div className="lg:col-span-7 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-mono text-amber-400 uppercase">{selected.ratioLabel}</span>
              <h3 className="text-xl font-bold text-white">{selected.title}</h3>
            </div>
            <div className="text-xs font-mono text-slate-400 tabular-nums">
              Phase Angle: {(phaseDeg % 360).toFixed(1)}°
            </div>
          </div>

          {/* Interactive SVG Orrery & Alignment Stage */}
          <div className="relative flex items-center justify-center my-2 bg-[#07090E] rounded-xl border border-slate-800/80 p-4">
            <svg
              viewBox="0 0 320 320"
              className="w-full max-w-[360px] h-auto cursor-crosshair"
              role="img"
              aria-label={`Harmonic alignment simulation for ${selected.title}`}
            >
              {/* Coordinate Crosshairs */}
              <line x1="160" y1="16" x2="160" y2="304" stroke="#1e293b" strokeWidth="1" />
              <line x1="16" y1="160" x2="304" y2="160" stroke="#1e293b" strokeWidth="1" />
              <circle cx="160" cy="160" r="136" fill="none" stroke="#1e293b" strokeDasharray="2 4" strokeWidth="1" />

              {/* Venus 8:13 Pentagram Resonance Web */}
              {venusChords.map((line, i) => (
                <line
                  key={i}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke="#f59e0b"
                  strokeOpacity="0.18"
                  strokeWidth="0.9"
                />
              ))}

              {/* Heliacal Horizon Vector Line for Matariki */}
              {selected.id === 'matariki-heliacal' && (
                <g>
                  <line
                    x1="28"
                    y1="226"
                    x2="292"
                    y2="132"
                    stroke="#38bdf8"
                    strokeDasharray="4 4"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <text x="42" y="218" className="fill-slate-400 text-[9px] font-mono">
                    Horizon (-16.5° Sun)
                  </text>
                  <circle cx="242" cy="150" r="3.5" fill="#cbd5e1" />
                  <circle cx="248" cy="147" r="3.5" fill="#cbd5e1" />
                  <circle cx="254" cy="144" r="3.5" fill="#cbd5e1" />
                  <text x="234" y="136" className="fill-slate-300 text-[8px] font-mono">
                    Tautoru
                  </text>
                </g>
              )}

              {/* Central Star / Focal Node */}
              <circle cx="160" cy="160" r="10" fill="#fbbf24" />
              <circle cx="160" cy="160" r="18" fill="#fbbf24" fillOpacity="0.12" />

              {/* Orbital Rings & Bodies */}
              {selected.bodies.map((body, idx) => {
                if (body.orbitRadius === 0) return null;
                const angleRad = ((body.initialAngleDeg + phaseDeg * body.angularSpeed) * Math.PI) / 180;
                const bx = 160 + body.orbitRadius * Math.cos(angleRad);
                const by = 160 + body.orbitRadius * Math.sin(angleRad);

                return (
                  <g key={idx}>
                    <circle
                      cx="160"
                      cy="160"
                      r={body.orbitRadius}
                      fill="none"
                      stroke="#334155"
                      strokeWidth="1"
                    />
                    <line
                      x1="160"
                      y1="160"
                      x2={bx}
                      y2={by}
                      stroke={body.color}
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                    <circle cx={bx} cy={by} r={body.size} fill={body.color} />
                    <text
                      x={bx + body.size + 4}
                      y={by + 3}
                      className="fill-slate-300 text-[9px] font-mono"
                    >
                      {body.maoriName}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Playback & Scrubber Controls */}
          <div className="mt-4 pt-4 border-t border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  onClick={() => setPhaseDeg(0)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {[0.5, 1, 2].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpeed(s)}
                    className={`px-2.5 py-1.5 text-xs font-mono rounded border transition-colors ${
                      speed === s
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {s}x
                  </button>
                ))}

                <button
                  onClick={toggleHarmonicAudio}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                    audioPlaying
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  {audioPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{audioPlaying ? 'Stop Tone' : 'Hear Ratio'}</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <label htmlFor="orbital-scrubber">Orbital Cycle Scrubber</label>
                <span className="tabular-nums">
                  {baseFreqHz} Hz : {pairedFreqHz} Hz
                </span>
              </div>
              <input
                id="orbital-scrubber"
                type="range"
                min={0}
                max={2880}
                value={Math.round(phaseDeg)}
                onChange={(e) => {
                  setIsPlaying(false);
                  setPhaseDeg(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Concept & Mechanics Deck */}
        <div className="lg:col-span-5 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                <span>{selected.maoriContext}</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{selected.title}</h3>
            </div>

            {/* Precision Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <div className="text-xs font-mono uppercase text-slate-400 mb-1">Cycle Period</div>
                <div className="text-lg font-mono font-semibold text-white tabular-nums">
                  {selected.periodDays}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <div className="text-xs font-mono uppercase text-slate-400 mb-1">Harmonic Ratio</div>
                <div className="text-lg font-mono font-semibold text-amber-400 tabular-nums">
                  {selected.ratioLabel}
                </div>
              </div>
            </div>

            <div className="text-xs font-mono text-cyan-400 bg-slate-900/70 border border-slate-800 rounded-lg px-3.5 py-2.5">
              Geometry: {selected.angularGeometry}
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Overview
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">{selected.summary}</p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1.5">
                Astronomical Mechanics
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selected.astronomicalMechanics}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-1.5">
                Kōkorangi Cultural Resonance
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">{selected.culturalResonance}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Kāpehu Whetū (Star Compass) & Navigation Beacons */}
      <div className="space-y-6 pt-6 border-t border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-1">
              Kāpehu Whetū · Wayfinding Harmonics
            </p>
            <h3 className="text-2xl font-bold text-white">
              Horizon Star Houses & Celestial Anchors
            </h3>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            Polynesian navigators divided the horizon into 32 directional star houses (Whare) calibrated to rising and setting azimuths.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {celestialGuides.map((guide) => (
            <div
              key={guide.name}
              className="bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span>{guide.role}</span>
                  <Star className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <h4 className="text-lg font-bold text-white mb-0.5">{guide.name}</h4>
                <p className="text-xs text-cyan-400 mb-3">{guide.englishName}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{guide.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Cardinal Houses Strip */}
        <div className="bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-400 mb-1">
              <Compass className="w-4 h-4" />
              <span>32-House Horizon Symmetry</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every star rising in <span className="text-white">Rāwhiti (East)</span> travels along a predictable declination arc to set in <span className="text-white">Uru (West)</span>, giving waka hourua navigators continuous angular bearings even when clouds obscure half the sky.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0 text-xs font-mono">
            <div className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
              Rarohenga · 000° N
            </div>
            <div className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
              Rāwhiti · 090° E
            </div>
            <div className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
              Tonga · 180° S
            </div>
            <div className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
              Uru · 270° W
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
