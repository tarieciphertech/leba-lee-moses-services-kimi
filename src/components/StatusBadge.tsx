import type { RequestStatus } from '@/utils/constants'

const STYLES: Record<RequestStatus, string> = {
  New: 'bg-current/10 text-current-dark',
  Contacted: 'bg-amber/15 text-amber',
  Scheduled: 'bg-conserve/10 text-conserve-dark',
  Completed: 'bg-depth-900/8 text-depth-900/60',
}

export default function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide ${STYLES[status]}`}>
      {status}
    </span>
  )
}
