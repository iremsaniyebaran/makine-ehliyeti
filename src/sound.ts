// Ses efektleri: hepsi Web Audio API ile anında üretilir.
// Ses dosyası yok, telif derdi yok, internet gerekmez.
// Tarayıcılar sesi ancak bir tıklama ya da tuş basımından sonra açar;
// App.tsx ilk etkileşimde unlockAudio() çağırır.

let ctx: AudioContext | null = null
let master: GainNode | null = null
let noiseBuf: AudioBuffer | null = null
let muted = false

function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
    master = ctx.createGain()
    master.gain.value = 0.7
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

export const unlockAudio = () => {
  ac()
}

export const isMuted = () => muted
export function setMuted(v: boolean) {
  muted = v
  if (ctx && master) master.gain.setTargetAtTime(v ? 0 : 0.7, ctx.currentTime, 0.02)
}

function noiseBuffer(c: AudioContext) {
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)
    const d = noiseBuf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  return noiseBuf
}

interface ToneOpts {
  type?: OscillatorType
  gain?: number
  at?: number // saniye cinsinden gecikme
  attack?: number
  slideTo?: number
  filter?: number // alçak geçiren filtre frekansı
}

function tone(freq: number, dur: number, o: ToneOpts = {}) {
  const c = ac()
  if (!c || !master || muted) return
  const t0 = c.currentTime + (o.at ?? 0)
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = o.type ?? 'sine'
  osc.frequency.setValueAtTime(freq, t0)
  if (o.slideTo) osc.frequency.exponentialRampToValueAtTime(o.slideTo, t0 + dur)
  const peak = o.gain ?? 0.2
  const attack = o.attack ?? 0.006
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  let node: AudioNode = osc
  if (o.filter) {
    const f = c.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.value = o.filter
    osc.connect(f)
    node = f
  }
  node.connect(g).connect(master)
  osc.start(t0)
  osc.stop(t0 + dur + 0.05)
}

interface NoiseOpts {
  gain?: number
  at?: number
  type?: BiquadFilterType
  freq?: number
  freqTo?: number
  q?: number
  attack?: number
}

function noise(dur: number, o: NoiseOpts = {}) {
  const c = ac()
  if (!c || !master || muted) return
  const t0 = c.currentTime + (o.at ?? 0)
  const src = c.createBufferSource()
  src.buffer = noiseBuffer(c)
  const f = c.createBiquadFilter()
  f.type = o.type ?? 'bandpass'
  f.frequency.setValueAtTime(o.freq ?? 1000, t0)
  if (o.freqTo) f.frequency.exponentialRampToValueAtTime(o.freqTo, t0 + dur)
  f.Q.value = o.q ?? 1
  const g = c.createGain()
  const peak = o.gain ?? 0.2
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(peak, t0 + (o.attack ?? 0.01))
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(f).connect(g).connect(master)
  src.start(t0)
  src.stop(t0 + dur + 0.05)
}

// ---------- Efektler ----------

