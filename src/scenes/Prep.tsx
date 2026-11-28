import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  CircleCheckBig,
  Glasses,
  Hand,
  KeyRound,
  Lock,
  OctagonAlert,
  Play,
  Ribbon,
  ShieldCheck,
  Shirt,
  TriangleAlert,
  ClipboardList,
} from 'lucide-react'
import DrillPress from '../components/DrillPress'
import { MEB_PROGRAM } from '../config'
import { BLOCK_REASONS, CHECKS, MISTAKE_LABEL, PPE, type CheckKey, type PpeKey } from '../state'
import type { SceneProps } from './types'

const PPE_ICON: Record<PpeKey, typeof Glasses> = { gozluk: Glasses, eldiven: Hand, sac: Ribbon, onluk: Shirt }
const CHECK_ICON: Record<CheckKey, typeof Glasses> = { kapak: ShieldCheck, mengene: Lock, anahtar: KeyRound }

export default function Prep({ s, dispatch }: SceneProps) {
  const { machine } = s
  const busy = machine === 'running' || machine === 'accident'

  const badge =
    machine === 'running'
      ? { cls: 'run', text: 'ÇALIŞIYOR' }
      : machine === 'accident'
        ? { cls: 'stop', text: 'ACİL DURDURMA' }
        : machine === 'blocked'
          ? { cls: 'warn', text: 'HAZIRLIK EKSİK' }
          : machine === 'done'
            ? { cls: 'run', text: 'DELİK AÇILDI' }
            : { cls: '', text: 'BEKLEMEDE' }

  return (
    <div className="prep">
      <div className="panel machine-stage">
        <div className="floor" />
        <div className="floor-line" />
        <div className={`status-badge ${badge.cls}`}>
          <span className="led" /> {badge.text}
        </div>
        <div className="module-label">
          MODÜL 1 · SÜTUNLU MATKAP
          <small>{MEB_PROGRAM}</small>
        </div>
        <DrillPress
          machine={machine}
          guardClosed={s.checks.kapak}
          keyRemoved={s.checks.anahtar}
          clamped={s.checks.mengene}
          gloves={s.ppe.eldiven}
          className="machine-svg"
        />
        <AnimatePresence>
          {s.mistakes.length > 0 && (
            <motion.div className="mistake-chip" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ClipboardList size={22} /> Öğretmen raporuna eklendi: {MISTAKE_LABEL[s.mistakes[0]]}
              {s.mistakes.length > 1 ? ` ve ${s.mistakes.length - 1} hata daha` : ''}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="panel checklist">
        <div className="checklist-head">
          <h2 className="h3">Hazırlık kontrolü</h2>
          <span style={{ fontSize: 20, color: 'var(--muted)' }}>Çalıştırmadan önce</span>
        </div>

        <div className="group-label">KİŞİSEL KORUYUCU DONANIM</div>
        <div className="ppe-grid">
          {PPE.map((p) => {
            const Icon = PPE_ICON[p.key]
            const on = s.ppe[p.key]
            return (
              <button
                key={p.key}
                className={`toggle${on ? ' on' : ''}${p.trap ? ' trap' : ''}${s.blocked.includes(p.key) ? ' missing' : ''}`}
                onClick={() => dispatch({ type: 'ppe', key: p.key })}
                disabled={busy}
                aria-pressed={on}
              >
                <span className="ico"><Icon size={30} /></span>
                <span className="t">
                  <b>{p.label}</b>
                  <span>{p.hint}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="group-label">MAKİNE KONTROLÜ</div>
        <div className="check-rows">
          {CHECKS.map((c) => {
            const Icon = CHECK_ICON[c.key]
            const on = s.checks[c.key]
            return (
              <button
                key={c.key}
                className={`toggle${on ? ' on' : ''}${s.blocked.includes(c.key) ? ' missing' : ''}`}
                onClick={() => dispatch({ type: 'check', key: c.key })}
                disabled={busy}
                aria-pressed={on}
              >
                <span className="ico"><Icon size={26} /></span>
                <span className="t"><b>{c.label}</b></span>
                <span className="state">{on ? c.safe : c.unsafe}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {machine === 'blocked' && (
            <motion.div key="blocked" className="blocked" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: [20, -8, 6, 0] }} exit={{ opacity: 0 }}>
              <TriangleAlert size={30} />
              <div>
                <b>Makine çalışmadı: {s.blocked.length} eksik var.</b>
                <span>
                  {BLOCK_REASONS[s.blocked[0]].title}. {BLOCK_REASONS[s.blocked[0]].why}
                  {s.blocked.length > 1 ? ' Sarı işaretlileri düzelt.' : ''}
                </span>
              </div>
            </motion.div>
          )}
          {machine === 'done' && (
            <motion.div key="done" className="success-note" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <CircleCheckBig size={34} /> Doğru hazırlık, temiz delik. Sınava hazırsın.
            </motion.div>
          )}
        </AnimatePresence>

        <div className="start-row">
          {machine === 'done' ? (
            <button className="btn btn-primary" onClick={() => dispatch({ type: 'next' })}>
              Ehliyet sınavına geç <ArrowRight size={30} strokeWidth={2.6} />
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => dispatch({ type: 'start' })} disabled={busy}>
              <Play size={28} fill="currentColor" /> {machine === 'running' ? 'Delme işlemi…' : 'Makineyi çalıştır'}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {machine === 'accident' && (
          <motion.div
            className="alarm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25, delay: 1.0 } }}
            exit={{ opacity: 0, pointerEvents: 'none', transition: { duration: 0.2 } }}
          >
            <motion.div
              className="alarm-card"
              initial={{ scale: 0.85, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 22, delay: 1.1 } }}
              exit={{ scale: 0.95, opacity: 0, transition: { duration: 0.2 } }}
            >
              <div className="alarm-top" />
              <div className="alarm-body">
                <motion.div className="alarm-icon" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>
                  <OctagonAlert size={92} strokeWidth={2.2} />
                </motion.div>
                <div>
                  <div className="alarm-kicker">ACİL DURDURMA · SİMÜLASYON</div>
                  <div className="alarm-title">Dönen makinede eldiven kullanılmaz.</div>
                  <p className="alarm-text">
                    Eldiven dönen mandrene ya da uca takılır ve eli saniyeler içinde makineye çeker. Sütunlu matkapta çıplak
                    elle çalışılır; parça elle değil, mengeneyle tutulur.
                  </p>
                  <div className="alarm-foot">
                    <span className="alarm-log"><ClipboardList size={22} /> Hata, öğretmen raporuna kaydedildi</span>
                    <button className="btn btn-danger" onClick={() => dispatch({ type: 'dismiss' })}>
                      Anladım, tekrar dene
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
