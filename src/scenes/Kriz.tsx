import { useEffect, useRef, useState } from 'react'
import { Siren, Undo2 } from 'lucide-react'
import { CRISIS, img, vid, type CrisisCard, type CrisisId, type Mistake } from '../data'
import { Btn, Eyebrow } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

const shuffle = <T,>(a: T[]) => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

// Öğrencinin sırasını değerlendirir. Sonuç yalnızca en sondaki raporda görünür.
export function evaluateCrisis(order: CrisisId[], timedOut: boolean): Mistake[] {
  const out: Mistake[] = []
  const M = CRISIS.mistakes
  const has = (id: CrisisId) => order.includes(id)
  const add = (id: string, m: { title: string; why: string }, critical: boolean) => out.push({ id: `kriz-${id}`, ...m, critical })

  if (!has('A1')) add('A1', timedOut ? M.a1Timeout : M.a1Missing, true)
  else if (order[0] !== 'A1') add('A1', M.a1NotFirst, true)

  for (const c of CRISIS.cards) {
    if (c.trap && has(c.id)) add(c.id, { title: `“${c.text}”`, why: c.trap.why }, c.trap.critical)
  }

  if (!has('A2')) add('A2', M.a2Missing, false)
  if (!has('A3')) add('A3', M.a3Missing, false)
  if (has('A4') && (!has('A1') || order.indexOf('A4') < order.indexOf('A1'))) add('A4', M.a4BeforeA1, false)
  if (!has('A5')) add('A5', M.a5Missing, false)
  if (!has('A6')) add('A6', M.a6Missing, false)
  return out
}

export default function Kriz({ addMistake, update, next }: SceneProps) {
  const [cards] = useState<CrisisCard[]>(() => shuffle(CRISIS.cards))
  const [phase, setPhase] = useState<'intro' | 'live' | 'done'>('intro')
  const [order, setOrder] = useState<CrisisId[]>([])
  const [left, setLeft] = useState(CRISIS.seconds)
  const [videoEnded, setVideoEnded] = useState(false)
  const orderRef = useRef(order)
  orderRef.current = order

  const finish = (timedOut: boolean) => {
    const final = orderRef.current
    update({ crisisOrder: final, crisisTimedOut: timedOut })
    evaluateCrisis(final, timedOut).forEach(addMistake)
    setPhase('done')
  }

  useEffect(() => {
    if (phase !== 'live') return
    if (left <= 0) {
      finish(true)
      return
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, left])

  const start = () => {
    sfx.alarm()
    setPhase('live')
  }
  const pick = (id: CrisisId) => {
    if (phase !== 'live' || order.includes(id)) return
    sfx.tick()
    setOrder((o) => [...o, id])
  }
  const undo = () => {
    if (phase !== 'live' || order.length === 0) return
    sfx.tick()
    setOrder((o) => o.slice(0, -1))
  }
  const text = (id: CrisisId) => CRISIS.cards.find((c) => c.id === id)!.text

  return (
    <div className="kriz">
      <aside className="side">
        <Eyebrow>Adım 5 · Kriz anı</Eyebrow>
        <h2>Kriz anı</h2>
        {phase === 'intro' ? (
          <p className="muted">{CRISIS.intro} Süren {CRISIS.seconds} saniye.</p>
        ) : (
          <>
            <div className="kriz-media">
              {videoEnded || phase === 'done' ? (
                <img src={img(CRISIS.after)} alt="" />
              ) : (
                <video src={vid(CRISIS.video)} autoPlay muted playsInline onEnded={() => setVideoEnded(true)} />
              )}
              {phase === 'live' && <div className="hz-bar" style={{ width: `${(left / CRISIS.seconds) * 100}%` }} />}
            </div>
            {CRISIS.scenario.map((p) => (
              <p key={p} className="kriz-text">{p}</p>
            ))}
          </>
        )}
        <div className="side-foot">
          {phase === 'intro' && <Btn onClick={start}>Başla</Btn>}
          {phase === 'live' && <span className="timer">{left} sn</span>}
          {phase === 'done' && <Btn onClick={next}>Teorik sınava geç</Btn>}
        </div>
      </aside>

      <div className="kriz-cards">
        {phase === 'intro' ? (
          <div className="hz-intro">
            <Siren size={80} />
            <span>{CRISIS.seconds} saniye</span>
          </div>
        ) : phase === 'done' ? (
          <div className="hz-intro">
            <span>{CRISIS.done}</span>
          </div>
        ) : (
          <>
            <p className="kriz-task">{CRISIS.task}</p>
            <div className="kriz-grid">
              {cards.map((c) => {
                const n = order.indexOf(c.id)
                return (
                  <button key={c.id} className={`kriz-card${n >= 0 ? ' picked' : ''}`} onClick={() => pick(c.id)} disabled={n >= 0}>
                    {n >= 0 && <span className="kriz-n">{n + 1}</span>}
                    {c.text}
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>

      <aside className="kriz-order">
        <h4>Benim sıram</h4>
        <ol>
          {order.map((id, i) => (
            <li key={id}>
              <span className="kriz-n">{i + 1}</span>
              {text(id)}
            </li>
          ))}
        </ol>
        {phase === 'live' && (
          <div className="col">
            <Btn kind="ghost" onClick={undo} disabled={order.length === 0}>
              <Undo2 size={22} /> Son eylemi geri al
            </Btn>
            <Btn onClick={() => finish(false)}>Bitirdim</Btn>
          </div>
        )}
      </aside>
    </div>
  )
}