export const sfx = {
  // Düğme ve onay kutusu
  tick() {
    tone(1900, 0.035, { type: 'triangle', gain: 0.07 })
    tone(950, 0.05, { type: 'sine', gain: 0.05, at: 0.012 })
  },

  // Sahne geçişi
  whoosh() {
    noise(0.38, { type: 'bandpass', freq: 350, freqTo: 2400, q: 0.8, gain: 0.07, attack: 0.12 })
  },

  // Makine çalışır: motor uğultusu, kafa indiğinde delme sesi
  machineRun(total = 2.8) {
    const c = ac()
    if (!c || !master || muted) return
    const t0 = c.currentTime
    const out = c.createGain()
    out.gain.setValueAtTime(0.0001, t0)
    out.gain.exponentialRampToValueAtTime(0.16, t0 + 0.35)
    out.gain.setValueAtTime(0.16, t0 + total - 0.5)
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + total)
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 520
    lp.connect(out).connect(master)
    const a = c.createOscillator()
    a.type = 'sawtooth'
    a.frequency.setValueAtTime(30, t0)
    a.frequency.exponentialRampToValueAtTime(62, t0 + 0.5)
    const b = c.createOscillator()
    b.type = 'triangle'
    b.frequency.setValueAtTime(60, t0)
    b.frequency.exponentialRampToValueAtTime(124, t0 + 0.5)
    a.connect(lp)
    b.connect(lp)
    a.start(t0)
    b.start(t0)
    a.stop(t0 + total + 0.05)
    b.stop(t0 + total + 0.05)
    tone(1400, 0.02, { type: 'square', gain: 0.05 }) // şalter
    // uç parçaya girerken (animasyonda 0,9–2,1 sn arası)
    noise(1.2, { type: 'bandpass', freq: 3200, q: 1.4, gain: 0.09, at: 0.9, attack: 0.15 })
    noise(1.2, { type: 'highpass', freq: 6000, q: 0.7, gain: 0.03, at: 0.9, attack: 0.2 })
  },

  // Kaza: acil stop tok sesi, motor durur, siren
  accident() {
    const c = ac()
    if (!c || !master || muted) return
    tone(1400, 0.02, { type: 'square', gain: 0.05 })
    // motor kısa süre döner
    tone(62, 0.6, { type: 'sawtooth', gain: 0.12, filter: 500 })
    // eldiven takılır: sert sürtünme
    noise(0.18, { type: 'bandpass', freq: 900, q: 2, gain: 0.35, at: 0.45 })
    // acil stop: tok ses
    noise(0.09, { type: 'lowpass', freq: 260, gain: 0.6, at: 0.62 })
    tone(95, 0.22, { type: 'sine', gain: 0.45, at: 0.62, slideTo: 45 })
    // motor yavaşlayarak durur
    tone(62, 0.9, { type: 'sawtooth', gain: 0.08, at: 0.64, slideTo: 18, filter: 400 })
    // iki tonlu uyarı sireni
    for (let i = 0; i < 6; i++) {
      tone(i % 2 === 0 ? 880 : 660, 0.24, { type: 'triangle', gain: 0.11, at: 0.95 + i * 0.26, attack: 0.02 })
    }
  },

  // Eksik hazırlık: makine çalışmaz
  blocked() {
    tone(1400, 0.02, { type: 'square', gain: 0.04 })
    tone(150, 0.14, { type: 'square', gain: 0.06, at: 0.05, filter: 900 })
    tone(150, 0.14, { type: 'square', gain: 0.06, at: 0.25, filter: 900 })
  },

  // Başarı (delik açıldı)
  success() {
    tone(784, 0.22, { type: 'sine', gain: 0.14 })
    tone(1175, 0.4, { type: 'sine', gain: 0.12, at: 0.1 })
  },

  correct() {
    tone(880, 0.22, { type: 'sine', gain: 0.16 })
    tone(1320, 0.34, { type: 'sine', gain: 0.14, at: 0.09 })
  },

  wrong() {
    tone(240, 0.32, { type: 'sawtooth', gain: 0.07, slideTo: 150, filter: 1200 })
  },

  // Onay mührü
  stamp() {
    noise(0.12, { type: 'lowpass', freq: 220, gain: 0.7 })
    tone(80, 0.25, { type: 'sine', gain: 0.5, slideTo: 40 })
    noise(0.05, { type: 'highpass', freq: 3000, gain: 0.06, at: 0.01 })
  },

  // Ehliyet açıldı: yükselen akor
  unlock(at = 0) {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, { type: 'triangle', gain: 0.1, at: at + i * 0.08 }))
    tone(2093, 0.6, { type: 'sine', gain: 0.05, at: at + 0.32 })
  },

  // Usta ekranında ehliyetsiz makine uyarısı
  warn() {
    tone(988, 0.12, { type: 'sine', gain: 0.12 })
    tone(988, 0.12, { type: 'sine', gain: 0.12, at: 0.18 })
  },

  // Kriz anı: arıza alarmı (cevabı ima etmez, sadece durumu anlatır)
  alarm() {
    for (let i = 0; i < 8; i++) {
      tone(i % 2 === 0 ? 880 : 660, 0.26, { type: 'triangle', gain: 0.1, at: i * 0.28, attack: 0.02 })
    }
    noise(1.6, { type: 'highpass', freq: 2500, q: 0.6, gain: 0.05, attack: 0.1 }) // fışkıran yağın tıslaması
  },

  // Kayıt tamamlandı
  chime() {
    tone(1047, 0.6, { type: 'sine', gain: 0.1 })
    tone(1568, 0.7, { type: 'sine', gain: 0.07, at: 0.06 })
  },
}
