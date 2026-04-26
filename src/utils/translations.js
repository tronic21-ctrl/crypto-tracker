const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
    },
    home: {
      title: 'Riko Crypto Tracker',
      lastUpdate: 'Last update',
      loading: 'Loading data...',
      error: '⚠️ Failed to load data. Check your connection and refresh.',
      searchPlaceholder: 'Search coin... (BTC, ETH, SOL)',
      refresh: '🔄 Refresh Price',
      refreshing: '⏳ Loading...',
      change24h: '24h Change',
      marketCap: 'Market Cap',
      volume: 'Volume 24h',
      sortBy: 'Sort by',
      sortMarketCap: 'Market Cap',
      sortPrice: 'Price',
      sortChange: '24h Change',
    },
    about: {
      title: 'About',
      desc: 'is a real-time web app for tracking popular cryptocurrency prices. Built as the first project in a Web Development & Web3 learning journey.',
      cards: [
        { icon: '📡', title: 'Data Source', desc: 'Real-time prices from CoinGecko API — free, accurate, and covers thousands of coins.' },
        { icon: '⚙️', title: 'Tech Stack', desc: 'React + Vite + Framer Motion + Recharts. Hosted on Vercel.' },
        { icon: '👨‍💻', title: 'Developer', desc: 'Built by Riko Tronic — Economics graduate learning Web3 from scratch.' },
      ],
      github: '📁 View on GitHub',
    },
  },

  id: {
    nav: {
      home: 'Home',
      about: 'Tentang',
    },
    home: {
      title: 'Riko Crypto Tracker',
      lastUpdate: 'Terakhir diperbarui',
      loading: 'Memuat data...',
      error: '⚠️ Gagal memuat data. Cek koneksi internet lalu refresh.',
      searchPlaceholder: 'Cari coin... (BTC, ETH, SOL)',
      refresh: '🔄 Refresh Harga',
      refreshing: '⏳ Memuat...',
      change24h: 'Perubahan 24j',
      marketCap: 'Market Cap',
      volume: 'Volume 24j',
      sortBy: 'Urutkan',
      sortMarketCap: 'Market Cap',
      sortPrice: 'Harga',
      sortChange: 'Perubahan 24j',
    },
    about: {
      title: 'Tentang',
      desc: 'adalah web app real-time untuk memantau harga cryptocurrency populer. Dibangun sebagai project pertama dalam perjalanan belajar Web Development & Web3.',
      cards: [
        { icon: '📡', title: 'Sumber Data', desc: 'Harga real-time dari CoinGecko API — gratis, akurat, dan mencakup ribuan coin.' },
        { icon: '⚙️', title: 'Tech Stack', desc: 'React + Vite + Framer Motion + Recharts. Dihosting di Vercel.' },
        { icon: '👨‍💻', title: 'Developer', desc: 'Dibuat oleh Riko Tronic — lulusan Ekonomi yang belajar Web3 dari nol.' },
      ],
      github: '📁 Lihat di GitHub',
    },
  },
}

export default translations
