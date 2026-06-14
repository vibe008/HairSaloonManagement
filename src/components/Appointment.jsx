import React, { useState } from 'react'
import { useReveal } from '../hooks'

const services = [
  'Hair Cut', 'Hair Styling', 'Hair Spa', 'Hair Coloring',
  'Beard Trim', 'Beard Styling',
  'Facial', 'Cleanup', 'D-Tan',
  'The Gentleman Package', 'Bridal Groom Package', 'Executive Express',
]

export default function Appointment() {
  const headRef = useReveal()
  const formRef = useReveal()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="appointment" className="section" style={{ position: 'relative' }}>
      <div className="blob" style={{ top: '20%', left: '8%', width: 300, height: 300 }} />
      <div className="blob" style={{ bottom: '10%', right: '8%', width: 260, height: 260, background: 'rgba(243,213,122,0.2)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(2rem, 5vw, 5rem)',
            alignItems: 'center',
          }}
          className="apt-grid"
        >
          <div ref={headRef} className="reveal">
            <div className="eyebrow">Reserve Your Seat</div>
            <h2 className="section-title">
              Book Your <span className="gold-text">Appointment</span>
            </h2>
            <p className="section-sub">
              Choose your service, pick a time that works for you, and we'll take care of the rest.
              Walk-ins welcome, but appointments get priority.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2.4rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '0.78rem', letterSpacing: '0.2em', color: 'var(--color-gold)' }}>HOURS</div>
                <div style={{ color: 'var(--color-text-muted)', marginTop: '0.4rem', fontSize: '0.9rem' }}>Mon – Sun: 10:00 AM – 9:00 PM</div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', letterSpacing: '0.2em', color: 'var(--color-gold)' }}>CALL US</div>
                <div style={{ color: 'var(--color-text-muted)', marginTop: '0.4rem', fontSize: '0.9rem' }}>+91 98765 43210</div>
              </div>
            </div>
          </div>

          <div ref={formRef} className="reveal gradient-border glass-strong" style={{ borderRadius: 'var(--radius-lg)', padding: 'clamp(1.6rem, 4vw, 2.6rem)' }}>
            {submitted ? (
              <div className="text-center" style={{ padding: '2rem 0' }}>
                <div style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>✨</div>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--color-cream)', marginBottom: '0.5rem' }}>Request Received</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  Thank you — our team will confirm your slot shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <div className="form-row">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" type="text" placeholder="Your name" required />
                </div>
                <div className="form-row">
                  <label className="form-label">Mobile Number</label>
                  <input className="form-input" type="tel" placeholder="+91 00000 00000" required />
                </div>
                <div className="form-row">
                  <label className="form-label">Service</label>
                  <select className="form-input" defaultValue="" required>
                    <option value="" disabled>Select a service</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.1rem' }}>
                  <div className="form-row">
                    <label className="form-label">Date</label>
                    <input className="form-input" type="date" required />
                  </div>
                  <div className="form-row">
                    <label className="form-label">Time</label>
                    <input className="form-input" type="time" required />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ marginTop: '0.6rem', width: '100%' }}>
                  Book Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .form-row { display: flex; flex-direction: column; gap: 0.5rem; }
        .form-label { font-size: 0.78rem; letter-spacing: 0.12em; color: var(--color-text-muted); text-transform: uppercase; }
        .form-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1rem;
          color: var(--color-text);
          font-size: 0.92rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          color-scheme: dark;
        }
        .form-input:focus {
          outline: none;
          border-color: var(--color-gold);
          box-shadow: 0 0 0 3px rgba(212,175,55,0.15);
        }
        @media (max-width: 900px) {
          .apt-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
