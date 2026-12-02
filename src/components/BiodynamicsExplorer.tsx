import React, { useState, useMemo } from 'react';
import {
  BIODYNAMIC_ELEMENTS,
  MARAMATAKA_PHASES,
  CELESTIAL_EVENTS,
} from '../data/matarikiData';
import { BiodynamicElement } from '../types';
import { Sprout, Calendar, Clock, MapPin, Droplets, Waves, Compass } from 'lucide-react';

interface DayMetrics {
  day: number;
  phaseName: string;
  energy: string;
  biodynamicElement: 'Root (Oneone)' | 'Leaf (Rau)' | 'Flower (Pua)' | 'Fruit & Seed (Hua)';
  lunarTrend: string;
  sapFlowPercent: number;
  tidalAmplitudePercent: number;
  illuminationPercent: number;
  guidance: string;
  star: string;
}

function getDayMetrics(day: number): DayMetrics {
  // Match closest documented Maramataka milestone or interpolate smoothly across 30 nights
  const sorted = [...MARAMATAKA_PHASES].sort((a, b) => a.day - b.day);
  const exact = sorted.find((p) => p.day === day);

  const illumination = Math.round(((1 - Math.cos(((day - 1) / 29.53) * 2 * Math.PI)) / 2) * 100);
  const sapFlow = Math.round(14 + 84 * Math.sin(((day - 1) / 29.53) * Math.PI));
  const tidalAmplitude = Math.round(45 + 53 * Math.abs(Math.cos(((day - 1) / 14.765) * Math.PI)));

  let bioZone: DayMetrics['biodynamicElement'] = 'Root (Oneone)';
  let star = 'Tupuānuku';
  if (day >= 3 && day <= 6) {
    bioZone = 'Leaf (Rau)';
    star = 'Waitī & Waipuna-ā-rangi';
  } else if (day >= 7 && day <= 10) {
    bioZone = 'Flower (Pua)';
    star = 'Ururangi';
  } else if (day >= 11 && day <= 16) {
    bioZone = 'Fruit & Seed (Hua)';
    star = 'Tupuārangi';
  } else if (day >= 17 && day <= 19) {
    bioZone = 'Leaf (Rau)';
    star = 'Waitī & Waitā';
  } else {
    bioZone = 'Root (Oneone)';
    star = 'Tupuānuku';
  }

  let lunarTrend = 'Waxing / Ascending';
  if (day === 1 || day >= 28) lunarTrend = 'Dark / New';
  else if (day >= 13 && day <= 15) lunarTrend = 'Full Peak';
  else if (day > 15) lunarTrend = 'Waning / Descending';

  if (exact) {
    return {
      day,
      phaseName: exact.name,
      energy: exact.energy,
      biodynamicElement: exact.biodynamicElement,
      lunarTrend: exact.lunarTrend,
      sapFlowPercent: exact.sapFlowPercent,
      tidalAmplitudePercent: exact.tidalAmplitudePercent,
      illuminationPercent: illumination,
      guidance: exact.meaning + ' ' + exact.gardenGuidance,
      star,
    };
  }

  // Fallback interpolation for intermediate lunar nights
  const fallbackNames: Record<number, string> = {
    3: 'Hoata',
    5: 'Ōuenuku',
    6: 'Okoro',
    8: 'Tamatea-tūhāhā',
    9: 'Tamatea-kai-ariki',
    10: 'Ariroa',
    12: 'Ohua',
    13: 'Atua',
    15: 'Turu',
    16: 'Rākaumatohi',
    17: 'Takirau',
    18: 'Oike',
    19: 'Korekore-te-whiwhia',
    21: 'Korekore-piri-ki-ngā-Tangaroa',
    22: 'Tangaroa-a-mua',
    23: 'Tangaroa-a-roto',
    25: 'Tangaroa-kiokio',
    26: 'Ōtāne',
    27: 'Ōrongonui',
    29: 'Ōmutu',
    30: 'Mutuwhenua',
  };

  let energy = 'Planting';
  let guidance = 'Moderate upward lunar pull; suited to tending established beds and moisture management.';
  if (day >= 17 && day <= 21) {
    energy = 'Reflective / Rest';
    guidance = 'Korekore rest period; focus on weeding, soil aeration, and compost turning rather than sowing.';
  } else if (day >= 22 && day <= 26) {
    energy = 'Fishing / Gathering';
    guidance = 'Tangaroa coastal and root window; ideal for kūmara mounding, root cuttings, and sustainable fishing.';
  } else if (day >= 27) {
    energy = 'Reflective / Rest';
    guidance = 'Waning dark phase; harvest storage roots and allow soil biota to regenerate.';
  }

  return {
    day,
    phaseName: fallbackNames[day] || `Night ${day}`,
    energy,
    biodynamicElement: bioZone,
    lunarTrend,
    sapFlowPercent: Math.max(12, Math.min(99, sapFlow)),
    tidalAmplitudePercent: Math.max(40, Math.min(99, tidalAmplitude)),
    illuminationPercent: illumination,
    guidance,
    star,
  };
}

