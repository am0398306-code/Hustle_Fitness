import React from 'react'

export function HustleLogo({ className = 'h-10' }) {
  return (
    <svg
      viewBox="0 0 380 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hustle Fitness"
    >
      {/* Left Tilted Crimson Barbell */}
      <g transform="translate(8, 12) rotate(-14 32 36)">
        <rect x="4" y="31" width="54" height="8" rx="3" fill="#E50914" />
        <rect x="12" y="16" width="9" height="38" rx="3" fill="#E50914" />
        <rect x="24" y="10" width="11" height="50" rx="3.5" fill="#FF1E2D" />
        <rect x="38" y="20" width="8" height="30" rx="2.5" fill="#E50914" />
      </g>

      {/* Center Wordmark: HUSTLE + FITNESS */}
      <g transform="translate(74, 8)">
        {/* HUSTLE in bold italic white */}
        <text
          x="116"
          y="46"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Anton', 'Oswald', Impact, sans-serif"
          fontSize="50"
          fontStyle="italic"
          letterSpacing="3"
        >
          HUSTLE
        </text>
        {/* Sharp lightning/slash accent over S */}
        <polygon points="103,6 122,2 117,11 101,12" fill="#FFFFFF" />
        {/* FITNESS in bold italic crimson */}
        <text
          x="114"
          y="77"
          textAnchor="middle"
          fill="#E50914"
          fontFamily="'Oswald', 'Anton', sans-serif"
          fontWeight="700"
          fontSize="27"
          fontStyle="italic"
          letterSpacing="6"
        >
          FITNESS
        </text>
      </g>

      {/* Right Tilted Crimson Barbell */}
      <g transform="translate(308, 12) rotate(14 32 36)">
        <rect x="6" y="31" width="54" height="8" rx="3" fill="#E50914" />
        <rect x="18" y="20" width="8" height="30" rx="2.5" fill="#E50914" />
        <rect x="29" y="10" width="11" height="50" rx="3.5" fill="#FF1E2D" />
        <rect x="43" y="16" width="9" height="38" rx="3" fill="#E50914" />
      </g>
    </svg>
  )
}

export function HustleEmblem({ className = 'w-12 h-8' }) {
  return (
    <svg
      viewBox="0 0 120 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 28 H110" stroke="#E50914" strokeWidth="6" strokeLinecap="round" />
      <rect x="18" y="16" width="7" height="24" rx="2" fill="#E50914" />
      <rect x="28" y="10" width="8" height="36" rx="2.5" fill="#FF1E2D" />
      <rect x="44" y="8" width="9" height="40" rx="2" fill="#E50914" />
      <rect x="67" y="8" width="9" height="40" rx="2" fill="#E50914" />
      <circle cx="60" cy="36" r="4.5" fill="#FF1E2D" />
      <rect x="84" y="10" width="8" height="36" rx="2.5" fill="#FF1E2D" />
      <rect x="95" y="16" width="7" height="24" rx="2" fill="#E50914" />
    </svg>
  )
}
