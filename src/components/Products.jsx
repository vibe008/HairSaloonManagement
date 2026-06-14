import React, { useRef, useState } from 'react'
import { useReveal } from '../hooks'

const products = [
  { name: 'Argan Shampoo', desc: 'Sulfate-free formula for deep nourishment and shine.', price: '₹549', image: '/images/shampoo_bottle.png', color: '#3a3324' },
  { name: 'Matte Hair Wax', desc: 'Strong hold, natural finish — all-day control.', price: '₹399', image: '/images/wax_jar.png', color: '#2c2620' },
  { name: 'Repair Hair Serum', desc: 'Lightweight serum that tames frizz and adds gloss.', price: '₹649', image: '/images/shampoo_bottle.png', color: '#332b18' },
  { name: 'Beard Oil', desc: 'Softens and conditions for a fuller, healthier beard.', price: '₹449', image: '/images/wax_jar.png', color: '#241f17' },
  { name: 'Hair Spray', desc: 'Flexible hold spray with a luxury fragrance.', price: '₹349', image: '/images/hair_spray.png', color: '#2e2a22' },
  { name: 'Deep Conditioner', desc: 'Intense hydration treatment for damaged hair.', price: '₹599', image: '/images/wax_jar.png', color: '#383024' },
]

function ProductCard({ p, i }) {
  const ref = useReveal()
  const cardRef = useRef(null)
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)')

  const handleMove = (e) => {
    if (window.matchMedia('(hover: hover)').matches) {
      const rect = cardRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      setTransform(`rotateX(${-y * 14}deg) rotateY(${x * 14}deg) scale3d(1.03,1.03,1.03)`)
    }
  }
  const handleLeave = () => setTransform('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)')

  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${i * 0.07}s`, perspective: '900px' }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="glass gradient-border"
        style={{
          borderRadius: 'var(--radius-md)',
          padding: '1.6rem',
          transform,
          transition: 'transform 0.35s var(--ease-out-expo), box-shadow 0.35s ease',
          transformStyle: 'preserve-3d',
          boxShadow: '0 30px 60px -30px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            height: '160px',
            borderRadius: 'var(--radius-sm)',
            backgroundImage: `url(${p.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            marginBottom: '1.2rem',
            transform: 'translateZ(20px)',
            boxShadow: '0 18px 30px -16px rgba(0,0,0,0.7)',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', color: 'var(--color-cream)' }}>{p.name}</h3>
          <span className="gold-text" style={{ fontWeight: 600 }}>{p.price}</span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{p.desc}</p>
      </div>
    </div>
  )
}

export default function Products() {
  const headRef = useReveal()
  return (
    <section id="products" className="section">
      <div className="container">
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '680px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Shop The Studio</div>
          <h2 className="section-title">
            Take Home <span className="gold-text">The Ritual</span>
          </h2>
          <p className="section-sub mx-auto">
            Curated grooming products — the same ones our stylists trust in-chair.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.4rem',
            marginTop: '3rem',
          }}
        >
          {products.map((p, i) => (
            <ProductCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
