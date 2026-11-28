// Uygulamanın bütün durumu tek bir reducer'da tutulur.
// Böylece hem elle tıklayarak hem de otomatik demo modunda aynı akış çalışır.

export type SceneId = 'intro' | 'prep' | 'quiz' | 'teacher' | 'license' | 'usta' | 'outro'

export interface SceneInfo {
  id: SceneId
  step: 0 | 1 | 2 | null // Öğren / Kanıtla / Kullan
  role: string
}

export const SCENES: SceneInfo[] = [
  { id: 'intro', step: null, role: 'Öğrenci · Ahmet Y.' },
  { id: 'prep', step: 0, role: 'Öğrenci · Ahmet Y.' },
  { id: 'quiz', step: 1, role: 'Öğrenci · Ahmet Y.' },
  { id: 'teacher', step: 1, role: 'Atölye öğretmeni · Ayşe Ö.' },
  { id: 'license', step: 2, role: 'Öğrenci · Ahmet Y.' },
  { id: 'usta', step: 2, role: 'Usta öğretici · Mehmet K.' },
  { id: 'outro', step: null, role: '' },
]

export const STEPS = ['Öğren', 'Kanıtla', 'Kullan'] as const

// ---------- Simülasyon: sütunlu matkap ----------

export type PpeKey = 'gozluk' | 'eldiven' | 'sac' | 'onluk'
export type CheckKey = 'kapak' | 'mengene' | 'anahtar'
export type MachineState = 'idle' | 'accident' | 'blocked' | 'running' | 'done'

export interface PpeItem {
  key: PpeKey
  label: string
  hint: string
  trap?: boolean // takılırsa tehlikeli olan donanım
}

export const PPE: PpeItem[] = [
  { key: 'gozluk', label: 'Koruyucu gözlük', hint: 'Talaş gözüne sıçramasın' },
  { key: 'eldiven', label: 'İş eldiveni', hint: 'Dönen makinede kullanılmaz', trap: true },
  { key: 'sac', label: 'Saç toplandı', hint: 'Uzun saç mile dolanabilir' },
  { key: 'onluk', label: 'Dar kollu önlük', hint: 'Bol kol makineye takılabilir' },
]

export interface CheckItem {
  key: CheckKey
  label: string
  safe: string
  unsafe: string
}

export const CHECKS: CheckItem[] = [
  { key: 'kapak', label: 'Koruyucu kapak', safe: 'Kapalı', unsafe: 'Açık' },
  { key: 'mengene', label: 'İş parçası', safe: 'Mengenede', unsafe: 'Serbest' },
  { key: 'anahtar', label: 'Mandren anahtarı', safe: 'Çıkarıldı', unsafe: 'Mandrende' },
]

// Eksik hazırlıkta gösterilen uyarılar. Anahtar: eksik olan şey.
export const BLOCK_REASONS: Record<string, { title: string; why: string }> = {
  gozluk: { title: 'Koruyucu gözlük takılmadı', why: 'Talaş ve kırılan uç gözüne sıçrayabilir.' },
  sac: { title: 'Saç toplanmadı', why: 'Uzun saç dönen mile dolanabilir.' },
  onluk: { title: 'Önlük giyilmedi', why: 'Bol giysi ve sarkan kol makineye takılabilir.' },
  kapak: { title: 'Koruyucu kapak açık', why: 'Dönen mandrene el ya da kol değebilir.' },
  mengene: { title: 'İş parçası serbest', why: 'Matkap parçayı kapıp hızla döndürebilir.' },
  anahtar: { title: 'Mandren anahtarı üzerinde', why: 'Makine çalışınca anahtar fırlar.' },
}

export const MISTAKE_LABEL: Record<string, string> = {
  eldiven: 'Eldivenle çalıştırma',
  gozluk: 'Gözlüksüz çalıştırma',
  sac: 'Saç toplanmadan',
  onluk: 'Önlüksüz',
  kapak: 'Koruyucu kapak açık',
  mengene: 'Parça mengenesiz',
  anahtar: 'Mandren anahtarı unutuldu',
}

