import * as React from 'react'

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const

// BRAND colors exported to be used elsewhere
export const BRAND: Record<string, string> = {
  'tickets-tic': 'light-dark(#2f6b3a, #5ab86b)',
  'formatos-tic': 'light-dark(#2f6b3a, #5ab86b)',
  'openmeld': 'light-dark(#18181b, #e4e4e7)',
  'agroalerta-ai': 'light-dark(#6f4528, #c79367)',
  'rastro': 'light-dark(#2b5b84, #70ade3)',
}

// Legumex Base Emblem (two peaks + soft arc field)
const LegumexEmblem = () => (
  <>
    <path d="M3 17l5.5-9 3.5 5.5 2.5-3.5L21 17" />
    <path d="M4 20.5c5-2 11-2 16 0" />
  </>
)

export const ProjectIcons: Record<string, React.ReactNode> = {
  'tickets-tic': (
    <svg {...svgProps}>
      <path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" />
      <path d="M7 14.5l2.6-4 1.7 2.4 1.5-1.9 2.6 3.5" />
    </svg>
  ),
  'formatos-tic': (
    <svg {...svgProps}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
      <path d="M8.5 17l2.3-3.6 1.4 2 1.3-1.6 2 3.2" />
    </svg>
  ),
  'openmeld': (
    <svg {...svgProps}>
      {/* Central + 3 connected */}
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="4" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M12 7v2" />
      <path d="M7 16l2.5-2" />
      <path d="M17 16l-2.5-2" />
    </svg>
  ),
  'agroalerta-ai': (
    <svg {...svgProps}>
      {/* Coffee leaf/bean with central vein */}
      <path d="M12 3C7 3 4 8 4 12c0 4 3 9 8 9s8-5 8-9c0-4-3-9-8-9z" />
      <path d="M12 21V3" />
      <path d="M12 12c2.5-2.5 5-2 5-2" />
      <path d="M12 12c-2.5 2.5-5 2-5 2" />
    </svg>
  ),
  'rastro': (
    <svg {...svgProps}>
      {/* Map pin with dotted route */}
      <path d="M12 13s5-4.5 5-8a5 5 0 0 0-10 0c0 3.5 5 8 5 8z" />
      <circle cx="12" cy="5" r="1.5" />
      <path strokeDasharray="2 2" d="M12 16v5" />
    </svg>
  )
}

export const TrajectoryIcons: Record<string, React.ReactNode> = {
  'Agroindustria LEGUMEX': (
    <svg {...svgProps}>
      <LegumexEmblem />
    </svg>
  ),
  'Liceo Cristiano Hispanoamericano': (
    <svg {...svgProps}>
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
    </svg>
  ),
  'Universidad Mariano Gálvez': (
    <svg {...svgProps}>
      <path d="M3 21h18M5 21V9M19 21V9M9 21V9M15 21V9M12 21V9M2 9h20L12 2 2 9z" />
    </svg>
  )
}
