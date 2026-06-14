import React, { useEffect, useRef } from 'react'
import { useReveal } from '../hooks'

const reviews = [
  { name: 'Arjun Mehta', avatar: '/images/avatar_male_1.png', text: 'Best haircut I have ever had. The attention to detail is unreal — felt like a five-star experience from start to finish.' },
  { name: 'Rohan Sharma', avatar: '/images/avatar_male_1.png', text: 'The beard sculpting here is on another level. My stylist understood exactly what I wanted without me saying much.' },
  { name: 'Priya Nair', avatar: '/images/avatar_female_1.png', text: 'Booked the hair spa and left feeling brand new. The lounge, the coffee, the music — everything felt premium.' },
  { name: 'Karan Verma', avatar: '/images/avatar_male_1.png', text: 'Walked in for a quick trim, walked out looking ready for a wedding. Highly recommend the Executive Express package.' },
  { name: 'Ananya Iyer', avatar: '/images/avatar_female_1.png', text: 'Loved the balayage! The colorist really listened and the result was exactly the soft tone I wanted.' },
  { name: 'Vikram Rao', avatar: '/images/avatar_male_1.png', text: 'The hot towel shave is worth it alone. Relaxing, precise, and the staff are genuinely friendly.' },
  { name: 'Sneha Kapoor', avatar: '/images/avatar_female_1.png', text: 'Booked an appointment online in seconds and was seen right on time. Loved the whole vibe of the place.' },
  { name: 'Aditya Singh', avatar: '/images/avatar_male_1.png', text: 'My go-to salon now. The Gentleman package is incredible value — cut, beard, facial and massage in one visit.' },
]

function Stars() {
  return (
    <div style={{ color: 'var(--color-gold)', letterSpacing: '0.15em', fontSize: '0.95rem', marginBottom: '0.8rem' }}>
      ★★★★★
    </div>
  )
}

export default function Reviews() {
  const headRef = useReveal()
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame
    let pos = 0
    const step = () => {
      pos += 0.4
      if (pos >= track.scrollWidth / 2) pos = 0
      track.style.transform = `translateX(-${pos}px)`
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section id="reviews" className="section" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '680px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Client Love</div>
          <h2 className="section-title">
            What Our Clients <span className="gold-text">Say</span>
          </h2>
          <p className="section-sub mx-auto">
            Real words from real clients — the reason we do what we do.
          </p>
        </div>
      </div>

      <div style={{ marginTop: '3rem', overflow: 'hidden' }}>
        <div ref={trackRef} style={{ display: 'flex', gap: '1.4rem', width: 'max-content', willChange: 'transform' }}>
          {[...reviews, ...reviews].map((r, i) => (
            <div
              key={i}
              className="glass glow-hover"
              style={{
                flex: '0 0 320px',
                borderRadius: 'var(--radius-md)',
                padding: '1.8rem',
                transition: 'transform 0.4s var(--ease-out-expo), box-shadow 0.4s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <Stars />
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginBottom: '1.2rem', minHeight: '78px' }}>
                "{r.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <div
                  style={{
                    width: 42, height: 42, borderRadius: '50%',
                    backgroundImage: `url(${r.avatar})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '1px solid var(--color-border)',
                  }}
                />
                <div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--color-cream)' }}>{r.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-dim)' }}>Verified Client</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
