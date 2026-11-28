import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { BellRing, CircleCheckBig, CircleX, OctagonAlert, RotateCcw, ScanLine } from 'lucide-react'
import { CRISIS, HAZARDS, HAZARD_PASS, QUESTIONS, QUIZ_PASS, img, type CrisisId } from '../data'
import { Btn, Eyebrow } from '../ui'
import { sfx } from '../sound'
import type { SceneProps } from '../types'

export default function Sonuc({ run, restart }: SceneProps) {
  const hazardScore = run.hazards.filter(Boolean).length
  const quizScore = QUESTIONS.filter((q, i) => run.answers[i] === q.correct).length
  const quizCritical = QUESTIONS.filter((q, i) => q.critical && run.answers[i] !== q.correct).length
  const critical = run.mistakes.filter((m) => m.critical).length + quizCritical
  const passed = critical === 0 && hazardScore >= HAZARD_PASS && quizScore >= QUIZ_PASS
  const isKriz = (id: string) => id.startsWith('kriz-')
  const practice = run.mistakes.filter((m) => !isKriz(m.id))
  const crisis = run.mistakes.filter((m) => isKriz(m.id))
  const [tab, setTab] = useState<'rapor' | 'ehliyet'>('rapor')

  useEffect(() => {
    if (passed) sfx.success()
    else sfx.blocked()
  }, [passed])

  return (
    <div className="result">
      <div className="result-head">
        <div>
          <Eyebrow>Sonuç</Eyebrow>
          <h2>{passed ? 'Abkant pres ehliyetini aldın.' : 'Ehliyet bu sefer açılmadı.'}</h2>
          <p className="muted">
            {passed
              ? 'Son adım: atölye öğretmeni, makineyi ilk kez kendi gözetiminde kullanmanı izleyip onaylayacak.'
              : critical > 0
                ? 'Kritik bir güvenlik hatası yaptın. Sürücü sınavındaki ağır hata gibi: puan ne olursa olsun ehliyet açılmaz.'
                : 'Geçme sınırının altında kaldın. Raporu oku ve tekrar dene.'}
          </p>
        </div>
        <div className="tiles">
          <div className="tile"><span>Uygulamadaki hata</span><b>{practice.length}</b><small>{practice.filter((m) => m.critical).length} kritik</small></div>
          <div className="tile"><span>Kriz anı</span><b>{crisis.length}</b><small>{crisis.filter((m) => m.critical).length} kritik hata</small></div>
          <div className="tile"><span>Tehlike algısı</span><b>{hazardScore}/{HAZARDS.length}</b><small>geçme: {HAZARD_PASS}</small></div>
          <div className="tile"><span>Teorik sınav</span><b>{quizScore}/{QUESTIONS.length}</b><small>geçme: {QUIZ_PASS}, kritik sorular tam</small></div>
        </div>
      </div>

      {passed && (
        <div className="tabs">
          <button className={tab === 'rapor' ? 'on' : ''} onClick={() => setTab('rapor')}>Rapor</button>
          <button className={tab === 'ehliyet' ? 'on' : ''} onClick={() => setTab('ehliyet')}>Ehliyet kartı</button>
        </div>
      )}

      {tab === 'ehliyet' && passed ? (
        <License />
      ) : (
        <div className="report">
          <section>
            <h4>Uygulama</h4>
            {practice.length === 0 && <p className="good"><CircleCheckBig size={22} /> Hazırlıkta, kontrolde ve bükümde hata yapmadın.</p>}
            {practice.map((m) => <MistakeRow key={m.id} m={m} />)}
          </section>
          <section>
            <h4>Tehlike algısı</h4>
            <div className="hz-grid">
              {HAZARDS.map((h, i) => (
                <div key={h.img} className={`hz-card${run.hazards[i] ? ' hit' : ''}`}>
                  <img src={img(h.img)} alt="" />
                  <b>{run.hazards[i] ? <CircleCheckBig size={18} /> : <CircleX size={18} />} {h.title}</b>
                  <span>{h.why}</span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h4>Kriz anı</h4>
            <div className="rep-sub">Senin sıran{run.crisisTimedOut && ' · süre doldu'}</div>
            {run.crisisOrder.length === 0 && <p className="muted small">Hiç eylem seçmedin.</p>}
            {run.crisisOrder.map((id, i) => {
              const card = CRISIS.actions.find((c) => c.id === id)!
              const cls = card.trap ? (card.trap.critical ? ' crit' : '') : ' ok'
              return (
                <div key={id} className={`rep${cls}`}>
                  {card.trap ? card.trap.critical ? <OctagonAlert size={24} /> : <CircleX size={24} /> : <CircleCheckBig size={24} />}
                  <div><b>{i + 1}. {card.text}</b></div>
                </div>
              )
            })}
            <div className="rep-sub">Hatalar</div>
            {crisis.length === 0 && <p className="good"><CircleCheckBig size={22} /> Kriz anında doğru eylemleri doğru sırayla seçtin.</p>}
            {crisis.map((m) => <MistakeRow key={m.id} m={m} />)}
            <div className="rep-sub">Doğru sıra</div>
            {CRISIS.correct.map((s, i) => (
              <div key={i} className="rep ok">
                <CircleCheckBig size={24} />
                <div>
                  <b>{i + 1}. {s.ids.map((id: CrisisId) => CRISIS.actions.find((c) => c.id === id)!.text).join(' / ')}</b>
                  <span>{s.why}</span>
                </div>
              </div>
            ))}
          </section>
          <section>
            <h4>Teorik sınav</h4>
            {QUESTIONS.map((q, i) => {
              const ok = run.answers[i] === q.correct
              return (
                <div key={q.q} className={`rep${ok ? ' ok' : q.critical ? ' crit' : ''}`}>
                  {ok ? <CircleCheckBig size={24} /> : q.critical ? <OctagonAlert size={24} /> : <CircleX size={24} />}
                  <div>
                    <b>{q.q}{q.critical && !ok && <em>KRİTİK</em>}</b>
                    <span>Doğru cevap: {q.options[q.correct]}. {q.why}</span>
                  </div>
                </div>
              )
            })}
          </section>
        </div>
      )}

      <div className="result-foot">
        <span className="muted small">Bu rapor atölye öğretmenine de iletilir.</span>
        <Btn kind="ghost" onClick={restart}>
          <RotateCcw size={24} /> Baştan başla
        </Btn>
        {passed && tab === 'rapor' && <Btn onClick={() => setTab('ehliyet')}>Ehliyet kartını gör</Btn>}
      </div>
    </div>
  )
}

function MistakeRow({ m }: { m: { title: string; why: string; critical: boolean } }) {
  return (
    <div className={`rep${m.critical ? ' crit' : ''}`}>
      {m.critical ? <OctagonAlert size={24} /> : <CircleX size={24} />}
      <div>
        <b>{m.title}{m.critical && <em>KRİTİK</em>}</b>
        <span>{m.why}</span>
      </div>
    </div>
  )
}

function License() {
  return (
    <motion.div className="license" initial={{ rotateX: 25, y: 60, opacity: 0 }} animate={{ rotateX: 0, y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
      <div className="lic-band" />
      <div className="lic-head">
        <b>MAKİNE EHLİYETİ</b>
        <span>NO · ME-2026-0142</span>
      </div>
      <div className="lic-body">
        <div className="lic-left">
          <div className="lic-photo">ÖĞR</div>
          <FakeQr />
        </div>
        <div className="lic-right">
          <div className="lic-name">Öğrenci adı</div>
          <div className="lic-sub">10. sınıf · Metal Teknolojisi · Metal Tasarım ve İmalat</div>
          <div className="lic-grid">
            <div className="lic-item ok"><CircleCheckBig size={26} /><div><b>Abkant pres</b><span>Yeni · öğretmen onayı bekliyor</span></div></div>
            <div className="lic-item"><ScanLine size={26} /><div><b>Giyotin makas</b><span>Sınav açılmadı</span></div></div>
            <div className="lic-item"><ScanLine size={26} /><div><b>Şerit testere</b><span>Sınav açılmadı</span></div></div>
            <div className="lic-item"><ScanLine size={26} /><div><b>Silindir bükme</b><span>Sınav açılmadı</span></div></div>
          </div>
        </div>
      </div>
      <div className="lic-foot">
        <span>MESEM işletmesinde usta öğretici bu kodu okutunca öğrencinin hangi makinelerde ehliyeti olduğunu görür. Ehliyeti olmayan makinede öğrenci yalnız bırakılmaz.</span>
        <span className="lic-bell"><BellRing size={20} /> Veliye bildirildi</span>
      </div>
    </motion.div>
  )
}

function FakeQr() {
  const n = 21
  let x = 142
  const rnd = () => ((x = (x * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  const inFinder = (r: number, c: number) => (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8)
  const cells = []
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) if (!inFinder(r, c) && rnd() > 0.5) cells.push(<rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} />)
  const finder = (r: number, c: number) => (
    <g key={`f${r}${c}`} transform={`translate(${c} ${r})`}>
      <rect width={7} height={7} />
      <rect x={1} y={1} width={5} height={5} fill="#fff" />
      <rect x={2} y={2} width={3} height={3} />
    </g>
  )
  return (
    <svg className="qr" viewBox={`-1 -1 ${n + 2} ${n + 2}`} aria-label="Ehliyet kodu (örnek)">
      <rect x={-1} y={-1} width={n + 2} height={n + 2} fill="#fff" />
      <g fill="#16181d">
        {cells}
        {finder(0, 0)}
        {finder(0, n - 7)}
        {finder(n - 7, 0)}
      </g>
    </svg>
  )
}
