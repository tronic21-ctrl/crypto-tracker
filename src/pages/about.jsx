import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <div style={{ minHeight: '100vh', padding: '120px 24px 80px' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 style={{ fontSize: '42px', fontWeight: 'bold', color: '#f1f5f9', marginBottom: '16px' }}>
            {a.title}
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '17px', lineHeight: 1.8, marginBottom: '40px' }}>
            <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>Riko Crypto Tracker</span>{' '}
            {a.desc}
          </p>
        </motion.div>

        {a.cards.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
            whileHover={{ borderColor: '#38bdf8', x: 4 }}
            style={{
              backgroundColor: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '16px',
              transition: 'border-color 0.3s',
            }}
          >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '28px' }}>{item.icon}</span>
              <div>
                <h3 style={{ color: '#f1f5f9', fontSize: '17px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ marginTop: '40px', textAlign: 'center' }}
        >
          <a
            href="https://github.com/tronic21-ctrl/crypto-tracker"
            target="_blank"
            style={{
              color: '#38bdf8',
              fontSize: '15px',
              textDecoration: 'none',
              border: '1px solid #38bdf840',
              borderRadius: '50px',
              padding: '10px 24px',
              display: 'inline-block',
              transition: 'all 0.3s',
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
            {a.github}
          </a>
        </motion.div>

      </div>
    </div>
  )
}

export default About