export const BiodynamicsExplorer: React.FC = () => {
  const [subView, setSubView] = useState<'biodynamics' | 'calendar'>('biodynamics');
  const [lunarDay, setLunarDay] = useState<number>(11);
  const [selectedElement, setSelectedElement] = useState<BiodynamicElement>(BIODYNAMIC_ELEMENTS[0]);

  const metrics = useMemo(() => getDayMetrics(lunarDay), [lunarDay]);

  // SVG lunar dial geometry
  const dialRadius = 112;
  const cx = 140;
  const cy = 140;

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-100">
      {/* Header & View Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <p className="text-xs font-mono tracking-wider uppercase text-amber-400 mb-2">
            Maramataka & Biodynamic Rhythms
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Lunar Biodynamics & Seasonal Calendar
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Explore how Māori lunar timekeeping (<span className="text-slate-200">Maramataka</span>) and biodynamic plant physiology align soil respiration, sap flow, and coastal tides with the stars of Matariki.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800 self-start md:self-auto">
          <button
            onClick={() => setSubView('biodynamics')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              subView === 'biodynamics'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Biodynamic Lunar Wheel
          </button>
          <button
            onClick={() => setSubView('calendar')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              subView === 'calendar'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            2026 Celestial Calendar
          </button>
        </div>
      </div>

      {subView === 'biodynamics' ? (
        <div className="space-y-12">
          {/* Interactive Two-Zone Biodynamic Lunar Sandbox */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Stage: Interactive 30-Night Lunar Dial */}
            <div className="lg:col-span-6 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Interactive Maramataka Dial
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    Night {metrics.day} · {metrics.phaseName}
                  </h3>
                </div>
                <span className="text-xs font-mono text-cyan-400 tabular-nums">
                  {metrics.illuminationPercent}% Illuminated
                </span>
              </div>

              {/* SVG Dial */}
              <div className="flex items-center justify-center my-4">
                <svg
                  viewBox="0 0 280 280"
                  className="w-full max-w-[300px] h-auto select-none"
                  role="img"
                  aria-label={`Lunar biodynamic dial for night ${metrics.day}, ${metrics.phaseName}`}
                >
                  {/* Concentric reference rings */}
                  <circle cx={cx} cy={cy} r={dialRadius} fill="none" stroke="#1e293b" strokeWidth="1" />
                  <circle cx={cx} cy={cy} r={dialRadius - 26} fill="none" stroke="#1e293b" strokeDasharray="3 3" strokeWidth="1" />
                  <circle cx={cx} cy={cy} r={44} fill="#07090e" stroke="#334155" strokeWidth="1" />

                  {/* Quadrant axis lines */}
                  <line x1={cx} y1={cy - dialRadius} x2={cx} y2={cy + dialRadius} stroke="#1e293b" strokeWidth="1" />
                  <line x1={cx - dialRadius} y1={cy} x2={cx + dialRadius} y2={cy} stroke="#1e293b" strokeWidth="1" />

                  {/* Quadrant labels */}
                  <text x={cx} y={16} textAnchor="middle" className="fill-slate-500 text-[9px] font-mono uppercase">
                    Whiro (New)
                  </text>
                  <text x={cx} y={272} textAnchor="middle" className="fill-amber-400 text-[9px] font-mono uppercase">
                    Rakaunui (Full)
                  </text>
                  <text x={256} y={cy + 3} textAnchor="end" className="fill-cyan-400 text-[9px] font-mono uppercase">
                    Waxing
                  </text>
                  <text x={24} y={cy + 3} textAnchor="start" className="fill-slate-400 text-[9px] font-mono uppercase">
                    Waning
                  </text>

                  {/* 30 Clickable Night Nodes */}
                  {Array.from({ length: 30 }, (_, idx) => {
                    const dayNum = idx + 1;
                    const angle = ((dayNum - 1) / 30) * 2 * Math.PI - Math.PI / 2;
                    const nx = cx + dialRadius * Math.cos(angle);
                    const ny = cy + dialRadius * Math.sin(angle);
                    const isSelected = dayNum === lunarDay;
                    const isKeyPhase = MARAMATAKA_PHASES.some((p) => p.day === dayNum);

                    return (
                      <g
                        key={dayNum}
                        onClick={() => setLunarDay(dayNum)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={nx}
                          cy={ny}
                          r={isSelected ? 9 : isKeyPhase ? 5.5 : 3.5}
                          fill={isSelected ? '#f59e0b' : isKeyPhase ? '#06b6d4' : '#334155'}
                          stroke={isSelected ? '#fef3c7' : '#0b0e17'}
                          strokeWidth={isSelected ? 2 : 1}
                        />
                        {isSelected && (
                          <text
                            x={cx + (dialRadius - 22) * Math.cos(angle)}
                            y={cy + (dialRadius - 22) * Math.sin(angle) + 3}
                            textAnchor="middle"
                            className="fill-amber-300 text-[10px] font-mono font-semibold"
                          >
                            {dayNum}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Central Moon Phase Graphic */}
                  <circle cx={cx} cy={cy} r={24} fill="#1e293b" />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={24}
                    fill="#fef08a"
                    opacity={Math.max(0.08, metrics.illuminationPercent / 100)}
                  />
                  <text x={cx} y={cy + 4} textAnchor="middle" className="fill-slate-950 text-[11px] font-mono font-bold">
                    N{metrics.day}
                  </text>
                </svg>
              </div>

              {/* Scrubber Slider */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono">
                  <label htmlFor="lunar-day-scrubber" className="text-slate-300">
                    Lunar Night Scrubber
                  </label>
                  <span className="text-amber-400 tabular-nums">
                    Night {lunarDay} / 30
                  </span>
                </div>
                <input
                  id="lunar-day-scrubber"
                  type="range"
                  min={1}
                  max={30}
                  value={lunarDay}
                  onChange={(e) => setLunarDay(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex flex-wrap gap-2 pt-1">
                  {[1, 4, 7, 11, 14, 20, 24, 28].map((d) => (
                    <button
                      key={d}
                      onClick={() => setLunarDay(d)}
                      className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors ${
                        lunarDay === d
                          ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Night {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Deck: Biodynamic Telemetry & Guidance */}
            <div className="lg:col-span-6 bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                    <span>{metrics.lunarTrend}</span>
                    <span aria-hidden="true">·</span>
                    <span>{metrics.biodynamicElement}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-cyan-400">{metrics.star}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Biodynamic Pulse & Field Guidance</h3>
                </div>

                {/* Telemetry Readout Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span>Sap Flow</span>
                      <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <div className="text-2xl font-mono font-semibold text-white tabular-nums">
                      {metrics.sapFlowPercent}
                      <span className="text-xs text-slate-400 ml-1">%</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {metrics.sapFlowPercent >= 60 ? '▲ Ascending' : '▼ Descending'}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span>Tidal Pull</span>
                      <Waves className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <div className="text-2xl font-mono font-semibold text-white tabular-nums">
                      {metrics.tidalAmplitudePercent}
                      <span className="text-xs text-slate-400 ml-1">%</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {metrics.tidalAmplitudePercent >= 78 ? '● Spring Tide' : '● Neap / Moderate'}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span>Cycle Energy</span>
                      <Sprout className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-sm font-semibold text-white mt-1 leading-snug">
                      {metrics.energy}
                    </div>
                  </div>
                </div>

                {/* Sap vs Tidal Visual Bar Comparison */}
                <div className="space-y-3 pt-2">
                  <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Capillary & Canopy Sap Pressure</span>
                      <span className="font-mono tabular-nums text-cyan-400">{metrics.sapFlowPercent}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-cyan-400 transition-all duration-200"
                        style={{ width: `${metrics.sapFlowPercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Gravimetric Coastal & Groundwater Tide</span>
                      <span className="font-mono tabular-nums text-amber-400">{metrics.tidalAmplitudePercent}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-amber-400 transition-all duration-200"
                        style={{ width: `${metrics.tidalAmplitudePercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Practical Field Note */}
                <div className="pt-4 border-t border-slate-800">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                    Māra Kai & Moana Practice
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{metrics.guidance}</p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Governing Star: {metrics.star}</span>
                <span className="font-mono tabular-nums">Synodic Period: 29.53 d</span>
              </div>
            </div>
          </div>

          {/* Four Biodynamic Plant-Organ & Star Alignments */}
          <div>
            <div className="mb-6">
              <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1">
                Four Ecological Domains
              </p>
              <h3 className="text-2xl font-bold text-white">
                Biodynamic Crop Quadrants & Matariki Guardians
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {BIODYNAMIC_ELEMENTS.map((item) => {
                const isActive = selectedElement.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedElement(item)}
                    className={`text-left p-5 rounded-xl border transition-colors ${
                      isActive
                        ? 'bg-slate-900 border-amber-400 text-white'
                        : 'bg-[#0B0E17] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span>{item.maoriName}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.accentColor }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="text-lg font-bold text-white mb-1">{item.title}</div>
                    <div className="text-xs text-slate-400">{item.classicalElement}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Biodynamic Domain Detail Panel */}
            <div className="bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{selectedElement.constellationGroup}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-400">Star: {selectedElement.matarikiStar}</span>
                </div>
                <h4 className="text-2xl font-bold text-white">{selectedElement.title}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedElement.physiologicalFocus}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  Recommended Biodynamic Actions
                </h5>
                <ul className="space-y-2 text-sm text-slate-300">
                  {selectedElement.idealActions.map((act, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {act}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-rose-400">
                  Cycle Caution
                </h5>
                <ul className="space-y-2 text-sm text-slate-300">
                  {selectedElement.avoidActions.map((av, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {av}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* 2026 Celestial Events Calendar */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CELESTIAL_EVENTS.map((event) => (
            <div
              key={event.id}
              className="bg-[#0B0E17] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span className="font-mono text-amber-400">{event.date}</span>
                  <span className="font-mono uppercase">{event.type.replace('_', ' ')}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">{event.description}</p>
                <p className="text-xs text-cyan-400 leading-relaxed mb-6">
                  Harmonic Alignment: {event.harmonicNote}
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Best Viewing: {event.bestViewingTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Visibility: {event.visibility}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Southern Hemisphere Calibration</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
