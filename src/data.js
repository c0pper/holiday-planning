export const DURATIONS = {
  short: { label: '5 giorni', nights: 4 },
  week: { label: '1 settimana', nights: 6 },
}

export const TRANSPORTS = {
  car: { label: 'Auto' },
  transit: { label: 'Treni + bus' },
}

export const COLORS = {
  transport: '#0019A8',
  stay: '#E1251B',
  food: '#007A53',
  tickets: '#FFD329',
  misc: '#EE7C0E',
  sky: '#0098D4',
}

export const PLACES = [
  {
    name: 'Lubiana',
    sub: 'base comoda e vivace',
    img: 'ljubljana.webp',
    photo: 'ljubljana',
    color: COLORS.stay,
    alt: 'Il colle del castello di Lubiana sopra i tetti della città vecchia',
  },
  {
    name: 'Bled & Bohinj',
    sub: 'laghi e gola di Vintgar',
    img: 'bohinj-reflect.webp',
    photo: 'bohinj-reflect',
    color: COLORS.food,
    alt: 'Il lago di Bohinj con le montagne riflesse nell’acqua',
  },
  {
    name: 'Pirano',
    sub: 'mare e vicoli stretti',
    img: 'piran.webp',
    photo: 'piran',
    color: COLORS.sky,
    alt: 'Pirano vista dai tetti rossi con il campanile e il mare sullo sfondo',
  },
  {
    name: 'Grotte di Škocjan',
    sub: 'patrimonio UNESCO',
    img: 'skocjan-gold.webp',
    photo: 'skocjan-gold',
    color: COLORS.misc,
    alt: 'Le pareti dorate della gola sotterranea delle grotte di Škocjan',
  },
]

export const GALLERY = [
  {
    name: 'Lago di Bled',
    img: 'bled-alt.webp',
    photo: 'bled-alt',
    color: COLORS.food,
    alt: 'Lago di Bled con l’isola e le montagne',
  },
  {
    name: 'Bohinj',
    img: 'bohinj-aerial.webp',
    photo: 'bohinj-aerial',
    color: COLORS.food,
    alt: 'Veduta aerea del lago di Bohinj circondato dalle montagne',
  },
  {
    name: 'Pirano',
    img: 'piran-houses.webp',
    photo: 'piran-houses',
    color: COLORS.sky,
    alt: 'Le case colorate sul lungomare di Pirano',
  },
  {
    name: 'Škocjan',
    img: 'skocjan-cave.webp',
    photo: 'skocjan-cave',
    color: COLORS.misc,
    alt: 'Le luci che illuminano la grande galleria sotterranea di Škocjan',
  },
]


export const PHOTOS = [
  {
    id: 'hero-bled',
    src: 'photos/hero-bled.webp',
    caption: 'Lago di Bled',
    alt: 'Il lago di Bled con l’isola, il castello e le montagne sullo sfondo',
    color: COLORS.food,
  },
  {
    id: 'ljubljana',
    src: 'photos/ljubljana.webp',
    caption: 'Lubiana',
    alt: 'Il colle del castello di Lubiana sopra i tetti della città vecchia',
    color: COLORS.stay,
  },
  {
    id: 'bohinj-reflect',
    src: 'photos/bohinj-reflect.webp',
    caption: 'Lago di Bohinj',
    alt: 'Il lago di Bohinj con le montagne riflesse nell’acqua',
    color: COLORS.food,
  },
  {
    id: 'piran',
    src: 'photos/piran.webp',
    caption: 'Pirano',
    alt: 'Pirano vista dai tetti rossi con il campanile e il mare sullo sfondo',
    color: COLORS.sky,
  },
  {
    id: 'skocjan-gold',
    src: 'photos/skocjan-gold.webp',
    caption: 'Grotte di Škocjan',
    alt: 'Le pareti dorate della gola sotterranea delle grotte di Škocjan',
    color: COLORS.misc,
  },
  {
    id: 'bled-alt',
    src: 'photos/bled-alt.webp',
    caption: 'Lago di Bled',
    alt: 'Lago di Bled con l’isola e le montagne',
    color: COLORS.food,
  },
  {
    id: 'bohinj-aerial',
    src: 'photos/bohinj-aerial.webp',
    caption: 'Lago di Bohinj',
    alt: 'Veduta aerea del lago di Bohinj circondato dalle montagne',
    color: COLORS.food,
  },
  {
    id: 'piran-houses',
    src: 'photos/piran-houses.webp',
    caption: 'Pirano',
    alt: 'Le case colorate sul lungomare di Pirano',
    color: COLORS.sky,
  },
  {
    id: 'skocjan-cave',
    src: 'photos/skocjan-cave.webp',
    caption: 'Grotte di Škocjan',
    alt: 'Le luci che illuminano la grande galleria sotterranea di Škocjan',
    color: COLORS.misc,
  },
]

