import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { MEB, img, vid } from '../data'
import type { SceneProps } from '../types'

export default function Intro({ next }: SceneProps) {
  const [ended, setEnded] = useState(false)
  return (
    <div className="intro">
      <img className="intro-bg" src={img('M01-pres-bos')} alt="" />
      {!ended && <video className="intro-bg" src={vid('V06-atolye-giris')} autoPlay muted playsInline onEnded={() => setEnded(true)} />}
      <div className="intro-shade" />
      <motion.div className="intro-text" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.7 }}>
        <div className="tag">{MEB.alan} · {MEB.ders}</div>
        <h1>
          Abkant pres
          <br />
          <span>ehliyeti</span>
        </h1>
        <p className="lead">
          Makineye dokunmadan önce burada öğren. Hazırlan, makineyi kontrol et, ilk bükümünü yap, tehlikeleri tanı ve sınavı geç.
          Ehliyetin okul atölyesinde ve MESEM işletmesinde geçerli olur.
        </p>
        <button className="btn primary big" onClick={next}>
          Başla <ArrowRight size={30} strokeWidth={2.6} />
        </button>
        <p className="memo">
          Ocak 2024’te 14 yaşındaki MESEM öğrencisi Arda Tonbul, staj yaptığı fabrikada başında yalnız kaldığı bir sac büküm
          makinesinde hayatını kaybetti. Bu uygulama onun anısına.
        </p>
      </motion.div>
    </div>
  )
}
