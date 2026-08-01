import { motion } from 'framer-motion'
import { Target, Eye, Droplets, ShieldCheck } from '@/components/icons'
import SectionHeading from '@/components/SectionHeading'
import PipeDivider from '@/components/PipeDivider'
import { useSEO } from '@/hooks/useSEO'
import { COMPANY } from '@/utils/constants'

export default function About() {
  useSEO({
    title: 'About Us | Leba Lee Moses Services',
    description:
      'Leba Lee Moses Services provides reliable water and plumbing solutions in Francistown, Botswana — leak detection, plumbing maintenance, water testing and water-saving solutions.',
  })

  return (
    <div>
      <section className="bg-flow-gradient py-24 sm:py-32">
        <div className="container-page">
          <span className="eyebrow text-conserve-light">About Leba Lee Moses Services</span>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">
            Built on one belief: every drop of water in Botswana matters.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
            {COMPANY.name} provides reliable water and plumbing solutions in Francistown, Botswana. We
            specialise in leak detection, plumbing maintenance, water testing, and water-saving solutions.
          </p>
        </div>
      </section>

      <PipeDivider />

      <section className="bg-white py-20 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">Our story</span>
            <h2 className="mt-3 text-3xl font-bold text-depth-900">
              A local team, trained for Francistown's specific water challenges
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-depth-900/65">
              <p>
                We started {COMPANY.name} to solve a problem seen across too many properties in
                Francistown: water quietly lost underground, in ageing pipework, or through poorly
                maintained tanks — costing families and businesses money every single month.
              </p>
              <p>
                Today our technicians combine acoustic leak-detection equipment, digital drainage cameras,
                and hands-on plumbing experience to diagnose problems accurately before any digging or
                repair work begins. That means less disruption to your property and a faster, more
                affordable fix.
              </p>
              <p>
                Whether it's a single household tap or a commercial site with multiple meters, we approach
                every job the same way: inspect carefully, explain clearly, and repair properly.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-depth-900/8 bg-mist p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-current text-white">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-depth-900">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-depth-900/60">
                To deliver accurate, honest, and fast water and plumbing solutions that protect our
                clients' property and reduce water wastage across Francistown.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="rounded-2xl border border-depth-900/8 bg-mist p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-conserve text-white">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-depth-900">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-depth-900/60">
                To be Botswana's most trusted name in water conservation and plumbing — recognised for
                reliability, technical skill, and genuine care for a scarce resource.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="rounded-2xl border border-depth-900/8 bg-mist p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-current text-white">
                <Droplets className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-depth-900">Saving Water</h3>
              <p className="mt-2 text-sm leading-relaxed text-depth-900/60">
                Every leak found and every tank properly maintained is water kept in the system, not lost
                to the ground — a commitment we take personally in a water-scarce country.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="rounded-2xl border border-depth-900/8 bg-mist p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-conserve text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-depth-900">Our Approach</h3>
              <p className="mt-2 text-sm leading-relaxed text-depth-900/60">
                Diagnose first, explain clearly, repair properly. No guesswork, no unnecessary digging —
                just professional service backed by the right equipment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
