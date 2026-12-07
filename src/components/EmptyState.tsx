type EmptyStateProps = {
  hasFilters: boolean
  onClear: () => void
}

export function EmptyState({ hasFilters, onClear }: EmptyStateProps) {
  return (
    <div className="empty" role="status" aria-live="polite">
      <div className="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path
            d="M7 7h10l2 4v6a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-6l2-4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9 13h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
      <h3>No parcels found</h3>
      <p>
        {hasFilters
          ? 'Try another tracking number, recipient, or destination, or clear your filters.'
          : 'New shipments will appear here once they are created.'}
      </p>
      {hasFilters && (
        <button type="button" className="btn-secondary" onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  )
}
