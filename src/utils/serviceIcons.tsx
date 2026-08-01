import { Droplets, Wrench, FlaskConical, Waves, Gauge, ShieldCheck, Camera, Search } from '@/components/icons'
import type { ServiceKey } from './constants'

export const SERVICE_ICONS: Record<ServiceKey, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  'leak-detection': Search,
  plumbing: Wrench,
  'water-testing': FlaskConical,
  drainage: Camera,
  'tank-cleaning': Droplets,
  'water-detection': Waves,
  'pressure-testing': Gauge,
  'meter-reading': ShieldCheck,
}
