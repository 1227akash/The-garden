import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'

const LETTERS = ['L', 'O', 'A', 'D', 'I', 'N', 'G']

export function GardenLoader() {
  const { active, progress } = useProgress()
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)
  const [minDone, setMinDone] = useState(false)

  useEffect(() => {
    const minT = setTimeout(() => setMinDone(true), 1800)
    const maxT = setTimeout(() => { setFading(true); setTimeout(() => setVisible(false), 700) }, 6000)
    return () => { clearTimeout(minT); clearTimeout(maxT) }
  }, [])

  useEffect(() => {
    if (minDone && !active && progress >= 100) {
      const t1 = setTimeout(() => setFading(true), 150)
      const t2 = setTimeout(() => setVisible(false), 850)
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
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.7s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div style={{ textAlign: 'center', fontFamily: "'Manrope', sans-serif" }}>
        {LETTERS.map((ch, i) => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              margin: '0 6px',
              color: '#fff',
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: 4,
              animation: `blur-text 1.5s ${i * 0.2}s infinite linear alternate`,
            }}
          >
            {ch}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes blur-text {
          0% { filter: blur(0px); opacity: 1; }
          100% { filter: blur(4px); opacity: 0.35; }
        }
      `}</style>
    </div>
  )
}
