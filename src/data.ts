// Makine Ehliyeti · Abkant pres
// Bütün içerik (parçalar, kontrol noktaları, tehlike fotoğrafları, sorular) bu dosyada.
// Görseller: public/img, videolar: public/video

export const img = (name: string) => `img/${name}.jpg`
export const vid = (name: string) => `video/${name}.mp4`

export const MEB = {
  alan: 'Metal Teknolojisi Alanı',
  dal: 'Metal Tasarım ve İmalat Dalı',
  ders: 'Metal Form Verme · 10. sınıf',
  birim1: 'Metal Tasarım ve İmalat Atölyelerinde Uygun Çalışma Koşulları',
  birim2: 'Levha Formundaki Malzemeleri Değişik Profillerde Bükme',
  kazanim: 'Abkant preste değişik kesitlerde bükme işlemleri yapar.',
}

// Öğrencinin yaptığı her hata buraya kaydedilir ve en sonda raporda gösterilir.
// Çalışma sırasında doğru ya da yanlış hiçbir renkle belli edilmez.
export interface Mistake {
  id: string
  title: string
  why: string
  critical: boolean
}

// ---------- 1. Hazırlık: kişisel koruyucu donanım ----------

export interface Gear {
  id: string
  img: string
  name: string
  info: string
  wear: boolean // true: üzerinde olmalı, false: olmamalı
  mistake: Omit<Mistake, 'id'>
}

export const GEAR: Gear[] = [
  {
    id: 'eldiven', img: 'K01-eldiven', name: 'Kesilmeye dayanıklı iş eldiveni', wear: true,
    info: 'Nitril kaplı avuç içi, kesilmeye dayanıklı örgü. Sac kenarları jilet gibi keser; abkant preste sac taşırken ve yerleştirirken kullanılır.',
    mistake: { title: 'İş eldivenini giymedin', why: 'Sac kenarları keskindir. Sacı çıplak elle taşımak elde derin kesiklere yol açar.', critical: false },
  },
  {
    id: 'eldiven-yirtik', img: 'K02-eldiven-yirtik', name: 'Avuç içi yırtık eldiven', wear: false,
    info: 'Avuç içinde yırtık olan bir iş eldiveni.',
    mistake: { title: 'Yırtık eldiven giydin', why: 'Hasarlı koruyucu donanım korumaz; sac tam yırtık yerden keser. Hasarlı KKD kullanılmaz, değiştirilir.', critical: false },
  },
  {
    id: 'gozluk', img: 'K03-gozluk', name: 'Koruyucu gözlük', wear: true,
    info: 'Yan korumalı polikarbonat gözlük. Büküm sırasında sac yaylanabilir, çapak ya da kırılan parça göze sıçrayabilir.',
    mistake: { title: 'Koruyucu gözlük takmadın', why: 'Büküm anında sac yaylanabilir ve çapak göze sıçrayabilir.', critical: false },
  },
  {
    id: 'bot', img: 'K04-ayakkabi', name: 'Çelik burunlu iş botu', wear: true,
    info: 'Çelik burun ve kaymaz taban. Ağır sac ya da kalıp düşerse ayağı korur.',
    mistake: { title: 'İş botu giymedin', why: 'Ağır sac ve kalıplar ayağa düşebilir; çelik burun bunu önler.', critical: false },
  },
  {
    id: 'kulaklik', img: 'K05-kulaklik', name: 'Kulak koruyucu', wear: true,
    info: 'Atölyedeki makine ve hidrolik gürültüsü uzun sürede işitmeye kalıcı zarar verir.',
    mistake: { title: 'Kulak koruyucu takmadın', why: 'Atölye gürültüsü uzun sürede işitme kaybına yol açar.', critical: false },
  },
  {
    id: 'tulum', img: 'K06-tulum', name: 'Dar kollu iş gömleği', wear: true,
    info: 'Uzun ama dar kollu, manşetli, sarkan yeri olmayan iş gömleği. Üzerindeki reflektörlü şerit atölyede görünür olmayı sağlar.',
    mistake: { title: 'İş kıyafeti giymedin', why: 'Dar kollu iş kıyafeti, giysinin makineye ya da sacın arasına takılmasını önler.', critical: false },
  },
  {
    id: 'gomlek', img: 'K07-bol-gomlek', name: 'Bol gömlek ve atkı', wear: false,
    info: 'Geniş kollu bir gömlek ve uzun bir atkı.',
    mistake: { title: 'Bol giysi ve atkıyla çalıştın', why: 'Sarkan kol ve atkı, bükülen sacın arasına ya da makineye takılıp seni çekebilir.', critical: true },
  },
  {
    id: 'taki', img: 'K08-saat-yuzuk', name: 'Saat ve yüzük', wear: false,
    info: 'Metal kordonlu bir saat ve bir yüzük.',
    mistake: { title: 'Saat ve yüzüğü çıkarmadın', why: 'Takılar sac kenarına takılır; yüzük bir parmak yaralanmasını çok ağırlaştırır. Çalışmadan önce çıkarılır.', critical: true },
  },
]

