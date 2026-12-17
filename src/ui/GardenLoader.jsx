import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'

export function GardenLoader() {
  const { active, progress } = useProgress()
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  const [minDone, setMinDone] = useState(false)

  useEffect(() => {
    const minT = setTimeout(() => setMinDone(true), 1800)
    const maxT = setTimeout(() => { setFading(true); setTimeout(() => setVisible(false), 800) }, 6000)
    return () => { clearTimeout(minT); clearTimeout(maxT) }
  }, [])

  useEffect(() => {
    if (minDone && !active && progress >= 100) {
      const t1 = setTimeout(() => setFading(true), 150)
      const t2 = setTimeout(() => setVisible(false), 950)
      return () => { clearTimeout(t1); clearTimeout(t2) }
    }
  }, [minDone, active, progress])

  if (!visible) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at 50% 45%, #1c1630 0%, #0b0e17 75%)',
        color: '#fff',
        fontFamily: 'Manrope, system-ui, sans-serif',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div style={{ position: 'relative', width: 84, height: 84, animation: 'gl-spin 7s linear infinite' }}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <span
            key={deg}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50% 0 50% 50%',
              background: 'linear-gradient(135deg, #ff85a1 0%, #ffd166 100%)',
              opacity: 0.88,
              transform: `rotate(${deg}deg) scale(0.62)`,
              filter: 'drop-shadow(0 0 12px rgba(255, 133, 161, 0.65))',
            }}
          />
        ))}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 18,
            height: 18,
            margin: -9,
            borderRadius: '50%',
            background: '#fff3b0',
            boxShadow: '0 0 20px #ffd166, 0 0 40px #ff85a1',
          }}
        />
      </div>

      <div style={{ marginTop: 24, fontSize: 13, letterSpacing: 2.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
        Blooming Garden… {Math.round(progress)}%
      </div>

      <div style={{ marginTop: 12, width: 160, height: 3, borderRadius: 99, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
        <div
          style={{
            width: `${Math.max(8, progress)}%`,
            height: '100%',
            borderRadius: 99,
            background: 'linear-gradient(90deg, #ff85a1, #ffd166)',
            transition: 'width 0.3s ease-out',
          }}
        />
      </div>

      <style>{`
        @keyframes gl-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
