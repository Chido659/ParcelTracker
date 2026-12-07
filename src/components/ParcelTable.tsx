import type { Parcel } from '../data'
import { StatusBadge } from './StatusBadge'

type ParcelTableProps = {
  parcels: Parcel[]
  formatDate: (iso: string) => string
}

export function ParcelTable({ parcels, formatDate }: ParcelTableProps) {
  return (
    <div className="table-wrap">
      <table className="parcel-table">
        <thead>
          <tr>
            <th>Tracking number</th>
            <th>Recipient</th>
            <th>Destination</th>
            <th>Status</th>
            <th>Est. delivery</th>
            <th>Last update</th>
          </tr>
        </thead>
        <tbody>
          {parcels.map((p) => (
            <tr key={p.id}>
              <td className="cell-tracking" data-label="Tracking number">
                <span className="tracking-id">{p.trackingNumber}</span>
              </td>
              <td data-label="Recipient">{p.recipient}</td>
              <td data-label="Destination">{p.destination}</td>
              <td data-label="Status">
                <StatusBadge status={p.status} />
              </td>
              <td data-label="Est. delivery" className="cell-date">
                {formatDate(p.estimatedDelivery)}
              </td>
              <td data-label="Last update" className="cell-muted">
                {p.lastUpdate}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
