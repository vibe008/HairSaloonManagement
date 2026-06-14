import React from 'react'
import { useReveal } from '../hooks'

const items = [
  { h: 280, label: 'Studio Interior', photo: '/images/salon_interior.png' },
  { h: 360, label: 'Color Bar', photo: '/images/color_bar.png' },
  { h: 220, label: 'Beard Sculpting', photo: '/images/beard_after.png' },
  { h: 320, label: 'Spa Room', photo: '/images/spa_room.png' },
  { h: 240, label: 'Styling Station', photo: '/images/salon_interior.png' },
  { h: 380, label: 'Premium Products', photo: '/images/shampoo_bottle.png' },
  { h: 260, label: 'Lounge Area', photo: '/images/salon_interior.png' },
  { h: 300, label: 'Master Stylist', photo: '/images/stylist_action.png' },
  { h: 230, label: 'Hot Towel Ritual', photo: '/images/spa_room.png' },
  { h: 340, label: 'Client Result', photo: '/images/client_happy.png' },
]

function GalleryItem({ item, i }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal glass"
      style={{
        height: item.h,
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        position: 'relative',
        transitionDelay: `${(i % 5) * 0.06}s`,
      }}
    >
      <div
        className="gallery-zoom"
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${item.photo})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'transform 0.6s var(--ease-out-expo)',
          display: 'flex', alignItems: 'flex-end',
        }}
      >
        <div style={{ padding: '1rem', background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)', width: '100%' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-cream)' }}>{item.label}</span>
        </div>
      </div>
      <style>{`
        .reveal:hover .gallery-zoom { transform: scale(1.08); }
      `}</style>
    </div>
  )
}

export default function Gallery() {
  const headRef = useReveal()
  return (
    <section id="gallery" className="section">
      <div className="container">
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '680px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Inside Luxe &amp; Co.</div>
          <h2 className="section-title">
            Studio <span className="gold-text">Gallery</span>
          </h2>
          <p className="section-sub mx-auto">
            A glimpse into the space, the people and the craft.
          </p>
        </div>

        <div
          style={{
            marginTop: '3rem',
            columnCount: 3,
            columnGap: '1.2rem',
          }}
          className="masonry"
        >
          {items.map((item, i) => (
            <div key={item.label} style={{ marginBottom: '1.2rem', breakInside: 'avoid' }}>
              <GalleryItem item={item} i={i} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .masonry { column-count: 2 !important; } }
        @media (max-width: 560px) { .masonry { column-count: 1 !important; } }
      `}</style>
    </section>
  )
}
