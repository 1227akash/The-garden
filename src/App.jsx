import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import World from './World'
import Overlay from './ui/Overlay'
import { TouchSparkles } from './ui/TouchSparkles'
import { GardenLoader } from './ui/GardenLoader'
import { setAmbience } from './audio/ambience'
import { REEL, reel } from './night/tod'
import { ReelOverlay } from './night/Reel'

import { useValley } from './store'

// Default to 'low' for smooth 60-120fps on all devices; pass ?q=medium or ?q=high for heavier detail
const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent))
const quality = new URLSearchParams(window.location.search).get('q') || 'low'

const glassBtn = {
  padding: '8px 14px',
  borderRadius: 999,
  border: '1px solid rgba(255, 255, 255, 0.24)',
  background: 'rgba(255, 255, 255, 0.1)',
  color: '#fff',
  fontFamily: 'Manrope, sans-serif',
  fontSize: 12.5,
  fontWeight: 600,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
}

export default function App() {
  const [mode, setMode] = useState('reel') // 'reel' | 'done' | 'explore'
  const { sound, set } = useValley()

  const toggleSound = () => {
    const next = !sound
    setAmbience(next)
    set({ sound: next })
  }

  useEffect(() => {
    setAmbience(true)
    const unlock = () => {
      setAmbience(true)
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('touchstart', unlock)
      window.removeEventListener('keydown', unlock)
    }
    window.addEventListener('pointerdown', unlock, { once: true, passive: true })
    window.addEventListener('touchstart', unlock, { once: true, passive: true })
    window.addEventListener('keydown', unlock, { once: true, passive: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('touchstart', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  useEffect(() => {
    if (mode !== 'reel') return
    const timer = setTimeout(() => setMode('done'), 20000)
    return () => clearTimeout(timer)
  }, [mode])

  return (
    <>
      <div style={{ position: 'fixed', inset: 0 }}>
      <Canvas
        frameloop="always"
        shadows={!isMobile}
        dpr={[1, isMobile ? 1 : 1.35]}
        gl={{ preserveDrawingBuffer: REEL, antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
      >
        <Suspense fallback={null}>
          <World quality={quality} />
          {mode === 'explore' && (
            <OrbitControls
              enableDamping
              dampingFactor={0.05}
              enablePan
              enableZoom
              enableRotate
              minDistance={2}
              maxDistance={160}
              maxPolarAngle={Math.PI * 0.48}
            />
          )}
        </Suspense>
      </Canvas>
      </div>
      {mode === 'explore' && <TouchSparkles />}
      <GardenLoader />
      {mode !== 'reel' && (
        <div style={{ position: 'fixed', top: 16, right: 16, left: 16, zIndex: 70, display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 8 }}>
          <button onClick={toggleSound} style={glassBtn} aria-pressed={sound}>
            {sound ? '🔊 Sound On' : '🔇 Sound Off'}
          </button>
          <button onClick={() => { reel.t = 0; reel.active = true; setMode('reel') }} style={glassBtn}>
            ▶ Play Reel
          </button>
          {mode !== 'explore' && (
            <button onClick={() => { reel.active = false; setMode('explore') }} style={glassBtn}>
              🌸 Explore Garden
            </button>
          )}
        </div>
      )}
      {mode === 'reel' && REEL && <ReelOverlay />}
    </>
  )
}
