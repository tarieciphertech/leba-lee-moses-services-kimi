import { useEffect, useMemo, useState } from 'react'
import { Search, ListFilter } from '@/components/icons'
import AdminLayout from '@/layouts/AdminLayout'
import StatusBadge from '@/components/StatusBadge'
import { useSEO } from '@/hooks/useSEO'
import { fetchServiceRequests, updateRequestStatus, type ServiceRequestRecord } from '@/services/requestService'
import { STATUS_OPTIONS, SERVICES, type RequestStatus } from '@/utils/constants'

function serviceName(key: string) {
  return SERVICES.find((s) => s.key === key)?.name ?? key
}

export default function AdminDashboard() {
  useSEO({ title: 'Dashboard | Admin | Leba Lee Moses Services', description: 'Manage incoming service requests.' })

  const [records, setRecords] = useState<ServiceRequestRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'All'>('All')
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetchServiceRequests().then((data) => {
      setRecords(data)
      setLoading(false)
    })
  }, [])

  const filtered = useMemo(() => {
    return records.filter((r) => {
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter
      const matchesQuery =
        !query ||
        r.fullName.toLowerCase().includes(query.toLowerCase()) ||
        r.location.toLowerCase().includes(query.toLowerCase()) ||
        r.id.toLowerCase().includes(query.toLowerCase())
      return matchesStatus && matchesQuery
    })
  }, [records, statusFilter, query])

  const counts = useMemo(() => {
    const base: Record<string, number> = { All: records.length }
    STATUS_OPTIONS.forEach((s) => (base[s] = records.filter((r) => r.status === s).length))
    return base
  }, [records])

  async function handleStatusChange(id: string, status: RequestStatus) {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
    await updateRequestStatus(id, status)
  }

  return (
    <AdminLayout>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-depth-900 sm:text-3xl">Service Requests</h1>
          <p className="mt-1 text-sm text-depth-900/50">Overview of incoming customer requests and their status.</p>
        </div>
      </div>

      {/* Overview cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {(['All', ...STATUS_OPTIONS] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`rounded-2xl border p-5 text-left transition-colors ${
              statusFilter === s ? 'border-current bg-current/5' : 'border-depth-900/8 bg-white hover:border-depth-900/20'
            }`}
          >
            <p className="font-mono text-2xl font-semibold text-depth-900">{counts[s] ?? 0}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-depth-900/45">{s}</p>
          </button>
        ))}
      </div>

      {/* Search + filter */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-depth-900/30" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, location, or reference…"
            className="w-full rounded-xl border border-depth-900/15 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
          />
        </div>
        <div className="relative">
          <ListFilter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-depth-900/30" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as RequestStatus | 'All')}
            className="appearance-none rounded-xl border border-depth-900/15 bg-white py-2.5 pl-10 pr-8 text-sm focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
          >
            <option value="All">All statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table (desktop) */}
      {loading ? (
        <div className="rounded-2xl border border-depth-900/8 bg-white p-10 text-center text-sm text-depth-900/40">
          Loading requests…
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-depth-900/8 bg-white p-10 text-center text-sm text-depth-900/40">
          No requests yet. New submissions from the website will appear here.
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-2xl border border-depth-900/8 bg-white lg:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-depth-900/8 bg-mist/60">
                <tr>
                  <th className="px-5 py-3.5 font-display font-semibold text-depth-900/70">Reference</th>
                  <th className="px-5 py-3.5 font-display font-semibold text-depth-900/70">Customer</th>
                  <th className="px-5 py-3.5 font-display font-semibold text-depth-900/70">Services</th>
                  <th className="px-5 py-3.5 font-display font-semibold text-depth-900/70">Appointment</th>
                  <th className="px-5 py-3.5 font-display font-semibold text-depth-900/70">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-depth-900/6">
                {filtered.map((r) => (
                  <tr key={r.id} className="align-top">
                    <td className="px-5 py-4 font-mono text-xs text-depth-900/50">{r.id}</td>
                    <td className="px-5 py-4">
                      <p className="font-display font-semibold text-depth-900">{r.fullName}</p>
                      <p className="mt-0.5 text-xs text-depth-900/45">{r.phone} · {r.email}</p>
                      <p className="mt-0.5 text-xs text-depth-900/45">{r.location}</p>
                    </td>
                    <td className="max-w-[220px] px-5 py-4 text-xs text-depth-900/60">
                      {r.services.map((s) => serviceName(s)).join(', ')}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-depth-900/60">{r.preferredDate || '—'}</td>
                    <td className="px-5 py-4">
                      <StatusSelector status={r.status} onChange={(s) => handleStatusChange(r.id, s)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards (mobile / tablet) */}
          <div className="grid gap-4 lg:hidden">
            {filtered.map((r) => (
              <div key={r.id} className="rounded-2xl border border-depth-900/8 bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display font-semibold text-depth-900">{r.fullName}</p>
                    <p className="mt-0.5 font-mono text-xs text-depth-900/40">{r.id}</p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
                <div className="mt-3 space-y-1 text-xs text-depth-900/55">
                  <p>{r.phone} · {r.email}</p>
                  <p>{r.location}</p>
                  <p className="font-mono">Appointment: {r.preferredDate || '—'}</p>
                  <p>Services: {r.services.map((s) => serviceName(s)).join(', ')}</p>
                </div>
                <div className="mt-4">
                  <StatusSelector status={r.status} onChange={(s) => handleStatusChange(r.id, s)} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </AdminLayout>
  )
}

function StatusSelector({ status, onChange }: { status: RequestStatus; onChange: (s: RequestStatus) => void }) {
  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as RequestStatus)}
      className="rounded-lg border border-depth-900/15 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-depth-900 focus:border-current focus:outline-none focus:ring-2 focus:ring-current/20"
    >
      {STATUS_OPTIONS.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  )
}
