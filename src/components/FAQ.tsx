import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from './icons'
import SectionHeading from './SectionHeading'

const FAQS = [
  {
    q: 'How quickly can you attend to a suspected leak?',
    a: 'For emergency callouts within Francistown we aim to be on-site within 2–4 hours. Standard leak detection appointments are typically scheduled within 24–48 hours of your request.',
  },
  {
    q: 'How does underground leak detection work?',
    a: 'We use acoustic listening equipment and pressure testing to trace the sound and pressure drop of escaping water along the pipe route, so we can mark an accurate dig point instead of guessing.',
  },
  {
    q: 'Do you provide a written report after water quality testing?',
    a: 'Yes. Every water quality test comes with a written report covering the parameters tested, results, and clear recommendations for treatment if needed.',
  },
  {
    q: 'Can I request more than one service at a time?',
    a: 'Yes — the service request form lets you select multiple services in a single submission, for example leak detection together with tank cleaning.',
  },
  {
    q: 'Do you service properties outside Francistown?',
    a: 'We primarily serve Francistown and surrounding areas. Contact us with your location and we will confirm whether a callout is possible.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Common questions"
          title="Frequently asked questions"
          description="Can't find what you're looking for? Reach out on WhatsApp or call us directly — we're happy to talk through your specific situation."
        />
        <div className="divide-y divide-depth-900/8 border-t border-depth-900/8">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-depth-900">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-current transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-depth-900/60">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
