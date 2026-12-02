export interface MatarikiStar {
  id: string;
  name: string;
  englishName: string;
  domain: string;
  description: string;
  culturalSignificance: string;
  element: string;
  coordinates: { x: number; y: number };
  magnitude: number;
  color: string;
  biodynamicZone: 'Spirit & Unity' | 'Leaf & Water' | 'Root & Earth' | 'Flower & Air' | 'Fruit & Canopy';
}

export interface CelestialEvent {
  id: string;
  title: string;
  date: string;
  type: 'matariki_rise' | 'moon_phase' | 'solstice' | 'equinox' | 'meteor_shower' | 'planet_alignment';
  description: string;
  bestViewingTime: string;
  visibility: string;
  harmonicNote: string;
}

export interface MaramatakaPhase {
  day: number;
  name: string;
  meaning: string;
  energy: 'High Energy / Productive' | 'Reflective / Rest' | 'Fishing / Gathering' | 'Planting';
  biodynamicElement: 'Root (Oneone)' | 'Leaf (Rau)' | 'Flower (Pua)' | 'Fruit & Seed (Hua)';
  lunarTrend: 'Waxing / Ascending' | 'Full Peak' | 'Waning / Descending' | 'Dark / New';
  sapFlowPercent: number;
  tidalAmplitudePercent: number;
  gardenGuidance: string;
}

export interface BiodynamicElement {
  id: 'root' | 'leaf' | 'flower' | 'fruit';
  title: string;
  maoriName: string;
  classicalElement: string;
  constellationGroup: string;
  matarikiStar: string;
  physiologicalFocus: string;
  idealActions: string[];
  avoidActions: string[];
  accentColor: string;
}

export interface HarmonicAlignment {
  id: string;
  title: string;
  maoriContext: string;
  ratioLabel: string;
  periodDays: string;
  angularGeometry: string;
  frequencyRatio: [number, number];
  summary: string;
  astronomicalMechanics: string;
  culturalResonance: string;
  bodies: Array<{
    name: string;
    maoriName: string;
    orbitRadius: number;
    angularSpeed: number;
    initialAngleDeg: number;
    color: string;
    size: number;
  }>;
}

export interface HistoricalEra {
  id: string;
  period: string;
  title: string;
  maoriTitle: string;
  summary: string;
  keyMilestones: string[];
  primarySourceNote: string;
}

export interface PurakauStory {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  content: string[];
  theme: string;
  linkedStars: string[];
  regionOrTradition: string;
}

export interface QuizQuestion {
  id: number;
  category: 'Star Cluster' | 'Biodynamics' | 'Harmonics' | 'History & Lore';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
