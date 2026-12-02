import {
  MatarikiStar,
  CelestialEvent,
  MaramatakaPhase,
  BiodynamicElement,
  HarmonicAlignment,
  HistoricalEra,
  PurakauStory,
  QuizQuestion,
} from '../types';

export const MATARIKI_STARS: MatarikiStar[] = [
  {
    id: 'matariki',
    name: 'Matariki',
    englishName: 'Alcyone / The Mother Star',
    domain: 'Wellbeing, gathering of people, and reflection',
    description:
      'The central star of the cluster, Matariki represents health, wellbeing, and the gathering of families (whānau) to remember those who have passed.',
    culturalSignificance:
      'As the leader of the cluster, Matariki looks over all her children and guides communities through the winter season.',
    element: 'Spirit & Unity',
    coordinates: { x: 50, y: 45 },
    magnitude: 2.87,
    color: '#38bdf8',
    biodynamicZone: 'Spirit & Unity',
  },
  {
    id: 'waiti',
    name: 'Waitī',
    englishName: 'Maia',
    domain: 'Freshwater bodies, rivers, lakes, and all freshwater life',
    description:
      'Waitī is connected to all freshwaters and the creatures that live within rivers, streams, and lakes (such as tuna / eels and kōura / crayfish).',
    culturalSignificance: 'A reminder to protect and revere freshwater ecosystems and pristine awa.',
    element: 'Freshwater / Wai Māori',
    coordinates: { x: 30, y: 35 },
    magnitude: 3.87,
    color: '#60a5fa',
    biodynamicZone: 'Leaf & Water',
  },
  {
    id: 'waita',
    name: 'Waitā',
    englishName: 'Taygeta',
    domain: 'The ocean, salt water, and seafood (Moana)',
    description:
      'Waitā is linked to the vast ocean and all the rich harvest of the sea, guiding fishers and coastal guardians.',
    culturalSignificance:
      'Connected to Tangaroa, the guardian of the sea, reminding communities of sustainable tidal and ocean harvesting.',
    element: 'Ocean / Moana',
    coordinates: { x: 70, y: 35 },
    magnitude: 4.3,
    color: '#93c5fd',
    biodynamicZone: 'Leaf & Water',
  },
  {
    id: 'waipuna-a-rangi',
    name: 'Waipuna-ā-rangi',
    englishName: 'Electra',
    domain: 'Rain, sky waters, and precipitation',
    description:
      'Linked to the water that falls from the sky in various forms—rain, snow, hail, and mist.',
    culturalSignificance:
      'Symbolizes the replenishment of aquifers and nourishment of soil moisture across the land.',
    element: 'Rain / Ua',
    coordinates: { x: 20, y: 60 },
    magnitude: 3.72,
    color: '#cbd5e1',
    biodynamicZone: 'Leaf & Water',
  },
  {
    id: 'tupuanuku',
    name: 'Tupuānuku',
    englishName: 'Pleione',
    domain: 'Food grown in the soil (root vegetables, kūmara, gardens)',
    description:
      'Tupuānuku is connected to all things that grow within the soil, including cultivated crops and native forest roots.',
    culturalSignificance:
      'Celebrates successful harvests, mycorrhizal soil vitality, and winter food storage.',
    element: 'Earth / Onehunga',
    coordinates: { x: 38, y: 75 },
    magnitude: 5.09,
    color: '#facc15',
    biodynamicZone: 'Root & Earth',
  },
  {
    id: 'tupuarangi',
    name: 'Tupuārangi',
    englishName: 'Atlas',
    domain: 'Food from above (birds, fruit from trees, canopy)',
    description:
      'Tupuārangi is associated with everything that grows up in the trees and the birds that inhabit the forest canopy.',
    culturalSignificance:
      'Honors the bounty of the ngāhere (forest) and canopy species like kererū and tūī.',
    element: 'Forest Canopy / Ngāhere',
    coordinates: { x: 62, y: 75 },
    magnitude: 3.62,
    color: '#4ade80',
    biodynamicZone: 'Fruit & Canopy',
  },
  {
    id: 'ururangi',
    name: 'Ururangi',
    englishName: 'Merope',
    domain: 'The winds, breezes, and atmospheric currents',
    description:
      'Ururangi is connected to Tāwhirimātea, the atua of winds and weather, guiding breezes across land and ocean.',
    culturalSignificance:
      'Teaches mindfulness of pollination winds, storm preparation, and seasonal atmospheric shifts.',
    element: 'Wind / Hau',
    coordinates: { x: 80, y: 55 },
    magnitude: 4.18,
    color: '#a78bfa',
    biodynamicZone: 'Flower & Air',
  },
  {
    id: 'pohutukawa',
    name: 'Pōhutukawa',
    englishName: 'Sterope',
    domain: 'Those who have passed on (reflection and remembrance)',
    description:
      'Pōhutukawa is the star that holds close connection to the deceased, helping families grieve and honor ancestors.',
    culturalSignificance:
      'During Matariki, names of those lost during the year are spoken aloud beneath this star.',
    element: 'Ancestors / Whakapapa',
    coordinates: { x: 88, y: 25 },
    magnitude: 5.76,
    color: '#f43f5e',
    biodynamicZone: 'Spirit & Unity',
  },
  {
    id: 'hiwa-i-te-rangi',
    name: 'Hiwa-i-te-rangi',
    englishName: 'Calaeno',
    domain: 'Hopes, dreams, and aspirations for the coming year',
    description:
      'Hiwa-i-te-rangi is the star to which you whisper your deepest aspirations, goals, and dreams for the upcoming year.',
    culturalSignificance:
      'Represents potential, seed-setting intentions, and collective renewal.',
    element: 'Aspirations / Moemoeā',
    coordinates: { x: 12, y: 25 },
    magnitude: 5.46,
    color: '#fb7185',
    biodynamicZone: 'Spirit & Unity',
  },
];

