import * as React from 'react'

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const

export const ProjectIcons: Record<string, React.ReactNode> = {
  'tickets-tic': (
    <svg {...svgProps}>
      <path d="M4 7h16v10H4z" />
      <path d="M4 11h3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2h3" />
      <path d="M9 7V4h6v3" />
    </svg>
  ),
  'formatos-tic': (
    <svg {...svgProps}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15l2 2 4-4" />
    </svg>
  ),
  'openmeld': (
    <svg {...svgProps}>
      <circle cx="12" cy="5" r="3" />
      <circle cx="5" cy="19" r="3" />
      <circle cx="19" cy="19" r="3" />
      <path d="M7.5 16.5L10 10" />
      <path d="M16.5 16.5L14 10" />
      <path d="M8 19h8" />
    </svg>
  ),
  'agroalerta-ai': (
    <svg {...svgProps}>
      <path d="M12 3C7 3 4 8 4 12c0 4 3 9 8 9s8-5 8-9c0-4-3-9-8-9z" />
      <path d="M12 21V12" />
      <path d="M12 12c2.5-2.5 5-2 5-2" />
      <path d="M3 3h4v4M21 3h-4v4M3 21h4v-4M21 21h-4v-4" />
    </svg>
  ),
  'rastro': (
    <svg {...svgProps}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

export const TrajectoryIcons: Record<string, React.ReactNode> = {
  'Agroindustria LEGUMEX': (
    <svg {...svgProps}>
      <path d="M4 10h16v10H4z" />
      <path d="M8 10V6h8v4" />
      <path d="M12 10v10" />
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