// ---------- 2. Makine kontrolü (M01 fotoğrafındaki tıklanabilir noktalar) ----------
// Koordinatlar fotoğrafın genişlik/yüksekliğine oranla (0–1).

export type CheckId = 'salter' | 'kalip' | 'perde' | 'pedal' | 'acil' | 'panel'

export interface CheckPoint {
  id: CheckId
  name: string
  box: [number, number, number, number]
  boxes?: [number, number, number, number][]
  img: string
  info: string
}

export const CHECKS: CheckPoint[] = [
  {
    id: 'salter', name: 'Ana şalter', box: [0.6, 0.545, 0.655, 0.62], img: 'D09-ana-salter',
    info: 'Makinenin bütün enerjisini keser. Kalıp değişimi, bakım ya da temizlikten önce kapatılır, kilitlenir ve etiketlenir. Böylece başka biri makineyi çalıştıramaz.',
  },
  {
    id: 'kalip', name: 'Üst bıçak ve alt V kalıp', box: [0.35, 0.35, 0.64, 0.535], img: 'D07-ust-bicak-alt-kalip',
    info: 'Üst bıçak sacı alt V kalıbın içine bastırarak büker. Bıçak ile kalıp arası makinenin en tehlikeli bölgesidir: buraya el girmez.',
  },
  {
    id: 'perde', name: 'Işık perdesi', box: [0.302, 0.26, 0.332, 0.635], boxes: [[0.66, 0.26, 0.69, 0.635]], img: 'D04-isik-perdesi-bantli',
    info: 'İki direk arasında görünmez ışınlar oluşturur. Çalışma bölgesine el ya da cisim girerse bıçağı anında durdurur.',
  },
  {
    id: 'pedal', name: 'Ayak pedalı', box: [0.463, 0.825, 0.53, 0.945], img: 'D01-pedal',
    info: 'Bükümü başlatır. Üzerindeki koruma kapağı, pedala kazara basılmasını önler: ayak ancak önden bilerek sokulursa basılır.',
  },
  {
    id: 'acil', name: 'Acil stop', box: [0.482, 0.555, 0.513, 0.625], img: 'D05-acil-stop',
    info: 'Basıldığı anda makinenin bütün hareketini durdurur ve basılı kalır. Her zaman elin yetişeceği yerdedir.',
  },
  {
    id: 'panel', name: 'Kontrol paneli', box: [0.69, 0.22, 0.785, 0.385], img: 'D06-kontrol-paneli',
    info: 'Çalışma modu (kurulum / çalışma), başlatma ve sıfırlama buradan yapılır. Kalıp ayarı yalnızca kurulum modunda ve öğretmen gözetiminde yapılır.',
  },
]

// ---------- 4. Tehlike algı testi (işletmedeki eski makine) ----------

export interface Hazard {
  img: string
  title: string
  why: string
  boxes: [number, number, number, number][]
}

export const HAZARDS: Hazard[] = [
  {
    img: 'H01-perde-bantli', title: 'Işık perdesi bantla kapatılmış',
    why: 'Bantlanan ışık perdesi eli algılamaz; bıçak, bölgede el varken iner. Güvenlik donanımı asla devre dışı bırakılmaz.',
    boxes: [[0.28, 0.06, 0.47, 0.92]],
  },
  {
    img: 'H02-pedal-koridorda', title: 'Korumasız pedal yürüme yolunda',
    why: 'Koruma kapağı olmayan pedala, yoldan geçen biri kazara basabilir. Arda Tonbul’un ölümüne yol açan kazada da pedala kazara basıldığı aktarılıyor.',
    boxes: [[0.54, 0.58, 0.95, 0.95], [0.27, 0.0, 0.36, 0.5]],
  },
  {
    img: 'H03-el-kalipta', title: 'El, bıçağın altında',
    why: 'Bıçak ile kalıp arasına el girmez. Sac arka dayamaya dayandıktan sonra eller büküm hattından çekilir.',
    boxes: [[0.47, 0.36, 0.69, 0.64]],
  },
  {
    img: 'H04-kilitsiz-bakim', title: 'Enerji açıkken kalıp değişimi',
    why: 'Şalter açıkken ve kilitlenmemişken kalıpla uğraşılıyor. Biri pedala basarsa bıçak eli ezer. Önce kilitle ve etiketle.',
    boxes: [[0.19, 0.4, 0.49, 0.96], [0.65, 0.27, 0.75, 0.43]],
  },
  {
    img: 'H05-yerde-yag', title: 'Pedalın önünde yağ',
    why: 'Kaygan zeminde ayak kayar; pedala istemeden basılabilir ya da düşerken el makineye uzanır.',
    boxes: [[0.09, 0.66, 0.67, 1]],
  },
  {
    img: 'H06-sac-atiklari', title: 'Yerde keskin sac atıkları',
    why: 'Keskin sac parçaları ayağı keser ve takılıp düşmeye yol açar. Atıklar hemen toplanır.',
    boxes: [[0.12, 0.64, 0.63, 0.99]],
  },
]

