function SearchBar({ query, onChange}) {
    return (
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <input
    type="text"
    placeholder="Cari coin..."
    value={query}
    onChange={(e) => onChange(e.target.value)}
    style={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '10px 16px',
                color: '#e2e8f0',
                fontSize: '16px',
                width: '300px'
            }}
            />
        </div>
    )
}

export default SearchBar