// ---------- Sınav ----------

// Her soru bir kazanıma bağlıdır. Kazanım metinleri örnektir: sunumdan önce
// meslek.meb.gov.tr adresindeki çerçeve öğretim programından ders adı ve kazanım
// koduyla birebir değiştirin (config.ts içindeki MEB_PROGRAM ile birlikte).
// critical: true olan soruda yanlış cevap, puan ne olursa olsun sınavı bitirir
// (sürücü sınavındaki "ağır hata" gibi).
// figure: soruyla birlikte gösterilecek simülasyon görseli (tehlike algı sorusu).

export interface Question {
  q: string
  options: string[]
  correct: number
  why: string
  kazanim: string
  critical?: boolean
  figure?: 'keyInChuck'
}

export const QUESTIONS: Question[] = [
  {
    q: 'Sütunlu matkapta çalışırken hangisi kullanılmaz?',
    options: ['Koruyucu gözlük', 'İş eldiveni', 'Dar kollu iş önlüğü', 'İş ayakkabısı'],
    correct: 1,
    why: 'Eldiven dönen mandrene ya da uca takılır ve eli makineye çeker.',
    kazanim: 'Makineye uygun kişisel koruyucu donanımı seçer.',
    critical: true,
  },
  {
    q: 'Görseldeki makine çalıştırılmak üzere. En büyük tehlike hangisi?',
    options: ['Koruyucu kapak kapalı', 'Mandren anahtarı mandrende', 'Parça mengeneye bağlı', 'Matkap ucu yukarıda'],
    correct: 1,
    why: 'Mandrende unutulan anahtar, makine çalışınca fırlar. Anahtar her zaman çıkarılıp yerine konur.',
    kazanim: 'Çalıştırma öncesinde makinedeki tehlikeli durumu fark eder.',
    figure: 'keyInChuck',
  },
  {
    q: 'Küçük bir parçayı delerken parçayı nasıl sabitlersin?',
    options: ['Pense ile sıkıca tutarım', 'Makine mengenesine bağlarım', 'Tezgâha bastırıp elimle tutarım', 'Yavaş devirde elimle tutarım'],
    correct: 1,
    why: 'Matkap parçayı kapıp döndürebilir. Devir ne olursa olsun parça mengenede olur.',
    kazanim: 'İş parçasını delme işlemine uygun bağlar.',
  },
  {
    q: 'Matkap ucuna uzun bir talaş sarıldı. Ne yaparsın?',
    options: ['Makineyi kapatıp hemen elimle alırım', 'Makine tamamen durunca fırçayla temizlerim', 'Devri düşürüp kancayla çekerim', 'Basınçlı havayla üflerim'],
    correct: 1,
    why: 'Talaş jilet gibi keser, basınçlı hava da talaşı göze savurur. Önce makine tamamen durur, sonra fırça ya da kanca kullanılır.',
    kazanim: 'Talaşı güvenli yöntemle temizler.',
  },
  {
    q: 'Bir tehlike fark ettin, makine hâlâ çalışıyor. İlk ne yaparsın?',
    options: ['Acil stop butonuna basarım', 'Usta öğreticiyi çağırırım', 'Parçayı mengeneden çıkarırım', 'Delme işlemini bitirip haber veririm'],
    correct: 0,
    why: 'Önce makine durdurulur, sonra haber verilir. Acil stop her zaman elinin yetişeceği yerdedir.',
    kazanim: 'Acil durumda makineyi güvenli şekilde durdurur.',
    critical: true,
  },
]

export const PASS_SCORE = 4

// Kritik sorulardan biri yanlışsa sınav geçilmez.
export const criticalMissed = (s: State) => s.quiz.criticalWrong > 0
export const quizPassed = (s: State) => s.quiz.score >= PASS_SCORE && !criticalMissed(s)