export const CELESTIAL_EVENTS: CelestialEvent[] = [
  {
    id: 'ev-1',
    title: 'Matariki Heliacal Rise (Te Tau Hou Māori)',
    date: 'June 24, 2026',
    type: 'matariki_rise',
    description:
      'The pre-dawn rising of the Matariki cluster in the northeast sky, aligned with the Tangaroa lunar quarter to begin the Māori New Year.',
    bestViewingTime: '05:45 – 06:30 NZST (Pre-dawn)',
    visibility: 'Best seen toward the eastern-northeastern horizon (~62° Azimuth) away from urban glare.',
    harmonicNote: 'Sun sits 16.5° below horizon while Tautoru (Orion’s Belt) points directly up toward Matariki.',
  },
  {
    id: 'ev-2',
    title: 'Winter Solstice (Te Takurua)',
    date: 'June 21, 2026',
    type: 'solstice',
    description:
      'The shortest day and longest night in the Southern Hemisphere as Tama-nui-te-rā reaches his northernmost declination with Hine-takurua.',
    bestViewingTime: 'Solar Noon & Pre-dawn',
    visibility: 'Observed nationwide across Aotearoa',
    harmonicNote: 'Marks the annual turning point of solar elevation (-23.44° terrestrial axial tilt).',
  },
  {
    id: 'ev-3',
    title: 'Rakaunui Full Moon (Pipiri Lunar Peak)',
    date: 'June 30, 2026',
    type: 'moon_phase',
    description:
      'Peak tidal amplitude and biodynamic sap elevation coinciding with winter storytelling and coastal spring tides.',
    bestViewingTime: 'Moonrise (~17:30 NZST)',
    visibility: 'Clear eastern horizon nationwide',
    harmonicNote: '180° Earth-Moon-Sun opposition producing maximum gravimetric tidal pull.',
  },
  {
    id: 'ev-4',
    title: 'Spring Equinox (Te Rā Kōanga)',
    date: 'September 23, 2026',
    type: 'equinox',
    description:
      'Equal day and night, marking the transition from winter dormancy to spring kūmara and māra kai planting.',
    bestViewingTime: 'Sunrise & Sunset (Due East / West)',
    visibility: 'Visible globally',
    harmonicNote: '0° solar declination; balanced 12:12 diurnal harmonic across both hemispheres.',
  },
];

