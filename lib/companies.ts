export type SectorKey =
  | 'all'
  | 'connectivity'
  | 'consumer-agro'
  | 'engineering-interiors'
  | 'institutional'
  | 'healthcare'

export type Company = {
  id: string
  index: string
  name: string
  shortDescription: string
  sector: string
  sectorKey: Exclude<SectorKey, 'all'>
  overview: string
  detailedSummary: string
  capabilities: string[]
  highlights: { label: string; value: string }[]
  certifications?: string[]
  logo: string
  monogram: string
  website?: string
  inquiryDepartment: string
}

export const sectorFilters: { key: SectorKey; label: string }[] = [
  { key: 'all', label: 'All Businesses' },
  { key: 'connectivity', label: 'Connectivity' },
  { key: 'consumer-agro', label: 'Consumer & Agro' },
  { key: 'engineering-interiors', label: 'Engineering & Interiors' },
  { key: 'institutional', label: 'Institutional' },
  { key: 'healthcare', label: 'Healthcare' },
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
    inquiryDepartment: 'Connectivity & Telecom',
    certifications: ['ISO 9001:2015 Certified'],
    overview:
      'Delivering high-speed fiber broadband connectivity built for reliability across residential communities and commercial workspaces.',
    detailedSummary:
      'As a nationwide ISP operating under Circle Enterprise, Circle Network delivers dependable optical fiber connectivity for both households and enterprise clients—backed by structured service standards and round-the-clock network operations.',
    capabilities: [
      'Fiber-to-the-home & enterprise broadband',
      'Dedicated business connectivity & SLA links',
      'Managed network reliability & 24/7 technical support',
    ],
    highlights: [
      { label: 'Service Scope', value: 'Nationwide ISP' },
      { label: 'Quality Standard', value: 'ISO 9001:2015' },
      { label: 'Primary Focus', value: 'Fiber Broadband' },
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
    inquiryDepartment: 'Connectivity & Telecom',
    overview:
      'Operating international internet gateway infrastructure that links Bangladesh’s digital ecosystem to global bandwidth and upstream transit.',
    detailedSummary:
      'Windstream Communications Ltd. serves at the core of Bangladesh’s international connectivity layer, providing carrier-grade gateway operations, redundant upstream routing, and high-capacity bandwidth for ISPs and enterprise networks.',
    capabilities: [
      'International internet gateway (IIG) operations',
      'Carrier-grade bandwidth provisioning',
      'Resilient upstream routing & global transit',
    ],
    highlights: [
      { label: 'Infrastructure', value: 'IIG Carrier Layer' },
      { label: 'Clientele', value: 'ISPs & Enterprises' },
      { label: 'Primary Focus', value: 'Global Transit' },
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
    inquiryDepartment: 'Connectivity & Telecom',
    overview:
      'Providing dependable broadband access and modern network infrastructure designed to keep homes and commercial operations seamlessly connected.',
    detailedSummary:
      'Marix Network expands the group’s digital connectivity reach with high-availability data links, responsive field engineering, and modern network solutions tailored for growing commercial hubs and residential neighborhoods.',
    capabilities: [
      'High-speed broadband & data connectivity',
      'Enterprise network provisioning & routing',
      'Managed uptime & proactive technical support',
    ],
    highlights: [
      { label: 'Service Scope', value: 'Broadband & Data' },
      { label: 'Clientele', value: 'Home & Commercial' },
      { label: 'Primary Focus', value: 'Network Reliability' },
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
    inquiryDepartment: 'Trade, Consumer & Agro',
    overview:
      'Connecting trusted food and beverage lines with retail and wholesale channels through structured inventory management and market reach.',
    detailedSummary:
      'Circle Food & Beverage manages end-to-end commercial distribution for everyday food and beverage products—bridging manufacturers and importers with wholesale trade partners and neighborhood retailers across Bangladesh.',
    capabilities: [
      'Food & beverage channel distribution',
      'Wholesale & retail inventory fulfillment',
      'Consistent regional supply chain coverage',
    ],
    highlights: [
      { label: 'Channel Focus', value: 'Wholesale & Retail' },
      { label: 'Operations', value: 'F&B Logistics' },
      { label: 'Market', value: 'Bangladesh' },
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
    inquiryDepartment: 'Trade, Consumer & Agro',
    overview:
      'Dedicated fast-moving consumer goods distribution operations focused on everyday shelf availability and dependable trade partnerships.',
    detailedSummary:
      'Parle Bangladesh oversees structured FMCG distribution and trade execution, ensuring rapid replenishment, disciplined stock handling, and reliable availability across high-demand consumer retail points.',
    capabilities: [
      'High-velocity FMCG distribution',
      'Trade partner & retail network support',
      'Market-ready logistics & merchandising execution',
    ],
    highlights: [
      { label: 'Category', value: 'FMCG Distribution' },
      { label: 'Strength', value: 'Shelf Availability' },
      { label: 'Market', value: 'Nationwide Trade' },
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
    inquiryDepartment: 'Trade, Consumer & Agro',
    overview:
      'Operating modern agricultural and livestock initiatives focused on sustainable farm management, quality produce, and domestic food supply.',
    detailedSummary:
      'Alom Agro represents Circle Enterprise’s commitment to Bangladesh’s foundational agricultural economy—combining responsible livestock care, structured farm management, and quality-focused agro production.',
    capabilities: [
      'Livestock farming & disciplined herd management',
      'Agricultural production & domestic agro-supply',
      'Quality-focused, sustainable farm operations',
    ],
    highlights: [
      { label: 'Sector', value: 'Agro & Livestock' },
      { label: 'Focus', value: 'Sustainable Farming' },
      { label: 'Market', value: 'Domestic Supply' },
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
    inquiryDepartment: 'Engineering & Interiors',
    overview:
      'Designing and executing refined residential and corporate interior environments that balance architectural proportion, material craft, and daily function.',
    detailedSummary:
      'Universe Interiors Ltd. delivers turnkey interior architecture and build-out solutions—from executive corporate headquarters and commercial offices to bespoke private residences executed with material precision.',
    capabilities: [
      'Corporate office & commercial turnkey fit-outs',
      'Bespoke residential interior architecture',
      'End-to-end space planning, carpentry & finishing',
    ],
    highlights: [
      { label: 'Delivery', value: 'Turnkey Fit-Out' },
      { label: 'Spaces', value: 'Corporate & Home' },
      { label: 'Craft', value: 'Material Precision' },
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
    inquiryDepartment: 'Engineering & Interiors',
    overview:
      'Providing technical engineering solutions and factory services that support industrial uptime, operational safety, and manufacturing performance.',
    detailedSummary:
      'Infinity Engineering partners with manufacturing plants and industrial facilities across Bangladesh, delivering technical engineering services, infrastructure maintenance, and operational support designed for continuous uptime.',
    capabilities: [
      'Industrial engineering & technical solutions',
      'Factory maintenance & operational services',
      'Plant infrastructure & safety systems support',
    ],
    highlights: [
      { label: 'Sector', value: 'Industrial & Factory' },
      { label: 'Priority', value: 'Uptime & Safety' },
      { label: 'Clientele', value: 'Manufacturing Plants' },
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
    inquiryDepartment: 'Institutional & Contracting',
    overview:
      'Executing government contracting mandates and institutional supply programs with disciplined procurement, compliance, and timely delivery.',
    detailedSummary:
      'M/S. Farid Enterprise specializes in public-sector contracting and institutional procurement across Bangladesh, maintaining strict regulatory compliance, transparent sourcing, and on-schedule project execution.',
    capabilities: [
      'Public-sector & government contracting',
      'Institutional procurement & supply programs',
      'Compliant, on-schedule project fulfillment',
    ],
    highlights: [
      { label: 'Mandate', value: 'Public & Institutional' },
      { label: 'Standard', value: 'Full Compliance' },
      { label: 'Execution', value: 'Timely Delivery' },
    ],
  },
  {
    id: 'authentic-pharma',
    index: '10',
    name: 'Authentic Pharma',
    shortDescription: 'Modern retail pharmacy and wellness essentials',
    sector: 'Healthcare & Pharmacy',
    sectorKey: 'healthcare',
    logo: '/images/companies/Authentic%20Pharma.webp',
    monogram: 'AP',
    inquiryDepartment: 'Healthcare & Pharmacy',
    overview:
      'A modern full-format retail pharmacy offering verified prescription medicines, over-the-counter healthcare, personal wellness, and everyday care essentials under one roof.',
    detailedSummary:
      'Authentic Pharma brings a structured, customer-first retail pharmacy experience to everyday healthcare—combining genuine prescription dispensing, temperature-controlled storage, and a curated selection of wellness, mother-and-baby, and personal care products in a clean, organized shopping environment.',
    capabilities: [
      'Verified prescription & over-the-counter medicines',
      'Curated wellness, nutrition, and personal care aisles',
      'Temperature-controlled storage & authentic sourcing',
    ],
    highlights: [
      { label: 'Format', value: 'Modern Retail Pharmacy' },
      { label: 'Assurance', value: 'Verified Authentic Sourcing' },
      { label: 'Range', value: 'Medicines & Wellness' },
    ],
  },
]

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.id === slug)
}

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
      'International import and export alongside food, beverage, FMCG distribution, and agribusiness operations serving everyday demand.',
  },
  {
    index: '03',
    title: 'Built & Institutional Environments',
    description:
      'Turnkey home and office interiors alongside dependable government contracting and institutional supply.',
  },
]

export const groupFootprint = [
  {
    value: '10',
    label: 'Operating Companies',
    detail: 'Specialist businesses across core real-economy sectors',
  },
  {
    value: '06',
    label: 'Core Sectors',
    detail: 'Connectivity, trade, consumer & agro, engineering, institutional, healthcare',
  },
  {
    value: 'ISO',
    label: '9001:2015 Standards',
    detail: 'Quality-certified broadband & disciplined operational governance',
  },
  {
    value: 'Dhaka',
    label: 'Nationwide Reach',
    detail: 'Headquartered in Dhaka with operations serving Bangladesh',
  },
]

export const groupMilestones = [
  {
    phase: 'Phase 01',
    title: 'Foundation in Trade & Supply',
    description:
      'Established core import, export, and institutional supply capabilities rooted in disciplined procurement and trusted commercial partnerships.',
  },
  {
    phase: 'Phase 02',
    title: 'Connectivity & Digital Infrastructure',
    description:
      'Expanded into nationwide fiber broadband and international internet gateway operations powering homes, enterprises, and upstream transit.',
  },
  {
    phase: 'Phase 03',
    title: 'Consumer Goods & Agribusiness',
    description:
      'Built dedicated food, beverage, FMCG distribution, and agro-livestock operations serving everyday household demand across Bangladesh.',
  },
  {
    phase: 'Phase 04',
    title: 'Engineering & Built Environments',
    description:
      'Extended into industrial factory services and turnkey home and corporate interiors—completing a resilient, multi-sector business group.',
  },
]

export const operatingPrinciples = [
  {
    label: 'Stewardship',
    title: 'Group-Level Discipline',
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
