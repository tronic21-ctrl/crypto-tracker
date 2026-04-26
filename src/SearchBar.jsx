function SearchBar({ query, onChange, placeholder }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '28px' }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: '50px',
          padding: '10px 20px',
          width: '100%',
          maxWidth: '400px',
          transition: 'border-color 0.3s',
        }}
        onFocus={e => e.currentTarget.style.borderColor = '#38bdf8'}
        onBlur={e => e.currentTarget.style.borderColor = '#1e293b'}
      >
        <span style={{ fontSize: '16px' }}>🔍</span>
        <input
          type="text"
          placeholder={placeholder || 'Search coin...'}
          value={query}
          onChange={e => onChange(e.target.value)}
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#e2e8f0',
            fontSize: '15px',
            width: '100%',
            fontFamily: 'Arial, sans-serif',
          }}
        />
        {query && (
          <button
            onClick={() => onChange('')}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#64748b',
              cursor: 'pointer',
              fontSize: '16px',
              padding: 0,
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar
