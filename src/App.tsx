import { useState } from 'react'
import { parcels, type ParcelStatus } from './data'
import { EmptyState } from './components/EmptyState'
import { ParcelFilters } from './components/ParcelFilters'
import { ParcelTable } from './components/ParcelTable'
import { StatCard } from './components/StatCard'
import './App.css'

const statusOptions: Array<'All' | ParcelStatus> = [
  'All',
  'Pending',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Delayed',
]

const todayLabel = new Date().toLocaleDateString('en-GB', {
  weekday: 'short',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function App() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | ParcelStatus>('All')

  const normalizedQuery = query.trim().toLowerCase()
  const filteredParcels = parcels.filter((parcel) => {
    const matchesStatus = statusFilter === 'All' || parcel.status === statusFilter
    const matchesQuery =
      normalizedQuery.length === 0 ||
      parcel.trackingNumber.toLowerCase().includes(normalizedQuery) ||
      parcel.recipient.toLowerCase().includes(normalizedQuery) ||
      parcel.destination.toLowerCase().includes(normalizedQuery)

    return matchesStatus && matchesQuery
  })

  const totalCount = parcels.length
  const inTransitCount = parcels.filter((parcel) => parcel.status === 'In Transit').length
  const outForDeliveryCount = parcels.filter((parcel) => parcel.status === 'Out for Delivery').length
  const pendingCount = parcels.filter((parcel) => parcel.status === 'Pending').length
  const deliveredCount = parcels.filter((parcel) => parcel.status === 'Delivered').length

  const hasFilters = normalizedQuery.length > 0 || statusFilter !== 'All'

  const handleClearFilters = () => {
    setQuery('')
    setStatusFilter('All')
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path
                d="M3 7.5 12 3l9 4.5-9 4.5L3 7.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M3 7.5V16l9 5 9-5V7.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M12 12v9" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
          <div>
            <p className="brand-name">SwiftTrack</p>
            <p className="brand-tag">Merchant parcel dashboard</p>
          </div>
        </div>
        <p className="date-pill">{todayLabel}</p>
      </header>

      <main className="main">
        <section className="page-header">
          <p className="eyebrow">Overview</p>
          <h1>Parcel tracking</h1>
          <p className="lede">
            Monitor your outgoing deliveries and keep customers informed in real time.
          </p>
        </section>

        <section className="stats" aria-label="Parcel summary">
          <StatCard label="Total parcels" value={totalCount} />
          <StatCard label="In transit" value={inTransitCount} />
          <StatCard label="Out for delivery" value={outForDeliveryCount} />
          <StatCard label="Delivered" value={deliveredCount} />
          <StatCard label="Pending" value={pendingCount} />
        </section>

        <section className="panel" aria-label="Parcel list">
          <div className="panel-head">
            <div>
              <h2>Shipments</h2>
              <p className="panel-sub">
                {filteredParcels.length} of {parcels.length} parcels
              </p>
            </div>
          </div>

          <ParcelFilters
            query={query}
            onQueryChange={setQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            statuses={statusOptions}
          />

          {filteredParcels.length === 0 ? (
            <EmptyState hasFilters={hasFilters} onClear={handleClearFilters} />
          ) : (
            <ParcelTable parcels={filteredParcels} formatDate={formatDate} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