export const BIODYNAMIC_ELEMENTS: BiodynamicElement[] = [
  {
    id: 'root',
    title: 'Root & Soil Vitality',
    maoriName: 'Oneone / Tupuānuku',
    classicalElement: 'Earth · Descending Lunar Pull',
    constellationGroup: 'Taurus (incl. Matariki) · Virgo · Capricorn',
    matarikiStar: 'Tupuānuku',
    physiologicalFocus: 'Root elongation, soil microbial respiration, tuber density (kūmara, taewa, carrots).',
    idealActions: [
      'Prepare raised mounds (puke) and amend compost into living topsoil.',
      'Plant root crops during waning / descending moon quarters (Korekore–Tangaroa).',
      'Harvest storage roots when sap retreats downward for longer keeping.',
    ],
    avoidActions: ['Heavy canopy pruning during peak sap descent into delicate root hairs.'],
    accentColor: '#facc15',
  },
  {
    id: 'leaf',
    title: 'Leaf & Hydration Flow',
    maoriName: 'Rau / Waitī & Waipuna-ā-rangi',
    classicalElement: 'Water · Waxing Crescent Pull',
    constellationGroup: 'Cancer · Scorpio · Pisces',
    matarikiStar: 'Waitī, Waitā & Waipuna-ā-rangi',
    physiologicalFocus: 'Capillary hydration, chlorophyll expansion, freshwater & coastal tidal exchange.',
    idealActions: [
      'Sow leafy greens (puha, kōkihi, silverbeet) as lunar illumination rises (Ōhoi–Ōkoro).',
      'Apply liquid seaweed or compost teas when stomatal uptake peaks.',
      'Observe river eels (tuna) and coastal tides during Tangaroa nights.',
    ],
    avoidActions: ['Harvesting herbs for drying during peak moisture-saturated full moon nights.'],
    accentColor: '#38bdf8',
  },
  {
    id: 'flower',
    title: 'Blossom & Atmospheric Rhythm',
    maoriName: 'Pua / Ururangi',
    classicalElement: 'Air · Ascending Equinoctial Light',
    constellationGroup: 'Gemini · Libra · Aquarius',
    matarikiStar: 'Ururangi',
    physiologicalFocus: 'Pollen vitality, essential oil concentration, wind-borne seed dispersal.',
    idealActions: [
      'Cultivate pollinator corridors and aromatic native flora (kōwhai, mānuka).',
      'Aerate soil beds lightly to encourage subterranean gas exchange.',
      'Harvest medicinal blossoms in mid-morning breeze after dew evaporates.',
    ],
    avoidActions: ['Deep soil inversion that disrupts fungal mycelial networks.'],
    accentColor: '#a78bfa',
  },
  {
    id: 'fruit',
    title: 'Fruit, Seed & Canopy',
    maoriName: 'Hua / Tupuārangi',
    classicalElement: 'Fire / Warmth · Pre-Full Waxing Peak',
    constellationGroup: 'Aries · Leo · Sagittarius',
    matarikiStar: 'Tupuārangi',
    physiologicalFocus: 'Fruiting sugars, seed embryo viability, bird & canopy forest abundance.',
    idealActions: [
      'Sow fruiting crops (hue / gourds, tomatoes, beans) 2–3 days before Rakaunui.',
      'Graft orchard scions while upward sap pressure is steady and vigorous.',
      'Save heirloom seeds during dry ascending warmth for next season.',
    ],
    avoidActions: ['Transplanting bare-root trees during intense midday heat or Whiro dark moon.'],
    accentColor: '#4ade80',
  },
];

