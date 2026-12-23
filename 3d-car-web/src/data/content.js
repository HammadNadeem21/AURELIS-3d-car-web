export const PAINTS = [
  {
    id: 'bianco',
    name: 'Bianco Glacé',
    family: 'Pearl white',
    hex: '#e9e4db',
    swatch: '#f2eee6',
    metalness: 0.42,
    roughness: 0.24,
    clearcoat: 1,
    blurb: 'A warm, four-layer pearl that catches every change in light.',
  },
  {
    id: 'rosso',
    name: 'Rosso Corsa',
    family: 'Solid red',
    hex: '#b40e17',
    swatch: '#c8141e',
    metalness: 0.5,
    roughness: 0.23,
    clearcoat: 1,
    blurb: 'The colour of our first clay model. Unapologetically alive.',
  },
  {
    id: 'volt',
    name: 'Volt Lime',
    family: 'Metallic tri-coat',
    hex: '#c3e22f',
    swatch: '#d5ff4c',
    metalness: 0.48,
    roughness: 0.24,
    clearcoat: 1,
    blurb: 'A jolt of pure energy for those who refuse to blend in.',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Black',
    family: 'Metallic',
    hex: '#090b0e',
    swatch: '#171a1f',
    metalness: 0.86,
    roughness: 0.2,
    clearcoat: 1,
    blurb: 'Deep, liquid black that reveals the form only at the right angle.',
  },
  {
    id: 'abisso',
    name: 'Blu Abisso',
    family: 'Metallic',
    hex: '#0d2d62',
    swatch: '#123d80',
    metalness: 0.74,
    roughness: 0.23,
    clearcoat: 1,
    blurb: 'Inspired by the Adriatic at dusk. Calm on the surface, deep below.',
  },
  {
    id: 'titan',
    name: 'Grigio Titan',
    family: 'Liquid metal',
    hex: '#7a8087',
    swatch: '#939aa2',
    metalness: 0.9,
    roughness: 0.27,
    clearcoat: 1,
    blurb: 'A technical silver that sharpens every crease and curve.',
  },
]

export const PAINT_BY_ID = Object.fromEntries(PAINTS.map((paint) => [paint.id, paint]))

/**
 * Camera compositions. The model faces −Z, so negative Z is the front of the car.
 */
export const CAMERA_VIEWS = {
  hero: {
    label: 'Hero',
    position: [6.5, 1.95, -7.3],
    target: [0, 0.52, 0],
    fov: 30,
  },
  front: {
    label: 'Front',
    position: [3.3, 1.35, -8.9],
    target: [0, 0.48, -0.15],
    fov: 30,
  },
  profile: {
    label: 'Profile',
    position: [10.4, 1.05, 0.25],
    target: [0, 0.5, 0.05],
    fov: 30,
  },
  rear: {
    label: 'Rear',
    position: [4.2, 1.85, 8.7],
    target: [0, 0.5, 0.2],
    fov: 30,
  },
  heritage: {
    label: 'Heritage',
    position: [-8.1, 2.05, 9.5],
    target: [0, 0.55, 0.05],
    fov: 30,
  },
  card: {
    label: 'Card',
    position: [5.45, 1.65, -6.1],
    target: [0, 0.5, 0.05],
    fov: 30,
  },
}

export const STUDIO_VIEWS = [
  { id: 'front', label: 'Front' },
  { id: 'profile', label: 'Profile' },
  { id: 'rear', label: 'Rear' },
]

export const HERO_SPECS = [
  { value: 1020, suffix: 'hp', label: 'Peak output' },
  { value: 2.1, decimals: 1, suffix: 's', label: '0–100 km/h' },
  { value: 410, suffix: 'km', label: 'WLTP range' },
]

export const PERFORMANCE_STATS = [
  { value: 1020, suffix: 'hp', label: 'Peak output', detail: 'Tri-motor all-wheel drive' },
  { value: 1180, suffix: 'Nm', label: 'Instant torque', detail: 'From zero rpm' },
  { value: 2.1, decimals: 1, suffix: 's', label: '0–100 km/h', detail: 'Launch control engaged' },
  { value: 325, suffix: 'km/h', label: 'Top speed', detail: 'Electronically limited' },
]

export const DIMENSIONS = [
  { value: '4,698', unit: 'mm', label: 'Length' },
  { value: '1,982', unit: 'mm', label: 'Width' },
  { value: '1,245', unit: 'mm', label: 'Height' },
  { value: '2,780', unit: 'mm', label: 'Wheelbase' },
]

export const TICKER_ITEMS = [
  '1,020 HP',
  '0–100 IN 2.1 S',
  '410 KM RANGE',
  '800 V ARCHITECTURE',
  'HAND-BUILT IN STUTTGART',
  'CARBON MONOCOQUE',
  'Cd 0.21',
]

export const HOME_MANIFESTO = {
  titleA: "We didn't remove the noise.",
  titleB: 'We removed the compromise.',
  lead:
    'AURELIS was born from a stubborn idea: an electric car should not ask you to want it less. It should make you turn back for one more look.',
  body:
    'Every surface of the GT is shaped by air and finished by hand. Every system is tuned for the moment your right foot asks for more. No screens for the sake of screens. No sound pumped through the speakers. Just silence, speed, and the clearest connection to the road we know how to build.',
}

