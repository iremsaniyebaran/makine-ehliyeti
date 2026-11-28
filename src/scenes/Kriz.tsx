import { useEffect, useRef, useState } from 'react'
import { Siren, Undo2 } from 'lucide-react'
import { CRISIS, img, type CrisisId, type CrisisPoint, type Mistake } from '../data'
import { Btn, Eyebrow, Modal } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

const pct = (b: [number, number, number, number]) => ({
  left: `${b[0] * 100}%`,
  top: `${b[1] * 100}%`,
  width: `${(b[2] - b[0]) * 100}%`,
  height: `${(b[3] - b[1]) * 100}%`,
})

const shuffle = <T,>(a: T[]) => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

const action = (id: CrisisId) => CRISIS.actions.find((a) => a.id === id)!

// Öğrencinin sırasını değerlendirir. Sonuç yalnızca en sondaki raporda görünür.
export function evaluateCrisis(order: CrisisId[], timedOut: boolean): Mistake[] {
  const out: Mistake[] = []
  const M = CRISIS.mistakes
  const has = (id: CrisisId) => order.includes(id)
  const add = (id: string, m: { title: string; why: string }, critical: boolean) => out.push({ id: `kriz-${id}`, ...m, critical })

  if (!has('A1')) add('A1', timedOut ? M.a1Timeout : M.a1Missing, true)
  else if (order[0] !== 'A1') add('A1', M.a1NotFirst, true)

  for (const a of CRISIS.actions) {
    if (a.trap && has(a.id)) add(a.id, { title: `“${a.text}”`, why: a.trap.why }, a.trap.critical)
  }

  if (!has('A2')) add('A2', M.a2Missing, false)
  if (!has('A3')) add('A3', M.a3Missing, false)
  if (has('A4') && (!has('A1') || order.indexOf('A4') < order.indexOf('A1'))) add('A4', M.a4BeforeA1, false)
  if (!has('A5')) add('A5', M.a5Missing, false)
  if (!has('A6')) add('A6', M.a6Missing, false)
  return out
}

export default function Kriz({ addMistake, update, next }: SceneProps) {
  const [phase, setPhase] = useState<'intro' | 'live' | 'done'>('intro')
  const [order, setOrder] = useState<CrisisId[]>([])
  const [left, setLeft] = useState(CRISIS.seconds)
  const [open, setOpen] = useState<{ point: CrisisPoint; choices: CrisisId[] } | null>(null)
  const orderRef = useRef(order)
  orderRef.current = order

  const finish = (timedOut: boolean) => {
    const final = orderRef.current
    setOpen(null)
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
  // Nokta seçildikten sonra işaretlenmez; tekrar tıklanabilir. Düğme sırası her açılışta karışır.
  const openPoint = (p: CrisisPoint) => {
    if (phase !== 'live') return
    sfx.tick()
    setOpen({ point: p, choices: shuffle(p.actions) })
  }
  const choose = (id: CrisisId) => {
    sfx.tick()
    setOrder((o) => (o.includes(id) ? o : [...o, id]))
    setOpen(null)
  }
  const undo = () => {
    if (phase !== 'live' || order.length === 0) return
    sfx.tick()
    setOrder((o) => o.slice(0, -1))
  }

  return (
    <div className="two-col">
      <aside className="side kriz-side">
        <Eyebrow>Adım 5 · Kriz anı</Eyebrow>
        <h2>Kriz anı</h2>
        {phase === 'intro' ? (
          <p className="muted">{CRISIS.intro} Süren {CRISIS.seconds} saniye.</p>
        ) : (
          <>
            {CRISIS.scenario.map((p) => (
              <p key={p} className="kriz-text">{p}</p>
            ))}
            {phase === 'live' && (
              <div className="kriz-timer">
                <div className="kriz-bar"><i style={{ width: `${(left / CRISIS.seconds) * 100}%` }} /></div>
                <span className="timer">{left} sn</span>
              </div>
            )}
            <div className="kriz-order">
              <h4>Benim sıram</h4>
              <ol>
                {order.map((id, i) => (
                  <li key={id}>
                    <span className="kriz-n">{i + 1}</span>
                    {action(id).text}
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
        <div className="side-foot">
          {phase === 'intro' && <Btn onClick={start}>Başla</Btn>}
          {phase === 'live' && (
            <>
              <Btn kind="ghost" onClick={undo} disabled={order.length === 0}>
                <Undo2 size={22} /> Son eylemi geri al
              </Btn>
              <Btn onClick={() => finish(false)}>Bitirdim</Btn>
            </>
          )}
          {phase === 'done' && <Btn onClick={next}>Teorik sınava geç</Btn>}
        </div>
      </aside>

      <div className="photo-stage">
        {phase === 'intro' ? (
          <div className="hz-intro">
            <Siren size={80} />
            <span>{CRISIS.seconds} saniye</span>
          </div>
        ) : (
          <>
            <img src={img(CRISIS.photo)} alt="Arıza anında abkant pres" />
            {phase === 'live' &&
              CRISIS.points.flatMap((p) =>
                [p.box, ...(p.boxes ?? [])].map((b, i) => (
                  <button key={`${p.id}-${i}`} className="hot" style={pct(b)} onClick={() => openPoint(p)} aria-label={p.name}>
                    {i === 0 && <span className="hot-label">{p.name}</span>}
                  </button>
                )),
              )}
            {phase === 'live' && <p className="kriz-task">{CRISIS.task}</p>}
            {phase === 'done' && (
              <div className="hz-intro kriz-done">
                <span>{CRISIS.done}</span>
              </div>
            )}
          </>
        )}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} wide>
        {open && (
          <div className="detail">
            <img className="detail-media" src={img(open.point.img)} alt="" />
            <div className="detail-text">
              <Eyebrow>Ne yaparsın?</Eyebrow>
              <h3>{open.point.name}</h3>
              <div className="col">
                {open.choices.map((id) => (
                  <Btn key={id} kind="choice" onClick={() => choose(id)}>
                    {action(id).text}
                  </Btn>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
