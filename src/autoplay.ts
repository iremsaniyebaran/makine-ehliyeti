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

  // Sınav: 5 soru
  [1200, { type: 'pick', option: 1 }],
  [1200, { type: 'quizNext' }],
  [900, { type: 'pick', option: 1 }],
  [1100, { type: 'quizNext' }],
  [900, { type: 'pick', option: 1 }],
  [1100, { type: 'quizNext' }],
  [900, { type: 'pick', option: 1 }],
  [1100, { type: 'quizNext' }],
  [900, { type: 'pick', option: 0 }],
  [1100, { type: 'quizNext' }],
  [2000, { type: 'next' }],

  // Öğretmen onayı (onaydan sonra uygulama kendiliğinden ehliyete geçer)
  [1300, { type: 'teacherCheck', index: 0 }],
  [450, { type: 'teacherCheck', index: 1 }],
  [450, { type: 'teacherCheck', index: 2 }],
  [700, { type: 'approve' }],

  // Ehliyet kartı (≈4 sn göründükten sonra staja)
  [5600, { type: 'next' }],

  // Usta ekranı
  [1600, { type: 'ustaOpen', id: 'pres' }],
  [1500, { type: 'ustaStep', index: 0 }],
  [380, { type: 'ustaStep', index: 1 }],
  [380, { type: 'ustaStep', index: 2 }],
  [380, { type: 'ustaStep', index: 3 }],
  [380, { type: 'ustaStep', index: 4 }],
  [380, { type: 'ustaStep', index: 5 }],
  [2600, { type: 'next' }],
]

export const SCRIPT_TAIL_MS = 4500 // kapanış kartının ekranda kalma süresi

export const scriptDuration = () => SCRIPT.reduce((t, [w]) => t + w, 0) + SCRIPT_TAIL_MS
