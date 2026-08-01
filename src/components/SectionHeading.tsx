import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}
    >
      <span className={`eyebrow ${light ? 'text-conserve-light' : ''}`}>{eyebrow}</span>
      <h2 className={`mt-3 text-3xl font-bold leading-tight sm:text-4xl ${light ? 'text-white' : 'text-depth-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/60' : 'text-depth-900/60'}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
