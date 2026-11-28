import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Caption, Hints, TopBar } from './components/Chrome'
import { SCENES, captionFor, initState, reducer, type Action, type SceneId } from './state'
import { SCRIPT, SCRIPT_TAIL_MS } from './autoplay'
import { setMuted, unlockAudio } from './sound'
import { useSounds } from './useSounds'
import type { SceneProps } from './scenes/types'
import Intro from './scenes/Intro'
import Prep from './scenes/Prep'
import Quiz from './scenes/Quiz'
import Teacher from './scenes/Teacher'
import License from './scenes/License'
import Usta from './scenes/Usta'
import Outro from './scenes/Outro'

const VIEWS: Record<SceneId, (p: SceneProps) => React.ReactElement> = {
  intro: Intro,
  prep: Prep,
  quiz: Quiz,
  teacher: Teacher,
  license: License,
  usta: Usta,
  outro: Outro,
}

// 1920×1080 sahneyi pencereye sığdırır: video kaydı her ekranda aynı görünür.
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

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function App() {
  const [s, dispatch] = useReducer(reducer, undefined, () => initState())
  const scale = useStageScale()
  const scene = SCENES[s.scene]

  // ----- Ses -----
  const [muted, setMutedState] = useState(false)
  useSounds(s)
  useEffect(() => {
    // Tarayıcı sesi ilk tıklama ya da tuş basımında açar.
    window.addEventListener('pointerdown', unlockAudio)
    window.addEventListener('keydown', unlockAudio)
    return () => {
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }
  }, [])
  useEffect(() => setMuted(muted), [muted])

  // ----- Otomatik demo -----
  const [playing, setPlaying] = useState(false)
  const token = useRef(0)
  const stop = useCallback(() => {
    token.current++
    setPlaying(false)
  }, [])
  const play = useCallback(async () => {
    const t = ++token.current
    setPlaying(true)
    for (const [wait, action] of SCRIPT) {
      await sleep(wait)
      if (token.current !== t) return
      dispatch(action)
    }
    await sleep(SCRIPT_TAIL_MS)
    if (token.current === t) setPlaying(false)
  }, [])

  // Kullanıcı tıklarsa otomatik demo durur (kayıt sırasında yanlışlıkla tıklanmasın diye uyarı ipuçlarda).
  const userDispatch = useCallback(
    (a: Action) => {
      if (playing) stop()
      dispatch(a)
    },
    [playing, stop],
  )

  // ----- Zamanlanmış geçişler -----
  useEffect(() => {
    if (s.machine !== 'running') return
    const t = setTimeout(() => dispatch({ type: 'runDone' }), 2800)
    return () => clearTimeout(t)
  }, [s.machine])

  useEffect(() => {
    if (scene.id !== 'teacher' || !s.teacher.approved) return
    const t = setTimeout(() => dispatch({ type: 'next' }), 1700)
    return () => clearTimeout(t)
  }, [scene.id, s.teacher.approved])

  // ----- Klavye -----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (k === 'arrowright' || k === 'pagedown') {
        stop()
        dispatch({ type: 'next' })
      } else if (k === 'arrowleft' || k === 'pageup') {
        stop()
        dispatch({ type: 'prev' })
      } else if (k === 'r') {
        stop()
        dispatch({ type: 'reset' })
      } else if (k === 'p') {
        if (playing) stop()
        else void play()
      } else if (k === 'm') setMutedState((m) => !m)
      else if (k === 'c') dispatch({ type: 'captions' })
      else if (k === 'h') dispatch({ type: 'hints' })
      else if (k === 'f') {
        if (document.fullscreenElement) void document.exitFullscreen()
        else void document.documentElement.requestFullscreen()
      } else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [play, playing, stop])

  const View = VIEWS[scene.id]
  const showTop = scene.id !== 'intro' && scene.id !== 'outro'

  return (
    <div className="viewport">
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <AnimatePresence>{showTop && <TopBar key="top" step={scene.step} role={scene.role} />}</AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.main
            key={scene.id}
            className={`scene${scene.id === 'outro' ? ' full' : ''}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <View s={s} dispatch={userDispatch} />
          </motion.main>
        </AnimatePresence>

        <Caption text={captionFor(s)} on={s.captions} />
        {s.hints && <Hints playing={playing} muted={muted} />}
      </div>
    </div>
  )
}