export const MARAMATAKA_PHASES: MaramatakaPhase[] = [
  {
    day: 1,
    name: 'Whiro',
    meaning: 'New dark moon. Sap rests deep in the roots; ideal for quiet planning, rest, and weeding.',
    energy: 'Reflective / Rest',
    biodynamicElement: 'Root (Oneone)',
    lunarTrend: 'Dark / New',
    sapFlowPercent: 18,
    tidalAmplitudePercent: 86,
    gardenGuidance: 'Rest the soil, mend tools, and plan seasonal beds; avoid sowing seeds.',
  },
  {
    day: 2,
    name: 'Tirea',
    meaning: 'First slender crescent visible at dusk. Gentle upward stirring of water and soil life.',
    energy: 'Reflective / Rest',
    biodynamicElement: 'Root (Oneone)',
    lunarTrend: 'Waxing / Ascending',
    sapFlowPercent: 26,
    tidalAmplitudePercent: 78,
    gardenGuidance: 'Prepare compost teas and lightly mulch around perennial roots.',
  },
  {
    day: 4,
    name: 'Ōhoi / Ōkoro',
    meaning: 'Growing crescent energy. Soil capillary moisture rises and seeds absorb water rapidly.',
    energy: 'Planting',
    biodynamicElement: 'Leaf (Rau)',
    lunarTrend: 'Waxing / Ascending',
    sapFlowPercent: 48,
    tidalAmplitudePercent: 62,
    gardenGuidance: 'Strong germination window for leafy greens, herbs, and spring shoots.',
  },
  {
    day: 7,
    name: 'Tamatea-āio',
    meaning: 'First quarter balance. Transitional tides; calm atmospheric assessment before rapid waxing.',
    energy: 'High Energy / Productive',
    biodynamicElement: 'Flower (Pua)',
    lunarTrend: 'Waxing / Ascending',
    sapFlowPercent: 64,
    tidalAmplitudePercent: 45,
    gardenGuidance: 'Prune wind-damaged branches and stake flowering perennials.',
  },
  {
    day: 11,
    name: 'Māwharu',
    meaning: 'Bright gibbous climb. Upward sap surge accelerates fruit, flower, and canopy vigor.',
    energy: 'Planting',
    biodynamicElement: 'Fruit & Seed (Hua)',
    lunarTrend: 'Waxing / Ascending',
    sapFlowPercent: 84,
    tidalAmplitudePercent: 70,
    gardenGuidance: 'Prime window for planting fruiting crops, hue gourds, and grafting.',
  },
  {
    day: 14,
    name: 'Rakaunui',
    meaning: 'Full Moon peak. Maximum gravitational tide and moisture saturation in upper stems.',
    energy: 'Fishing / Gathering',
    biodynamicElement: 'Fruit & Seed (Hua)',
    lunarTrend: 'Full Peak',
    sapFlowPercent: 98,
    tidalAmplitudePercent: 98,
    gardenGuidance: 'Harvest above-ground fruits at peak sweetness; rich coastal shellfish gathering.',
  },
  {
    day: 20,
    name: 'Korekore',
    meaning: 'Waning gibbous transition. Energy turns inward toward microbial soil stabilization.',
    energy: 'Reflective / Rest',
    biodynamicElement: 'Root (Oneone)',
    lunarTrend: 'Waning / Descending',
    sapFlowPercent: 54,
    tidalAmplitudePercent: 52,
    gardenGuidance: 'Avoid planting above-ground crops; turn compost piles and weed pathways.',
  },
  {
    day: 24,
    name: 'Tangaroa-ā-roto',
    meaning: 'Last quarter waning tide. Traditional period of abundant sea life and deep root establishment.',
    energy: 'Fishing / Gathering',
    biodynamicElement: 'Root (Oneone)',
    lunarTrend: 'Waning / Descending',
    sapFlowPercent: 34,
    tidalAmplitudePercent: 68,
    gardenGuidance: 'Plant kūmara, root tubers, and transplant trees as root focus dominates.',
  },
  {
    day: 28,
    name: 'Ōmutu / Mutuwhenua',
    meaning: 'Dark moon completion. Cycle closes in stillness before the next lunar rebirth.',
    energy: 'Reflective / Rest',
    biodynamicElement: 'Root (Oneone)',
    lunarTrend: 'Dark / New',
    sapFlowPercent: 14,
    tidalAmplitudePercent: 92,
    gardenGuidance: 'Complete seasonal cleanup, reflect on the month, and allow ecosystems to rest.',
  },
];

