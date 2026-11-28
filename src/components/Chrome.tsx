import type { ReactElement } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, UserRound } from 'lucide-react'
import { STEPS } from '../state'

export function TopBar({ step, role }: { step: 0 | 1 | 2 | null; role: string }) {
  return (
    <motion.header className="topbar" initial={{ y: -96 }} animate={{ y: 0 }} exit={{ y: -96 }} transition={{ duration: 0.4 }}>
      <div className="brand">
        <div className="brand-mark" />
        <div className="brand-name">MAKİNE EHLİYETİ</div>
      </div>
      <nav className="stepper" aria-label="Ehliyet adımları">
        {STEPS.map((label, i) => {
          const cls = step === i ? 'active' : step !== null && i < step ? 'done' : ''
          return (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {i > 0 && <div className="step-line" />}
              <div className={`step ${cls}`}>
                <span className="dot">{cls === 'done' ? <Check size={22} strokeWidth={3} /> : i + 1}</span>
                {label}
              </div>
            </div>
          )
        })}
      </nav>
      <div className="role">
        <UserRound size={24} />
        {role}
      </div>
    </motion.header>
  )
}

export function Caption({ text, on }: { text: string; on: boolean }) {
  return (
    <div className="caption-wrap">
      <AnimatePresence mode="wait">
        {on && text && (
          <motion.div
            key={text}
            className="caption"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Hints({ playing, muted }: { playing: boolean; muted: boolean }) {
  return (
    <div className="hints">
      {playing && <span className="rec">● OTOMATİK DEMO</span>}
      <span><b>← →</b> sahne</span>
      <span><b>P</b> otomatik demo</span>
      <span><b>M</b> {muted ? 'ses kapalı' : 'ses açık'}</span>
      <span><b>C</b> altyazı</span>
      <span><b>R</b> baştan</span>
      <span><b>F</b> tam ekran</span>
      <span><b>H</b> gizle</span>
    </div>
  )
}

// Basit, deterministik bir QR görünümü (gerçek bir kod içermez, görsel amaçlı).
export function FakeQr({ seed = 7, size = 202 }: { seed?: number; size?: number }) {
  const n = 25
  const cell = size / n
  let x = seed
  const rand = () => {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    return x / 0x7fffffff
  }
  const finder = (r: number, c: number) => {
    const inBox = (r0: number, c0: number) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7
    return inBox(0, 0) || inBox(0, n - 7) || inBox(n - 7, 0)
  }
  const cells: ReactElement[] = []
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (finder(r, c)) continue
      if (rand() > 0.52) cells.push(<rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill="#16181d" />)
    }
  }
  const Finder = ({ r, c }: { r: number; c: number }) => (
    <g transform={`translate(${c * cell} ${r * cell})`}>
      <rect width={cell * 7} height={cell * 7} fill="#16181d" />
      <rect x={cell} y={cell} width={cell * 5} height={cell * 5} fill="#fff" />
      <rect x={cell * 2} y={cell * 2} width={cell * 3} height={cell * 3} fill="#16181d" />
    </g>
  )
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" aria-label="Ehliyet doğrulama kodu (örnek)">
      {cells}
      <Finder r={0} c={0} />
      <Finder r={0} c={n - 7} />
      <Finder r={n - 7} c={0} />
    </svg>
  )
}
