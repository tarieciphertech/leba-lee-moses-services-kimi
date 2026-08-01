import { useState, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Upload, X } from '@/components/icons'
import PipeDivider from '@/components/PipeDivider'
import { useSEO } from '@/hooks/useSEO'
import { SERVICES, type ServiceKey } from '@/utils/constants'
import { submitServiceRequest } from '@/services/requestService'

const MAX_FILES = 6

interface FormState {
  fullName: string
  phone: string
  whatsapp: string
  email: string
  location: string
  preferredDate: string
  description: string
}

const EMPTY_FORM: FormState = {
  fullName: '',
  phone: '',
  whatsapp: '',
  email: '',
  location: '',
  preferredDate: '',
  description: '',
}

export default function ServiceRequest() {
  useSEO({
    title: 'Request a Service | Leba Lee Moses Services',
    description:
      'Book underground leak detection, plumbing, water testing, drainage clearing, tank cleaning or meter reading in Francistown, Botswana.',
  })

  const [params] = useSearchParams()
  const preselected = params.get('service') as ServiceKey | null

  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [selectedServices, setSelectedServices] = useState<ServiceKey[]>(preselected ? [preselected] : [])
  const [files, setFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | 'services', string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function toggleService(key: ServiceKey) {
    setSelectedServices((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
    setErrors((e) => ({ ...e, services: undefined }))
  }

  function onFilesSelected(list: FileList | null) {
    if (!list) return
    const next = [...files, ...Array.from(list)].slice(0, MAX_FILES)
    setFiles(next)
  }

  function removeFile(index: number) {
    setFiles((f) => f.filter((_, i) => i !== index))
  }

  function validate(): boolean {
    const next: typeof errors = {}
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.'
    if (!/^[0-9+ ]{7,}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.'
    if (!form.whatsapp.trim()) next.whatsapp = 'Please enter a WhatsApp number.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (!form.location.trim()) next.location = 'Please enter your location or address.'
    if (!form.preferredDate) next.preferredDate = 'Please choose a preferred date.'
    if (!form.description.trim()) next.description = 'Please describe the issue.'
    if (selectedServices.length === 0) next.services = 'Select at least one service.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      const record = await submitServiceRequest({
        ...form,
        services: selectedServices,
        attachments: files,
      })
      setSubmitted(record.id)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-mist py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="container-page max-w-lg text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-conserve/10 text-conserve">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-depth-900">Request received</h1>
          <p className="mt-3 text-depth-900/60">
            Thank you — your service request has been logged. Reference number:
          </p>
          <p className="mt-2 font-mono text-lg font-semibold text-current">{submitted}</p>
          <p className="mt-4 text-sm text-depth-900/50">
            Our team will contact you on the phone or WhatsApp number provided to confirm your
            appointment date.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className="btn-secondary">
              Back to Home
            </Link>
            <Link
              to="/request-service"
              onClick={() => {
                setForm(EMPTY_FORM)
                setSelectedServices([])
                setFiles([])
                setSubmitted(null)
              }}
              className="btn-primary"
            >
              Submit Another Request
            </Link>
          </div>
        </motion.div>
      </section>
    )
  }

  return (
    <div>
      <section className="bg-flow-gradient py-20 sm:py-24">
        <div className="container-page text-center">
          <span className="eyebrow text-conserve-light">Booking</span>
          <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">
            Request a service
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/65">
            Tell us what's going on and we'll get back to you to confirm a technician and appointment
            time.
          </p>
        </div>
      </section>

      <PipeDivider />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <form onSubmit={handleSubmit} noValidate className="space-y-10">
            {/* Services */}
            <fieldset>
              <legend className="font-display text-lg font-semibold text-depth-900">
                1. Select the service(s) you need
              </legend>
              <p className="mt-1 text-sm text-depth-900/50">You can select more than one.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {SERVICES.map((s) => {
                  const checked = selectedServices.includes(s.key)
                  return (
                    <label
                      key={s.key}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                        checked ? 'border-current bg-current/5' : 'border-depth-900/10 hover:border-depth-900/25'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(s.key)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-current"
                      />
                      <span>
                        <span className="block font-display text-sm font-semibold text-depth-900">{s.name}</span>
                        <span className="mt-0.5 block text-xs text-depth-900/50">{s.short}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
              {errors.services && <p className="mt-2 text-sm text-red-600">{errors.services}</p>}
            </fieldset>

            {/* Customer details */}
            <fieldset>
              <legend className="font-display text-lg font-semibold text-depth-900">2. Your details</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Full name" error={errors.fullName}>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    placeholder="e.g. Kabo Molefe"
                    className={inputClass(!!errors.fullName)}
                  />
                </Field>
                <Field label="Phone number" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="+267 71 234 567"
                    className={inputClass(!!errors.phone)}
                  />
                </Field>
                <Field label="WhatsApp number" error={errors.whatsapp}>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => update('whatsapp', e.target.value)}
                    placeholder="+267 71 234 567"
                    className={inputClass(!!errors.whatsapp)}
                  />
                </Field>
                <Field label="Email address" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass(!!errors.email)}
                  />
                </Field>
                <Field label="Location / address" error={errors.location} full>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => update('location', e.target.value)}
                    placeholder="Plot number, street, area — Francistown"
                    className={inputClass(!!errors.location)}
                  />
                </Field>
                <Field label="Preferred appointment date" error={errors.preferredDate}>
                  <input
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => update('preferredDate', e.target.value)}
                    className={inputClass(!!errors.preferredDate)}
                  />
                </Field>
              </div>
            </fieldset>

            {/* Description */}
            <fieldset>
              <legend className="font-display text-lg font-semibold text-depth-900">
                3. Describe the problem
              </legend>
              <div className="mt-5">
                <textarea
                  rows={5}
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="e.g. Water pooling near the boundary wall for the past two days, meter still running when all taps are off..."
                  className={inputClass(!!errors.description)}
                />
                {errors.description && <p className="mt-1.5 text-sm text-red-600">{errors.description}</p>}
              </div>
            </fieldset>

            {/* Uploads */}
            <fieldset>
              <legend className="font-display text-lg font-semibold text-depth-900">
                4. Upload photos or videos <span className="font-normal text-depth-900/40">(optional)</span>
              </legend>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-depth-900/20 bg-mist px-6 py-8 text-sm font-medium text-depth-900/60 transition-colors hover:border-current hover:text-current"
                >
                  <Upload className="h-5 w-5" />
                  Click to upload images or videos of the issue (max {MAX_FILES})
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  className="hidden"
                  onChange={(e) => onFilesSelected(e.target.files)}
                />
                {files.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {files.map((file, i) => (
                      <li
                        key={`${file.name}-${i}`}
                        className="flex items-center justify-between rounded-lg bg-mist px-4 py-2.5 text-sm text-depth-900/70"
                      >
                        <span className="truncate">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(i)}
                          aria-label={`Remove ${file.name}`}
                          className="ml-3 shrink-0 text-depth-900/40 hover:text-red-500"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </fieldset>

            <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
              {submitting ? 'Submitting…' : 'Submit Service Request'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

function Field({
  label,
  error,
  full,
  children,
}: {
  label: string
  error?: string
  full?: boolean
  children: React.ReactNode
}) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1.5 block font-display text-sm font-medium text-depth-900">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-red-600">{error}</span>}
    </label>
  )
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-depth-900 placeholder:text-depth-900/30 focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20 ${
    hasError ? 'border-red-400' : 'border-depth-900/15'
  }`
}
