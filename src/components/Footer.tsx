import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock } from './icons'
import { WhatsAppIcon } from './icons'
import Logo from './Logo'
import { COMPANY, NAV_LINKS, SERVICES } from '@/utils/constants'

export default function Footer() {
  return (
    <footer className="bg-depth-950 text-white/70">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
            {COMPANY.tagline}. Professional water detection and plumbing solutions for Francistown and surrounding areas.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-conserve-light transition-colors hover:border-conserve hover:bg-conserve/10"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              aria-label="Call us"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-current-light transition-colors hover:border-current hover:bg-current/10"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">Navigate</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/request-service" className="transition-colors hover:text-white">
                Request a Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">Services</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.key} className="truncate">
                {s.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-conserve-light" />
              <span>{COMPANY.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-conserve-light" />
              <a href={`tel:${COMPANY.phoneRaw}`}>{COMPANY.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-conserve-light" />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-conserve-light" />
              <span>{COMPANY.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="font-mono">{COMPANY.location}</p>
          <Link to="/admin/login" className="transition-colors hover:text-white/70">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
