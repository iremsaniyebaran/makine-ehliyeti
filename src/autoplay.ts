import type { Action } from './state'

// Otomatik demo: 1 dakikalık video kaydı için aynı akışı her seferinde aynı
// zamanlamayla oynatır. Her satır: [bir önceki adımdan sonra beklenecek ms, eylem].
// Toplam süre yaklaşık 56 saniye.
export const SCRIPT: [number, Action][] = [
  [0, { type: 'reset' }],

  // Giriş (≈4 sn)
  [4200, { type: 'next' }],

  // Simülasyon: önce eldivenle çalıştırma hatası
  [1800, { type: 'start' }],
  [5200, { type: 'dismiss' }],
  // Hazırlığı düzelt
  [800, { type: 'ppe', key: 'eldiven' }],
  [550, { type: 'ppe', key: 'gozluk' }],
  [550, { type: 'check', key: 'kapak' }],
  [550, { type: 'check', key: 'mengene' }],
  [550, { type: 'check', key: 'anahtar' }],
  [700, { type: 'start' }], // 2,8 sn delme, sonra "Delik açıldı"
  [4400, { type: 'next' }],

  // Sınav: 5 soru (2. soru görselli tehlike algı sorusu)
  [1500, { type: 'pick', option: 1 }],
  [1200, { type: 'quizNext' }],
  [1500, { type: 'pick', option: 1 }],
  [1300, { type: 'quizNext' }],
  [900, { type: 'pick', option: 1 }],
  [900, { type: 'quizNext' }],
  [900, { type: 'pick', option: 1 }],
  [900, { type: 'quizNext' }],
  [900, { type: 'pick', option: 0 }],
  [1000, { type: 'quizNext' }],
  [1800, { type: 'next' }],

  // Öğretmen onayı: rubrikte her ölçüt "Yeterli" (onaydan sonra kendiliğinden ehliyete geçer)
  [1300, { type: 'teacherLevel', index: 0, level: 2 }],
  [450, { type: 'teacherLevel', index: 1, level: 2 }],
  [450, { type: 'teacherLevel', index: 2, level: 2 }],
  [700, { type: 'approve' }],

  // Ehliyet kartı (≈4 sn göründükten sonra staja)
  [5400, { type: 'next' }],

  // Usta öğretici ekranı: önce yasak pres, sonra gözetimli testere
  [1400, { type: 'ustaOpen', id: 'pres' }],
  [2600, { type: 'ustaOpen', id: null }],
  [500, { type: 'ustaOpen', id: 'testere' }],
  [1300, { type: 'ustaStep', index: 0 }],
  [330, { type: 'ustaStep', index: 1 }],
  [330, { type: 'ustaStep', index: 2 }],
  [330, { type: 'ustaStep', index: 3 }],
  [330, { type: 'ustaStep', index: 4 }],
  [330, { type: 'ustaStep', index: 5 }],
  [2400, { type: 'next' }],
]

export const SCRIPT_TAIL_MS = 4500 // kapanış kartının ekranda kalma süresi

export const scriptDuration = () => SCRIPT.reduce((t, [w]) => t + w, 0) + SCRIPT_TAIL_MS
