import { motion } from 'motion/react'
import { ArrowRight, Drill } from 'lucide-react'
import DrillPress from '../components/DrillPress'
import type { SceneProps } from './types'

const rise = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] as const },
})

export default function Intro({ dispatch }: SceneProps) {
  return (
    <div className="intro">
      <div className="intro-text">
        <motion.div className="intro-tag" {...rise(0)}>
          <Drill size={26} /> MODÜL 1 · SÜTUNLU MATKAP
        </motion.div>
        <motion.h1 className="h1" {...rise(1)}>
          Ahmet,
          <br />
          10. sınıf.
        </motion.h1>
        <motion.p className="lead" style={{ maxWidth: 880 }} {...rise(2)}>
          Makine ve Tasarım Teknolojisi alanında okuyor. Bugün atölyede <b style={{ color: '#f4f1ea' }}>ilk kez</b> sütunlu
          matkap kullanacak. Önce makineyi simülasyonda tanıyacak.
        </motion.p>
        <motion.div {...rise(3)}>
          <button className="btn btn-primary" onClick={() => dispatch({ type: 'next' })}>
            Simülasyona başla <ArrowRight size={30} strokeWidth={2.6} />
          </button>
        </motion.div>
      </div>
      <motion.div
        className="intro-art"
        initial={{ opacity: 0, scale: 0.92, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="spot" />
        <DrillPress machine="idle" guardClosed keyRemoved clamped gloves={false} className="machine-svg" />
      </motion.div>
      <div className="intro-stripe" />
    </div>
  )
}
