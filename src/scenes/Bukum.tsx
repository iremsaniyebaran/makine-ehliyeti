import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, OctagonAlert } from 'lucide-react'
import { MEB, img, vid } from '../data'
import { Btn, Eyebrow } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

type Step = 'sac' | 'yerlestir' | 'el' | 'pedal' | 'oynat' | 'kaza' | 'durdu' | 'olc'

const SACLAR = [
  { id: 'temiz', img: 'P01-sac', name: 'Düz kenarlı sac', info: 'Kenarları düzgün, 2 mm soğuk haddelenmiş çelik sac.' },
  { id: 'capakli', img: 'P02-sac-capakli', name: 'Çapaklı kenarlı sac', info: 'Bir kenarında keskin çapaklar olan sac.' },
]

const OLCU = [
  { id: 'aci', img: 'P06-aci-olcer', name: 'Açı ölçer', ok: true },
  { id: 'gonye', img: 'P05-gonye', name: 'Gönye', ok: true },
  { id: 'kumpas', img: 'P07-kumpas', name: 'Kumpas', ok: false },
  { id: 'metre', img: 'P08-serit-metre', name: 'Şerit metre', ok: false },
]

export default function Bukum({ run, addMistake, next }: SceneProps) {
  const [step, setStep] = useState<Step>('sac')
  const [handsIn, setHandsIn] = useState(false)
  const [clip, setClip] = useState<string | null>(null)
  const [queue, setQueue] = useState<string[]>([])

  const playSeq = (names: string[], then: Step) => {
    setClip(names[0])
    setQueue([...names.slice(1), `@${then}`])
  }
  const onEnd = () => {
    const [head, ...rest] = queue
    if (!head) return setClip(null)
    if (head.startsWith('@')) {
      const s = head.slice(1) as Step
      if (s === 'kaza') sfx.accident()
      if (s === 'durdu') sfx.warn()
      if (s === 'olc') sfx.success()
      setStep(s)
      setQueue([])
      return
    }
    setClip(head)
    setQueue(rest)
  }

  const pressPedal = () => {
    setStep('oynat')
    if (!handsIn) return playSeq(['V04-pedal', 'V01-bukum-dongusu', 'V01b-bicak-kalkar'], 'olc')
    if (run.perdeReported) {
      addMistake({
        id: 'el-hatta', critical: true,
        title: 'Büküm sırasında elin bıçağın altındaydı',
        why: 'Işık perdesi bıçağı durdurdu ve seni korudu. Ama eller asla büküm hattında olmaz: sac arka dayamaya dayanır, sonra eller çekilir.',
      })
      return playSeq(['V04-pedal', 'V02-perde-durdurur'], 'durdu')
    }
    addMistake({
      id: 'kaza', critical: true,
      title: 'Kaza: bantlı perde bıçağı durdurmadı',
      why: 'Işık perdesi bantlı olduğu için elini algılamadı. Kontrolde bunu fark edip bildirseydin makine çalıştırılmazdı. Elini de büküm hattından çekmeliydin.',
    })
    return playSeq(['V04-pedal', 'V01-bukum-dongusu'], 'kaza')
  }

  const stage = step === 'sac' ? 'C01-calisma-alani' : 'C02-calisma-alani-sac'

  return (
    <div className="two-col">
      <aside className="side">
        <Eyebrow>Adım 3 · Büküm</Eyebrow>
        <h2>İlk bükümünü yap</h2>
        <div className="meb-box">
          <b>MEB kazanımı</b>
          {MEB.kazanim}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step} className="step-box" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {step === 'sac' && (
              <>
                <h4>Hangi sacı bükeceksin?</h4>
                <div className="pick2">
                  {SACLAR.map((s) => (
                    <button
                      key={s.id}
                      className="pick"
                      onClick={() => {
                        sfx.tick()
                        if (s.id === 'capakli')
                          addMistake({ id: 'capak', critical: false, title: 'Çapaklı sacı çapağını almadan kullandın', why: 'Çapaklı kenar eldiveni ve eli keser. Sac bükülmeden önce çapağı alınır.' })
                        setStep('yerlestir')
                      }}
                    >
                      <img src={img(s.img)} alt="" />
                      <b>{s.name}</b>
                      <span>{s.info}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 'yerlestir' && (
              <>
                <h4>Sacı alt kalıbın üzerine koy ve arka dayamaya kadar it.</h4>
                <p className="muted">Arka dayama, sacın her seferinde aynı yerden bükülmesini sağlar.</p>
                <Btn onClick={() => { sfx.tick(); setStep('el') }}>Sacı yerleştirdim</Btn>
              </>
            )}

            {step === 'el' && (
              <>
                <h4>Pedala basmadan önce ellerin nerede?</h4>
                <div className="col">
                  <Btn kind="choice" onClick={() => { setHandsIn(false); setStep('pedal') }}>
                    Sac arka dayamaya dayalı, ellerimi büküm hattından çektim
                  </Btn>
                  <Btn kind="choice" onClick={() => { setHandsIn(true); setStep('pedal') }}>
                    Sac kaymasın diye bıçağın yakınından tutmaya devam ediyorum
                  </Btn>
                </div>
              </>
            )}

            {step === 'pedal' && (
              <>
                <h4>Her şey hazırsa pedala bas.</h4>
                <Btn onClick={pressPedal}>Pedala bas</Btn>
              </>
            )}

            {step === 'oynat' && <h4 className="muted">Büküm yapılıyor…</h4>}

            {step === 'durdu' && (
              <>
                <h4>Bıçak durdu.</h4>
                <p className="muted">Işık perdesi elini algıladı ve bıçağı durdurdu. Bu sefer seni korudu. Ellerini çekip tekrar dene.</p>
                <Btn onClick={() => { setHandsIn(false); setStep('oynat'); playSeq(['V01-bukum-dongusu', 'V01b-bicak-kalkar'], 'olc') }}>
                  Ellerimi çektim, tekrar bas
                </Btn>
              </>
            )}

            {step === 'kaza' && (
              <>
                <h4>Simülasyon durduruldu.</h4>
                <p className="muted">Gerçekte bu, el ya da parmak kaybı demekti. Ne olduğunu en sondaki raporda göreceksin.</p>
                <Btn onClick={() => setStep('olc')}>Devam et</Btn>
              </>
            )}

            {step === 'olc' && (
              <>
                <h4>Bükümün 90° olup olmadığını neyle kontrol edersin?</h4>
                <div className="pick4">
                  {OLCU.map((o) => (
                    <button
                      key={o.id}
                      className="pick small"
                      onClick={() => {
                        sfx.tick()
                        if (!o.ok)
                          addMistake({ id: 'olcu', critical: false, title: 'Açıyı yanlış aletle kontrol ettin', why: 'Büküm açısı açı ölçer ya da gönyeyle kontrol edilir. Kumpas ve şerit metre uzunluk ölçer.' })
                        next()
                      }}
                    >
                      <img src={img(o.img)} alt="" />
                      <b>{o.name}</b>
                    </button>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </aside>

      <div className="photo-stage">
        <img src={img(stage)} alt="Abkant pres çalışma alanı" />
        {clip && <video key={clip} className={`stage-video${clip === 'V04-pedal' ? ' inset' : ''}`} src={vid(clip)} autoPlay muted playsInline onEnded={onEnd} />}
        <AnimatePresence>
          {step === 'kaza' && (
            <motion.div className="accident" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <OctagonAlert size={96} strokeWidth={2.2} />
              <b>KAZA</b>
              <span>Işık perdesi bantlıydı. Bıçak, elin büküm hattındayken indi.</span>
            </motion.div>
          )}
        </AnimatePresence>
        {step === 'olc' && <img className="stage-video" src={img('V01b-son-kare')} alt="" />}
        {step === 'olc' && (
          <div className="stage-caption">
            Büküm tamam <ArrowRight size={22} />
          </div>
        )}
      </div>
    </div>
  )
}
