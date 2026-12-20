export type SectorKey =
  | 'all'
  | 'connectivity'
  | 'consumer-agro'
  | 'engineering-interiors'
  | 'institutional'

export type Company = {
  id: string
  index: string
  name: string
  shortDescription: string
  sector: string
  sectorKey: Exclude<SectorKey, 'all'>
  overview: string
  capabilities: string[]
  logo: string
  monogram: string
  website?: string
}

export const sectorFilters: { key: SectorKey; label: string }[] = [
  { key: 'all', label: 'All Businesses' },
  { key: 'connectivity', label: 'Connectivity' },
  { key: 'consumer-agro', label: 'Consumer & Agro' },
  { key: 'engineering-interiors', label: 'Engineering & Interiors' },
  { key: 'institutional', label: 'Institutional' },
]

export const companies: Company[] = [
  {
    id: 'circle-network',
    index: '01',
    name: 'Circle Network',
    shortDescription: 'Fiber broadband',
    sector: 'Connectivity',
    sectorKey: 'connectivity',
    logo: '/images/companies/Circle%20Network.webp',
    monogram: 'CN',
    website: 'https://circlenetworkbd.net',
    overview:
      'Delivering high-speed fiber broadband connectivity built for reliability across residential communities and commercial workspaces.',
    capabilities: [
      'Fiber-to-the-home & enterprise broadband',
      'Dedicated business connectivity',
      'Managed network reliability & support',
    ],
  },
  {
    id: 'windstream-communications',
    index: '02',
    name: 'Windstream Communications Ltd.',
    shortDescription: 'International internet gateway',
    sector: 'Connectivity',
    sectorKey: 'connectivity',
    logo: '/images/companies/Windstream%20Communications%20Limited.webp',
    monogram: 'WC',
    website: 'https://www.windstreamcommunication.net',
    overview:
      'Operating international internet gateway infrastructure that links Bangladesh’s digital ecosystem to global bandwidth and upstream transit.',
    capabilities: [
      'International internet gateway (IIG) operations',
      'Carrier-grade bandwidth provisioning',
      'Resilient upstream routing & transit',
    ],
  },
  {
    id: 'marix-network',
    index: '03',
    name: 'Marix Network',
    shortDescription: 'Network & connectivity services',
    sector: 'Connectivity',
    sectorKey: 'connectivity',
    logo: '/images/companies/marix.webp',
    monogram: 'MN',
    website: 'https://www.marixnetwork.com/',
    overview:
      'Providing dependable broadband access and modern network infrastructure designed to keep homes and commercial operations seamlessly connected.',
    capabilities: [
      'High-speed broadband & data connectivity',
      'Enterprise network provisioning',
      'Managed uptime & technical support',
    ],
  },
  {
    id: 'circle-food-beverage',
    index: '04',
    name: 'Circle Food & Beverage',
    shortDescription: 'Food and beverage distribution',
    sector: 'Consumer & FMCG',
    sectorKey: 'consumer-agro',
    logo: '/images/companies/Circle%20Food%20%26%20Beverage.webp',
    monogram: 'CF',
    overview:
      'Connecting trusted food and beverage lines with retail and wholesale channels through structured inventory management and market reach.',
    capabilities: [
      'Food & beverage channel distribution',
      'Wholesale & retail fulfillment',
      'Consistent regional supply coverage',
    ],
  },
  {
    id: 'parle-bangladesh',
    index: '05',
    name: 'Parle Bangladesh',
    shortDescription: 'FMCG distribution',
    sector: 'Consumer & FMCG',
    sectorKey: 'consumer-agro',
    logo: '/images/companies/Parle%20Bangladesh.webp',
    monogram: 'PB',
    website: 'https://parlebangladesh.com/',
    overview:
      'Dedicated fast-moving consumer goods distribution operations focused on everyday shelf availability and dependable trade partnerships.',
    capabilities: [
      'High-velocity FMCG distribution',
      'Trade partner & retail network support',
      'Market-ready logistics execution',
    ],
  },
  {
    id: 'alom-agro',
    index: '06',
    name: 'Alom Agro',
    shortDescription: 'Agribusiness and livestock farming',
    sector: 'Agro & Livestock',
    sectorKey: 'consumer-agro',
    logo: '/images/companies/Alom%20Agro.webp',
    monogram: 'AA',
    overview:
      'Operating modern agricultural and livestock initiatives focused on sustainable farm management, quality produce, and domestic food supply.',
    capabilities: [
      'Livestock farming & herd management',
      'Agricultural production & agro-supply',
      'Quality-focused farm operations',
    ],
  },
  {
    id: 'universe-interiors',
    index: '07',
    name: 'Universe Interiors Ltd.',
    shortDescription: 'Home and office interiors',
    sector: 'Interiors & Design',
    sectorKey: 'engineering-interiors',
    logo: '/images/companies/Universe%20Interiors%20Ltd.webp',
    monogram: 'UI',
    website: 'https://universeinteriors.com/',
    overview:
      'Designing and executing refined residential and corporate interior environments that balance architectural proportion, material craft, and daily function.',
    capabilities: [
      'Corporate office & commercial fit-outs',
      'Bespoke residential interior execution',
      'End-to-end space planning & finishing',
    ],
  },
  {
    id: 'infinity-engineering',
    index: '08',
    name: 'Infinity Engineering',
    shortDescription: 'Industrial engineering and factory services',
    sector: 'Engineering & Industry',
    sectorKey: 'engineering-interiors',
    logo: '/images/companies/Infinity%20Engineering.webp',
    monogram: 'IE',
    website: 'https://infinityengineeringbd.com/',
    overview:
      'Providing technical engineering solutions and factory services that support industrial uptime, operational safety, and manufacturing performance.',
    capabilities: [
      'Industrial engineering solutions',
      'Factory technical & maintenance services',
      'Operational infrastructure support',
    ],
  },
  {
    id: 'farid-enterprise',
    index: '09',
    name: 'M/S. Farid Enterprise',
    shortDescription: 'Government contracting and institutional supply',
    sector: 'Institutional Supply',
    sectorKey: 'institutional',
    logo: '/images/companies/MS%20Farid%20Enterprise.webp',
    monogram: 'FE',
    overview:
      'Executing government contracting mandates and institutional supply programs with disciplined procurement, compliance, and timely delivery.',
    capabilities: [
      'Public-sector & government contracting',
      'Institutional procurement & supply',
      'Compliant project fulfillment',
    ],
  },
]

