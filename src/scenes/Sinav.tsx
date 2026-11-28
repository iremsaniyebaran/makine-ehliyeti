import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, BookOpenCheck } from 'lucide-react'
import { MEB, QUESTIONS } from '../data'
import { Btn, Eyebrow } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

const L = ['A', 'B', 'C', 'D']

export default function Sinav({ update, next }: SceneProps) {
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(QUESTIONS.map(() => null))
  const q = QUESTIONS[idx]
  const picked = answers[idx]

  const go = () => {
    if (idx < QUESTIONS.length - 1) return setIdx(idx + 1)
    update({ answers })
    next()
  }

  return (
    <div className="quiz-wrap">
      <div className="quiz">
        <div className="quiz-head">
          <Eyebrow>Adım 6 · Teorik sınav · Soru {idx + 1} / {QUESTIONS.length}</Eyebrow>
          <div className="qdots">
            {QUESTIONS.map((_, i) => (
              <i key={i} className={i === idx ? 'cur' : answers[i] !== null ? 'done' : ''} />
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="quiz-body">
            <div className="kazanim">
              <BookOpenCheck size={20} /> MEB öğrenme birimi: {q.birim === 1 ? MEB.birim1 : MEB.birim2}
            </div>
            <h2 className="q">{q.q}</h2>
            <div className="opts">
              {q.options.map((o, i) => (
                <button
                  key={o}
                  className={`opt${picked === i ? ' sel' : ''}`}
                  onClick={() => {
                    sfx.tick()
                    const a = [...answers]
                    a[idx] = i
                    setAnswers(a)
                  }}
                >
                  <span className="L">{L[i]}</span>
                  {o}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="quiz-foot">
          <span className="muted small">Cevapların ve açıklamaları sınavın sonunda gösterilir.</span>
          <Btn disabled={picked === null} onClick={go}>
            {idx < QUESTIONS.length - 1 ? 'Sonraki soru' : 'Sınavı bitir'} <ArrowRight size={26} strokeWidth={2.6} />
          </Btn>
        </div>
      </div>
    </div>
  )
}
