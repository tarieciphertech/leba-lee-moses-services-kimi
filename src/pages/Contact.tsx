import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, CheckCircle2, WhatsAppIcon } from '@/components/icons'
import PipeDivider from '@/components/PipeDivider'
import { useSEO } from '@/hooks/useSEO'
import { COMPANY } from '@/utils/constants'

export default function Contact() {
  useSEO({
    title: 'Contact Us | Leba Lee Moses Services',
    description:
      'Get in touch with Leba Lee Moses Services in Francistown, Botswana — call, WhatsApp, email, or send us a message.',
  })

  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div>
      <section className="bg-flow-gradient py-20 sm:py-24">
        <div className="container-page text-center">
          <span className="eyebrow text-conserve-light">Get in touch</span>
          <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">Contact us</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/65">
            Have a question before booking, or need to speak to someone directly? Reach us any of the
            ways below.
          </p>
        </div>
      </section>

      <PipeDivider />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <ContactCard icon={MapPin} label="Location" value={COMPANY.address} />
            <ContactCard icon={Phone} label="Phone" value={COMPANY.phone} href={`tel:${COMPANY.phoneRaw}`} />
            <ContactCard
              icon={WhatsAppIcon}
              label="WhatsApp"
              value="Chat with us instantly"
              href={`https://wa.me/${COMPANY.whatsapp}`}
              accent="conserve"
            />
            <ContactCard icon={Mail} label="Email" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
            <ContactCard icon={Clock} label="Working Hours" value={COMPANY.hours} />

            <div className="overflow-hidden rounded-2xl border border-depth-900/8">
              <div className="flex h-56 items-center justify-center bg-mist">
                <div className="text-center">
                  <MapPin className="mx-auto h-8 w-8 text-current/40" />
                  <p className="mt-2 font-mono text-xs uppercase tracking-wide text-depth-900/35">
                    Google Maps placeholder — Francistown, Botswana
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-depth-900/8 bg-mist p-7 sm:p-9">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-conserve/10 text-conserve">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-depth-900">Message sent</h3>
                <p className="mt-2 max-w-xs text-sm text-depth-900/55">
                  Thanks, {form.name.split(' ')[0] || 'there'} — we'll reply to your message shortly.
                </p>
                <button onClick={() => setSent(false)} className="btn-secondary mt-6">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-display text-xl font-semibold text-depth-900">Send us a message</h2>
                <label className="block">
                  <span className="mb-1.5 block font-display text-sm font-medium text-depth-900">Full name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full rounded-xl border border-depth-900/15 bg-white px-4 py-2.5 text-sm focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-display text-sm font-medium text-depth-900">Email address</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full rounded-xl border border-depth-900/15 bg-white px-4 py-2.5 text-sm focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-display text-sm font-medium text-depth-900">Message</span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full rounded-xl border border-depth-900/15 bg-white px-4 py-2.5 text-sm focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
                    placeholder="How can we help?"
                  />
                </label>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  accent = 'current',
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  label: string
  value: string
  href?: string
  accent?: 'current' | 'conserve'
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl border border-depth-900/8 p-5 transition-colors hover:border-current/30">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          accent === 'conserve' ? 'bg-conserve/10 text-conserve' : 'bg-current/10 text-current'
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-wide text-depth-900/40">{label}</p>
        <p className="mt-0.5 font-display text-sm font-semibold text-depth-900">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    content
  )
}