export const groupPillars = [
  {
    index: '01',
    title: 'Digital & Industrial Backbone',
    description:
      'From international internet gateways and fiber broadband networks to industrial engineering services that keep commerce moving.',
  },
  {
    index: '02',
    title: 'Trade, Consumer & Agro',
    description:
      'Parent-led import and export alongside food, beverage, FMCG distribution, and agribusiness operations serving everyday demand.',
  },
  {
    index: '03',
    title: 'Built & Institutional Environments',
    description:
      'Turnkey home and office interiors alongside dependable government contracting and institutional supply.',
  },
]

export const operatingPrinciples = [
  {
    label: 'Stewardship',
    title: 'Parent-Level Discipline',
    description:
      'Shared governance and long-term capital perspective supporting each operating business.',
  },
  {
    label: 'Specialization',
    title: 'Focused Operating Units',
    description:
      'Each company is structured around deep domain execution rather than diluted generalism.',
  },
  {
    label: 'Reliability',
    title: 'Everyday Essentials',
    description:
      'Concentrated in sectors that homes, enterprises, factories, and institutions depend on daily.',
  },
  {
    label: 'Presence',
    title: 'Rooted in Dhaka',
    description:
      'Headquartered in Bangladesh with local market fluency and cross-border trade connectivity.',
  },
]
