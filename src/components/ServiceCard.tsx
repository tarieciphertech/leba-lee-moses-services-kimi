import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from './icons'
import { SERVICE_ICONS } from '@/utils/serviceIcons'
import type { ServiceItem } from '@/utils/constants'

export default function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = SERVICE_ICONS[service.key]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08, ease: 'easeOut' }}
      className="group relative flex flex-col rounded-2xl border border-depth-900/8 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-current/30 hover:shadow-xl hover:shadow-current/10"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-current/10 text-current transition-colors group-hover:bg-conserve group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-depth-900">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-depth-900/60">{service.description}</p>
      <Link
        to={`/request-service?service=${service.key}`}
        className="mt-5 inline-flex items-center gap-1 font-display text-sm font-semibold text-current transition-colors group-hover:text-conserve-dark"
      >
        Request This Service
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  )
}
