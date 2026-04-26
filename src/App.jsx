import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'
import KartuCrypto from './KartuCrypto'
import SearchBar from './SearchBar'
import About from './pages/about'
import { LanguageProvider, useLang } from './context/LanguageContext'

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640)
  
  useEffect(() => {
  const handleResize = () => setIsMobile(window.innerWidth < 640)
  window.addEventListener('resize', handleResize)
  return () => window.removeEventListener('resize', handleResize)
  }, [])
  const location = useLocation()
  const { lang, toggleLang, t } = useLang()

  const links = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
  ]

  return (
    <nav style={{
      width: isMobile ? 'calc(100vw - 24px)' : 'auto',
      maxWidth: isMobile ? '520px' : 'none',
      boxSizing: 'border-box',
      justifyContent: isMobile ? 'space-between' : 'flex-start',
      position: 'fixed',
      top: '16px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: '#0f172a99',
      backdropFilter: 'blur(12px)',
      border: '1px solid #38bdf820',
      borderRadius: '50px',
      padding: isMobile ? '12px 20px' : '12px 32px',
      display: 'flex',
      gap: isMobile ? '16px' : '32px',
      alignItems: 'center',
      zIndex: 100,
    }}>
      <span style={{ color: '#38bdf8', fontWeight: 'bold', fontSize: '18px' }}>
        RikoCrypto
      </span>
      {links.map(link => (
        <Link
          key={link.path}
          to={link.path}
          style={{
            color: location.pathname === link.path ? '#38bdf8' : '#94a3b8',
            fontWeight: location.pathname === link.path ? 'bold' : 'normal',
            fontSize: '15px',
            textDecoration: 'none',
            transition: 'color 0.3s',
          }}
        >
          {link.label}
        </Link>
      ))}
      <button
        onClick={toggleLang}
        style={{
          backgroundColor: 'transparent',
          border: '1px solid #38bdf840',
          borderRadius: '50px',
          padding: '5px 14px',
          color: '#38bdf8',
          fontSize: '13px',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontFamily: 'Arial, sans-serif',
          letterSpacing: '0.05em',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = '#38bdf815'
          e.currentTarget.style.borderColor = '#38bdf8'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = 'transparent'
          e.currentTarget.style.borderColor = '#38bdf840'
        }}
      >
        {lang === 'en' ? '🇮🇩 ID' : '🇬🇧 EN'}
      </button>
    </nav>
  )
}

// ─── Sort Button ──────────────────────────────────────────────────────────────
function SortButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: active ? '#38bdf820' : 'transparent',
        border: `1px solid ${active ? '#38bdf8' : '#1e293b'}`,
        borderRadius: '50px',
        padding: '6px 16px',
        color: active ? '#38bdf8' : '#64748b',
        fontSize: '13px',
        fontWeight: active ? 'bold' : 'normal',
        cursor: 'pointer',
        fontFamily: 'Arial, sans-serif',
        transition: 'all 0.2s',
      }}
      onMouseEnter={e => {
        if (!active) e.currentTarget.style.borderColor = '#38bdf860'
      }}
      onMouseLeave={e => {
        if (!active) e.currentTarget.style.borderColor = '#1e293b'
      }}
    >
      {label}
    </button>
  )
}

