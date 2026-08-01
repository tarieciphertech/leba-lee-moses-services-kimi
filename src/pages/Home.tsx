import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Clock,
  BadgeCheck,
  Sparkles,
  ChevronRight,
  Droplets,
  Search,
  Wrench,
} from '@/components/icons'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import PipeDivider from '@/components/PipeDivider'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import { useSEO } from '@/hooks/useSEO'
import { SERVICES, COMPANY } from '@/utils/constants'

const HIGHLIGHTS = [
  { icon: Search, label: 'Underground Leak Detection', desc: 'Pinpoint accuracy, minimal digging' },
  { icon: Wrench, label: 'Full Plumbing Service', desc: 'Repairs, installs & maintenance' },
  { icon: Droplets, label: 'Water Tank Cleaning', desc: 'Sanitised, safe storage' },
]

const WHY_US = [
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured',
    desc: 'Fully qualified technicians working to recognised plumbing and safety standards.',
  },
  {
    icon: Clock,
    title: 'Fast Response',
    desc: 'Emergency callouts attended within hours, not days — across Francistown.',
  },
  {
    icon: BadgeCheck,
    title: 'Accurate Diagnostics',
    desc: 'Modern acoustic detection and camera inspection means fewer wrong guesses.',
  },
  {
    icon: Sparkles,
    title: 'Water-Wise Approach',
    desc: 'Every repair is done with water conservation in Botswana in mind.',
  },
]

export default function Home() {
  useSEO({
    title: 'Leba Lee Moses Services | Your Number One Doctor To Save Water',
    description:
      'Francistown\'s trusted water and plumbing company — underground leak detection, plumbing repairs, water tank cleaning, drainage clearing and water quality testing.',
  })

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-flow-gradient">
        <div className="absolute inset-0 opacity-[0.15]">
          <svg className="h-full w-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="800" height="600" fill="url(#grid)" />
          </svg>
        </div>

        {/* scan line motif referencing leak-detection scanning */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 md:block">
          <div className="h-full w-full bg-gradient-to-b from-transparent via-conserve-light/70 to-transparent animate-scan" />
        </div>

        <div className="container-page relative py-28 sm:py-36 lg:py-44">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-conserve-light backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-conserve-light" />
              Francistown, Botswana
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
            >
              Your Number One Doctor <span className="text-conserve-light">To Save Water</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
            >
              We diagnose and treat water loss at the source — professional underground leak detection,
              plumbing and water-saving solutions, built for homes and businesses across Francistown.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link to="/request-service" className="btn-primary bg-conserve shadow-conserve/30 hover:bg-conserve-dark hover:shadow-conserve/40">
                Request a Service
              </Link>
              <Link to="/contact" className="btn-ghost-light">
                Contact Us
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8 font-mono"
            >
              <div>
                <p className="text-2xl font-semibold text-white">10+</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/45">Years serving Francistown</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">24/7</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/45">Emergency response</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">8</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/45">Core water services</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <PipeDivider />

      {/* QUICK SERVICE HIGHLIGHTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we're known for"
            title="Quick service highlights"
            description="A snapshot of the work our clients call us for most — see the full list of services below."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="rounded-2xl bg-mist p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-current text-white">
                  <h.icon className="h-5 w-5" />
                </div>
                <p className="mt-5 font-display text-base font-semibold text-depth-900">{h.label}</p>
                <p className="mt-1.5 text-sm text-depth-900/55">{h.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <SectionHeading eyebrow="Full range" title="Our services" />
              <Link
                to="/services"
                className="hidden shrink-0 items-center gap-1 font-display text-sm font-semibold text-current sm:flex"
              >
                View all services <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.slice(0, 4).map((s, i) => (
                <ServiceCard key={s.key} service={s} index={i} />
              ))}
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Link to="/services" className="btn-secondary">
                View all services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-depth-950 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why choose us"
            title="Reliable, accurate, and built for Botswana's water reality"
            description="Water is scarce and valuable here. Every job we take on is treated with that seriousness — fast, accurate, and done right the first time."
            light
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-conserve/15 text-conserve-light">
                  <item.icon className="h-5 w-5" />
                </div>
                <p className="mt-5 font-display text-base font-semibold text-white">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/50">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />

      {/* CTA BAND */}
      <section className="bg-flow-gradient py-16">
        <div className="container-page flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">Got a water problem? Let's diagnose it.</h3>
            <p className="mt-2 text-white/60">{COMPANY.location} · {COMPANY.hours}</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link to="/request-service" className="btn-primary bg-conserve hover:bg-conserve-dark">
              Request a Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
