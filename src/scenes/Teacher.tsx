import { AnimatePresence, motion } from 'motion/react'
import { Check, Stamp } from 'lucide-react'
import {
  CLASS_MISTAKES,
  MISTAKE_LABEL,
  QUESTIONS,
  RUBRIC_LEVELS,
  STUDENTS,
  TEACHER_CHECKS,
  rubricApprovable,
  type RubricLevel,
} from '../state'
import type { SceneProps } from './types'

export default function Teacher({ s, dispatch }: SceneProps) {
  const allChecked = rubricApprovable(s)
  const max = Math.max(...CLASS_MISTAKES.map((m) => m.count))
  const ahmetMistakes = s.mistakes.length ? s.mistakes.map((m) => MISTAKE_LABEL[m]) : ['Yok']

  return (
    <div className="teacher">
      <div className="panel class-panel">
        <div className="class-head">
          <div>
            <div className="eyebrow">ATÖLYE ÖĞRETMENİ PANELİ</div>
            <div className="h2" style={{ fontSize: 48, marginTop: 4 }}>10-B · Sütunlu matkap</div>
          </div>
          <div className="meta">Simülasyon · Sınav · Onay</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {STUDENTS.map((st, i) => {
            const isAhmet = i === 0
            const progress = isAhmet && s.teacher.approved ? 3 : st.progress
            const status = isAhmet && s.teacher.approved ? 'Ehliyetli' : st.status
            const tone = isAhmet && s.teacher.approved ? 'ok' : st.tone
            return (
              <motion.div
                key={st.name}
                className={`srow${isAhmet ? ' focus' : ''}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <div className="avatar">{st.initials}</div>
                <div className="sname">{st.name}</div>
                <div className="pbar">
                  {[0, 1, 2].map((k) => (
                    <i key={k} className={k < progress ? 'on' : ''} />
                  ))}
                </div>
                <span className={`chip ${tone}`}>{status}</span>
              </motion.div>
            )
          })}
        </div>
        <div style={{ marginTop: 'auto' }}>
          <div className="group-label" style={{ marginBottom: 10 }}>SINIFIN SİMÜLASYONDA EN SIK YAPTIĞI HATALAR</div>
          <div className="bars">
            {CLASS_MISTAKES.map((m, i) => (
              <div className="bar" key={m.label}>
                <span>{m.label}</span>
                <div className="track">
                  <motion.div
                    className="fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${(m.count / max) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                  />
                </div>
                <b>{m.count}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="paper-panel approve-card">
        <div className="approve-who">
          <div className="avatar">AY</div>
          <div>
            <div className="h3" style={{ fontSize: 44 }}>Ahmet Y.</div>
            <div style={{ fontSize: 22, color: '#5b6170' }}>Gözetimli ilk kullanım · Sütunlu matkap</div>
          </div>
        </div>
        <div className="facts">
          <div className="fact">
            <span>Ehliyet sınavı</span>
            <b>{s.quiz.done ? s.quiz.score : 5}/{QUESTIONS.length}</b>
          </div>
          <div className={`fact${s.mistakes.length ? ' bad' : ''}`}>
            <span>Simülasyondaki hata</span>
            <b style={{ fontSize: ahmetMistakes[0].length > 14 ? 26 : 34 }}>{ahmetMistakes[0]}</b>
          </div>
        </div>
        <div className="group-label" style={{ color: '#6b6f78' }}>BECERİ DEĞERLENDİRME · DERECELİ PUANLAMA ANAHTARI</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {TEACHER_CHECKS.map((label, i) => {
            const level = s.teacher.levels[i]
            return (
              <div key={label} className={`rubric-row${level === 2 ? ' on' : level === 0 ? ' bad' : ''}`}>
                <span className="rubric-label">{label}</span>
                <div className="rubric-levels">
                  {RUBRIC_LEVELS.map((name, l) => (
                    <button
                      key={name}
                      className={`rlevel l${l}${level === l ? ' sel' : ''}`}
                      onClick={() => dispatch({ type: 'teacherLevel', index: i, level: l as RubricLevel })}
                    >
                      {level === l && <Check size={16} strokeWidth={3.5} />} {name}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <button
          className="btn btn-primary"
          style={{ marginTop: 'auto', background: allChecked ? undefined : '#d9d1bf' }}
          disabled={!allChecked || s.teacher.approved}
          onClick={() => dispatch({ type: 'approve' })}
        >
          <Stamp size={30} /> {s.teacher.approved ? 'Onaylandı' : 'Ehliyeti onayla'}
        </button>

        <AnimatePresence>
          {s.teacher.approved && (
            <motion.div
              className="stamp"
              initial={{ scale: 2.4, rotate: -24, opacity: 0 }}
              animate={{ scale: 1, rotate: -12, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            >
              ONAYLANDI
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
