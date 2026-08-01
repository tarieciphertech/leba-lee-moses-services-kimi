import { Link } from 'react-router-dom'
import ServiceCard from '@/components/ServiceCard'
import PipeDivider from '@/components/PipeDivider'
import { useSEO } from '@/hooks/useSEO'
import { SERVICES } from '@/utils/constants'

export default function Services() {
  useSEO({
    title: 'Our Services | Leba Lee Moses Services',
    description:
      'Underground leak detection, plumbing, water quality testing, drainage clearing, water tank cleaning, pressure testing and meter reading — Francistown, Botswana.',
  })

  return (
    <div>
      <section className="bg-flow-gradient py-24 sm:py-28">
        <div className="container-page text-center">
          <span className="eyebrow text-conserve-light">Everything we do</span>
          <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">
            Full-spectrum water & plumbing services
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/65">
            From tracing a hidden leak to keeping your storage tanks sanitised, here is everything we
            handle — pick one or several when you're ready to request.
          </p>
        </div>
      </section>

      <PipeDivider />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.key} service={s} index={i} />
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-depth-950 px-8 py-12 text-center sm:px-16">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Not sure which service you need?</h2>
            <p className="mx-auto mt-3 max-w-lg text-white/55">
              Describe the problem on the request form and select as many services as apply — we'll
              confirm the right approach when we call to schedule.
            </p>
            <Link to="/request-service" className="btn-primary mt-7 bg-conserve hover:bg-conserve-dark">
              Request a Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
