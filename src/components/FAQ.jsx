import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks'

const faqs = [
  { q: 'Do I need an appointment?', a: 'While we welcome walk-ins, booking an appointment guarantees your preferred stylist and time slot, especially on weekends.' },
  { q: 'Which products do you use?', a: 'We exclusively use premium, internationally-recognized grooming brands across all our hair, beard and skin care services.' },
  { q: 'Are walk-ins allowed?', a: 'Yes — walk-ins are always welcome, though appointment holders are given priority during peak hours.' },
  { q: 'How long does a haircut take?', a: 'A standard haircut takes about 30–45 minutes, while our premium packages can take 60–120 minutes depending on services included.' },
]

function FAQItem({ item, isOpen, onClick, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal glass" style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', transitionDelay: `${i * 0.06}s` }}>
      <button
        onClick={onClick}
        style={{
          width: '100%',
          background: 'transparent',
          color: 'var(--color-cream)',
          padding: '1.3rem 1.6rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '1rem',
          textAlign: 'left',
        }}
      >
        {item.q}
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontSize: '1.4rem', color: 'var(--color-gold)', flexShrink: 0, marginLeft: '1rem' }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ padding: '0 1.6rem 1.4rem', color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const headRef = useReveal()
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '820px' }}>
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '600px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Good To Know</div>
          <h2 className="section-title">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '3rem' }}>
          {faqs.map((item, i) => (
            <FAQItem key={item.q} item={item} i={i} isOpen={open === i} onClick={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
