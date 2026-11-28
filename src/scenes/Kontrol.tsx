import { useRef, useState } from 'react'
import { ArrowRight, Eye, Lock } from 'lucide-react'
import { CHECKS, img, vid, type CheckId, type CheckPoint } from '../data'
import { Btn, Clip, Eyebrow, Modal } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

const pct = (b: [number, number, number, number]) => ({
  left: `${b[0] * 100}%`,
  top: `${b[1] * 100}%`,
  width: `${(b[2] - b[0]) * 100}%`,
  height: `${(b[3] - b[1]) * 100}%`,
})

export default function Kontrol({ run, addMistake, update, next }: SceneProps) {
  const [seen, setSeen] = useState<Partial<Record<CheckId, boolean>>>({})
  const [open, setOpen] = useState<CheckPoint | null>(null)
  const [locked, setLocked] = useState(false)
  const [playing, setPlaying] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [perdeAnswered, setPerdeAnswered] = useState(false)
  const [backToKalip, setBackToKalip] = useState(false)

  const mark = (id: CheckId) => setSeen((s) => ({ ...s, [id]: true }))
  const close = () => {
    setOpen(null)
    setPlaying(null)
    setNote(null)
  }
  const allSeen = CHECKS.every((c) => seen[c.id])

  const afterRef = useRef<(() => void) | undefined>(undefined)
  const play = (name: string, after?: () => void) => {
    afterRef.current = after
    setPlaying(name)
  }
  const onClipEnd = () => {
    setPlaying(null)
    afterRef.current?.()
    afterRef.current = undefined
  }

  const actions = (c: CheckPoint) => {
    switch (c.id) {
      case 'salter':
        return locked ? (
          <div className="col">
            <p className="ok-note"><Lock size={22} /> Şalter kapalı, kilitli ve etiketli. Artık kimse makineyi çalıştıramaz.</p>
            {backToKalip && !seen.kalip && (
              <Btn onClick={() => { setBackToKalip(false); setNote(null); openCheck(CHECKS.find((k) => k.id === 'kalip')!) }}>
                Kalıp kontrolüne dön <ArrowRight size={24} strokeWidth={2.6} />
              </Btn>
            )}
          </div>
        ) : (
          <Btn onClick={() => play('V05-kilitle-etiketle', () => { sfx.stamp(); setLocked(true); mark('salter') })}>
            Kapat, kilitle ve etiketle
          </Btn>
        )
      case 'kalip': {
        const touch = () => {
          if (!locked) {
            sfx.warn()
            addMistake({
              id: 'kalip-enerji', critical: true,
              title: 'Enerji kesilmeden kalıba dokundun',
              why: 'Şalter kilitlenmeden bıçak ile kalıp arasına el girmez. Biri pedala basarsa bıçak eli ezer. Önce kapat, kilitle ve etiketle.',
            })
          } else sfx.tick()
          setNote(null)
          mark('kalip')
        }
        if (seen.kalip)
          return (
            <div className="ok-note col">
              <b>Kontrol ettiklerin</b>
              <span>· Üst bıçağın bağlama kelepçeleri sıkı</span>
              <span>· Alt V kalıp yuvasına tam oturmuş, oynamıyor</span>
              <span>· Bıçakta ve kalıpta çatlak, kırık ya da çapak yok</span>
              <span>· Bıçak ile kalıp aynı hizada</span>
            </div>
          )
        return (
          <div className="col">
            <p>Bıçağın ve kalıbın sıkı bağlı olup olmadığını elle kontrol etmen gerekiyor. Ne yaparsın?</p>
            <Btn kind="choice" onClick={touch}>Elimi bıçakla kalıbın arasına sokup bağlantıları kontrol ederim</Btn>
            <Btn kind="choice" onClick={() => { setBackToKalip(true); setNote(null); openCheck(CHECKS.find((k) => k.id === 'salter')!) }}>
              Önce makinenin enerjisini keserim, sonra kontrol ederim
            </Btn>
          </div>
        )
      }
      case 'perde':
        return perdeAnswered ? (
          <p className="ok-note">{run.perdeReported ? 'Usta öğretici bandı söktü. Işık perdesi artık çalışıyor.' : 'Işık perdesini sağlam olarak işaretledin.'}</p>
        ) : (
          <div className="col">
            <Btn kind="choice" onClick={() => { setPerdeAnswered(true); mark('perde'); sfx.tick() ; addMistake({ id: 'perde-bant', critical: true, title: 'Bantlanmış ışık perdesini fark etmedin', why: 'Işık perdesinin mercekleri bantla kapatılmıştı. Bantlı perde eli algılamaz, bıçak elin üstüne iner. Güvenlik donanımı bozuksa makine kullanılmaz ve hemen bildirilir.' }) }}>
              Sağlam, kullanılabilir
            </Btn>
            <Btn kind="choice" onClick={() => { setPerdeAnswered(true); mark('perde'); sfx.tick(); update({ perdeReported: true }) }}>
              Uygun değil: kullanmam, usta öğreticiye bildiririm
            </Btn>
          </div>
        )
      case 'pedal':
        return (
          <div className="col">
            <Btn kind="ghost" onClick={() => play('V04-pedal', () => mark('pedal'))}>Pedala nasıl basılır? İzle</Btn>
          </div>
        )
      case 'acil':
        return seen.acil ? (
          <p className="ok-note">Acil stopu test ettin: basılınca makine duruyor.</p>
        ) : (
          <Btn onClick={() => play('V03-acil-stop', () => mark('acil'))}>Acil stopu test et</Btn>
        )
      case 'panel':
        return null
    }
  }

  const openCheck = (c: CheckPoint) => {
    sfx.tick()
    setOpen(c)
    if (c.id === 'panel') mark('panel')
    if (c.id === 'pedal') mark('pedal')
    // Şalter kilitliyse kalıp güvenle elle kontrol edilmiş sayılır; ekstra tıklama istemeyiz.
    if (c.id === 'kalip' && locked) mark('kalip')
  }

  const perdeImg = run.perdeReported ? 'D03-isik-perdesi' : 'D04-isik-perdesi-bantli'

  return (
    <div className="two-col">
      <aside className="side">
        <Eyebrow>Adım 2 · Makine kontrolü</Eyebrow>
        <h2>Çalıştırmadan önce makineyi kontrol et</h2>
        <p className="muted">
          Fotoğraftaki altı noktayı tek tek incele. Bir noktada sorun görürsen bildir. Kalıba elle dokunmadan önce ne yapman gerektiğini
          unutma.
        </p>
        <ul className="check-list">
          {CHECKS.map((c) => (
            <li key={c.id} className={seen[c.id] ? 'seen' : ''}>
              <Eye size={20} /> {c.name}
            </li>
          ))}
        </ul>
        <div className="side-foot">
          <span className="muted small">{Object.values(seen).filter(Boolean).length} / {CHECKS.length} incelendi</span>
          <Btn disabled={!allSeen} onClick={() => { if (locked) sfx.unlock(); next() }}>
            {locked ? 'Kilidi kaldır, büküme geç' : 'Büküme geç'} <ArrowRight size={26} strokeWidth={2.6} />
          </Btn>
        </div>
      </aside>

      <div className="photo-stage">
        <img src={img(locked ? 'M04-pres-kilitli' : 'M01-pres-bos')} alt="Abkant pres" />
        {CHECKS.flatMap((c) =>
          [c.box, ...(c.boxes ?? [])].map((b, i) => (
            <button key={`${c.id}-${i}`} className={`hot${seen[c.id] ? ' seen' : ''}`} style={pct(b)} onClick={() => openCheck(c)} aria-label={c.name}>
              {i === 0 && <span className="hot-label">{c.name}</span>}
            </button>
          )),
        )}
      </div>

      <Modal open={!!open} onClose={close} wide>
        {open && (
          <div className="detail">
            {playing ? (
              <Clip className="detail-media" src={vid(playing)} onEnd={onClipEnd} />
            ) : (
              <img className="detail-media" src={img(open.id === 'perde' ? perdeImg : open.id === 'salter' && locked ? 'M04-pres-kilitli' : open.img)} alt="" />
            )}
            <div className="detail-text">
              <Eyebrow>Kontrol noktası</Eyebrow>
              <h3>{open.name}</h3>
              <p>{open.info}</p>
              {note && <p className="ok-note">{note}</p>}
              {!playing && actions(open)}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
