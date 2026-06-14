import React from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks'

const facilities = [
  { icon: '❄️', name: 'AC Lounge', desc: 'Climate-controlled comfort throughout your visit.' },
  { icon: '📶', name: 'Free WiFi', desc: 'Stay connected with complimentary high-speed internet.' },
  { icon: '🚗', name: 'Parking', desc: 'Dedicated parking for hassle-free arrivals.' },
  { icon: '🧴', name: 'Premium Products', desc: 'Only internationally-renowned grooming brands.' },
  { icon: '☕', name: 'Coffee Area', desc: 'Freshly brewed coffee and refreshments on the house.' },
  { icon: '🛋️', name: 'Waiting Lounge', desc: 'Relax in our curated, comfortable lounge space.' },
  { icon: '🎵', name: 'Music System', desc: 'Ambient soundscapes to set the mood.' },
]

function FacilityCard({ f, i }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal glass glow-hover lift"
      style={{
        padding: '1.8rem',
        borderRadius: 'var(--radius-md)',
        position: 'relative',
        overflow: 'hidden',
        transitionDelay: `${i * 0.06}s`,
      }}
    >
      {/* background particles */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[...Array(4)].map((_, p) => (
          <span
            key={p}
            style={{
              position: 'absolute',
              width: 4, height: 4, borderRadius: '50%',
              background: 'var(--color-gold)',
              opacity: 0.5,
              top: `${15 + p * 22}%`,
              left: `${10 + p * 25}%`,
              animation: `floatParticle ${4 + p}s ease-in-out infinite`,
              animationDelay: `${p * 0.5}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
        style={{ fontSize: '2.4rem', marginBottom: '1rem' }}
      >
        {f.icon}
      </motion.div>
      <h3 style={{ fontSize: '1.05rem', color: 'var(--color-cream)', marginBottom: '0.4rem' }}>{f.name}</h3>
      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{f.desc}</p>

      <style>{`
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
          50% { transform: translateY(-14px) translateX(6px); opacity: 0.9; }
        }
      `}</style>
    </div>
  )
}

export default function Facilities() {
  const headRef = useReveal()
  return (
    <section className="section" style={{ position: 'relative' }}>
      <div className="blob" style={{ top: '10%', right: '5%', width: 320, height: 320 }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '680px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>The Experience</div>
          <h2 className="section-title">
            World-Class <span className="gold-text">Facilities</span>
          </h2>
          <p className="section-sub mx-auto">
            Every corner of Luxe & Co. is designed for comfort, calm and indulgence.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.2rem',
            marginTop: '3rem',
          }}
        >
          {facilities.map((f, i) => (
            <FacilityCard key={f.name} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
