import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#appointment' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        zIndex: 200,
        transition: 'background 0.4s ease, border-color 0.4s ease, padding 0.4s ease',
        background: scrolled || open ? 'rgba(11,10,8,0.85)' : 'transparent',
        backdropFilter: scrolled || open ? 'blur(20px) saturate(160%)' : 'none',
        borderBottom: scrolled || open ? '1px solid var(--color-border)' : '1px solid transparent',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: scrolled ? '72px' : '92px',
          transition: 'height 0.4s ease',
        }}
      >
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}
            className="gold-text"
          >
            Luxe&nbsp;&amp;&nbsp;Co.
          </span>
        </a>

        <nav
          style={{
            display: 'flex',
            gap: '2.1rem',
            fontSize: '0.88rem',
            letterSpacing: '0.05em',
          }}
          className="desktop-nav"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                color: 'var(--color-text-muted)',
                position: 'relative',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#appointment" className="btn btn-primary desktop-cta" style={{ padding: '0.7rem 1.6rem', fontSize: '0.82rem' }}>
          Book Now
        </a>

        <button
          className="mobile-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          style={{
            display: 'none',
            background: 'transparent',
            color: 'var(--color-cream)',
            fontSize: '1.6rem',
            width: 40,
            height: 40,
          }}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu glass"
            style={{
              margin: '0 1.25rem 1.25rem',
              padding: '1.2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
              overflow: 'hidden',
            }}
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ color: 'var(--color-text)', fontSize: '1rem' }}>
                {l.label}
              </a>
            ))}
            <a href="#appointment" onClick={() => setOpen(false)} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav, .desktop-cta { display: none !important; }
          .mobile-toggle { display: flex !important; align-items:center; justify-content:center; }
        }
      `}</style>
    </motion.header>
  )
}