// ---------- Öğretmen paneli ----------

export interface Student {
  name: string
  initials: string
  progress: number // 0-3: simülasyon, sınav, onay
  status: string
  tone: 'ok' | 'wait' | 'muted' | 'focus'
}

export const STUDENTS: Student[] = [
  { name: 'Ahmet Y.', initials: 'AY', progress: 2, status: 'Onay bekliyor', tone: 'focus' },
  { name: 'Elif K.', initials: 'EK', progress: 3, status: 'Ehliyetli', tone: 'ok' },
  { name: 'Mert D.', initials: 'MD', progress: 3, status: 'Ehliyetli', tone: 'ok' },
  { name: 'Zeynep A.', initials: 'ZA', progress: 2, status: 'Onay bekliyor', tone: 'wait' },
  { name: 'Can T.', initials: 'CT', progress: 1, status: 'Sınavda', tone: 'wait' },
  { name: 'Deniz Ö.', initials: 'DÖ', progress: 1, status: 'Simülasyonda', tone: 'muted' },
]

export const CLASS_MISTAKES = [
  { label: 'Eldivenle çalıştırma', count: 7 },
  { label: 'Mandren anahtarı unutuldu', count: 5 },
  { label: 'Gözlüksüz çalıştırma', count: 3 },
]

// Beceri değerlendirmesi: dereceli puanlama anahtarı (rubrik).
// Onay için her ölçüt değerlendirilmeli ve hiçbiri "Yetersiz" olmamalı.
export const TEACHER_CHECKS = [
  'Kişisel koruyucu donanımı eksiksiz kullandı',
  'Parçayı mengeneye doğru bağladı',
  'Acil stop butonunu gösterip kullandı',
]

export const RUBRIC_LEVELS = ['Yetersiz', 'Geliştirilmeli', 'Yeterli'] as const
export type RubricLevel = 0 | 1 | 2

// ---------- Ehliyet ve usta ekranı ----------

// 'yasak': öğrencinin yaşı nedeniyle o makinede çalıştırılması yasal olarak kısıtlı.
// Hangi makinelerin bu kapsamda olduğu "Çocuk ve Genç İşçilerin Çalıştırılma Usul ve
// Esasları Hakkında Yönetmelik" eklerinden doğrulanmalıdır. Pres burada örnektir.
export type LicenseStatus = 'ok' | 'new' | 'exam' | 'none' | 'yasak'

export interface LicenseMachine {
  id: string
  name: string
  status: LicenseStatus
}

export const LICENSE_MACHINES: LicenseMachine[] = [
  { id: 'matkap', name: 'Sütunlu matkap', status: 'new' },
  { id: 'torna', name: 'Torna', status: 'ok' },
  { id: 'testere', name: 'Şerit testere', status: 'exam' },
  { id: 'pres', name: 'Eksantrik pres', status: 'yasak' },
]

// Ehliyeti olmayan makinede usta öğreticinin gözetimli ilk kullanım rehberi.
export const SAW_STEPS = [
  'Acil stop butonunu ve ana şalteri göster.',
  'Testere koruyucusunu parça yüksekliğine indir.',
  'Parçayı mengeneye bağla: kesim hattına el girmez.',
  'Kısa parçayı itme çubuğuyla besle, asla elle değil.',
  'İlk kesimleri yanında izle, hızı birlikte ayarlayın.',
  'Şerit koparsa makineyi durdurup seni çağırmasını söyle.',
]

// ---------- Durum ----------

export interface State {
  scene: number
  ppe: Record<PpeKey, boolean>
  checks: Record<CheckKey, boolean> // true = güvenli konum
  machine: MachineState
  blocked: string[]
  mistakes: string[]
  quiz: { idx: number; picked: number | null; score: number; criticalWrong: number; done: boolean }
  teacher: { levels: (RubricLevel | null)[]; approved: boolean }
  usta: { open: string | null; steps: boolean[] }
  captions: boolean
  hints: boolean
}

