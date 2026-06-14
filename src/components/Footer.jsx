import React from 'react'

const footerLinks = {
  About: ['Our Story', 'Team', 'Careers', 'Gallery'],
  Services: ['Hair Cut', 'Hair Spa', 'Beard Styling', 'Facials'],
  Instagram: ['Latest Reels', 'Transformations', 'Behind The Scenes', '@luxeandco'],
}

const socials = ['📷', '📘', '🐦', '▶️']

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 'var(--section-pad)',
        paddingBottom: '2rem',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: `
            radial-gradient(circle at 20% 100%, rgba(212,175,55,0.18), transparent 50%),
            radial-gradient(circle at 80% 0%, rgba(243,213,122,0.1), transparent 50%)
          `,
          backgroundSize: '200% 200%',
          animation: 'gradientMesh 24s ease-in-out infinite',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
            gap: '2.5rem',
          }}
          className="footer-grid"
        >
          <div>
            <span className="gold-text" style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 700 }}>Luxe & Co.</span>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '1rem', maxWidth: '320px' }}>
              A premium grooming studio dedicated to elevating everyday rituals into experiences worth remembering.
            </p>
            <div style={{ display: 'flex', gap: '0.7rem', marginTop: '1.4rem' }}>
              {socials.map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: 40, height: 40, borderRadius: '50%',
                    border: '1px solid var(--color-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.05rem', transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-gold)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontSize: '0.85rem', letterSpacing: '0.18em', color: 'var(--color-gold)', textTransform: 'uppercase', marginBottom: '1.2rem' }}>{title}</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', listStyle: 'none' }}>
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.3s ease' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: '3.5rem',
            paddingTop: '1.6rem',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.82rem',
            color: 'var(--color-text-dim)',
          }}
        >
          <span>© 2026 Luxe &amp; Co. All rights reserved.</span>
          <span>123 Style Avenue, Bhopal, Madhya Pradesh, India</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
