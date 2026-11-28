import { motion } from 'motion/react'
import { EVENT_NAME, TEAM_NAME } from '../config'
import type { SceneProps } from './types'

export default function Outro(_: SceneProps) {
  return (
    <div className="outro">
      <motion.div className="outro-band" initial={{ x: '-100%' }} animate={{ x: 0 }} transition={{ duration: 0.8 }} />
      <motion.div className="outro-band b" initial={{ x: '100%' }} animate={{ x: 0 }} transition={{ duration: 0.8 }} />
      <motion.div
        className="quote"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Hiçbir çocuk, kullanmayı öğrenmediği bir makinenin başında <em>yalnız kalmasın.</em>
      </motion.div>
      <motion.div className="sign" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <div className="brand-mark" />
        <b>MAKİNE EHLİYETİ</b>
        <span>· {TEAM_NAME} · {EVENT_NAME}</span>
      </motion.div>
    </div>
  )
}