export const HAZARD_SECONDS = 15
export const HAZARD_PASS = 4

// ---------- 5. Teorik sınav ----------

export interface Question {
  q: string
  options: string[]
  correct: number
  why: string
  critical?: boolean
  birim: 1 | 2
}

export const QUESTIONS: Question[] = [
  {
    q: 'Abkant presteki ışık perdesinin görevi nedir?', birim: 1, critical: true,
    options: ['Çalışma alanını aydınlatır', 'Bölgeye el girince bıçağı anında durdurur', 'Bükülen sacın açısını ölçer', 'Pedalın kazara basılmasını önler'],
    correct: 1, why: 'Işık perdesi çalışma bölgesine giren eli algılar ve bıçağı durdurur. Bantlanması ya da devre dışı bırakılması hayati tehlikedir.',
  },
  {
    q: 'Kalıp değiştirmeden önce ilk ne yapılır?', birim: 1, critical: true,
    options: ['Bıçak en alta indirilir', 'Ana şalter kapatılır, kilitlenir ve etiketlenir', 'Eldiven çıkarılır', 'Kontrol paneli kurulum moduna alınır'],
    correct: 1, why: 'Kilitle-etiketle yapılmadan kalıba dokunulmaz. Kilit, başka birinin makineyi çalıştırmasını engeller.',
  },
  {
    q: 'Pedalın üzerindeki koruma kapağı neden vardır?', birim: 1,
    options: ['Pedalı tozdan korur', 'Pedala kazara basılmasını önler', 'Pedal kablosunu korur', 'Pedalın daha hafif basılmasını sağlar'],
    correct: 1, why: 'Kapak sayesinde ayak ancak bilerek önden sokulursa pedala basılır. Kapaksız pedal kazalara yol açar.',
  },
  {
    q: 'Uzun bir sacı bükerken sac sarkıyor ve tek elle tutamıyorsun. Ne yaparsın?', birim: 2,
    options: ['Sacı bükme hattına yakın yerinden sıkıca tutarım', 'Destek kolu kullanır ya da yardım isterim; ellerim büküm hattından uzak kalır', 'Pedala hızlıca basıp işi çabuk bitiririm', 'Işık perdesini kısa süreliğine kapatırım'],
    correct: 1, why: 'Büküm anında sac hızla yukarı kalkar. Eller büküm hattından uzak tutulur; uzun saclarda destek kolu ya da ikinci kişi kullanılır.',
  },
  {
    q: 'Usta öğreticin kısa bir iş için atölyeden çıktı. Bu makinede ehliyetin yok. Ne yaparsın?', birim: 1, critical: true,
    options: ['Bildiğim kadarıyla çalışmaya devam ederim', 'Makineyi durdurur, o gelene kadar beklerim', 'Yanımdaki arkadaşımla devam ederim', 'Sadece küçük parçaları bükerim'],
    correct: 1, why: 'Ehliyetin olmayan makinede yalnız çalışılmaz. Arda Tonbul, ustası ayrıldığında makinenin başında yalnız kalmıştı.',
  },
  {
    q: 'Çalışmaya başlamadan önce hangisi çıkarılmalıdır?', birim: 1,
    options: ['Koruyucu gözlük', 'Saat ve yüzük', 'Çelik burunlu iş botu', 'Kulak koruyucu'],
    correct: 1, why: 'Takılar sac kenarına ya da makineye takılır. Gözlük, bot ve kulak koruyucu ise takılı kalır.',
  },
]

export const QUIZ_PASS = 5
