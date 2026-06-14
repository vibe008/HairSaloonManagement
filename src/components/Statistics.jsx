import React from 'react'
import { useReveal, useCounter } from '../hooks'

const stats = [
  { value: 5000, suffix: '+', label: 'Happy Clients', icon: '😊' },
  { value: 10, suffix: '+', label: 'Years Experience', icon: '🏆' },
  { value: 20, suffix: '+', label: 'Services', icon: '✂️' },
  { value: 4.9, suffix: '', label: 'Average Rating', icon: '⭐', decimal: true },
]

function StatBlock({ s, i }) {
  const [ref, value] = useCounter(s.decimal ? s.value * 10 : s.value)
  const display = s.decimal ? (value / 10).toFixed(1) : value.toLocaleString()
  const revealRef = useReveal()
  return (
    <div
      ref={(el) => { ref.current = el; revealRef.current = el }}
      className="reveal glass lift"
      style={{
        padding: '2rem',
        borderRadius: 'var(--radius-md)',
        textAlign: 'center',
        transitionDelay: `${i * 0.08}s`,
      }}
    >
      <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{s.icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 700 }} className="gold-text">
        {display}{s.suffix}
      </div>
      <div style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', letterSpacing: '0.04em' }}>{s.label}</div>
    </div>
  )
}

export default function Statistics() {
  const headRef = useReveal()
  return (
    <section className="section" style={{ position: 'relative' }}>
      <div className="blob" style={{ bottom: '0%', left: '40%', width: 360, height: 360 }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '600px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>By The Numbers</div>
          <h2 className="section-title">
            Trusted By <span className="gold-text">Thousands</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.4rem',
            marginTop: '3rem',
          }}
        >
          {stats.map((s, i) => (
            <StatBlock key={s.label} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
