import { ResponsiveContainer, AreaChart, Area, Tooltip, YAxis } from 'recharts'
import { motion } from 'framer-motion'

function KartuCrypto({ nama, simbol, harga, perubahan, marketCap, volume, sparkline, icon, index, label24h, labelMarketCap, labelVolume }) {
  const naik = perubahan >= 0
  const warnaNaik = '#10b981'
  const warnaRed = '#f87171'
  const warnaGaris = naik ? warnaNaik : warnaRed

  const perubahanFormatted = perubahan !== undefined
    ? `${naik ? '+' : ''}${perubahan.toFixed(2)}%`
    : null

  const hargaFormatted = harga !== undefined
    ? harga >= 1
      ? `$${harga.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : `$${harga.toFixed(6)}`
    : '-'

  function formatShort(num) {
    if (!num) return '-'
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`
    if (num >= 1e9)  return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6)  return `$${(num / 1e6).toFixed(2)}M`
    return `$${num.toLocaleString()}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ borderColor: '#38bdf8', y: -4, boxShadow: '0 8px 30px #38bdf815' }}
      style={{
        backgroundColor: '#0f172a',
        border: '1px solid #1e293b',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        cursor: 'default',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {/* Top row - icon + nama + badge perubahan */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {icon && (
            <img src={icon} alt={nama} style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
          )}
          <div>
            <p style={{ color: '#f1f5f9', fontWeight: 'bold', fontSize: '16px' }}>{nama}</p>
            <p style={{ color: '#64748b', fontSize: '13px' }}>{simbol}</p>
          </div>
        </div>
        {perubahanFormatted && (
          <span style={{
            fontSize: '13px',
            fontWeight: 'bold',
            padding: '4px 10px',
            borderRadius: '50px',
            backgroundColor: naik ? '#10b98120' : '#f8717120',
            color: warnaGaris,
            border: `1px solid ${naik ? '#10b98140' : '#f8717140'}`,
          }}>
            {perubahanFormatted}
          </span>
        )}
      </div>

      {/* Harga */}
      <p style={{ color: '#38bdf8', fontSize: '28px', fontWeight: 'bold', letterSpacing: '-0.5px' }}>
        {hargaFormatted}
      </p>

      {/* Sparkline chart */}
      {sparkline && sparkline.length > 0 && (
        <div style={{ height: '60px', marginLeft: '-8px', marginRight: '-8px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkline} margin={{ top: 4, bottom: 4 }}>
              <defs>
                <linearGradient id={`grad-${simbol}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={warnaGaris} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={warnaGaris} stopOpacity={0} />
                </linearGradient>
              </defs>
              <YAxis domain={['auto', 'auto']} hide={true} />
              <Area
                type="monotone"
                dataKey="price"
                stroke={warnaGaris}
                strokeWidth={1.5}
                fill={`url(#grad-${simbol})`}
                dot={false}
                isAnimationActive={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#e2e8f0',
                }}
                formatter={val => [`$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, '']}
                labelFormatter={() => ''}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Market cap + Volume */}
      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #1e293b', paddingTop: '12px' }}>
        <div>
          <p style={{ color: '#475569', fontSize: '11px', marginBottom: '2px' }}>{labelMarketCap || 'Market Cap'}</p>
          <p style={{ color: '#94a3b8', fontSize: '13px', fontWeight: 'bold' }}>{formatShort(marketCap)}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ color: '#475569', fontSize: '11px', marginBottom: '2px' }}>{labelVolume || 'Volume 24h'}</p>
          <p style={{ color: '#94a3b8', fontSize: '13px', fontWeight: 'bold' }}>{formatShort(volume)}</p>
        </div>
      </div>

    </motion.div>
  )
}

export default KartuCrypto
