export interface HighlightItem {
  icon: string;
  text: string;
}

export const defaultDecHighlights: HighlightItem[] = [
  { icon: '✓', text: '100% Independent Intellectual Property' },
  { icon: '✓', text: 'ISO 9001, API & DNV Certified' },
  { icon: '✓', text: 'Global Onsite EPC & Field Engineering' },
  { icon: '✓', text: '50+ Year Design Lifespan' }
];

export const productHighlights: Record<string, Record<string, HighlightItem[]>> = {
  'hydro-turbines': {
    en: [
      { icon: '✓', text: '1000MW Single-Unit World Record' },
      { icon: '✓', text: 'Hydraulic Peak Efficiency > 96.5%' },
      { icon: '✓', text: 'Zero-Vibration Hydraulic Design' },
      { icon: '✓', text: 'Air-Cooled Generator Rotor System' }
    ]
  },
  'wind-turbines': {
    en: [
      { icon: '✓', text: '18MW / 26MW Offshore Direct Drive' },
      { icon: '✓', text: 'Typhoon-Resistant Active Yaw System' },
      { icon: '✓', text: 'Dongshu Anti-Corrosion Coating' },
      { icon: '✓', text: 'Rotor Diameter Exceeding 260m' }
    ]
  },
  'land-drilling-rigs': {
    en: [
      { icon: '✓', text: 'API Spec 4F / 7K / 8C Certified' },
      { icon: '✓', text: 'Full VFD Digital Electric Drive' },
      { icon: '✓', text: 'Automated Pipe Handling System' },
      { icon: '✓', text: 'Hydraulic Cluster Well Walking' }
    ]
  },
  'wind-blade-resins': {
    en: [
      { icon: '✓', text: 'DNV / GL Wind Energy Certified' },
      { icon: '✓', text: 'Fast Wetting Low Viscosity Formula' },
      { icon: '✓', text: 'Tg > 105°C High Fatigue Resistance' },
      { icon: '✓', text: 'Tailored for 100m+ Offshore Blades' }
    ]
  }
};
