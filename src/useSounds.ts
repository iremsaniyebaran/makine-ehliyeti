import { useEffect, useRef } from 'react'
import { QUESTIONS, SCENES, ustaLogged, type State } from './state'
import { sfx } from './sound'

// Sesler durum değişikliklerinden çalınır. Böylece elle tıklarken de,
// otomatik demoda da aynı sesler aynı anda gelir.
export function useSounds(s: State) {
  const prev = useRef(s)

  useEffect(() => {
    const p = prev.current
    prev.current = s
    if (p === s) return

    // Sahne değiştiyse sadece geçiş sesleri
    if (p.scene !== s.scene) {
      sfx.whoosh()
      if (SCENES[s.scene].id === 'license') sfx.unlock(1.1)
      return
    }

    // Simülasyon
    if (p.machine !== s.machine) {
      if (s.machine === 'accident') sfx.accident()
      else if (s.machine === 'blocked') sfx.blocked()
      else if (s.machine === 'running') sfx.machineRun()
      else if (s.machine === 'done') sfx.success()
      else if (p.machine === 'accident' || p.machine === 'blocked') sfx.tick()
    }
    if (p.ppe !== s.ppe || p.checks !== s.checks) sfx.tick()

    // Sınav
    if (p.quiz.picked === null && s.quiz.picked !== null) {
      if (QUESTIONS[s.quiz.idx].correct === s.quiz.picked) sfx.correct()
      else sfx.wrong()
    }
    if (!p.quiz.done && s.quiz.done) sfx.success()

    // Öğretmen
    if (p.teacher.checks !== s.teacher.checks) sfx.tick()
    if (!p.teacher.approved && s.teacher.approved) sfx.stamp()

    // Usta
    if (p.usta.open !== s.usta.open && s.usta.open === 'pres') sfx.warn()
    if (p.usta.steps !== s.usta.steps) {
      if (!ustaLogged(p) && ustaLogged(s)) sfx.chime()
      else sfx.tick()
    }
  }, [s])
}
