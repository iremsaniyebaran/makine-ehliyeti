import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion } from 'motion/react'
import { Crosshair } from 'lucide-react'
import { HAZARDS, HAZARD_SECONDS, img } from '../data'
import { Btn, Eyebrow } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

export default function Tehlike({ update, next }: SceneProps) {
  const [started, setStarted] = useState(false)
  const [idx, setIdx] = useState(0)
  const [results, setResults] = useState<(boolean | null)[]>([])
  const [mark, setMark] = useState<{ x: number; y: number } | null>(null)
  const [left, setLeft] = useState(HAZARD_SECONDS)
  const box = useRef<HTMLDivElement>(null)
  const done = idx >= HAZARDS.length

  const advance = (found: boolean | null) => {
    const r = [...results, found]
    setResults(r)
    setTimeout(() => {
      setMark(null)
      setLeft(HAZARD_SECONDS)
      if (r.length >= HAZARDS.length) update({ hazards: r })
      setIdx((i) => i + 1)
    }, 700)
  }

  useEffect(() => {
    if (!started || done || mark) return
    if (left <= 0) {
      advance(null)
      return
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, left, done, mark])

  const onClick = (e: MouseEvent) => {
    if (mark || done || !box.current) return
    const r = box.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    const hit = HAZARDS[idx].boxes.some(([x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2)
    sfx.tick()
    setMark({ x, y })
    advance(hit)
  }

  return (
    <div className="two-col">
      <aside className="side">
        <Eyebrow>Adım 4 · Tehlike algısı</Eyebrow>
        <h2>Tehlikeyi bul</h2>
        <p className="muted">
          Bu fotoğraflar okulda değil, bir MESEM işletmesindeki eski bir abkant preste çekildi. Her fotoğrafta bir tehlike var. Gördüğün anda
          üzerine tıkla. Her fotoğraf için tek tıklama hakkın ve {HAZARD_SECONDS} saniyen var.
        </p>
        <div className="hz-dots">
          {HAZARDS.map((_, i) => (
            <i key={i} className={i < results.length ? 'done' : i === idx && started ? 'cur' : ''} />
          ))}
        </div>
        <div className="side-foot">
          {!started ? (
            <Btn onClick={() => setStarted(true)}>Teste başla</Btn>
          ) : done ? (
            <Btn onClick={next}>Teorik sınava geç</Btn>
          ) : (
            <span className="timer">{left} sn</span>
          )}
        </div>
      </aside>

      <div className="photo-stage">
        {!started ? (
          <div className="hz-intro">
            <Crosshair size={80} />
            <span>6 fotoğraf · tek tıklama · {HAZARD_SECONDS} saniye</span>
          </div>
        ) : done ? (
          <div className="hz-intro">
            <span>Test bitti. Hangi tehlikeleri yakaladığını en sondaki raporda göreceksin.</span>
          </div>
        ) : (
          <div className="hz-photo" ref={box} onClick={onClick}>
            <motion.img key={idx} src={img(HAZARDS[idx].img)} alt="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
            <div className="hz-bar" style={{ width: `${(left / HAZARD_SECONDS) * 100}%` }} />
            {mark && <span className="hz-mark" style={{ left: `${mark.x * 100}%`, top: `${mark.y * 100}%` }} />}
          </div>
        )}
      </div>
    </div>
  )
}