const CAR_SHORT = [
  { g: 'G1 · GIORNO 1', title: 'Milano → Lubiana', note: '~5 h di guida, cena in centro' },
  { g: 'G2 · GIORNO 2', title: 'Bled + gola di Vintgar', note: 'battello, castello, sentiero' },
  { g: 'G3 · GIORNO 3', title: 'Lago di Bohinj', note: 'o Grotta di Postumia' },
  { g: 'G4 · GIORNO 4', title: 'Pirano e la costa', note: 'tramonto sul mare' },
  { g: 'G5 · GIORNO 5', title: 'Lubiana → Milano', note: 'rientro' },
]

const CAR_WEEK = [
  { g: 'G1 · GIORNO 1', title: 'Milano → Lubiana', note: '~5 h di guida, cena in centro' },
  { g: 'G2 · GIORNO 2', title: 'Bled + gola di Vintgar', note: 'battello, castello, sentiero' },
  { g: 'G3 · GIORNO 3', title: 'Lago di Bohinj', note: 'cascata Savica e passeggiata sul lago' },
  { g: 'G4 · GIORNO 4', title: 'Postumia e Predjama', note: 'grotta e castello nella roccia' },
  { g: 'G5 · GIORNO 5', title: 'Pirano e la costa', note: 'tramonto sul mare' },
  { g: 'G6 · GIORNO 6', title: 'Valle della Soča', note: 'Kobarid e il fiume Isonzo' },
  { g: 'G7 · GIORNO 7', title: 'Lubiana → Milano', note: 'rientro' },
]

const TRANSIT_SHORT = [
  {
    g: 'G1 · GIORNO 1',
    title: 'Milano → Lubiana',
    note: 'bus diretto ~8 h, da ~€20 (o treno via Trieste ~7–8 h)',
  },
  {
    g: 'G2 · GIORNO 2',
    title: 'Bled + gola di Vintgar',
    note: 'bus Arriva ~1 h–1 h25, ~€7 a tratta',
  },
  {
    g: 'G3 · GIORNO 3',
    title: 'Lago di Bohinj',
    note: 'bus via Bled ~2 h, ~€10 (giornaliero €18); o treno per Postumia ~1h15, €6,50',
  },
  {
    g: 'G4 · GIORNO 4',
    title: 'Pirano e la costa',
    note: 'bus diretto ~2 h, giornaliero IJPP €18',
  },
  {
    g: 'G5 · GIORNO 5',
    title: 'Lubiana → Milano',
    note: 'bus diretto ~7,5–8 h, da ~€20',
  },
]

const TRANSIT_WEEK = [
  {
    g: 'G1 · GIORNO 1',
    title: 'Milano → Lubiana',
    note: 'bus diretto ~8 h, da ~€20 (o treno via Trieste ~7–8 h)',
  },
  {
    g: 'G2 · GIORNO 2',
    title: 'Bled + gola di Vintgar',
    note: 'bus Arriva ~1 h–1 h25, ~€7 a tratta',
  },
  {
    g: 'G3 · GIORNO 3',
    title: 'Lago di Bohinj',
    note: 'bus via Bled ~2 h, ~€10 (giornaliero €18)',
  },
  {
    g: 'G4 · GIORNO 4',
    title: 'Postumia e Predjama',
    note: 'treno ~1h15, ~€6,50 + bus per Predjama',
  },
  {
    g: 'G5 · GIORNO 5',
    title: 'Pirano e la costa',
    note: 'bus diretto ~2 h, giornaliero IJPP €18',
  },
  {
    g: 'G6 · GIORNO 6',
    title: 'Škofja Loka o Kamnik',
    note: 'bus ~40–55 min, ~€3,50–4 a tratta',
  },
  {
    g: 'G7 · GIORNO 7',
    title: 'Lubiana → Milano',
    note: 'bus diretto ~7,5–8 h, da ~€20',
  },
]

export const ITINERARIES = {
  car: { short: CAR_SHORT, week: CAR_WEEK },
  transit: { short: TRANSIT_SHORT, week: TRANSIT_WEEK },
}

