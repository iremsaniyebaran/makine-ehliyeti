import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { TopBar } from './ui'
import { emptyRun, type Run, type SceneProps } from './types'
import type { Mistake } from './data'
import { setMuted, unlockAudio, sfx } from './sound'
import Intro from './scenes/Intro'
import Hazirlik from './scenes/Hazirlik'
import Kontrol from './scenes/Kontrol'
import Bukum from './scenes/Bukum'
import Tehlike from './scenes/Tehlike'
import Kriz from './scenes/Kriz'
import Sinav from './scenes/Sinav'
import Sonuc from './scenes/Sonuc'

const SCENES = [Intro, Hazirlik, Kontrol, Bukum, Tehlike, Kriz, Sinav, Sonuc]

// 1920×1080 sabit sahne, pencereye göre ölçeklenir.
function useStageScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return scale
}

export default function App() {
  const scale = useStageScale()
  const [scene, setScene] = useState(0)
  const [run, setRun] = useState<Run>(emptyRun)
  const [muted, setMutedState] = useState(false)

  useEffect(() => {
    window.addEventListener('pointerdown', unlockAudio)
    window.addEventListener('keydown', unlockAudio)
    return () => {
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }
  }, [])
  useEffect(() => setMuted(muted), [muted])

  const addMistake = useCallback((m: Mistake) => {
    setRun((r) => (r.mistakes.some((x) => x.id === m.id) ? r : { ...r, mistakes: [...r.mistakes, m] }))
  }, [])
  const update = useCallback((patch: Partial<Run>) => setRun((r) => ({ ...r, ...patch })), [])
  const next = useCallback(() => {
    sfx.whoosh()
    setScene((s) => Math.min(s + 1, SCENES.length - 1))
  }, [])
  const restart = useCallback(() => {
    setRun(emptyRun())
    setScene(0)
  }, [])

  // Sunum için gizli kısayollar: Shift + ← / → sahne değiştirir, M sesi kapatır.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === 'ArrowRight') setScene((s) => Math.min(s + 1, SCENES.length - 1))
      else if (e.shiftKey && e.key === 'ArrowLeft') setScene((s) => Math.max(s - 1, 0))
      else if (e.key.toLowerCase() === 'm') setMutedState((m) => !m)
      else if (e.key.toLowerCase() === 'f') {
        if (document.fullscreenElement) void document.exitFullscreen()
        else void document.documentElement.requestFullscreen?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const View = SCENES[scene]
  const props: SceneProps = { run, addMistake, update, next, restart }

  return (
    <div className="viewport">
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {scene > 0 && <TopBar step={scene - 1} />}
        <AnimatePresence mode="wait">
          <motion.main
            key={scene}
            className={`scene${scene === 0 ? ' full' : ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <View {...props} />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  )
}