export function initState(prev?: Pick<State, 'captions' | 'hints'>): State {
  return {
    scene: 0,
    ppe: { gozluk: false, eldiven: true, sac: true, onluk: true },
    checks: { kapak: false, mengene: false, anahtar: false },
    machine: 'idle',
    blocked: [],
    mistakes: [],
    quiz: { idx: 0, picked: null, score: 0, criticalWrong: 0, done: false },
    teacher: { levels: TEACHER_CHECKS.map(() => null), approved: false },
    usta: { open: null, steps: SAW_STEPS.map(() => false) },
    captions: prev?.captions ?? true,
    hints: prev?.hints ?? true,
  }
}

export type Action =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'go'; scene: number }
  | { type: 'reset' }
  | { type: 'ppe'; key: PpeKey }
  | { type: 'check'; key: CheckKey }
  | { type: 'start' }
  | { type: 'dismiss' }
  | { type: 'runDone' }
  | { type: 'pick'; option: number }
  | { type: 'quizNext' }
  | { type: 'quizRetry' }
  | { type: 'teacherLevel'; index: number; level: RubricLevel }
  | { type: 'approve' }
  | { type: 'ustaOpen'; id: string | null }
  | { type: 'ustaStep'; index: number }
  | { type: 'captions' }
  | { type: 'hints' }

const addUnique = (list: string[], items: string[]) => [...list, ...items.filter((i) => !list.includes(i))]

export function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'next':
      return { ...s, scene: Math.min(s.scene + 1, SCENES.length - 1) }
    case 'prev':
      return { ...s, scene: Math.max(s.scene - 1, 0) }
    case 'go':
      return { ...s, scene: Math.max(0, Math.min(a.scene, SCENES.length - 1)) }
    case 'reset':
      return initState(s)
    case 'ppe':
    case 'check': {
      if (s.machine === 'accident' || s.machine === 'running') return s
      const machine = s.machine === 'done' ? 'done' : 'idle'
      if (a.type === 'ppe') return { ...s, machine, blocked: [], ppe: { ...s.ppe, [a.key]: !s.ppe[a.key] } }
      return { ...s, machine, blocked: [], checks: { ...s.checks, [a.key]: !s.checks[a.key] } }
    }
    case 'start': {
      if (s.machine === 'running' || s.machine === 'accident') return s
      if (s.ppe.eldiven) return { ...s, machine: 'accident', blocked: [], mistakes: addUnique(s.mistakes, ['eldiven']) }
      const missing: string[] = []
      if (!s.ppe.gozluk) missing.push('gozluk')
      if (!s.ppe.sac) missing.push('sac')
      if (!s.ppe.onluk) missing.push('onluk')
      if (!s.checks.kapak) missing.push('kapak')
      if (!s.checks.mengene) missing.push('mengene')
      if (!s.checks.anahtar) missing.push('anahtar')
      if (missing.length) return { ...s, machine: 'blocked', blocked: missing, mistakes: addUnique(s.mistakes, missing) }
      return { ...s, machine: 'running', blocked: [] }
    }
    case 'dismiss':
      return s.machine === 'accident' ? { ...s, machine: 'idle' } : s
    case 'runDone':
      return s.machine === 'running' ? { ...s, machine: 'done' } : s
    case 'pick': {
      if (s.quiz.picked !== null || s.quiz.done) return s
      const q = QUESTIONS[s.quiz.idx]
      const ok = q.correct === a.option
      return {
        ...s,
        quiz: {
          ...s.quiz,
          picked: a.option,
          score: s.quiz.score + (ok ? 1 : 0),
          criticalWrong: s.quiz.criticalWrong + (!ok && q.critical ? 1 : 0),
        },
      }
    }
    case 'quizNext': {
      if (s.quiz.picked === null) return s
      if (s.quiz.idx >= QUESTIONS.length - 1) return { ...s, quiz: { ...s.quiz, done: true } }
      return { ...s, quiz: { ...s.quiz, idx: s.quiz.idx + 1, picked: null } }
    }
    case 'quizRetry':
      return { ...s, quiz: { idx: 0, picked: null, score: 0, criticalWrong: 0, done: false } }
    case 'teacherLevel': {
      if (s.teacher.approved) return s
      const levels = s.teacher.levels.map((l, i) => (i === a.index ? a.level : l))
      return { ...s, teacher: { ...s.teacher, levels } }
    }
    case 'approve':
      return rubricApprovable(s) ? { ...s, teacher: { ...s.teacher, approved: true } } : s
    case 'ustaOpen':
      return { ...s, usta: { ...s.usta, open: a.id } }
    case 'ustaStep': {
      if (s.usta.open !== 'testere') return s
      const steps = s.usta.steps.map((c, i) => (i === a.index ? !c : c))
      return { ...s, usta: { ...s.usta, steps } }
    }
    case 'captions':
      return { ...s, captions: !s.captions }
    case 'hints':
      return { ...s, hints: !s.hints }
  }
}

