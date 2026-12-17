import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import World from './World'
import Overlay from './ui/Overlay'
import { TouchSparkles } from './ui/TouchSparkles'
import { setAmbience } from './audio/ambience'
import { REEL, reel } from './night/tod'
import { ReelOverlay } from './night/Reel'

// ?q=low | medium | high (default high). Lower it on laptops with integrated graphics.
const quality = new URLSearchParams(window.location.search).get('q') || 'high'

export default function App() {
  const [exploring, setExploring] = useState(false)

  useEffect(() => {
    setAmbience(true)
    const unlock = () => { setAmbience(true); window.removeEventListener('pointerdown', unlock) }
    window.addEventListener('pointerdown', unlock, { once: true, passive: true })
    return () => window.removeEventListener('pointerdown', unlock)
  }, [])

  useEffect(() => {
    if (exploring) return
    const timer = setTimeout(() => setExploring(true), 20000)
    return () => clearTimeout(timer)
  }, [exploring])

  return (
    <>
      <div style={{ position: 'fixed', inset: 0 }}>
      <Canvas
        frameloop="always"
        shadows
        dpr={[1, quality === 'low' ? 1.25 : 1.75]}
        gl={{ preserveDrawingBuffer: REEL, antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
      >
        <Suspense fallback={null}>
          <World quality={quality} />
          {exploring && (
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
      {exploring && <TouchSparkles />}
      {!exploring && (
        <button
          onClick={() => setExploring(true)}
          style={{
            position: 'fixed',
            bottom: 24,
            right: 20,
            zIndex: 60,
            padding: '10px 18px',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.28)',
            background: 'rgba(10, 12, 18, 0.55)',
            color: '#fff',
            fontFamily: 'Manrope, sans-serif',
            fontSize: 13,
            fontWeight: 600,
            backdropFilter: 'blur(8px)',
            cursor: 'pointer',
          }}
        >
          Explore Garden →
        </button>
      )}
      {exploring && (
        <button
          onClick={() => { reel.t = 0; setExploring(false) }}
          style={{
            position: 'fixed',
            bottom: 24,
            left: 20,
            zIndex: 60,
            padding: '9px 16px',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.28)',
            background: 'rgba(10, 12, 18, 0.55)',
            color: '#fff',
            fontFamily: 'Manrope, sans-serif',
            fontSize: 13,
            fontWeight: 600,
            backdropFilter: 'blur(8px)',
            cursor: 'pointer',
          }}
        >
          ▶ Auto View
        </button>
      )}
      {!exploring && REEL ? <ReelOverlay /> : <Overlay />}
    </>
  )
}
