import { motion } from 'framer-motion'
import { Star } from './icons'
import SectionHeading from './SectionHeading'

const TESTIMONIALS = [
  {
    name: 'Kabo M.',
    role: 'Homeowner, Aerodrome',
    quote:
      'They found a leak under our driveway in under an hour that another company could not locate in two visits. Professional and honest about the cost upfront.',
  },
  {
    name: 'Naledi S.',
    role: 'Facilities Manager, Francistown CBD',
    quote:
      'We use them for quarterly tank cleaning and pressure testing across three sites. Reports are clear and the team is always on time.',
  },
  {
    name: 'Thabo K.',
    role: 'Homeowner, Monarch',
    quote:
      'Fast response on a burst pipe emergency on a Sunday. Fair pricing and they explained exactly what caused the problem.',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Client feedback"
          title="Trusted by homes and businesses across Francistown"
          align="center"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="rounded-2xl border border-depth-900/8 bg-white p-7 shadow-sm"
            >
              <div className="flex gap-1 text-amber">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-depth-900/70">"{t.quote}"</blockquote>
              <figcaption className="mt-5 border-t border-depth-900/8 pt-4">
                <p className="font-display text-sm font-semibold text-depth-900">{t.name}</p>
                <p className="font-mono text-xs text-depth-900/45">{t.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