// ─── Home ─────────────────────────────────────────────────────────────────────
function Home() {
  const [hargaCrypto, setHargaCrypto] = useState(null)
  const [sparklineData, setSparklineData] = useState({})
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [error, setError] = useState(false)
  const [sortBy, setSortBy] = useState('market_cap')
  const { t } = useLang()
  const h = t.home

  const coins = [
    { nama: 'Bitcoin',  simbol: 'BTC', key: 'bitcoin',     cgId: 'bitcoin',      icon: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png' },
    { nama: 'Ethereum', simbol: 'ETH', key: 'ethereum',    cgId: 'ethereum',     icon: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png' },
    { nama: 'Solana',   simbol: 'SOL', key: 'solana',      cgId: 'solana',       icon: 'https://assets.coingecko.com/coins/images/4128/small/solana.png' },
    { nama: 'BNB',      simbol: 'BNB', key: 'binancecoin', cgId: 'binancecoin',  icon: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png' },
    { nama: 'Cardano',  simbol: 'ADA', key: 'cardano',     cgId: 'cardano',      icon: 'https://assets.coingecko.com/coins/images/975/small/cardano.png' },
    { nama: 'XRP',      simbol: 'XRP', key: 'ripple',      cgId: 'ripple',       icon: 'https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png' },
  ]

  async function ambilHarga() {
    setLoading(true)
    setError(false)
    try {
      // Fetch harga + market cap + volume + 7d sparkline sekaligus
      const ids = coins.map(c => c.cgId).join(',')
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&sparkline=true&price_change_percentage=24h`
      )
      const data = await response.json()

      // Transform array jadi object by id biar mudah di-lookup
      const hargaMap = {}
      const sparkMap = {}
      data.forEach(coin => {
        hargaMap[coin.id] = {
          usd: coin.current_price,
          usd_24h_change: coin.price_change_percentage_24h,
          usd_market_cap: coin.market_cap,
          usd_24h_vol: coin.total_volume,
        }
        // Sparkline: ambil 24 titik terakhir dari 7 hari data
        const prices = coin.sparkline_in_7d?.price || []
        sparkMap[coin.id] = prices.slice(-24).map((price, i) => ({ i, price }))
      })

      setHargaCrypto(hargaMap)
      setSparklineData(sparkMap)
      setLastUpdate(new Date().toLocaleString('id-ID'))
    } catch (err) {
      console.log('Error:', err)
      setError(true)
    }
    setLoading(false)
  }

  useEffect(() => {
    ambilHarga()
  }, [])

  // Filter by search
  const coinsTerfilter = coins.filter(coin =>
    coin.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    coin.simbol.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Sort
  const coinsSorted = [...coinsTerfilter].sort((a, b) => {
    if (!hargaCrypto) return 0
    const da = hargaCrypto[a.cgId]
    const db = hargaCrypto[b.cgId]
    if (!da || !db) return 0
    if (sortBy === 'price') return db.usd - da.usd
    if (sortBy === 'change') return db.usd_24h_change - da.usd_24h_change
    if (sortBy === 'market_cap') return db.usd_market_cap - da.usd_market_cap
    return 0
  })

  const sortOptions = [
    { key: 'market_cap', label: h.sortMarketCap },
    { key: 'price',      label: h.sortPrice },
    { key: 'change',     label: h.sortChange },
  ]

  return (
    <div style={{ minHeight: '100vh', padding: '100px 24px 80px' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '32px' }}
        >
          <h1 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px',
          }}>
            {h.title}
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            {lastUpdate ? `${h.lastUpdate}: ${lastUpdate}` : h.loading}
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SearchBar query={searchQuery} onChange={setSearchQuery} placeholder={h.searchPlaceholder} />
        </motion.div>

        {/* Sort buttons */}
        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '24px', flexWrap: 'wrap' }}
          >
            <span style={{ color: '#64748b', fontSize: '13px', alignSelf: 'center' }}>{h.sortBy}:</span>
            {sortOptions.map(opt => (
              <SortButton
                key={opt.key}
                label={opt.label}
                active={sortBy === opt.key}
                onClick={() => setSortBy(opt.key)}
              />
            ))}
          </motion.div>
        )}

        {/* Content */}
        {error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: 'center', padding: '60px 20px', color: '#f87171', fontSize: '16px' }}
          >
            {h.error}
          </motion.div>
        ) : loading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
            marginBottom: '32px',
          }}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} style={{
                backgroundColor: '#0f172a',
                border: '1px solid #1e293b',
                borderRadius: '16px',
                padding: '24px',
                height: '200px',
                opacity: 0.5,
              }} />
            ))}
          </div>
        ) : (
          <AnimatePresence>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '16px',
              marginBottom: '32px',
            }}>
              {coinsSorted.map((coin, index) => (
                <KartuCrypto
                  key={coin.key}
                  nama={coin.nama}
                  simbol={coin.simbol}
                  harga={hargaCrypto[coin.cgId]?.usd}
                  perubahan={hargaCrypto[coin.cgId]?.usd_24h_change}
                  marketCap={hargaCrypto[coin.cgId]?.usd_market_cap}
                  volume={hargaCrypto[coin.cgId]?.usd_24h_vol}
                  sparkline={sparklineData[coin.cgId]}
                  icon={coin.icon}
                  index={index}
                  label24h={h.change24h}
                  labelMarketCap={h.marketCap}
                  labelVolume={h.volume}
                />
              ))}
            </div>
          </AnimatePresence>
        )}

        {/* Refresh Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ textAlign: 'center' }}
        >
          <motion.button
            onClick={ambilHarga}
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.05, boxShadow: '0 0 25px #38bdf840' }}
            whileTap={{ scale: 0.97 }}
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #38bdf8',
              color: '#38bdf8',
              padding: '12px 36px',
              borderRadius: '50px',
              fontSize: '15px',
              fontWeight: 'bold',
              fontFamily: 'Arial, sans-serif',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1,
              transition: 'all 0.3s',
            }}
          >
            {loading ? h.refreshing : h.refresh}
          </motion.button>
        </motion.div>

      </div>
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
function App() {
  return (
    <LanguageProvider>
      <div>
        <div className="gradient-bg" />
        <div className="app-wrapper">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </div>
    </LanguageProvider>
  )
}

export default App
