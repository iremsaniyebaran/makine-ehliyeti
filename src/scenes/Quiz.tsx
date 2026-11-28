import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, BadgeCheck, BookOpenCheck, CircleCheck, CircleX, Lightbulb, OctagonAlert, RotateCcw } from 'lucide-react'
import DrillPress from '../components/DrillPress'
import { MEB_PROGRAM } from '../config'
import { QUESTIONS, criticalMissed, quizPassed } from '../state'
import type { SceneProps } from './types'

const LETTERS = ['A', 'B', 'C', 'D']

export default function Quiz({ s, dispatch }: SceneProps) {
  const { idx, picked, score, done } = s.quiz
  const q = QUESTIONS[idx]
  const total = QUESTIONS.length
  const passed = quizPassed(s)

  return (
    <div className="quiz">
      <motion.div className="paper-panel quiz-card" layout transition={{ duration: 0.35 }}>
        <div className="quiz-head">
          <div className="eyebrow" style={{ color: '#a8361b' }}>EHLİYET SINAVI · SÜTUNLU MATKAP</div>
          <div className="quiz-progress" aria-label={`Soru ${idx + 1} / ${total}`}>
            {QUESTIONS.map((qq, i) => (
              <i
                key={i}
                className={`${done || i < idx || (i === idx && picked !== null) ? 'done' : i === idx ? 'cur' : ''}${qq.critical ? ' crit' : ''}`}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 22 }}
            >
              <div className="kazanim">
                <BookOpenCheck size={22} />
                <span><b>KAZANIM</b> {q.kazanim}</span>
                {q.critical && <span className="crit-chip"><OctagonAlert size={18} /> KRİTİK SORU</span>}
              </div>
              <div className="quiz-q">
                <span style={{ color: '#a8361b' }}>{idx + 1}.</span> {q.q}
              </div>
              <div className={q.figure ? 'quiz-split' : undefined}>
                {q.figure && (
                  <div className="quiz-figure">
                    <DrillPress machine="idle" guardClosed keyRemoved={false} clamped gloves={false} className="machine-svg" />
                    <span>Simülasyon görseli</span>
                  </div>
                )}
                <div className="options">
                  {q.options.map((o, i) => {
                    let cls = ''
                    if (picked !== null) {
                      if (i === q.correct) cls = 'right'
                      else if (i === picked) cls = 'wrong'
                      else cls = 'dim'
                    }
                    return (
                      <motion.button
                        key={o}
                        className={`option ${cls}`}
                        onClick={() => dispatch({ type: 'pick', option: i })}
                        animate={cls === 'wrong' ? { x: [0, -10, 10, -6, 6, 0] } : {}}
                        transition={{ duration: 0.4 }}
                      >
                        <span className="letter">{LETTERS[i]}</span>
                        {o}
                        {cls === 'right' && <CircleCheck className="mark" size={40} color="#1f6b3a" />}
                        {cls === 'wrong' && <CircleX className="mark" size={40} color="#a8361b" />}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
              <AnimatePresence>
                {picked !== null && (
                  <motion.div className="why" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <Lightbulb size={30} />
                    <span>{q.why}</span>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="quiz-foot">
                <button className="btn btn-primary" disabled={picked === null} onClick={() => dispatch({ type: 'quizNext' })}>
                  {idx === total - 1 ? 'Sonucu gör' : 'Sonraki soru'} <ArrowRight size={28} strokeWidth={2.6} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="result" className="result" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
              <ScoreRing score={score} total={total} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {passed ? (
                  <span className="pass-chip"><BadgeCheck size={28} /> GEÇTİ</span>
                ) : (
                  <span className="pass-chip" style={{ background: '#a8361b' }}>TEKRAR</span>
                )}
                <div className="h2">{passed ? 'Sınav tamam.' : criticalMissed(s) ? 'Kritik soruda hata.' : 'Geçme puanının altında.'}</div>
                <p style={{ fontSize: 30, lineHeight: 1.4, color: '#4a4f5a' }}>
                  {passed
                    ? 'Son adım: atölye öğretmeni, Ahmet’in makineyi ilk kez kendi gözetiminde kullanmasını izleyip değerlendirecek.'
                    : criticalMissed(s)
                      ? 'Sürücü sınavındaki ağır hata gibi: kritik bir güvenlik sorusunda hata yapan, puanı ne olursa olsun ehliyet alamaz.'
                      : 'Hatalı cevapların açıklamalarını gözden geçir ve sınavı tekrar al.'}
                </p>
                <div className="meb-note">{MEB_PROGRAM} · Sorular kazanımlara bağlı</div>
                <div>
                  {passed ? (
                    <button className="btn btn-primary" onClick={() => dispatch({ type: 'next' })}>
                      Öğretmen onayına gönder <ArrowRight size={28} strokeWidth={2.6} />
                    </button>
                  ) : (
                    <button className="btn btn-primary" onClick={() => dispatch({ type: 'quizRetry' })}>
                      <RotateCcw size={28} strokeWidth={2.6} /> Sınavı tekrar al
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

function ScoreRing({ score, total }: { score: number; total: number }) {
  const r = 150
  const c = 2 * Math.PI * r
  const pct = score / total
  return (
    <div className="ring-wrap">
      <svg viewBox="0 0 360 360" width="360" height="360">
        <circle cx="180" cy="180" r={r} fill="none" stroke="#e8e2d4" strokeWidth="26" />
        <motion.circle
          cx="180" cy="180" r={r}
          fill="none" stroke="#3dbe7a" strokeWidth="26" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
          transform="rotate(-90 180 180)"
        />
      </svg>
      <div className="ring-num">
        <div>
          <b>{score}/{total}</b>
          <span>doğru cevap</span>
        </div>
      </div>
    </div>
  )
}
