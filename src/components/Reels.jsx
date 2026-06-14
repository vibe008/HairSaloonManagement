import React from 'react'
import { useReveal } from '../hooks'

const reels = [
  { title: 'Skin Fade Tutorial', views: '128K', thumbnail: '/images/haircut_after.png' },
  { title: 'Beard Sculpting', views: '94K', thumbnail: '/images/beard_after.png' },
  { title: 'Balayage Magic', views: '210K', thumbnail: '/images/color_bar.png' },
  { title: 'Hot Towel Shave', views: '76K', thumbnail: '/images/spa_room.png' },
  { title: 'Curly Cut Transform', views: '152K', thumbnail: '/images/stylist_action.png' },
  { title: 'Spa Day Routine', views: '63K', thumbnail: '/images/spa_room.png' },
  { title: 'Wedding Groom Prep', views: '189K', thumbnail: '/images/client_happy.png' },
  { title: 'Color Correction', views: '98K', thumbnail: '/images/color_bar.png' },
]

export default function Reels() {
  const headRef = useReveal()
  return (
    <section className="section" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '680px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Follow The Craft</div>
          <h2 className="section-title">
            Latest <span className="gold-text">Reels</span>
          </h2>
          <p className="section-sub mx-auto">
            Watch transformations as they happen — straight from our chairs to your feed.
          </p>
        </div>
      </div>

      {/* Horizontal scroll reels */}
      <div
        style={{
          display: 'flex',
          gap: '1.2rem',
          overflowX: 'auto',
          padding: '3rem clamp(1.25rem, 4vw, 3rem) 1.5rem',
          scrollSnapType: 'x mandatory',
        }}
        className="reels-scroll"
      >
        {reels.map((r) => (
          <div
            key={r.title}
            className="glass glow-hover lift"
            style={{
              flex: '0 0 220px',
              scrollSnapAlign: 'start',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              aspectRatio: '9 / 16',
              position: 'relative',
              backgroundImage: `url(${r.thumbnail})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="flex-center" style={{ position: 'absolute', inset: 0 }}>
              <div
                style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'rgba(212,175,55,0.9)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', color: '#1a1500',
                  boxShadow: '0 0 30px rgba(212,175,55,0.5)',
                }}
              >
                ▶
              </div>
            </div>
            <div
              style={{
                position: 'absolute', left: 0, right: 0, bottom: 0,
                padding: '1rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)',
              }}
            >
              <h4 style={{ fontSize: '0.92rem', color: 'var(--color-cream)', marginBottom: '0.3rem' }}>{r.title}</h4>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>👁 {r.views} views</span>
            </div>
          </div>
        ))}
      </div>

      {/* Marquee */}
      <div className="marquee" style={{ marginTop: '2.5rem', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', padding: '1.2rem 0' }}>
        <div className="marquee-track">
          {[...Array(2)].flatMap((_, dup) =>
            [...Array(5)].map((_, i) => (
              <span key={`${dup}-${i}`} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 3vw, 2.4rem)', color: i % 2 === 0 ? 'var(--color-gold)' : 'var(--color-text-dim)', display: 'flex', alignItems: 'center', gap: '3rem' }}>
                Premium Grooming Experience <span style={{ color: 'var(--color-gold)' }}>✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      <style>{`
        .reels-scroll::-webkit-scrollbar { height: 6px; }
      `}</style>
    </section>
  )
}
