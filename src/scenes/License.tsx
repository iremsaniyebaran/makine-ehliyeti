import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Ban, BellRing, CircleCheckBig, Clock, LockKeyhole } from 'lucide-react'
import { FakeQr } from '../components/Chrome'
import { LICENSE_MACHINES, type LicenseStatus } from '../state'
import type { SceneProps } from './types'

const LABEL: Record<Exclude<LicenseStatus, 'new'>, string> = {
  ok: 'Ehliyetli',
  exam: 'Sınav bekliyor',
  none: 'Ehliyet yok',
  yasak: '18 yaş altına yasak',
}

export default function License({ dispatch }: SceneProps) {
  // Yeni ehliyet önce kilitli görünür, sonra açılır.
  const [opened, setOpened] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setOpened(true), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="license-scene">
      <motion.div
        className="license"
        initial={{ rotateX: 28, y: 80, opacity: 0, scale: 0.92 }}
        animate={{ rotateX: 0, y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="stripe-band" />
        <div className="license-head">
          <div className="t">
            <b>MAKİNE EHLİYETİ</b>
            <span>Okul atölyesi ve staj için yetkinlik belgesi</span>
          </div>
          <div className="no">NO · ME-2026-0142</div>
        </div>
        <div className="license-body">
          <div>
            <div className="photo">AY</div>
            <div className="qr"><FakeQr seed={142} /></div>
          </div>
          <div>
            <div className="lic-name">Ahmet Y.</div>
            <div className="lic-sub">10-B · Makine ve Tasarım Teknolojisi · Örnek Mesleki ve Teknik Anadolu Lisesi</div>
            <div className="lic-grid">
              {LICENSE_MACHINES.map((m) => {
                const st: Exclude<LicenseStatus, 'new'> = m.status === 'new' ? (opened ? 'ok' : 'none') : m.status
                const fresh = m.status === 'new' && opened
                const Icon = st === 'ok' ? CircleCheckBig : st === 'exam' ? Clock : st === 'yasak' ? Ban : LockKeyhole
                return (
                  <motion.div
                    key={m.id}
                    className={`lic-item ${st}${fresh ? ' fresh' : ''}`}
                    animate={fresh ? { scale: [1, 1.06, 1] } : {}}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.span className="ico" key={st} initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} transition={{ duration: 0.35 }}>
                      <Icon size={30} />
                    </motion.span>
                    <div>
                      <b>{m.name}</b>
                      <span>{fresh ? 'Yeni · Ehliyetli' : LABEL[st]}</span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
        <div className="lic-foot">
          <span>Onaylayan: Ayşe Ö., atölye öğretmeni</span>
          <span>Geçerli: okul atölyesi ve MESEM / staj işletmesi</span>
        </div>
      </motion.div>
      <motion.div className="notify-row" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>
        <span><BellRing size={22} /> Veliye bildirildi: “Ahmet sütunlu matkap ehliyeti aldı.”</span>
        <span><Ban size={22} /> Eksantrik pres: yaşı nedeniyle işletmede de kilitli</span>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
        <button className="btn btn-primary" onClick={() => dispatch({ type: 'next' })}>
          Ehliyetle staja git <ArrowRight size={28} strokeWidth={2.6} />
        </button>
      </motion.div>
    </div>
  )
}
