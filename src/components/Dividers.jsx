import React from 'react'

export function WaveDivider({ flip = false }) {
  return (
    <svg
      className={`divider ${flip ? 'divider-flip' : ''}`}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M0,40 C240,100 480,0 720,40 C960,80 1200,20 1440,60 L1440,120 L0,120 Z">
        <animate
          attributeName="d"
          dur="14s"
          repeatCount="indefinite"
          values="
            M0,40 C240,100 480,0 720,40 C960,80 1200,20 1440,60 L1440,120 L0,120 Z;
            M0,60 C240,20 480,100 720,60 C960,20 1200,80 1440,40 L1440,120 L0,120 Z;
            M0,40 C240,100 480,0 720,40 C960,80 1200,20 1440,60 L1440,120 L0,120 Z
          "
        />
      </path>
    </svg>
  )
}

export function CurveDivider({ flip = false }) {
  return (
    <svg
      className={`divider ${flip ? 'divider-flip' : ''}`}
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M0,0 C480,100 960,100 1440,0 L1440,100 L0,100 Z" />
    </svg>
  )
}
