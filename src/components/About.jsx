import React from 'react'
import { motion } from 'framer-motion'
import { useReveal, useCounter, useMouseParallax } from '../hooks'

const timeline = [
  { year: '2014', title: 'The First Chair', text: 'Luxe & Co. opened its doors as a single-chair studio with a big promise: precision over speed.' },
  { year: '2017', title: 'Expert Team Assembled', text: 'Award-winning stylists and colorists joined, bringing international techniques home.' },
  { year: '2020', title: 'Spa & Wellness Wing', text: 'Launched our premium spa wing — facials, scalp therapy and grooming rituals.' },
  { year: '2024', title: '5000+ Transformations', text: 'A decade of artistry — now a destination for refined, modern grooming.' },
]

const stats = [
  { value: 10, suffix: '+', label: 'Years of Experience' },
  { value: 18, suffix: '', label: 'Master Stylists' },
  { value: 5000, suffix: '+', label: 'Happy Clients' },
  { value: 20, suffix: '+', label: 'Signature Services' },
]

function TimelineItem({ item, i, isLast }) {
  const ref = useReveal()
  return (
    <motion.div
      ref={ref}
      className="reveal"
      style={{ position: 'relative', paddingBottom: isLast ? 0 : '2.6rem', transitionDelay: `${i * 0.12}s` }}
    >
      <div
        style={{
          position: 'absolute', left: '-2.45rem', top: 4,
          width: 12, height: 12, borderRadius: '50%',
          background: 'var(--color-gold)',
          boxShadow: '0 0 0 4px rgba(212,175,55,0.15)',
        }}
      />
      <div style={{ fontSize: '0.78rem', letterSpacing: '0.2em', color: 'var(--color-gold)', marginBottom: '0.3rem' }}>{item.year}</div>
      <h3 style={{ fontSize: '1.25rem', color: 'var(--color-cream)', marginBottom: '0.4rem' }}>{item.title}</h3>
      <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', maxWidth: '420px' }}>{item.text}</p>
    </motion.div>
  )
}

function StatCounter({ value, suffix, label }) {
  const [ref, current] = useCounter(value)
  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 700 }} className="gold-text">
        {current.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '0.4rem', letterSpacing: '0.04em' }}>{label}</div>
    </div>
  )
}

export default function About() {
  const headRef = useReveal()
  const mouse = useMouseParallax()

  return (
    <section id="about" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div ref={headRef} className="reveal" style={{ maxWidth: '720px' }}>
          <div className="eyebrow">Our Story</div>
          <h2 className="section-title">
            A Decade of <span className="gold-text">Craft &amp; Care</span>
          </h2>
          <p className="section-sub">
            What began as one stylist's vision for a calmer, more deliberate kind of salon has
            grown into a haven for those who see grooming as ritual, not routine. Every detail —
            from the scent in the air to the angle of a blade — is considered.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(2rem, 5vw, 5rem)',
            marginTop: '4rem',
            alignItems: 'start',
          }}
          className="about-grid"
        >
          {/* Timeline */}
          <div style={{ position: 'relative', paddingLeft: '2rem' }}>
            <div
              aria-hidden
              style={{
                position: 'absolute', left: 0, top: 8, bottom: 8, width: 1,
                background: 'linear-gradient(180deg, var(--color-gold), transparent)',
              }}
            />
            {timeline.map((item, i) => (
              <TimelineItem key={item.year} item={item} i={i} isLast={i === timeline.length - 1} />
            ))}
          </div>

          {/* Parallax image stack */}
          <div style={{ position: 'relative', height: 'clamp(380px, 50vw, 540px)' }}>
            <div
              className="glass lift"
              style={{
                position: 'absolute', top: 0, right: '8%', width: '70%', height: '62%',
                borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                transform: `translate(${mouse.x * 16}px, ${mouse.y * 14}px)`,
                transition: 'transform 0.4s ease-out',
                backgroundImage: 'url(/images/salon_interior.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="shine" />
            </div>
            <div
              className="glass lift"
              style={{
                position: 'absolute', bottom: 0, left: '4%', width: '62%', height: '50%',
                borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                transform: `translate(${mouse.x * -22}px, ${mouse.y * -16}px)`,
                transition: 'transform 0.4s ease-out',
                backgroundImage: 'url(/images/stylist_action.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="shine" />
            </div>
            <div className="blob" style={{ top: '10%', left: '20%', width: 220, height: 220, background: 'rgba(212,175,55,0.25)' }} />
          </div>
        </div>

        {/* Stat counters */}
        <div
          className="glass"
          style={{
            marginTop: 'clamp(3rem, 6vw, 5rem)',
            padding: 'clamp(1.6rem, 4vw, 2.6rem)',
            borderRadius: 'var(--radius-lg)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
          }}
          id="stats-grid"
        >
          {stats.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
          #stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
