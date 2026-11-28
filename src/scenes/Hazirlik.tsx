import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Shirt } from 'lucide-react'
import { GEAR, MEB, img, type Gear } from '../data'
import { Btn, Eyebrow, Modal } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

export default function Hazirlik({ addMistake, next }: SceneProps) {
  const [on, setOn] = useState<Record<string, boolean>>({})
  const [open, setOpen] = useState<Gear | null>(null)

  const toggle = (g: Gear) => {
    sfx.tick()
    setOn((s) => ({ ...s, [g.id]: !s[g.id] }))
  }

  const finish = () => {
    GEAR.forEach((g) => {
      if (!!on[g.id] !== g.wear) addMistake({ id: `kkd-${g.id}`, ...g.mistake })
    })
    next()
  }

  const count = Object.values(on).filter(Boolean).length

  return (
    <div className="two-col">
      <aside className="side">
        <Eyebrow>Adım 1 · Hazırlık</Eyebrow>
        <h2>Makineye geçmeden önce ne giyiyorsun?</h2>
        <p className="muted">
          Abkant preste çalışırken üzerinde olması gerekenleri seç. Olmaması gerekenleri seçme. Bir parçaya tıklayınca büyür ve
          ne işe yaradığı yazar.
        </p>
        <div className="meb-box">
          <b>MEB öğrenme birimi</b>
          {MEB.birim1}
        </div>
        <div className="side-foot">
          <div className="counter">
            <Shirt size={26} /> Üzerinde: <b>{count}</b>
          </div>
          <Btn onClick={finish}>
            Hazırım <ArrowRight size={26} strokeWidth={2.6} />
          </Btn>
        </div>
      </aside>

      <div className="gear-grid">
        {GEAR.map((g, i) => (
          <motion.button
            key={g.id}
            className={`gear${on[g.id] ? ' sel' : ''}`}
            onClick={() => setOpen(g)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 * i }}
          >
            <img src={img(g.img)} alt="" />
            <span className="gear-name">{g.name}</span>
            {on[g.id] && <span className="badge">Üzerinde</span>}
          </motion.button>
        ))}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)}>
        {open && (
          <div className="detail">
            <img src={img(open.img)} alt="" />
            <div className="detail-text">
              <Eyebrow>Kişisel koruyucu donanım</Eyebrow>
              <h3>{open.name}</h3>
              <p>{open.info}</p>
              <div className="row">
                <Btn
                  kind={on[open.id] ? 'ghost' : 'primary'}
                  onClick={() => {
                    toggle(open)
                    setOpen(null)
                  }}
                >
                  {on[open.id] ? 'Üzerimden çıkar' : 'Üzerime al'}
                </Btn>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
