interface PaginatorProps {
  page: number
  totalPages: number
  total: number
  onPageChange: (page: number) => void
}

export function Paginator({ page, totalPages, total, onPageChange }: PaginatorProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0' }}>
      <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
        {total} usuario{total !== 1 ? 's' : ''} en total
      </span>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          style={{ padding: '0.375rem 0.75rem', borderRadius: '0.375rem', border: '1px solid #e2e8f0', cursor: page === 1 ? 'not-allowed' : 'pointer', opacity: page === 1 ? 0.5 : 1 }}
        >
          ←
        </button>

        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
          Página {page} de {totalPages}
        </span>

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          style={{ padding: '0.375rem 0.75rem', borderRadius: '0.375rem', border: '1px solid #e2e8f0', cursor: page === totalPages ? 'not-allowed' : 'pointer', opacity: page === totalPages ? 0.5 : 1 }}
        >
          →
        </button>
      </div>
    </div>
  )
}
