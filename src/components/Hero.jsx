import React, { Suspense, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import HeroScene from '../three/HeroScene'
import { useMouseParallax } from '../hooks'

function BeforeAfterSlider() {
  const [pos, setPos] = useState(50)
  const containerRef = useRef(null)
  const dragging = useRef(false)

  const updateFromEvent = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect()
    let pct = ((clientX - rect.left) / rect.width) * 100
    pct = Math.max(0, Math.min(100, pct))
    setPos(pct)
  }

  return (
    <div
      ref={containerRef}
      className="ba-slider"
      onMouseDown={(e) => { dragging.current = true; updateFromEvent(e.clientX) }}
      onMouseMove={(e) => dragging.current && updateFromEvent(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => updateFromEvent(e.touches[0].clientX)}
      onTouchMove={(e) => updateFromEvent(e.touches[0].clientX)}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '4 / 5',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        cursor: 'ew-resize',
        userSelect: 'none',
      }}
    >
      {/* After image (full) */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/haircut_after.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        }}
      >
        <span style={{ position: 'absolute', top: 18, right: 18, fontSize: '0.72rem', letterSpacing: '0.2em', color: 'var(--color-gold-bright)', textTransform: 'uppercase' }}>After</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'rgba(243,213,122,0.18)', padding: '0 0 1rem', display: 'none' }}>Style</span>
      </div>

      {/* Before image (clipped) */}
      <div
        style={{
          position: 'absolute', inset: 0,
          clipPath: `inset(0 ${100 - pos}% 0 0)`,
          backgroundImage: 'url(/images/haircut_before.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        }}
      >
        <span style={{ position: 'absolute', top: 18, left: 18, fontSize: '0.72rem', letterSpacing: '0.2em', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Before</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'rgba(245,241,232,0.1)', padding: '0 0 1rem', display: 'none' }}>Plain</span>
      </div>

      {/* Handle */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${pos}%`,
          width: 2,
          background: 'var(--color-gold)',
          boxShadow: '0 0 20px rgba(212,175,55,0.8)',
        }}
      >
        <div
          style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 44, height: 44, borderRadius: '50%',
            background: 'var(--color-gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 30px rgba(212,175,55,0.6)',
            fontSize: '1rem', color: '#1a1500', fontWeight: 700,
          }}
        >
          ⇆
        </div>
      </div>

      {/* Animated glow ring */}
      <div
        style={{
          position: 'absolute',
          top: '-20%', left: '-20%', right: '-20%', bottom: '-20%',
          background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.25), transparent 60%)',
          pointerEvents: 'none',
          animation: 'pulseGlow 5s ease-in-out infinite',
        }}
      />
    </div>
  )
}

export default function Hero() {
  const mouse = useMouseParallax()

  return (
    <section
      id="home"
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '6rem',
      }}
    >
      {/* Animated gradient mesh background */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(circle at 20% 25%, rgba(212,175,55,0.22), transparent 45%),
            radial-gradient(circle at 80% 20%, rgba(243,213,122,0.14), transparent 50%),
            radial-gradient(circle at 50% 90%, rgba(122,106,58,0.25), transparent 55%),
            linear-gradient(160deg, #0b0a08 0%, #14110c 50%, #0b0a08 100%)
          `,
          backgroundSize: '200% 200%',
          animation: 'gradientMesh 22s ease-in-out infinite',
          zIndex: 0,
        }}
      />

      {/* 3D scene */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <Suspense fallback={null}>
          <HeroScene mouse={mouse} />
        </Suspense>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: 'clamp(2rem, 5vw, 5rem)',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{
              transform: `translate(${mouse.x * -10}px, ${mouse.y * -8}px)`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            <div className="eyebrow">Premium Grooming Studio</div>
            <h1 className="section-title" style={{ fontSize: 'clamp(2.6rem, 6.4vw, 5rem)' }}>
              Transform Your Style{' '}
              <span className="gold-text">With Elegance</span>
            </h1>
            <p className="section-sub" style={{ marginTop: '1.4rem', maxWidth: '520px' }}>
              Premium haircuts, beard styling, spa treatments and grooming experiences —
              crafted by master stylists in a sanctuary of refined luxury.
            </p>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2.4rem', flexWrap: 'wrap' }}>
              <a href="#appointment" className="btn btn-primary">
                Book Appointment
              </a>
              <a href="#services" className="btn btn-outline">
                Explore Services
              </a>
            </div>

            <div style={{ display: 'flex', gap: '2.4rem', marginTop: '3.2rem', flexWrap: 'wrap' }}>
              {[
                ['10+', 'Years Experience'],
                ['5000+', 'Happy Clients'],
                ['4.9', 'Average Rating'],
              ].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 700 }} className="gold-text">
                    {num}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: before/after slider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            style={{
              transform: `translate(${mouse.x * 14}px, ${mouse.y * 10}px)`,
              transition: 'transform 0.3s ease-out',
            }}
            className="gradient-border glass"
          >
            <div style={{ padding: '1rem' }}>
              <BeforeAfterSlider />
              <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.8rem', letterSpacing: '0.05em' }}>
                Drag to compare — real client transformation
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--color-text-dim)',
          fontSize: '0.7rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
        }}
      >
        Scroll
        <div style={{
          width: 1, height: 36,
          background: 'linear-gradient(180deg, var(--color-gold), transparent)',
          animation: 'scrollLine 2s ease-in-out infinite',
        }} />
      </motion.div>

      <style>{`
        @keyframes gradientMesh {
          0%, 100% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; opacity: 0; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          51% { transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
        }
        @media (max-width: 980px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
