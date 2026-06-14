import React from 'react'
import { useReveal } from '../hooks'

const team = [
  { role: 'Senior Hair Stylist', name: 'Rahul Desai', bio: '12+ years shaping signature looks for executives and creatives alike.', tags: ['Precision Cuts', 'Texture'], photo: '/images/avatar_male_1.png' },
  { role: 'Color Specialist', name: 'Megha Joshi', bio: 'Trained in Milan — balayage, global colour and grey blending expert.', tags: ['Balayage', 'Color Correction'], photo: '/images/avatar_female_1.png' },
  { role: 'Beard Expert', name: 'Imran Sheikh', bio: 'Master of the hot-towel shave and sculpted beard artistry.', tags: ['Beard Design', 'Hot Towel'], photo: '/images/avatar_male_2.png' },
  { role: 'Spa Specialist', name: 'Tanya Bhatt', bio: 'Certified therapist specializing in scalp and facial treatments.', tags: ['Facials', 'Scalp Therapy'], photo: '/images/avatar_female_2.png' },
]

function TeamCard({ member, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${i * 0.08}s`, perspective: '1200px' }}>
      <div className="flip-card" tabIndex={0} style={{ height: '320px', cursor: 'pointer' }}>
        <div className="flip-inner">
          {/* Front */}
          <div className="flip-face glass" style={{ borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', textAlign: 'center' }}>
            <div
              style={{
                width: 84, height: 84, borderRadius: '50%',
                backgroundImage: `url(${member.photo})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                border: '1px solid var(--color-border)',
                marginBottom: '1.2rem',
              }}
            />
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-cream)' }}>{member.name}</h3>
            <div className="eyebrow" style={{ marginTop: '0.6rem', marginBottom: 0 }}>{member.role}</div>
          </div>

          {/* Back */}
          <div className="flip-face flip-back glass-strong" style={{ borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '1.6rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--color-cream)', marginBottom: '0.6rem' }}>{member.name}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>{member.bio}</p>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.2rem', flexWrap: 'wrap' }}>
              {member.tags.map((t) => (
                <span key={t} style={{ fontSize: '0.72rem', padding: '0.35rem 0.8rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)', color: 'var(--color-gold)' }}>{t}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', fontSize: '1.1rem' }}>
              {['📷', '📘', '🐦'].map((icon, idx) => (
                <span
                  key={idx}
                  style={{
                    width: 38, height: 38, borderRadius: '50%',
                    border: '1px solid var(--color-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s ease', cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-gold)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  {icon}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .flip-card { position: relative; }
        .flip-inner {
          position: relative; width: 100%; height: 100%;
          transition: transform 0.7s var(--ease-out-expo);
          transform-style: preserve-3d;
        }
        .flip-card:hover .flip-inner, .flip-card:focus-within .flip-inner { transform: rotateY(180deg); }
        .flip-face {
          position: absolute; inset: 0;
          backface-visibility: hidden;
        }
        .flip-back { transform: rotateY(180deg); }
      `}</style>
    </div>
  )
}

export default function Team() {
  const headRef = useReveal()
  return (
    <section id="team" className="section">
      <div className="container">
        <div ref={headRef} className="reveal text-center mx-auto" style={{ maxWidth: '680px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Meet The Artists</div>
          <h2 className="section-title">
            Our Expert <span className="gold-text">Team</span>
          </h2>
          <p className="section-sub mx-auto">
            Hover to flip each card and meet the hands behind every transformation.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.4rem',
            marginTop: '3rem',
          }}
        >
          {team.map((m, i) => (
            <TeamCard key={m.name} member={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
