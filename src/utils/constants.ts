export const COMPANY = {
  name: 'Leba Lee Moses Services',
  tagline: 'Your Number One Doctor To Save Water',
  location: 'Francistown, Botswana',
  phone: '+267 71 234 567',
  phoneRaw: '26771234567',
  whatsapp: '26771234567',
  email: 'info@lebaleemoses.co.bw',
  address: 'Plot 4521, Blue Jacket Street, Francistown, Botswana',
  hours: 'Mon – Sat: 07:00 – 18:00 · 24/7 Emergency Callout',
}

export type ServiceKey =
  | 'leak-detection'
  | 'plumbing'
  | 'water-testing'
  | 'drainage'
  | 'tank-cleaning'
  | 'water-detection'
  | 'pressure-testing'
  | 'meter-reading'

export interface ServiceItem {
  key: ServiceKey
  name: string
  short: string
  description: string
}

export const SERVICES: ServiceItem[] = [
  {
    key: 'leak-detection',
    name: 'Underground Leakage Water Detection',
    short: 'Pinpoint hidden leaks',
    description:
      'Acoustic and pressure-based scanning to locate underground pipe leaks precisely — no unnecessary digging, faster repairs, less water wasted.',
  },
  {
    key: 'plumbing',
    name: 'All Plumbing Services',
    short: 'General plumbing & repairs',
    description:
      'Installations, repairs and maintenance for taps, geysers, pipework and fittings — residential, commercial and industrial properties.',
  },
  {
    key: 'water-testing',
    name: 'Water Quality Testing',
    short: 'Know what is in your water',
    description:
      'On-site and lab-backed testing for contamination, hardness and safety, with a clear report and recommendations you can act on.',
  },
  {
    key: 'drainage',
    name: 'Digital Drainage Blockage Attending',
    short: 'Camera-guided unblocking',
    description:
      'Digital camera inspection to diagnose blocked drains accurately, followed by fast, non-invasive clearing of the blockage.',
  },
  {
    key: 'tank-cleaning',
    name: 'Cleaning of Water Tanks',
    short: 'Sanitised storage',
    description:
      'Full drain-down, sediment removal, disinfection and rinse of household and commercial water tanks to keep stored water safe.',
  },
  {
    key: 'water-detection',
    name: 'Water Detection',
    short: 'Find water sources & seepage',
    description:
      'Detection of water presence, seepage and damp points in walls, floors and yards before they become costly structural problems.',
  },
  {
    key: 'pressure-testing',
    name: 'Pressure Testing',
    short: 'Verify system integrity',
    description:
      'Full pipeline and fitting pressure tests to confirm your system is sealed, safe, and compliant before handover or after repair.',
  },
  {
    key: 'meter-reading',
    name: 'Meter Reading',
    short: 'Accurate consumption tracking',
    description:
      'Scheduled or on-demand water meter readings and consumption analysis to help you catch unusual usage early.',
  },
]

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export const STATUS_OPTIONS = ['New', 'Contacted', 'Scheduled', 'Completed'] as const
export type RequestStatus = (typeof STATUS_OPTIONS)[number]
