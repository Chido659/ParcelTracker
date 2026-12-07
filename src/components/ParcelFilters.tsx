import type { ParcelStatus } from '../data'

type ParcelFiltersProps = {
  query: string
  onQueryChange: (value: string) => void
  statusFilter: 'All' | ParcelStatus
  onStatusFilterChange: (value: 'All' | ParcelStatus) => void
  statuses: Array<'All' | ParcelStatus>
}

export function ParcelFilters({
  query,
  onQueryChange,
  statusFilter,
  onStatusFilterChange,
  statuses,
}: ParcelFiltersProps) {
  return (
    <div className="controls">
      <label className="field field-search">
        <span className="field-label">Search</span>
        <div className="input-wrap">
          <svg
            className="input-icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="m16.2 16.2 3.3 3.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Tracking no., recipient, destination"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            aria-label="Search parcels by tracking number, recipient, or destination"
          />
        </div>
      </label>

      <label className="field field-status">
        <span className="field-label">Status</span>
        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as 'All' | ParcelStatus)}
          aria-label="Filter by status"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s === 'All' ? 'All statuses' : s}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