export const ustaLogged = (s: State) => s.usta.steps.every(Boolean)

// Her ölçüt değerlendirilmiş ve hiçbiri "Yetersiz" değil.
export const rubricApprovable = (s: State) => s.teacher.levels.every((l) => l !== null && l > 0)

// Videoya gömülecek altyazılar: sahneye ve duruma göre değişir.
export function captionFor(s: State): string {
  switch (SCENES[s.scene].id) {
    case 'intro':
      return 'Ahmet, 10. sınıf. Bugün ilk kez sütunlu matkap kullanacak.'
    case 'prep':
      if (s.machine === 'accident') return 'Dönen makinede eldiven kullanılmaz. Simülasyon durduruyor ve nedenini anlatıyor.'
      if (s.machine === 'blocked') return 'Hazırlık eksikse makine çalışmaz. Her eksik tek tek gösteriliyor.'
      if (s.machine === 'running' || s.machine === 'done')
        return 'Doğru hazırlık: gözlük, toplanmış saç, kapalı koruyucu, mengenede parça.'
      return 'Önce simülasyon: Ahmet makineyi ve tehlikelerini güvenle öğreniyor.'
    case 'quiz':
      if (s.quiz.done)
        return quizPassed(s)
          ? `Sınav sonucu ${s.quiz.score}/${QUESTIONS.length}. Sırada öğretmenin gözetimli onayı var.`
          : 'Kritik soruda hata: puan ne olursa olsun ehliyet açılmaz.'
      if (QUESTIONS[s.quiz.idx].figure) return 'Tehlike algı sorusu: simülasyon görselindeki tehlikeyi bul.'
      return 'Her soru bir MEB kazanımına bağlı. Kritik soruda tek hata sınavı bitirir.'
    case 'teacher':
      return s.teacher.approved
        ? 'Öğretmen onayladı: matkap ehliyeti açılıyor.'
        : 'Öğretmen, gözetimli ilk kullanımı dereceli puanlama anahtarıyla değerlendiriyor.'
    case 'license':
      return 'Matkap ehliyeti açıldı. Veliye bildirildi; okul atölyesinde ve stajda geçerli.'
    case 'usta':
      if (ustaLogged(s)) return 'Gözetimli kullanım kaydedildi ve koordinatör öğretmene iletildi.'
      if (s.usta.open === 'pres') return 'Pres, 18 yaş altı için yasak: uygulama Ahmet’i o makineye hiç yaklaştırmıyor.'
      if (s.usta.open === 'testere') return 'Testere için ehliyeti yok: usta öğretici onu yalnız bırakmıyor, uygulama adım adım yol gösteriyor.'
      return 'İşletmede usta öğretici, Ahmet’in hangi makinede ehliyeti olduğunu görüyor.'
    case 'outro':
      return ''
  }
}