export const HARMONIC_ALIGNMENTS: HarmonicAlignment[] = [
  {
    id: 'matariki-heliacal',
    title: 'Matariki Heliacal Alignment',
    maoriContext: 'Tautoru · Taumata-kuku · Matariki Line',
    ratioLabel: '16.5° Solar Arc',
    periodDays: '365.24 d',
    angularGeometry: 'Azimuth 62° ENE · 16.5° Solar Depression',
    frequencyRatio: [1, 1],
    summary:
      'Every midwinter before dawn, Earth’s orbit brings Orion’s Belt (Tautoru) and Aldebaran (Taumata-kuku) into a clean linear vector pointing directly to Matariki above the eastern horizon.',
    astronomicalMechanics:
      'As the Sun descends 15°–18° below the horizon around June 20–July 5, twilight dims enough for the 2.87-magnitude Alcyone cluster to clear atmospheric extinction at ~5°–8° elevation.',
    culturalResonance:
      'Tohunga kōkorangi used the brightness and crispness of this linear alignment to forecast the coming year’s harvest—bright, sharply separated stars foretold warm, abundant growing seasons.',
    bodies: [
      { name: 'Sun (Tama-nui-te-rā)', maoriName: 'Tama-nui-te-rā', orbitRadius: 0, angularSpeed: 0, initialAngleDeg: 0, color: '#fbbf24', size: 14 },
      { name: 'Earth (Papatūānuku)', maoriName: 'Papatūānuku', orbitRadius: 68, angularSpeed: 1, initialAngleDeg: 270, color: '#38bdf8', size: 8 },
      { name: 'Matariki Vector', maoriName: 'Matariki', orbitRadius: 118, angularSpeed: 0.08, initialAngleDeg: 32, color: '#a5f3fc', size: 7 },
    ],
  },
  {
    id: 'metonic-cycle',
    title: 'Metonic Lunar-Solar Harmony',
    maoriContext: 'Maramataka 19-Year Reconciliation',
    ratioLabel: '19 : 235 (φ-adjacent)',
    periodDays: '6,939.6 d',
    angularGeometry: '19 Solar Years = 235 Synodic Lunations',
    frequencyRatio: [19, 12],
    summary:
      'Twelve lunar months equal 354.37 days—10.87 days shorter than a solar year. Over 19 years, exactly 235 lunar cycles realign to the exact same solar solstice date.',
    astronomicalMechanics:
      'Because 19 × 365.2422 days = 6,939.60 days and 235 × 29.5306 days = 6,939.69 days, the lunar phase and Matariki’s heliacal rising converge within two hours every 19 years.',
    culturalResonance:
      'Māori lunar timekeepers reconciled this drift by observing Matariki’s dawn rising and inserting an occasional 13th lunar month (Rāhiri) so planting seasons stayed locked to ecological reality.',
    bodies: [
      { name: 'Earth Orbit', maoriName: 'Te Rā', orbitRadius: 95, angularSpeed: 1, initialAngleDeg: 0, color: '#38bdf8', size: 8 },
      { name: 'Moon Cycle', maoriName: 'Te Marama', orbitRadius: 34, angularSpeed: 12.368, initialAngleDeg: 0, color: '#e2e8f0', size: 5 },
      { name: 'Solstice Anchor', maoriName: 'Takurua', orbitRadius: 128, angularSpeed: 0, initialAngleDeg: 90, color: '#f59e0b', size: 6 },
    ],
  },
  {
    id: 'venus-pentagram',
    title: 'Kōpū (Venus) 8:13 Resonance',
    maoriContext: 'Te Whānau Mārama · Morning & Evening Star',
    ratioLabel: '8 : 13 (0.6154)',
    periodDays: '2,920 d (8 yr)',
    angularGeometry: '5 Conjunctions · 72° Pentagonal Symmetry',
    frequencyRatio: [13, 8],
    summary:
      'Earth and Venus revolve in a near-exact 8:13 orbital ratio, tracing a five-pointed star of inferior conjunctions across the zodiac every eight years.',
    astronomicalMechanics:
      '8 Earth years (2,921.9 days) equals 13 Venusian orbits (2,921.1 days) and 5 synodic Venus cycles (583.92 days × 5 = 2,919.6 days), creating five symmetrical conjunction lobes spaced 72° apart.',
    culturalResonance:
      'Known as Kōpū in the morning sky and Meremere-tū-ahiahi at dusk, Venus served navigators as a luminous timing beacon heralding dawn voyages alongside Matariki.',
    bodies: [
      { name: 'Venus (Kōpū)', maoriName: 'Kōpū', orbitRadius: 68, angularSpeed: 1.625, initialAngleDeg: 0, color: '#fde047', size: 7 },
      { name: 'Earth', maoriName: 'Papatūānuku', orbitRadius: 108, angularSpeed: 1, initialAngleDeg: 0, color: '#38bdf8', size: 8 },
    ],
  },
  {
    id: 'lunar-sidereal-beat',
    title: 'Sidereal vs. Synodic Lunar Beat',
    maoriContext: 'Marama & Taurus Transit Cadence',
    ratioLabel: '27.32 : 29.53 (12:13)',
    periodDays: '27.32 d / 29.53 d',
    angularGeometry: '29.1° Monthly Precession Shift',
    frequencyRatio: [13, 12],
    summary:
      'The Moon returns to the background stars of Matariki every 27.32 days (sidereal), yet needs an extra 2.21 days to catch up with the moving Sun for the same phase (29.53 days synodic).',
    astronomicalMechanics:
      'This 2.21-day harmonic beat shifts the lunar phase against Matariki by ~27° each lunation, weaving tidal pull and stellar altitude into a non-repeating ecological rhythm.',
    culturalResonance:
      'Explains why the Tangaroa quarter used to set the Matariki observance shifts date within June–July each year rather than falling on a fixed Gregorian calendar day.',
    bodies: [
      { name: 'Sidereal Marker', maoriName: 'Matariki Ref', orbitRadius: 118, angularSpeed: 0, initialAngleDeg: 45, color: '#60a5fa', size: 6 },
      { name: 'Lunar Orbit', maoriName: 'Te Marama', orbitRadius: 72, angularSpeed: 1.0808, initialAngleDeg: 45, color: '#f8fafc', size: 6 },
      { name: 'Solar Phase Ref', maoriName: 'Tama-nui-te-rā', orbitRadius: 104, angularSpeed: 0.0808, initialAngleDeg: 45, color: '#fbbf24', size: 9 },
    ],
  },
];

