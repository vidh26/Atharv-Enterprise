export type ServiceCategory = 'hot-dual' | 'cold-cryo' | 'acoustic-roof';

export interface InsulationService {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  tempRange: string;
  claddingFinish: string;
  summary: string;
  description: string;
  materials: string[];
  applications: string[];
  image: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  detail: string;
  iconName: 'workshop' | 'accuracy' | 'schedule' | 'quality' | 'safety';
}

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export interface IndustrySector {
  name: string;
  tagline: string;
  image: string;
}

export type ClientSector =
  | 'Pharma & Healthcare'
  | 'Chemical & Agro'
  | 'Dyes & Pigments'
  | 'Engineering & Power';

export interface ClientTile {
  id: string;
  name: string;
  sector: ClientSector;
  displayLabel?: string;
  logoPath: string;
}

export const YEARS_OF_EXPERIENCE = Math.max(15, new Date().getFullYear() - 2010);

export const COMPANY_INFO = {
  name: 'Atharv Enterprise',
  tagline: 'Insulation Engineers & Contractors',
  partnerLine: 'Your Energy Saving Partner',
  motto: 'We believe in Accuracy',
  established: '2010',
  sisterCompany: 'Shiv Insulations',
  city: 'Ankleshwar',
  address:
    'Plot No. 5010/1, Beside GPCB Regional Office, Near Lyka Lab Chokadi, GIDC Ankleshwar - 393 002, Dist. Bharuch, GUJARAT.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Plot+No.+5010%2F1+Beside+GPCB+Regional+Office+GIDC+Ankleshwar+393002+Gujarat',
  email: 'atharv2025@yahoo.com',
  website: 'www.atharventerprise.com',
  websiteUrl: 'https://www.atharventerprise.com',
  whatsappNumber: '919824906624',
  phones: ['+91 98249 06624', '+91 98242 06624'],
  aboutParagraphs: [
    'Established in 2010, Atharv Enterprise (a sister company of Shiv Insulations) has earned a reputation as one of the leading insulation engineering and contracting firms in Ankleshwar. We specialize in Thermal and Cold Insulation services for a wide range of industries including Chemical, Pharmaceutical, Bulk Drug, Agro-Chemical, Dye, Pigment, and Power Plants.',
    'Our company is equipped with a well-developed infrastructure, modern workshops, and a team of qualified engineers and skilled supervisors. Together, they ensure that every project—large or small—is executed with precision, safety, and quality. We understand the importance of time-bound project completion and take pride in delivering all our assignments on or before schedule.',
    'Our team works closely with clients to ensure smooth coordination, flexibility, and prompt resolution of on-site challenges. At Atharv Enterprise, we believe in building long-term partnerships based on trust, performance, and reliability. Guided by our motto, “We believe in Accuracy,” we are committed to delivering exceptional insulation solutions that meet the highest industry standards.',
  ],
  servicesIntro:
    'We provide end-to-end engineering, contracting, and trading services tailored for insulation and HVAC applications across industrial, commercial, and infrastructure sectors.',
  registrations: [
    { label: 'GST NO.', value: '24BFAPP6412F1ZT' },
    { label: 'UDYAM REG. NO.', value: 'UDYAM-GJ-06-0055741' },
    { label: 'PAN NO.', value: 'BFAPP6412F' },
    { label: 'PF CODE', value: 'GJ/SRBRH3581304000' },
    { label: 'ESIC CODE', value: '38000637090001099' },
  ],
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'workshop',
    title: 'Modern Workshop Infrastructure',
    detail: 'Dedicated Ankleshwar workshop for accurate metal cladding fabrication.',
    iconName: 'workshop',
  },
  {
    id: 'accuracy',
    title: 'Precision & Accuracy Focus',
    detail: 'Guided by our motto “We believe in Accuracy” on every line and vessel.',
    iconName: 'accuracy',
  },
  {
    id: 'schedule',
    title: 'On-Time Schedule Delivery',
    detail: 'Time-bound execution delivered consistently on or before schedule.',
    iconName: 'schedule',
  },
  {
    id: 'quality',
    title: 'Qualified Engineering Team',
    detail: 'Experienced insulation engineers and skilled on-site supervisors.',
    iconName: 'quality',
  },
  {
    id: 'safety',
    title: 'Industrial Safety & Standards',
    detail: 'Full statutory compliance across chemical, pharma, and power sites.',
    iconName: 'safety',
  },
];

