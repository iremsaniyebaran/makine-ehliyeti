import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  Ban,
  BatteryFull,
  Check,
  ChevronRight,
  CircleCheckBig,
  Clock,
  Eye,
  LockKeyhole,
  MessageSquareWarning,
  Signal,
  TriangleAlert,
  Users,
  Wifi,
  X,
} from 'lucide-react'
import { SAW_STEPS, ustaLogged } from '../state'
import type { SceneProps } from './types'

type RowTone = 'ok' | 'exam' | 'none' | 'sup' | 'yasak'

export default function Usta({ s, dispatch }: SceneProps) {
  const logged = ustaLogged(s)
  const open = s.usta.open

  const rows: { id: string; name: string; tone: RowTone; note: string }[] = [
    { id: 'matkap', name: 'Sütunlu matkap', tone: 'ok', note: 'Ehliyetli · kullanabilir' },
    { id: 'torna', name: 'Torna', tone: 'ok', note: 'Ehliyetli · kullanabilir' },
    {
      id: 'testere',
      name: 'Şerit testere',
      tone: logged ? 'sup' : 'none',
      note: logged ? 'Gözetimli kullanım 1/3' : 'Ehliyet yok · yalnız bırakma',
    },
    { id: 'pres', name: 'Eksantrik pres', tone: 'yasak', note: '18 yaş altı · çalıştırılamaz' },
  ]

  const Icon = (t: RowTone) =>
    t === 'ok' ? CircleCheckBig : t === 'exam' ? Clock : t === 'sup' ? Users : t === 'yasak' ? Ban : LockKeyhole

  return (
    <div className="usta">
      <div className="usta-text">
        <div className="eyebrow">MESEM / STAJ · ÖRNEK METAL ATÖLYESİ</div>
        <div className="h2" style={{ fontSize: 76 }}>
          Ehliyet, Ahmet’le
          <br />
          birlikte staja gider.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 10 }}>
          <motion.div className="rule" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <span className="ico g"><CircleCheckBig size={34} /></span>
            <div>
              <b>Ehliyetli olduğu makinede çalışır</b>
              <span>Usta öğretici, Ahmet’in hangi makineyi güvenle kullanabildiğini görür.</span>
            </div>
          </motion.div>
          <motion.div className="rule" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
            <span className="ico y"><TriangleAlert size={34} /></span>
            <div>
              <b>Ehliyeti yoksa yalnız bırakılmaz</b>
              <span>İlk kullanım gözetimli olur. Yaşına yasak makine hiç açılmaz.</span>
            </div>
          </motion.div>
          <motion.div className="rule" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <span className="ico b"><Eye size={34} /></span>
            <div>
              <b>Uygulama ustaya yol gösterir</b>
              <span>Ne göstereceğini adım adım söyler, kaydı koordinatör öğretmene iletir.</span>
            </div>
          </motion.div>
          <motion.div className="rule" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.65 }}>
            <span className="ico r"><MessageSquareWarning size={34} /></span>
            <div>
              <b>Öğrencinin de sesi var</b>
              <span>Yalnız bırakılırsa tek dokunuşla koordinatör öğretmenine anonim bildirir.</span>
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: logged ? 1 : 0 }} style={{ marginTop: 6 }}>
          <button className="btn btn-primary" onClick={() => dispatch({ type: 'next' })} disabled={!logged}>
            Bitir <ArrowRight size={28} strokeWidth={2.6} />
          </button>
        </motion.div>
      </div>

      <motion.div
        className="phone"
        initial={{ y: 60, opacity: 0, rotate: 2 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="phone-screen">
          <div className="notch" />
          <div className="ph-status">
            <span>09:41</span>
            <span style={{ display: 'flex', gap: 6 }}>
              <Signal size={18} /> <Wifi size={18} /> <BatteryFull size={18} />
            </span>
          </div>
          <div className="ph-head">
            <small>USTA ÖĞRETİCİ EKRANI</small>
            <h4>Stajyerim</h4>
          </div>
          <div className="ph-card">
            <div className="avatar">AY</div>
            <div>
              <b>Ahmet Y.</b>
              <span>10-B · Ehliyet no ME-2026-0142</span>
            </div>
          </div>
          <div className="ph-list">
            {rows.map((r) => {
              const I = Icon(r.tone)
              return (
                <motion.button
                  key={r.id}
                  className={`ph-row ${r.tone}`}
                  onClick={() => (r.id === 'pres' || r.id === 'testere') && dispatch({ type: 'ustaOpen', id: r.id })}
                  animate={r.id === 'testere' && !open && !logged ? { scale: [1, 1.025, 1] } : {}}
                  transition={{ duration: 1.4, repeat: Infinity }}
                >
                  <span className="ico"><I size={24} /></span>
                  <div>
                    <b>{r.name}</b>
                    <span>{r.note}</span>
                  </div>
                  <ChevronRight className="chev" size={22} />
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                key={open}
                className="sheet"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              >
                <div className="grab" />
                <h5>
                  {open === 'pres' ? 'Eksantrik pres' : 'Şerit testere'}
                  <button aria-label="Kapat" onClick={() => dispatch({ type: 'ustaOpen', id: null })}>
                    <X size={26} />
                  </button>
                </h5>
                {open === 'pres' ? (
                  <>
                    <div className="ban-box">
                      <Ban size={30} style={{ flex: 'none' }} />
                      <div>
                        <b>Ahmet bu makinede çalıştırılamaz.</b>
                        <span>18 yaş altı için yasal olarak kısıtlı makine. Gözetimle bile kullanılmaz.</span>
                      </div>
                    </div>
                    <div className="ban-note">
                      Dayanak: Çocuk ve Genç İşçilerin Çalıştırılma Usul ve Esasları Hakkında Yönetmelik. Bu makineye
                      yönlendirilirse kayıt koordinatör öğretmene düşer.
                    </div>
                  </>
                ) : (
                  <>
                    <div className="warn-box">
                      <TriangleAlert size={26} style={{ flex: 'none' }} />
                      <div>
                        <b>Ahmet bu makine için ehliyetli değil.</b>
                        <span>Onu testerenin başında yalnız bırakmayın.</span>
                      </div>
                    </div>
                    <div className="guide-title">İLK KULLANIM REHBERİ · {SAW_STEPS.length} ADIM</div>
                    {SAW_STEPS.map((step, i) => (
                      <button
                        key={step}
                        className={`gstep${s.usta.steps[i] ? ' on' : ''}`}
                        onClick={() => dispatch({ type: 'ustaStep', index: i })}
                      >
                        <span className="box"><Check size={18} strokeWidth={3.5} /></span>
                        <span>{step}</span>
                      </button>
                    ))}
                    <AnimatePresence>
                      {logged && (
                        <motion.div className="logged" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                          <CircleCheckBig size={24} /> Gözetimli kullanım kaydedildi, koordinatör öğretmene iletildi.
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
