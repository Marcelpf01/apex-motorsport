/* ─── Navigation ───────────────────────────────────────────────── */
export const NAV_ITEMS = [
  { label: 'Models',   href: '/model'   },
  { label: 'Specs',    href: '/model#specs' },
  { label: 'Heritage', href: '/about'   },
  { label: 'Contact',  href: '/contact' },
] as const

/* ─── Vehicle identity ─────────────────────────────────────────── */
export const VEHICLE = {
  name:        'APEX GT-R',
  year:        '2024',
  tagline:     'Engineered Without Compromise',
  description: '720 brake horsepower. Hand-assembled at our Mayfair atelier. A grand touring machine built without concession.',
} as const

/* ─── Performance specification ────────────────────────────────── */
export const SPECS = {
  engine:       '4.0L Twin-Turbo Flat-Six',
  output:       '720 BHP',
  torque:       '870 Nm',
  acceleration: '2.8 sec',
  topSpeed:     '211 MPH',
  weight:       '1,380 kg',
  production:   '47 units',
  price:        'From £380,000',
} as const

/* ─── Ticker data ──────────────────────────────────────────────── */
export const TICKER_ITEMS = [
  { label: '0–60 MPH',   value: '2.8 SEC'        },
  { label: 'TOP SPEED',  value: '211 MPH'         },
  { label: 'ENGINE',     value: '4.0L TWIN-TURBO' },
  { label: 'OUTPUT',     value: '720 BHP'         },
  { label: 'TORQUE',     value: '870 NM'          },
  { label: 'WEIGHT',     value: '1,380 KG'        },
  { label: 'PRODUCTION', value: '47 UNITS / YEAR' },
  { label: 'PRICE',      value: 'FROM £380,000'   },
] as const

/* ─── Paint options ────────────────────────────────────────────── */
export const PAINT_OPTIONS = [
  {
    name:   'Obsidian Black',
    hex:    '#0F0F0F',
    filter: 'brightness(0.22) saturate(0) contrast(1.1)',
  },
  {
    name:   'Titanium Silver',
    hex:    '#BFC2C5',
    filter: 'brightness(1.18) saturate(0.12) contrast(1.05)',
  },
  {
    name:   'Champagne Gold',
    hex:    '#C9A87E',
    filter: 'sepia(0.55) saturate(1.45) hue-rotate(8deg) brightness(1.0)',
  },
  {
    name:   'Arctic Pearl',
    hex:    '#F5F2ED',
    filter: 'brightness(1.32) saturate(0.05) contrast(0.92)',
  },
  {
    name:   'Midnight Blue',
    hex:    '#1B2A4A',
    filter: 'brightness(0.52) saturate(2.0) hue-rotate(200deg)',
  },
  {
    name:   'Racing Green',
    hex:    '#1D3D2F',
    filter: 'brightness(0.58) saturate(2.4) hue-rotate(97deg)',
  },
  {
    name:   'Carbon Red',
    hex:    '#8B1A1A',
    filter: 'brightness(0.62) saturate(2.8) hue-rotate(328deg)',
  },
  {
    name:   'Copper Bronze',
    hex:    '#7C4B2A',
    filter: 'sepia(0.88) saturate(1.7) hue-rotate(352deg) brightness(0.82)',
  },
] as const

/* ─── Wheel packages ───────────────────────────────────────────── */
export const WHEEL_OPTIONS = [
  {
    name:        'Apex Aero',
    description: '21″ forged alloy, satin black finish',
    weight:      '9.2 kg per corner',
  },
  {
    name:        'Apex Sport',
    description: '20″ ten-spoke, diamond-cut centre',
    weight:      '9.8 kg per corner',
  },
  {
    name:        'Apex Track',
    description: '20″ centre-lock magnesium, matte finish',
    weight:      '7.8 kg per corner',
  },
] as const

/* ─── Interior packages ────────────────────────────────────────── */
export const INTERIOR_OPTIONS = [
  {
    name:        'Grand Tourer',
    description: 'Full aniline leather, piano black trim, hand-stitched detail',
    swatch:      '#2A1F1A',
  },
  {
    name:        'Apex Sport',
    description: 'Semi-aniline leather, Alcantara inserts, carbon fibre trim',
    swatch:      '#1A1A1A',
  },
  {
    name:        'Atelier Edition',
    description: 'Hand-selected Connolly leather, open-pore walnut, titanium accents',
    swatch:      '#3D2B1A',
  },
] as const

/* ─── Heritage statistics ──────────────────────────────────────── */
export const HERITAGE_STATS = [
  { value: 47,  suffix: '',  label: 'Units Built Annually'   },
  { value: 12,  suffix: '',  label: 'Months of Assembly'     },
  { value: 2,   suffix: '',  label: 'Ateliers Worldwide'     },
  { value: 100, suffix: '%', label: 'Hand-Crafted Components' },
] as const

/* ─── Atelier locations ────────────────────────────────────────── */
export const LOCATIONS = [
  { city: 'London',  address: '14 Mayfair Square, W1K 4AA' },
  { city: 'Munich',  address: 'Maximilianstraße 22, 80539'  },
  { city: 'Dubai',   address: 'DIFC Gate Avenue, Level 3'   },
] as const
