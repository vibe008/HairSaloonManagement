import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks'

const categories = [
  {
    key: 'hair',
    label: 'Hair Services',
    icon: '✂️',
    items: [
      { name: 'Hair Cut', desc: 'Precision cuts tailored to your face shape and lifestyle.', price: '₹399' },
      { name: 'Hair Styling', desc: 'Editorial blow-dry, texture and finish for any occasion.', price: '₹599' },
      { name: 'Hair Spa', desc: 'Deep-conditioning ritual that restores shine and softness.', price: '₹899' },
      { name: 'Hair Coloring', desc: 'Global colour, balayage and root touch-ups by colour experts.', price: 'from ₹1499' },
    ],
  },
  {
    key: 'beard',
    label: 'Beard Services',
    icon: '🪒',
    items: [
      { name: 'Beard Trim', desc: 'Sharp shaping with hot-towel finish.', price: '₹249' },
      { name: 'Beard Styling', desc: 'Custom beard design with premium oils and balm.', price: '₹399' },
    ],
  },
  {
    key: 'skin',
    label: 'Skin Care',
    icon: '✨',
    items: [
      { name: 'Facial', desc: 'Brightening facial with luxury botanical extracts.', price: '₹999' },
      { name: 'Cleanup', desc: 'Deep pore cleanse for instant freshness.', price: '₹599' },
      { name: 'D-Tan', desc: 'Restore your natural tone with de-tan therapy.', price: '₹699' },
    ],
  },
  {
    key: 'premium',
    label: 'Premium Packages',
    icon: '👑',
    items: [
      { name: 'The Gentleman', desc: 'Cut + Beard + Facial + Head massage — full reset.', price: '₹2499' },
      { name: 'Bridal Groom', desc: 'Multi-session prep package for the big day.', price: '₹4999' },
      { name: 'Executive Express', desc: '45-min refresh: cut, beard line-up & steam.', price: '₹1299' },
    ],
  },
]

function ServiceCard({ item, index }) {
  const ref = useReveal()
  return (
    <motion.div
      ref={ref}
      className="reveal gradient-border glass shine shine-hover lift"
      style={{
        padding: '1.8rem',
        borderRadius: 'var(--radius-md)',
        transitionDelay: `${index * 0.08}s`,
        position: 'relative',
      }}
    >
      <div className="shine" />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--color-cream)' }}>{item.name}</h3>
        <span className="gold-text" style={{ fontWeight: 600, fontSize: '0.95rem', whiteSpace: 'nowrap', marginLeft: '0.8rem' }}>{item.price}</span>
      </div>
      <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>{item.desc}</p>
    </motion.div>
  )
}

export default function Services() {
  const [active, setActive] = useState('hair')
  const headRef = useReveal()
  const activeCat = categories.find((c) => c.key === active)

  return (
    <section id="services" className="section">
      <div className="container">
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '680px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>What We Offer</div>
          <h2 className="section-title">
            Services Crafted <span className="gold-text">For You</span>
          </h2>
          <p className="section-sub mx-auto">
            From precision cuts to rejuvenating spa rituals — every service is delivered with
            the same uncompromising attention to detail.
          </p>
        </div>

        {/* Sticky tab bar */}
        <div
          className="glass"
          style={{
            position: 'sticky',
            top: '88px',
            zIndex: 50,
            marginTop: '3rem',
            marginBottom: '2.6rem',
            padding: '0.6rem',
            borderRadius: 'var(--radius-full)',
            display: 'flex',
            gap: '0.4rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              style={{
                padding: '0.7rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.86rem',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: active === c.key ? '#1a1500' : 'var(--color-text-muted)',
                background: active === c.key ? 'linear-gradient(120deg, var(--color-gold-bright), var(--color-gold))' : 'transparent',
                transition: 'all 0.35s var(--ease-out-expo)',
              }}
            >
              <motion.span
                animate={active === c.key ? { rotate: [0, -15, 15, 0] } : {}}
                transition={{ duration: 0.6 }}
                style={{ display: 'inline-block' }}
              >
                {c.icon}
              </motion.span>
              {c.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.4rem',
            }}
          >
            {activeCat.items.map((item, i) => (
              <ServiceCard key={item.name} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
