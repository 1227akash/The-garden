import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import World from './World'
import Overlay from './ui/Overlay'
import { TouchSparkles } from './ui/TouchSparkles'
import { REEL } from './night/tod'
import { ReelOverlay } from './night/Reel'

// ?q=low | medium | high (default high). Lower it on laptops with integrated graphics.
const quality = new URLSearchParams(window.location.search).get('q') || 'high'

export default function App() {
  return (
    <>
      <div style={{ position: 'fixed', inset: 0 }}>
      <Canvas
        frameloop={REEL ? 'never' : 'always'}
        shadows
        dpr={[1, quality === 'low' ? 1.25 : 1.75]}
        gl={{ preserveDrawingBuffer: REEL, antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
      >
        <Suspense fallback={null}>
          <World quality={quality} />
          {!REEL && (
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
      {!REEL && <TouchSparkles />}
      {REEL ? <ReelOverlay /> : <Overlay />}
    </>
  )
}
