import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'

export const STEPS = ['Hazırlık', 'Makine kontrolü', 'Büküm', 'Tehlike algısı', 'Kriz anı', 'Teorik sınav', 'Ehliyet'] as const

export function TopBar({ step }: { step: number }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" />
        <b>MAKİNE EHLİYETİ</b>
        <span className="brand-sub">Abkant pres</span>
      </div>
      <nav className="steps" aria-label="Adımlar">
        {STEPS.map((s, i) => (
          <div key={s} className={`stp${i === step ? ' on' : i < step ? ' done' : ''}`}>
            <span className="n">{i + 1}</span>
            {s}
          </div>
        ))}
      </nav>
    </header>
  )
}

export function Modal({ open, onClose, children, wide }: { open: boolean; onClose?: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className={`modal${wide ? ' wide' : ''}`}
            initial={{ y: 30, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            {onClose && (
              <button className="modal-x" aria-label="Kapat" onClick={onClose}>
                <X size={30} />
              </button>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Bir videoyu bir kez oynatır, bitince onEnd çağrılır.
export function Clip({ src, onEnd, className }: { src: string; onEnd?: () => void; className?: string }) {
  return <video key={src} className={className} src={src} autoPlay muted playsInline onEnded={onEnd} />
}

export function Btn({ children, onClick, disabled, kind = 'primary' }: { children: ReactNode; onClick?: () => void; disabled?: boolean; kind?: 'primary' | 'ghost' | 'choice' }) {
  return (
    <button className={`btn ${kind}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>
}