export const EXECUTION_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Site Survey & Thermal Audit',
    detail:
      'On-site line walkdown, BOQ verification, operating temperature review, and joint specification planning.',
  },
  {
    number: '02',
    title: 'Workshop Cladding Fabrication',
    detail:
      'Precision rolling, grooving, and elbow/tee metal jacketing fabricated at our GIDC Ankleshwar workshop.',
  },
  {
    number: '03',
    title: 'Engineered Site Installation',
    detail:
      'Qualified engineers and trained technicians execute thermal, cold, cryogenic, or acoustic lagging safely.',
  },
  {
    number: '04',
    title: 'QA Inspection & Handover',
    detail:
      'Thickness, vapor-barrier, and seam-seal verification delivered on or before project schedule.',
  },
];

export const INSULATION_SERVICES: InsulationService[] = [
  {
    id: 'thermal',
    number: '01',
    title: 'Thermal Insulation',
    category: 'hot-dual',
    tempRange: 'High-Temp Process Lines & Boilers',
    claddingFinish: 'Aluminum / SS Metal Jacketing',
    summary:
      'Keep your systems efficient and safe with high-performance insulation for hot pipelines, ducts, and industrial equipment.',
    description:
      'Keep your systems efficient and safe with high-performance insulation for hot pipelines, ducts, and industrial equipment. Designed to handle extreme temperatures while saving energy and protecting workers.',
    materials: ['Hot Process Pipelines', 'Ducts & Boilers', 'Metal Cladding'],
    applications: [
      'Hot process pipelines & overhead pipe bridges',
      'Boilers, industrial ovens & process vessels',
      'Steam headers & heat-recovery ducts',
      'Aluminum & stainless steel protective cladding',
    ],
    image: '/images/brochure/photo-thermal-rack.jpg',
  },
  {
    id: 'cold',
    number: '02',
    title: 'Cold Insulation',
    category: 'cold-cryo',
    tempRange: 'Chilled Water, Brine & HVAC',
    claddingFinish: 'Vapor-Sealed & Clad Finish',
    summary:
      'Prevent condensation, maintain cooling, and save energy in low-temperature industrial and HVAC applications.',
    description:
      'Prevent condensation, maintain cooling, and save energy in low-temperature applications. Engineered vapor barriers stop sweating and thermal loss.',
    materials: ['Nitrile Rubber', 'Thermocol (EPS)', 'PUF (Polyurethane Foam)'],
    applications: [
      'Chilled water & brine circulation lines',
      'HVAC cooling ducts & mechanical rooms',
      'Cold storage & chilled valve manifolds',
      'Condensation prevention systems',
    ],
    image: '/images/brochure/photo-cold-chiller.jpg',
  },
  {
    id: 'cryogenic',
    number: '03',
    title: 'Cryogenic Insulation',
    category: 'cold-cryo',
    tempRange: 'Ultra-Low LNG & LIN Systems',
    claddingFinish: 'Multi-Layer Vapor-Tight Shell',
    summary:
      'Engineered for ultra-low temperature environments like LNG and liquid nitrogen systems.',
    description:
      'Engineered for ultra-low temperature environments like LNG and liquid nitrogen systems, preventing thermal shock and moisture ingress.',
    materials: [
      'PUF In-Situ Injection Foaming',
      'PIR (Polyisocyanurate)',
      'Cellular Glass',
    ],
    applications: [
      'LNG transfer lines & cryogenic tanks',
      'Liquid nitrogen (LIN) pipelines & vessels',
      'In-situ injection foaming for complex joints',
      'Multi-layer vapor-tight cryogenic shells',
    ],
    image: '/images/brochure/photo-cryo-vessels.jpg',
  },
  {
    id: 'acoustic',
    number: '04',
    title: 'Acoustic Insulation',
    category: 'acoustic-roof',
    tempRange: 'Noise & Vibration Control',
    claddingFinish: 'Perforated / Damped Jacketing',
    summary:
      'Sound-control systems that reduce noise and vibration in industrial, HVAC, and mechanical setups — for a quieter, more efficient workspace.',
    description:
      'Sound-control systems that reduce noise and vibration in industrial, HVAC, and mechanical setups — for a quieter, more efficient workspace.',
    materials: ['Acoustic Absorption Core', 'Vibration Damping', 'Perforated Jacket'],
    applications: [
      'High-noise piping & compressor headers',
      'HVAC air-handling & blower ductwork',
      'Mechanical utility rooms & valve manifolds',
      'Industrial plant noise-control zones',
    ],
    image: '/images/brochure/photo-acoustic-plant.jpg',
  },
  {
    id: 'dual',
    number: '05',
    title: 'Dual Insulation',
    category: 'hot-dual',
    tempRange: 'Alternating Hot & Cold Cycles',
    claddingFinish: 'Segmented Thermal-Cycle Clad',
    summary:
      'Specialized systems combining both hot and cold insulation for multi-temperature operations — one solution for all conditions.',
    description:
      'Specialized systems combining both hot and cold insulation for multi-temperature operations — one solution for all conditions.',
    materials: ['Hot & Cold Hybrid Core', 'Dual Vapor Barrier', 'Segmented Cladding'],
    applications: [
      'Multi-temperature reactors & heat exchangers',
      'Alternating heating & chilling batch lines',
      'Chemical synthesis & bulk drug utility skids',
      'Thermal-cycle durable metal jacketing',
    ],
    image: '/images/brochure/photo-heat-exchanger.jpg',
  },
  {
    id: 'underdeck',
    number: '06',
    title: 'Underdeck Insulation',
    category: 'acoustic-roof',
    tempRange: 'All-Season Roof & Shed Control',
    claddingFinish: 'Foil / Vapor-Shield Facing',
    summary:
      'Enhance energy efficiency and comfort with superior roof insulation that keeps interiors cool in summer and warm in winter.',
    description:
      'Enhance energy efficiency and comfort with superior roof insulation that keeps interiors cool in summer and warm in winter.',
    materials: ['Roof Thermal Barrier', 'Vapor Shield Facing', 'HVAC Load Reduction'],
    applications: [
      'Industrial sheds & manufacturing plant roofs',
      'Commercial & warehouse underdeck ceilings',
      'Pharmaceutical & process facility HVAC savings',
      'Summer heat rejection & winter retention',
    ],
    image: '/images/brochure/photo-underdeck-roof.jpg',
  },
];