export const HISTORICAL_TIMELINE: HistoricalEra[] = [
  {
    id: 'era-1',
    period: 'c. 1000 – 1300 CE',
    title: 'Polynesian Wayfinding & Arrival in Aotearoa',
    maoriTitle: 'Te Whakatere Waka me Te Kāpehu Whetū',
    summary:
      'Master navigators crossed Te Moana-nui-a-Kiwa in double-hulled waka hourua using star compasses (Kāpehu Whetū), ocean swells, and zenith stars—adapting tropical star lore to Aotearoa’s southern latitudes.',
    keyMilestones: [
      'Matariki (rising in the northeast) and Puanga/Rigel calibrated to Southern Hemisphere winter seasons.',
      'Southern Cross (Te Punga) and Canopus (Autahi) established as polar and latitude anchors.',
      'Seasonal return winds tracked with Ururangi and coastal currents.',
    ],
    primarySourceNote: 'Oral navigation whakapapa preserved across Ngāi Tahu, Ngāpuhi, Tainui, and Te Arawa.',
  },
  {
    id: 'era-2',
    period: '1300 – 1840 CE',
    title: 'Whare Kōkorangi & Maramataka Observatories',
    maoriTitle: 'Ngā Pou Whenua me Te Mātauranga Whetū',
    summary:
      'Specialists known as tohunga kōkorangi studied stellar heliacal risings from elevated mountain ridges and stone sightlines (pou whenua), coordinating planting, bird snaring, and midwinter hui.',
    keyMilestones: [
      'Nine distinct stars of Matariki mapped to rivers, oceans, rain, soil, forest canopy, wind, remembrance, and aspirations.',
      'Regional variations recognized: western and far-southern iwi observed Puanga (Rigel) where hills obscured Matariki’s horizon.',
      'Matariki feasts (hākari) shared stored kūmara, preserved kererū, and freshwater tuna.',
    ],
    primarySourceNote: 'Recorded in 19th-century manuscript notebooks by Te Mātorohanga, Wiremu Maihi Te Rangikāheke, and Elsdon Best’s informants.',
  },
  {
    id: 'era-3',
    period: '1860s – 1980s',
    title: 'Disruption, Suppression & Living Preservation',
    maoriTitle: 'Te Wā Pōuri me Te Pupuri i ngā Taonga',
    summary:
      'Colonization, land alienation, and the Tohunga Suppression Act (1907) pushed public Matariki ceremonies underground, yet elders safeguarded star names, waiata, and Maramataka calendars inside whānau and marae.',
    keyMilestones: [
      'Gregorian farming schedules displaced public use of the Maramataka, though rural whānau kept planting and fishing calendars alive.',
      'Kōrero and karakia to Pōhutukawa and Matariki continued quietly at tangihanga and winter gatherings.',
      '1970s–1980s waka hourua revival (Hōkūleʻa & Te Aurere) rekindled non-instrument celestial navigation.',
    ],
    primarySourceNote: 'Sir Hector Busby (Hekenukumai Ngāiwi Puhipi) and Mau Piailug’s Pacific navigation mentorship.',
  },
  {
    id: 'era-4',
    period: '2000 – 2021',
    title: 'Renaissance of Kōkorangi Scholarship',
    maoriTitle: 'Te Whakaoranga o Matariki',
    summary:
      'Māori astronomers, communities, and educators restored widespread understanding of all nine stars—moving beyond the Western “Seven Sisters” label to reclaim indigenous environmental science.',
    keyMilestones: [
      'Widespread municipal festivals, planetarium programs, and community dawn karakia emerged across Aotearoa.',
      'Professor Rangi Mātāmua published foundational research documenting the 9-star Te Kāhui o Matariki manuscript traditions.',
      'Matariki Advisory Group formed to establish culturally grounded date-setting methodology.',
    ],
    primarySourceNote: 'Te Kāhui o Matariki Advisory Group & Rangi Mātāmua, "Matariki: The Star of the Year" (2017).',
  },
  {
    id: 'era-5',
    period: '2022 – Present',
    title: 'Te Tau Hou Māori Official Observance',
    maoriTitle: 'Te Rā Whakamānawa i a Matariki',
    summary:
      'In June 2022, Aotearoa New Zealand celebrated its first official Matariki public holiday—the world’s first national holiday anchored directly to an indigenous lunar-stellar calendar.',
    keyMilestones: [
      'Anchored to the Tangaroa quarter following Matariki’s heliacal rise in Pipiri (June/July).',
      'Built on three core principles: Remembrance (Pōhutukawa), Celebrating the Present (Matariki), and Looking to the Future (Hiwa-i-te-rangi).',
      'Global recognition of indigenous biodynamic & ecological astronomy.',
    ],
    primarySourceNote: 'Te Ture mō Te Hararei Tūmatanui o te Kāhui o Matariki Act 2022.',
  },
];