export const COSTS = {
  car: {
    short: {
      total: '€ 290–320',
      per: 'a testa · 4 notti',
      note: 'Esclusi voli e treni per Milano',
      rows: [
        { label: 'Auto condivisa', value: 54, color: COLORS.transport },
        { label: 'Appartamento', value: 88, color: COLORS.stay },
        { label: 'Cibo', value: 100, color: COLORS.food },
        { label: 'Ingressi', value: 40, color: COLORS.tickets },
        { label: 'Varie', value: 10, color: COLORS.misc },
      ],
    },
    week: {
      total: '€ 390–430',
      per: 'a testa · 6 notti',
      note: 'Esclusi voli e treni per Milano',
      rows: [
        { label: 'Auto condivisa', value: 65, color: COLORS.transport },
        { label: 'Appartamento', value: 126, color: COLORS.stay },
        { label: 'Cibo', value: 140, color: COLORS.food },
        { label: 'Ingressi', value: 55, color: COLORS.tickets },
        { label: 'Varie', value: 15, color: COLORS.misc },
      ],
    },
  },
  transit: {
    short: {
      total: '€ 350–390',
      per: 'a testa · 4 notti',
      note: 'Esclusi i viaggi fino a Milano',
      rows: [
        { label: 'Treni e bus', value: 120, color: COLORS.transport },
        { label: 'Appartamento', value: 88, color: COLORS.stay },
        { label: 'Cibo', value: 100, color: COLORS.food },
        { label: 'Ingressi', value: 40, color: COLORS.tickets },
        { label: 'Varie', value: 10, color: COLORS.misc },
      ],
    },
    week: {
      total: '€ 470–510',
      per: 'a testa · 6 notti',
      note: 'Esclusi i viaggi fino a Milano',
      rows: [
        { label: 'Treni e bus', value: 150, color: COLORS.transport },
        { label: 'Appartamento', value: 126, color: COLORS.stay },
        { label: 'Cibo', value: 140, color: COLORS.food },
        { label: 'Ingressi', value: 55, color: COLORS.tickets },
        { label: 'Varie', value: 15, color: COLORS.misc },
      ],
    },
  },
}

export const TICKETS = [
  {
    icon: 'B',
    title: 'Bus Milano–Lubiana',
    text: 'FlixBus e Itabus diretti, da ~€17–30 a tratta: meglio prenotare in anticipo',
  },
  {
    icon: 'T',
    title: 'Treno via Trieste',
    text: 'Milano–Trieste Frecciarossa + Trieste–Lubiana (~2h50, ~€10–18)',
  },
  {
    icon: 'I',
    title: 'In Slovenia: IJPP',
    text: 'stessa tariffa per bus e treni regionali; giornaliero ~€18',
  },
]

export const CREDITS = [
  {
    slug: 'Lago di Bled',
    title: 'Lake Bled from the Mountain',
    artist: 'Canadianhockey91',
    license: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Lake_Bled_from_the_Mountain.jpg',
  },
  {
    slug: 'Lago di Bled (altra vista)',
    title: '06 Lac de Bled (3)',
    artist: 'Kévin Veau',
    license: 'Public domain',
    page: 'https://commons.wikimedia.org/wiki/File:06_Lac_de_Bled_(3)_(34197174672).jpg',
  },
  {
    slug: 'Bohinj (riflessi)',
    title: 'Ausblick Bohinj jezero',
    artist: 'domjisch',
    license: 'CC BY-SA 2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Ausblick_Bohinj_jezero_(27169249907).jpg',
  },
  {
    slug: 'Bohinj (aerea)',
    title: 'Aerial image of Lake Bohinj',
    artist: 'Carsten Steger',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Aerial_image_of_Lake_Bohinj_(view_from_the_south).jpg',
  },
  {
    slug: 'Lubiana',
    title: 'Ljubljana Castle hill above the houses of the old town',
    artist: 'Ludovic Delot',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Ljubljana_Castle_hill_above_the_houses_of_the_old_town_(December_2026).jpg',
  },
  {
    slug: 'Pirano',
    title: 'Slovenia 2026 706 Piran',
    artist: 'Scotch Mist',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Slovenia_2026_706_Piran.jpg',
  },
  {
    slug: 'Pirano (case sul lungomare)',
    title: 'Houses at Prešeren Embankment, Piran',
    artist: 'Jakub Hałun',
    license: 'CC BY 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Houses_at_Pre%C5%A1eren_Embankment._Piran,_20240504_1555_8581.jpg',
  },
  {
    slug: 'Škocjan (gola)',
    title: '2144-Skocjan-Caves',
    artist: 'xiquinhosilva',
    license: 'CC BY 2.0',
    page: 'https://commons.wikimedia.org/wiki/File:2144-Skocjan-Caves_(27904364205).jpg',
  },
  {
    slug: 'Škocjan (grotta)',
    title: '2134-Skocjan-Caves',
    artist: 'xiquinhosilva',
    license: 'CC BY 2.0',
    page: 'https://commons.wikimedia.org/wiki/File:2134-Skocjan-Caves_(27802955942).jpg',
  },
]
