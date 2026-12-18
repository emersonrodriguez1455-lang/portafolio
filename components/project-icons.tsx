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
  'soporte-ti': 'light-dark(#2b6a78, #6fc0cf)',
  'formatos-tic': 'light-dark(#2f6b3a, #5ab86b)',
  'openmeld': 'light-dark(#18181b, #e4e4e7)',
  'agroalerta-ai': 'light-dark(#6f4528, #c79367)',
  'rastro': 'light-dark(#2b5b84, #70ade3)',
}

/** Color del botón principal (Demo / landing / APK): tono propio de cada sistema, con texto blanco (contraste AA). */
export const BTN: Record<string, string> = {
  'tickets-tic': '#2f6f3e',
  'formatos-tic': '#2f6f3e',
  'agroalerta-ai': '#5a3420',
  openmeld: '#2f2f35',
  rastro: '#2b5b84',
  'soporte-ti': '#2b6a78',
}

export const LOGOS: Record<string, string> = {
  'tickets-tic': '/logos/legumex.png',
  'soporte-ti': '/logos/soporte-ti.svg',
  'formatos-tic': '/logos/legumex.png',
  'Agroindustria LEGUMEX': '/logos/legumex.png',
  'openmeld': '/logos/openmeld.svg',
  'agroalerta-ai': '/logos/agroalerta.svg',
  'rastro': '/logos/rastro.svg',
}

export function ProjectLogo({ id, size = 20 }: { id: string; size?: number }) {
  const src = LOGOS[id]
  if (!src) return null

  // Map project id to data-logo for CSS rules
  let dataLogo = id
  if (id === 'tickets-tic' || id === 'formatos-tic' || id === 'Agroindustria LEGUMEX') {
    dataLogo = 'legumex'
  } else if (id === 'soporte-ti') {
    dataLogo = 'soporte'
  } else if (id === 'agroalerta-ai') {
    dataLogo = 'agroalerta'
  }

  return (
    <span 
      className="brand-logo" 
      data-logo={dataLogo}
      style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        width: Math.round(size * 1.5),
        height: size,
        flex: 'none' 
      }}
    >
      <img className="logo-base" 
        src={src} 
        alt="" 
        aria-hidden="true" 
        width={Math.round(size * 1.5)}
        height={size}
        decoding="async"
        style={{ objectFit: 'contain', width: '100%', height: '100%' }}
      />
      <img className="logo-fill" 
        src={src} 
        alt="" 
        aria-hidden="true" 
        width={Math.round(size * 1.5)}
        height={size}
        decoding="async"
        style={{ objectFit: 'contain', width: '100%', height: '100%' }}
      />
    </span>
  )
}

export const TrajectoryIcons: Record<string, React.ReactNode> = {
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