export const PURAKAU_STORIES: PurakauStory[] = [
  {
    id: 'story-1',
    title: 'The Escape of Tāwhirimātea and the Eyes of Ranginui',
    subtitle: 'How Matariki came to adorn the winter sky',
    summary:
      'When Ranginui (Sky Father) and Papatūānuku (Earth Mother) were separated by their children, Tāwhirimātea fled to the heavens in grief, casting his eyes onto his father’s chest.',
    content: [
      'In the beginning, Ranginui and Papatūānuku lay locked in an eternal embrace, holding their children in darkness between sky and earth.',
      'Tūmatauenga, Tāne Mahuta, and their siblings resolved to push their parents apart so light, breath, and life could flourish in Te Ao Mārama (the world of light).',
      'Tāwhirimātea, atua of winds and storms, opposed this separation and ascended to dwell beside his grieving father Ranginui.',
      'To honor his father and express the depth of his sorrow, Tāwhirimātea plucked out his own eyes, crushed them into radiant sparks, and flung them onto the chest of Ranginui—becoming Mata-ariki (“the eyes of the god”), watching eternally over the seasons below.',
    ],
    theme: 'Creation & Sky Lore',
    linkedStars: ['Matariki', 'Ururangi'],
    regionOrTradition: 'Pan-Iwi Whakapapa Tradition',
  },
  {
    id: 'story-2',
    title: 'Tamarereti and his Waka of Stars',
    subtitle: 'The canoe that scattered gems across Te Ikaroa',
    summary:
      'Tamareriti set out in his waka to place shining river stones across the dark night sky, tipping his canoe to form the great Milky Way and the dense cluster of Matariki.',
    content: [
      'Long ago, the navigator Tamareriti saw that the night sky was bare and perilous for travelers crossing land and sea.',
      'He loaded his waka (Te Waka o Tamareriti) with luminous pebbles from the riverbed and paddled up into the celestial current.',
      'Placing beacon stars carefully at first, exhaustion eventually overcame him. His canoe tilted sideways, pouring sparkling stones in a luminous arc across the heavens—forming Te Ikaroa (the Milky Way).',
      'Where the brightest handful gathered together became Matariki, while steadfast markers like Takurua (Sirius) and Autahi (Canopus) anchored the southern horizon.',
    ],
    theme: 'Navigation & Legend',
    linkedStars: ['Matariki', 'Waitī', 'Waitā'],
    regionOrTradition: 'Te Tai Rāwhiti & Navigation Lore',
  },
  {
    id: 'story-3',
    title: 'Tāne Mahuta and Te Kete o ngā Whetū',
    subtitle: 'Weaving the stars into the cloak of Ranginui',
    summary:
      'Seeking to clothe his father Ranginui in dignity after the separation, Tāne retrieved the Basket of Stars from Te Tiritiri-o-te-matangi and arranged them in harmonious patterns.',
    content: [
      'After Ranginui and Papatūānuku were separated, Papatūānuku was clothed in forests, ferns, and rivers, while Ranginui stood bare and cold above.',
      'Tāne journeyed to the sacred celestial storehouse where the shining ones—Te Whānau Mārama (the Family of Light)—resided under guardianship.',
      'He brought them back in Te Kete o ngā Whetū (the Basket of Stars) and pinned them onto the dark cloak of his father: Te Rā by day, Te Marama by night, and the constellations as harmonic timekeepers.',
      'Matariki was placed near the chest as a prized pendant, rising each midwinter to remind humanity of its bond with both earth and sky.',
    ],
    theme: 'Creation & Cosmic Order',
    linkedStars: ['Matariki', 'Tupuārangi', 'Tupuānuku'],
    regionOrTradition: 'Te Arawa & Ngāti Kahungunu',
  },
  {
    id: 'story-4',
    title: 'Hine-takurua and Hine-raumati',
    subtitle: 'The winter and summer maidens who guide the Sun’s harmonic arc',
    summary:
      'Tama-nui-te-rā (the Sun) travels between his two wives across the year—dwelling in the north with Hine-takurua at midwinter and returning south to Hine-raumati in summer.',
    content: [
      'To sustain balance between ocean bounty and land cultivation, Tama-nui-te-rā formed two enduring unions across the horizons.',
      'During Pipiri (June), he journeys farthest north to Hine-takurua, the Winter Maiden connected with sea abundance and frost—allowing Matariki to rise clear before dawn.',
      'As spring approaches, he travels southward toward Hine-raumati, the Summer Maiden who awakens forest birds, warmth, and the growth of kūmara.',
      'This seasonal oscillation mirrors Earth’s axial tilt and governs the biodynamic pulse between winter rest and summer fruition.',
    ],
    theme: 'Seasonal Astronomy & Biodynamics',
    linkedStars: ['Tupuānuku', 'Tupuārangi', 'Waitā'],
    regionOrTradition: 'Whare Wānanga Seasonal Lore',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Star Cluster',
    question: 'How many primary stars make up the Matariki cluster in traditional Māori astronomy?',
    options: ['5 stars', '7 stars', '9 stars', '12 stars'],
    correctIndex: 2,
    explanation:
      'While often referred to as the Seven Sisters in Western astronomy, traditional Māori knowledge (Kōkorangi) recognizes 9 distinct stars in the Matariki cluster, each governing a unique domain of wellbeing and environment.',
  },
  {
    id: 2,
    category: 'Biodynamics',
    question: 'Which Matariki star is directly linked to root crops, soil vitality, and underground harvests like kūmara?',
    options: ['Waitī', 'Tupuānuku', 'Tupuārangi', 'Ururangi'],
    correctIndex: 1,
    explanation:
      'Tupuānuku (“to grow in the earth”) governs all plants and roots cultivated or gathered from the soil, guiding descending-moon planting rhythms.',
  },
  {
    id: 3,
    category: 'Biodynamics',
    question: 'During which Maramataka lunar phase does upward sap flow peak, favoring fruiting harvests and coastal spring tides?',
    options: ['Whiro (New Dark Moon)', 'Korekore (Waning Transition)', 'Rakaunui (Full Moon)', 'Mutuwhenua (Dark Moon)'],
    correctIndex: 2,
    explanation:
      'Rakaunui (around Night 14) marks peak lunar illumination and gravitational pull, elevating plant sap toward upper canopies and driving spring tides.',
  },
  {
    id: 4,
    category: 'Harmonics',
    question: 'How many years does the Metonic harmonic cycle take for 235 lunar months to realign with the exact solar solstice date?',
    options: ['8 years', '12 years', '19 years', '33 years'],
    correctIndex: 2,
    explanation:
      '19 solar years equal almost exactly 235 synodic lunar months (~6,939.6 days), reconciling the 354-day lunar calendar with the 365.24-day solar year.',
  },
  {
    id: 5,
    category: 'Harmonics',
    question: 'Which familiar three-star line points directly through Aldebaran (Taumata-kuku) toward Matariki on the winter dawn horizon?',
    options: ['Te Punga (Southern Cross)', 'Tautoru (Orion’s Belt)', 'Autahi (Canopus)', 'Te Waka o Tamareriti'],
    correctIndex: 1,
    explanation:
      'Tautoru (Orion’s Belt) forms a natural celestial pointer: follow its three aligned stars upward to the left (in the Southern Hemisphere) past Taumata-kuku to find Matariki.',
  },
  {
    id: 6,
    category: 'History & Lore',
    question: 'In one major pūrākau, how did Tāwhirimātea create Matariki after the separation of Ranginui and Papatūānuku?',
    options: [
      'He carved them from pounamu on Mount Taranaki',
      'He cast his crushed eyes onto the chest of Ranginui',
      'He wove nine eels into the Milky Way',
      'He extinguished nine campfires in Hawaiki',
    ],
    correctIndex: 1,
    explanation:
      'Grieving the separation of his parents, Tāwhirimātea plucked out his eyes and flung them onto the chest of Ranginui, forming Mata-ariki (“eyes of the god”).',
  },
  {
    id: 7,
    category: 'History & Lore',
    question: 'Which 1907 legislation pushed public Māori astronomical and healing practices underground for decades?',
    options: [
      'The Maritime Navigation Act',
      'The Tohunga Suppression Act',
      'The Native Land Court Charter',
      'The Astronomical Observatory Act',
    ],
    correctIndex: 1,
    explanation:
      'The Tohunga Suppression Act 1907 penalized traditional tohunga practices, yet whānau and marae preserved Maramataka and star lore orally until the modern renaissance.',
  },
  {
    id: 8,
    category: 'Star Cluster',
    question: 'To which star do people traditionally whisper their hopes and aspirations for the coming year?',
    options: ['Ururangi', 'Pōhutukawa', 'Hiwa-i-te-rangi', 'Waipuna-ā-rangi'],
    correctIndex: 2,
    explanation:
      'Hiwa-i-te-rangi is the youngest star of the cluster—representing aspirations, goals, and collective renewal for the year ahead.',
  },
];
