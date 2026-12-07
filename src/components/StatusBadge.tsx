import type { ParcelStatus } from '../data'

const statusTone: Record<ParcelStatus, string> = {
  Pending: 'tone-pending',
  'In Transit': 'tone-transit',
  'Out for Delivery': 'tone-out',
  Delivered: 'tone-delivered',
  Delayed: 'tone-delayed',
}

type StatusBadgeProps = {
  status: ParcelStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`badge ${statusTone[status]}`}>
      <span className="badge-dot" aria-hidden="true" />
      {status}
    </span>
  )
}