export const TIMELINE = [
  {
    year: '2012',
    title: 'A sketch in Stuttgart',
    text: 'Founder Jonas Aurel leaves a decade of motorsport engineering behind and pins a single line drawing to his garage wall.',
  },
  {
    year: '2016',
    title: 'The first clay model',
    text: 'Six designers, one wind tunnel and forty-one iterations produce the proportions you see today.',
  },
  {
    year: '2019',
    title: 'Going electric',
    text: 'The team commits to a fully electric future and begins developing our 800-volt structural battery.',
  },
  {
    year: '2023',
    title: 'The first mule hits the road',
    text: 'A carbon monocoque, three motors and a quiet promise: the production car will feel exactly like this.',
  },
  {
    year: '2026',
    title: 'AURELIS GT arrives',
    text: 'The first customer cars leave the atelier. A new grand touring chapter begins.',
  },
]

export const VALUES = [
  {
    number: '01',
    title: 'Obsessive craft',
    text: 'Each body is wet-sanded and polished by hand for more than 120 hours. If a panel does not feel right under a fingertip, it does not leave the atelier.',
    tag: 'Hand-finished',
  },
  {
    number: '02',
    title: 'Electric by design',
    text: 'We did not convert a petrol car. The GT was drawn around a flat battery, three motors and a centre of gravity that sits lower than the driver’s heel.',
    tag: '800 V · Tri-motor',
  },
  {
    number: '03',
    title: 'Less, but better',
    text: 'One dial for drive mode. One for volume. Everything else is where your hands already expect it. Luxury is the absence of friction.',
    tag: 'Driver-first',
  },
]

export const ATELIER_STATS = [
  { value: 212, suffix: '', label: 'Hand-finished components' },
  { value: 14, suffix: '', label: 'Paint layers' },
  { value: 120, suffix: 'h', label: 'Finishing time per car' },
  { value: 38, suffix: '', label: 'Craftspeople in the atelier' },
]

export const SPEC_HERO_STATS = [
  { value: 1020, suffix: 'hp', label: 'Peak output' },
  { value: 2.1, decimals: 1, suffix: 's', label: '0–100 km/h' },
  { value: 410, suffix: 'km', label: 'WLTP range' },
  { value: 325, suffix: 'km/h', label: 'Top speed' },
]

export const SPEC_GROUPS = [
  {
    id: 'performance',
    index: '01',
    title: 'Performance',
    note: 'Tri-motor all-wheel drive · launch control',
    rows: [
      { label: 'Peak output', value: '1,020 hp / 750 kW' },
      { label: 'Instant torque', value: '1,180 Nm' },
      { label: '0–100 km/h', value: '2.1 s' },
      { label: '0–200 km/h', value: '6.8 s' },
      { label: 'Top speed', value: '325 km/h' },
      { label: 'Drive layout', value: 'Tri-motor AWD, torque vectoring' },
    ],
  },
  {
    id: 'energy',
    index: '02',
    title: 'Battery & charging',
    note: '800 V architecture · structural pack',
    rows: [
      { label: 'Battery capacity', value: '108 kWh structural pack' },
      { label: 'Architecture', value: '800 V, silicon-carbide inverters' },
      { label: 'WLTP range', value: '410 km' },
      { label: 'DC fast charging', value: '10–80% in 16 min at up to 350 kW' },
      { label: 'AC charging', value: '22 kW onboard charger' },
      { label: 'Battery warranty', value: '8 years / 160,000 km' },
    ],
  },
  {
    id: 'chassis',
    index: '03',
    title: 'Chassis & dynamics',
    note: 'Carbon monocoque · adaptive air suspension',
    rows: [
      { label: 'Structure', value: 'Carbon-fibre monocoque' },
      { label: 'Suspension', value: 'Adaptive air suspension, rear-axle steering' },
      { label: 'Brakes', value: 'Carbon-ceramic, 410 mm front discs' },
      { label: 'Wheels', value: '20″ front / 21″ rear forged alloys' },
      { label: 'Weight distribution', value: '48 : 52 (front : rear)' },
      { label: 'Drag coefficient', value: 'Cd 0.21' },
    ],
  },
  {
    id: 'dimensions',
    index: '04',
    title: 'Dimensions & weight',
    note: '2+2 grand tourer',
    rows: [
      { label: 'Length', value: '4,698 mm' },
      { label: 'Width', value: '1,982 mm' },
      { label: 'Height', value: '1,245 mm' },
      { label: 'Wheelbase', value: '2,780 mm' },
      { label: 'Kerb weight', value: '1,845 kg' },
      { label: 'Luggage volume', value: '180 L front / 220 L rear' },
    ],
  },
  {
    id: 'cabin',
    index: '05',
    title: 'Cabin & ownership',
    note: 'Driver-first by design',
    rows: [
      { label: 'Seating', value: '2+2, hand-trimmed' },
      { label: 'Displays', value: '10.4″ curved driver display, 12.3″ centre' },
      { label: 'Audio', value: '14-speaker bespoke system' },
      { label: 'Vehicle warranty', value: '3 years, unlimited mileage' },
      { label: 'Servicing', value: '3 years complimentary' },
      { label: 'Track programme', value: 'One day with AURELIS drivers' },
    ],
  },
]
