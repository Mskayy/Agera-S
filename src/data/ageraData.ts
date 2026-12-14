export interface ExteriorFeature {
  id: string;
  label: string;
  detail: string;
}

export interface PerformanceSpec {
  id: string;
  label: string;
  value: string;
  unit: string;
  note: string;
}

export interface EngineeringDetail {
  id: string;
  title: string;
  metric: string;
  description: string;
  cameraOffset: {
    camX: number;
    camY: number;
    camZ: number;
    lookX: number;
    lookY: number;
    lookZ: number;
  };
}

export const EXTERIOR_FEATURES: ExteriorFeature[] = [
  {
    id: 'canopy',
    label: 'WRAP-AROUND CANOPY',
    detail: 'Curved fighter-jet windscreen engineered for low drag and panoramic visibility.',
  },
  {
    id: 'rear-wing',
    label: 'ADAPTIVE REAR WING',
    detail: 'Air-speed balanced pylon wing adjusting downforce without hydraulic weight.',
  },
  {
    id: 'venturi',
    label: 'FLAT UNDERBODY & VENTURI',
    detail: 'Full carbon floor feeding twin rear Venturi tunnels for 300 kg downforce at 250 km/h.',
  },
  {
    id: 'splitter',
    label: 'FRONT SPLITTER CUT-OUTS',
    detail: 'Channeled airflow exits past the front arches to keep the rear diffuser fed under braking.',
  },
];

export const PERFORMANCE_SPECS: PerformanceSpec[] = [
  {
    id: 'engine',
    label: 'ENGINE',
    value: '5.0L',
    unit: 'V8',
    note: 'Twin-turbocharged aluminium, 5,032 cc',
  },
  {
    id: 'power',
    label: 'POWER',
    value: '1,030',
    unit: 'HP',
    note: '1,044 PS at 7,100 rpm on 98 RON petrol',
  },
  {
    id: 'torque',
    label: 'TORQUE',
    value: '1,100',
    unit: 'NM',
    note: '811 lb-ft at 4,100 rpm (8,250 rpm redline)',
  },
  {
    id: 'acceleration',
    label: '0–100 KM/H',
    value: '2.9',
    unit: 'SEC',
    note: '0–200 km/h achieved in 7.9 seconds',
  },
  {
    id: 'top-speed',
    label: 'TOP SPEED',
    value: '400+',
    unit: 'KM/H',
    note: 'Over 250 mph aerodynamic capability',
  },
  {
    id: 'transmission',
    label: 'TRANSMISSION',
    value: '7-SPEED',
    unit: 'DCT',
    note: 'Single-input dual-clutch with paddle shift',
  },
];

export const ENGINEERING_DETAILS: EngineeringDetail[] = [
  {
    id: 'aero',
    title: 'Aerodynamic Bodywork',
    metric: '300 kg downforce @ 250 km/h',
    description:
      'Flat carbon underbody, front splitter channels, and wind-balanced rear wing pylons double as engine-bay heat extractors.',
    cameraOffset: {
      camX: 0.75,
      camY: 0.38,
      camZ: -0.95,
      lookX: 0.25,
      lookY: 0.14,
      lookZ: -0.55,
    },
  },
  {
    id: 'carbon',
    title: 'Carbon-Fibre Construction',
    metric: '65,000 Nm/deg torsional rigidity',
    description:
      'Pre-preg carbon-fibre and aluminium honeycomb monocoque weighing 70 kg with centrally integrated fuel tanks.',
    cameraOffset: {
      camX: -0.45,
      camY: 0.24,
      camZ: -0.85,
      lookX: 0.0,
      lookY: 0.12,
      lookZ: 0.05,
    },
  },
  {
    id: 'engine',
    title: 'Engine Engineering',
    metric: '5.0L Dry-Sump Twin-Turbo V8',
    description:
      'In-house aluminium V8 with carbon-fibre intake manifold, delivering 1,030 hp on standard petrol and 1,330 kg dry weight.',
    cameraOffset: {
      camX: 0.68,
      camY: 0.42,
      camZ: -1.1,
      lookX: 0.15,
      lookY: 0.08,
      lookZ: -0.75,
    },
  },
  {
    id: 'wheels',
    title: 'Wheel Design',
    metric: 'Aircore Hollow Carbon',
    description:
      'First production Koenigsegg to feature one-piece hollow carbon-fibre wheels, reducing unsprung mass by approximately 41%.',
    cameraOffset: {
      camX: 0.85,
      camY: -0.35,
      camZ: -1.05,
      lookX: 0.45,
      lookY: -0.22,
      lookZ: 0.55,
    },
  },
  {
    id: 'interior',
    title: 'Interior Craftsmanship',
    metric: 'Detachable Stowed Hardtop',
    description:
      'Exposed carbon cockpit with solid-state digital switchgear and a lightweight roof panel that stows beneath the front hood.',
    cameraOffset: {
      camX: 0.3,
      camY: 0.55,
      camZ: -0.9,
      lookX: 0.05,
      lookY: 0.24,
      lookZ: 0.2,
    },
  },
];

export const SITE_CONFIG = {
  brandName: 'AGERA S',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '',
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'mustufak261@gmail.com',
  socials: [
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      href: 'https://www.instagram.com/thewayiam_mskayy',
    },
    {
      id: 'github',
      label: 'GITHUB',
      href: 'https://github.com/Mskayy',
    },
    {
      id: 'email',
      label: 'EMAIL',
      href: `mailto:${
        import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'mustufak261@gmail.com'
      }`,
    },
  ],
};