export const INDUSTRIES_SERVED: IndustrySector[] = [
  {
    name: 'Chemical & Agro-Chemical',
    tagline: 'Process pipelines, reactors & heat exchangers across GIDC clusters.',
    image: '/images/brochure/photo-pipe-bridge.jpg',
  },
  {
    name: 'Pharmaceutical & Bulk Drug',
    tagline: 'Clean chilled water headers, reactors & dual-temp insulation.',
    image: '/images/brochure/photo-cold-chiller.jpg',
  },
  {
    name: 'Dye & Pigment Plants',
    tagline: 'High-temperature thermal efficiency and energy-saving cladding.',
    image: '/images/brochure/photo-heat-exchanger.jpg',
  },
  {
    name: 'Power Plants & HVAC',
    tagline: 'Steam lines, acoustic noise control & industrial underdeck roofs.',
    image: '/images/brochure/photo-underdeck-roof.jpg',
  },
  {
    name: 'LNG & Cryogenic Storage',
    tagline: 'Ultra-low temperature PUF in-situ, PIR & cellular glass systems.',
    image: '/images/brochure/photo-cryo-vessels.jpg',
  },
];

export const VALUABLE_CLIENTS: ClientTile[] = [
  {
    id: '01',
    name: 'Apex Healthcare Limited',
    sector: 'Pharma & Healthcare',
    displayLabel: 'Apex Healthcare Limited',
    logoPath: '/images/brochure/client-01.png',
  },
  {
    id: '02',
    name: 'Industrial Manufacturing Partner',
    sector: 'Chemical & Agro',
    logoPath: '/images/brochure/client-02.png',
  },
  {
    id: '03',
    name: 'Bhanu Dyes',
    sector: 'Dyes & Pigments',
    displayLabel: 'Bhanu Dyes',
    logoPath: '/images/brochure/client-03.png',
  },
  {
    id: '04',
    name: 'SAKA Engineering Systems',
    sector: 'Engineering & Power',
    displayLabel: 'SAKA Engineering Systems',
    logoPath: '/images/brochure/client-04.png',
  },
  {
    id: '05',
    name: 'Gulshan Polyols Limited',
    sector: 'Chemical & Agro',
    displayLabel: 'Gulshan Polyols Limited',
    logoPath: '/images/brochure/client-05.png',
  },
  {
    id: '06',
    name: 'Norris Medicines Limited',
    sector: 'Pharma & Healthcare',
    displayLabel: 'Norris Medicines Limited',
    logoPath: '/images/brochure/client-06.png',
  },
  {
    id: '07',
    name: 'Chemiesynth Group',
    sector: 'Chemical & Agro',
    displayLabel: 'Chemiesynth Group',
    logoPath: '/images/brochure/client-07.png',
  },
  {
    id: '08',
    name: 'Process Industry Partner',
    sector: 'Dyes & Pigments',
    logoPath: '/images/brochure/client-08.png',
  },
  {
    id: '09',
    name: 'Anupam Rasayan India Ltd',
    sector: 'Chemical & Agro',
    displayLabel: 'Anupam Rasayan India Ltd',
    logoPath: '/images/brochure/client-09.png',
  },
  {
    id: '10',
    name: 'Shivnath Industries',
    sector: 'Dyes & Pigments',
    displayLabel: 'Shivnath Industries',
    logoPath: '/images/brochure/client-10.png',
  },
  {
    id: '11',
    name: 'MINOL',
    sector: 'Chemical & Agro',
    displayLabel: 'MINOL',
    logoPath: '/images/brochure/client-11.png',
  },
  {
    id: '12',
    name: 'INTAS Pharmaceuticals',
    sector: 'Pharma & Healthcare',
    displayLabel: 'INTAS Pharmaceuticals',
    logoPath: '/images/brochure/client-12.png',
  },
  {
    id: '13',
    name: 'CHEME',
    sector: 'Chemical & Agro',
    displayLabel: 'CHEME',
    logoPath: '/images/brochure/client-13.png',
  },
  {
    id: '14',
    name: 'DIPEN',
    sector: 'Engineering & Power',
    displayLabel: 'DIPEN',
    logoPath: '/images/brochure/client-14.png',
  },
  {
    id: '15',
    name: 'Specialty Chemical Partner',
    sector: 'Chemical & Agro',
    logoPath: '/images/brochure/client-15.png',
  },
  {
    id: '16',
    name: 'Engineering Utility Partner',
    sector: 'Engineering & Power',
    logoPath: '/images/brochure/client-16.png',
  },
  {
    id: '17',
    name: 'KCI',
    sector: 'Chemical & Agro',
    displayLabel: 'KCI',
    logoPath: '/images/brochure/client-17.png',
  },
  {
    id: '18',
    name: 'Dynemic Products Ltd.',
    sector: 'Dyes & Pigments',
    displayLabel: 'Dynemic Products Ltd.',
    logoPath: '/images/brochure/client-18.png',
  },
  {
    id: '19',
    name: 'Abhishek',
    sector: 'Engineering & Power',
    displayLabel: 'Abhishek',
    logoPath: '/images/brochure/client-19.png',
  },
  {
    id: '20',
    name: 'Power Mech',
    sector: 'Engineering & Power',
    displayLabel: 'Power Mech',
    logoPath: '/images/brochure/client-20.png',
  },
  {
    id: '21',
    name: 'PENEM Pharmachem Pvt. Ltd.',
    sector: 'Pharma & Healthcare',
    displayLabel: 'PENEM Pharmachem Pvt. Ltd.',
    logoPath: '/images/brochure/client-21.png',
  },
  {
    id: '22',
    name: 'ANSA',
    sector: 'Engineering & Power',
    displayLabel: 'ANSA',
    logoPath: '/images/brochure/client-22.png',
  },
  {
    id: '23',
    name: 'HIKAL',
    sector: 'Pharma & Healthcare',
    displayLabel: 'HIKAL',
    logoPath: '/images/brochure/client-23.png',
  },
  {
    id: '24',
    name: 'Jubilant Ingrevia',
    sector: 'Chemical & Agro',
    displayLabel: 'Jubilant Ingrevia',
    logoPath: '/images/brochure/client-24.png',
  },
  {
    id: '25',
    name: 'FINORCHEM',
    sector: 'Chemical & Agro',
    displayLabel: 'FINORCHEM',
    logoPath: '/images/brochure/client-25.png',
  },
  {
    id: '26',
    name: 'Penilo Pharma',
    sector: 'Pharma & Healthcare',
    displayLabel: 'Penilo Pharma',
    logoPath: '/images/brochure/client-26.png',
  },
  {
    id: '27',
    name: 'Clement Chemilink',
    sector: 'Chemical & Agro',
    displayLabel: 'Clement Chemilink',
    logoPath: '/images/brochure/client-27.png',
  },
  {
    id: '28',
    name: 'Bostik',
    sector: 'Chemical & Agro',
    displayLabel: 'Bostik',
    logoPath: '/images/brochure/client-28.png',
  },
];
