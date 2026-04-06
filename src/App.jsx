import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './index.css'
import KartuCrypto from './KartuCrypto'
import SearchBar from './SearchBar'
import About from './pages/about'

function Home() {
  const [hargaCrypto, setHargaCrypto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [error, setError] = useState(false)

  async function ambilHarga() {
    setLoading(true)
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd')
      const data = await response.json()
      setHargaCrypto(data)
      setLastUpdate(new Date().toLocaleDateString('id-ID'))
      } catch (error) {
        console.log('Error:', error)
        setError(true)
      }
      setLoading(false)
    }
    
    useEffect(() => {
      ambilHarga()
    }, [])
    
    const coins = [
      { nama: 'Bitcoin', simbol: 'BTC', key: 'bitcoin' },
      { nama: 'Ethereum', simbol: 'ETH', key: 'ethereum' },
      { nama: 'Solana', simbol: 'SOL', key: 'solana' }
    ]

    const coinsTerfilter = coins.filter(coin =>
      coin.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coin.simbol.toLowerCase().includes(searchQuery.toLowerCase())
    )
  

  return (
    <div className="contains">
      <div className="header">
        <h1>Riko Crypto Tracker</h1>
        <p>Last update: {lastUpdate}</p>
      </div>

      <SearchBar query={searchQuery} onChange={setSearchQuery} />

      {error ? (
        <p className="loading">⚠️ Gagal memuat data. Tunggu sebentar lalu refresh.</p>
      ) : loading ? (
        <p className="loading">Memuat Harga...</p>
      ) : (
        <div className="kartu-grid">
          {coinsTerfilter.map(coin => (
            <KartuCrypto
            key={coin.key}
            nama={coin.nama}
            simbol={coin.simbol}
            harga={hargaCrypto[coin.key].usd}
            />
          ))}
        </div>
      )}

      <button 
  className="btn-refresh" 
  onClick={ambilHarga}
  disabled={loading}
  style={{ opacity: loading ? 0.5 : 1 }}
>
  {loading ? '⏳ Memuat...' : '🔄 Refresh Harga'}
</button>
    </div>
  )
}

function App() {
  return (
    <div>
      <nav style={{
        backgroundColor: '#1e293b',
        padding: '16px 40px',
        display: 'flex',
        gap: '24px',
        alignItems: 'center'
      }}>
        <span style={{ color: '#38bdf8', fontWeight: 'bold', fontSize: '18px' }}>
          RikoCrypto
        </span>
        <Link to='/' style={{ color: '#e2e8f0', textDecoration: 'none' }}>Home</Link>
        <Link to='/About' style={{ color: '#e2e8f0', textDecoration: 'none' }}>About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
 