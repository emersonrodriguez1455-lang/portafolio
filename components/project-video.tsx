'use client'

import { useState, useRef, useEffect } from 'react'

export function ProjectVideo({
  src,
  poster,
  autoPlay,
  muted,
  loop,
  playsInline
}: {
  src: string
  poster?: string
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  playsInline?: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const [isPlaying, setIsPlaying] = useState(autoPlay || false)
  const [isMuted, setIsMuted] = useState(muted || false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState('0:00')
  const [duration, setDuration] = useState('0:00')
  const [showControls, setShowControls] = useState(false)

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => {
      setProgress((video.currentTime / video.duration) * 100 || 0)
      setCurrentTime(formatTime(video.currentTime))
    }

    const handleLoadedMetadata = () => {
      setDuration(formatTime(video.duration))
    }
    
    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
    }
  }, [])

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation()
    const value = parseFloat(e.target.value)
    if (videoRef.current) {
      videoRef.current.currentTime = (value / 100) * videoRef.current.duration
      setProgress(value)
    }
  }

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
  }

  return (
    <div 
      ref={containerRef}
      className="project-video-container"
      style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', background: '#000' }}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline={playsInline ?? true}
        {...({ 'webkit-playsinline': 'true' } as Record<string, string>)}
        disablePictureInPicture
        preload="metadata"
        className="project-video-el"
      />
      
      <div 
        className={`video-controls ${!isPlaying || showControls ? 'visible' : ''}`}
        style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          right: 10,
          height: 36,
          background: 'color-mix(in srgb, var(--surface) 94%, transparent)',
          border: '0.5px solid var(--hairline-card)',
          borderRadius: 999,
          display: 'flex',
          alignItems: 'center',
          padding: '0 4px',
          gap: 8,
          opacity: (!isPlaying || showControls) ? 1 : 0,
          transition: 'opacity 0.2s',
          pointerEvents: (!isPlaying || showControls) ? 'auto' : 'none'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={togglePlay}
          aria-label={isPlaying ? "Pausar" : "Reproducir"}
          style={{
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            color: 'var(--text)',
            cursor: 'pointer'
          }}
        >
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="4" width="4" height="16"></rect>
              <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          )}
        </button>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <input 
            type="range" 
            min="0" 
            max="100" 
            step="0.1"
            value={progress}
            onChange={handleSeek}
            aria-label="Buscar en el video"
            className="video-progress"
            style={{
              width: '100%',
              height: 3,
              appearance: 'none',
              background: `linear-gradient(to right, var(--text) ${progress}%, var(--video-track, var(--line)) ${progress}%)`,
              borderRadius: 3,
              cursor: 'pointer'
            }}
          />
        </div>

        <div style={{ 
          fontFamily: 'var(--font-sans, sans-serif)', 
          fontVariantNumeric: 'tabular-nums', 
          fontSize: 12, 
          color: 'var(--text)',
          whiteSpace: 'nowrap'
        }}>
          {`${currentTime} / ${duration}`}
        </div>

        <button 
          onClick={toggleMute}
          aria-label={isMuted ? "Activar sonido" : "Silenciar"}
          style={{
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            color: 'var(--text)',
            cursor: 'pointer'
          }}
        >
          {isMuted ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
          )}
        </button>

        <button 
          onClick={toggleFullscreen}
          aria-label="Pantalla completa"
          style={{
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            color: 'var(--text)',
            cursor: 'pointer'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
          </svg>
        </button>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .video-progress::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 0;
          height: 0;
        }
        .video-progress::-moz-range-thumb {
          width: 0;
          height: 0;
          border: 0;
        }
        @media (max-width: 768px) {
          .video-controls { opacity: 1 !important; pointer-events: auto !important; }
        }
      `}} />
    </div>
  )
}
