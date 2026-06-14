import React from 'react'
import { useScrollProgress } from '../hooks'

export function ScrollProgressBar() {
  const progress = useScrollProgress()
  return (
    <div
      className="scroll-progress"
      style={{ width: `${progress * 100}%` }}
    />
  )
}

export function NoiseOverlay() {
  return <div className="noise-overlay" />
}

/** Reusable blurred blob decoration */
export function Blob({ top, left, right, bottom, size = 400, color = 'rgba(212,175,55,0.35)' }) {
  return (
    <div
      className="blob"
      style={{
        top, left, right, bottom,
        width: size,
        height: size,
        background: color,
      }}
    />
  )
}
