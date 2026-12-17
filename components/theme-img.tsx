type Props = {
  light: string
  dark?: string
  alt: string
  width: number
  height: number
  loading?: 'lazy' | 'eager'
  className?: string
}

/**
 * Captura que sigue el tema del portafolio (día/noche) solo con CSS:
 * se renderizan las dos versiones y .theme-img-light/.theme-img-dark deciden cuál se ve.
 * Las imágenes ocultas con display:none y loading="lazy" no se descargan.
 */
export function ThemeImg({ light, dark, alt, width, height, loading = 'lazy', className }: Props) {
  if (!dark) {
    return <img src={light} alt={alt} width={width} height={height} loading={loading} decoding="async" className={className} />
  }
  return (
    <>
      <img src={light} alt={alt} width={width} height={height} loading={loading} decoding="async" className={`theme-img-light${className ? ' ' + className : ''}`} />
      <img src={dark} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={`theme-img-dark${className ? ' ' + className : ''}`} />
    </>
  )
}
