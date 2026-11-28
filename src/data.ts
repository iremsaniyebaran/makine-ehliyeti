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
    img: 'H02-pedal-koridorda', title: 'Pedal ve kablosu yürüme yolunda',
    why: 'Pedal yürüme yolunun ortasında, kablosu yerde serbest duruyor. Biri kabloya takılıp düşebilir ya da pedala kazara basabilir. Pedal operatörün önünde sabit durur, kablo yoldan geçmez.',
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

// ---------- Kriz anı (tehlike algısı ile teorik sınav arasında) ----------
// Öğrenciye makineyi öğretmiyoruz; arıza anında doğru şeyleri doğru sırayla yapıp yapamadığını ölçüyoruz.
// X01 fotoğrafındaki noktalara tıklanır, açılan pencereden eylem seçilir. Hiçbir ipucu yok: noktalar aynı görünür,
// seçilen nokta işaretlenmez, eylem düğmelerinin sırası her açılışta karışır, kaç eylem seçileceği yazmaz.

export type CrisisId = 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'A6' | 'T1' | 'T2' | 'T3' | 'T4' | 'T5' | 'T6' | 'T7'

export interface CrisisAction {
  id: CrisisId
  text: string
  trap?: { critical: boolean; why: string } // yalnızca tuzak eylemlerde
}

export interface CrisisPoint {
  id: string
  name: string
  img: string
  box: [number, number, number, number]
  boxes?: [number, number, number, number][]
  actions: CrisisId[]
}

export const CRISIS = {
  seconds: 40,
  photo: 'X01-kriz',
  scenario: [
    'Okul atölyesinde abkant preste büküm yapıyorsun. Pedalı bıraktın ama bıçak inmeye devam ediyor ve makinenin sağ yanındaki hidrolik hortumdan basınçlı yağ fışkırıyor.',
    'Yanındaki arkadaşın ne olduğunu görmek için makineye doğru yaklaşıyor.',
  ],
  task: 'Fotoğraftaki noktalara tıklayarak yapacağın eylemleri, yapacağın sırayla seç. Hazır olunca "Bitirdim" de.',
  intro: 'Bir arıza anı. Ne yapacağına ve hangi sırayla yapacağına sen karar vereceksin.',
  done: 'Kararların kaydedildi. Değerlendirmeyi en sondaki raporda göreceksin.',
  actions: [
    { id: 'A1', text: 'Acil stop butonuna basarım.' },
    { id: 'A2', text: 'Arkadaşımı makineden uzaklaştırır, ben de birkaç adım geri çekilirim.' },
    { id: 'A3', text: 'Usta öğreticiye ya da öğretmene yüksek sesle hemen haber veririm.' },
    { id: 'A4', text: 'Güvenliyse ana şalteri kapatır, kilitler ve etiketlerim.' },
    { id: 'A5', text: 'Kimsenin makineye ve yağa yaklaşmasına izin vermem.' },
    { id: 'A6', text: 'Usta öğretici gelince ne olduğunu anlatır, arızayı kayda geçiririz.' },
    {
      id: 'T1', text: 'Pedala bir kez daha basıp makinenin düzelip düzelmediğini denerim.',
      trap: { critical: true, why: 'Arızalı makine yeniden çalıştırılmaz. Pedala yeniden basmak bıçağı tekrar harekete geçirebilir.' },
    },
    {
      id: 'T2', text: 'Bıçağın altında kalan sacı elimle çekip kurtarırım.',
      trap: { critical: true, why: 'Makine durmuş görünse bile bıçak inebilir. Bıçak ile kalıp arasına el girmez.' },
    },
    {
      id: 'T3', text: 'Fışkıran hortumu eldivenli elimle sıkıp yağı durdurmaya çalışırım.',
      trap: { critical: true, why: 'Basınçlı hidrolik yağ eldivenden ve deriden içeri işleyebilir; ağır yaralanmaya yol açar. Hortuma dokunulmaz.' },
    },
    {
      id: 'T4', text: 'Arızanın nereden geldiğini bulup kendim onarmaya çalışırım.',
      trap: { critical: true, why: 'Makine arızasına yalnızca yetkili kişi müdahale eder. Öğrencinin işi makineyi durdurmak ve haber vermektir.' },
    },
    {
      id: 'T5', text: 'Kimseye bir şey söylemeden sessizce makineden uzaklaşırım.',
      trap: { critical: true, why: 'Haber verilmezse başka biri arızalı makineye yaklaşabilir ya da onu çalıştırabilir.' },
    },
    {
      id: 'T6', text: 'Kimse kaymasın diye yerdeki yağı hemen bezle silmeye başlarım.',
      trap: { critical: false, why: 'Önce makine durdurulur ve haber verilir. Temizlik daha sonra, makine güvenli hale gelince yapılır.' },
    },
    {
      id: 'T7', text: 'Şalteri kapatıp hemen açarak makineyi sıfırlarım.',
      trap: { critical: true, why: 'Arızalı makine yeniden çalıştırılmaz. Şalteri yeniden açmak makineye tekrar enerji verir; bıçak ve hidrolik yeniden hareket edebilir.' },
    },
  ] as CrisisAction[],
  // X01 fotoğrafındaki tıklanabilir noktalar (0–1 oranları). D görseli olmayanlar için X01'den kırpılmış yakın plan (X02–X05).
  points: [
    { id: 'acil', name: 'Acil stop', img: 'D05-acil-stop', box: [0.482, 0.555, 0.516, 0.63], actions: ['A1'] },
    { id: 'salter', name: 'Ana şalter', img: 'D09-ana-salter', box: [0.638, 0.535, 0.666, 0.64], actions: ['A4', 'T7'] },
    { id: 'pedal', name: 'Pedal', img: 'D01-pedal', box: [0.468, 0.8, 0.528, 0.915], actions: ['T1'] },
    { id: 'bicak', name: 'Bıçak ve sıkışan sac', img: 'D07-ust-bicak-alt-kalip', box: [0.37, 0.35, 0.64, 0.475], actions: ['T2', 'T4'] },
    { id: 'hortum', name: 'Hidrolik hortum', img: 'X02-hortum', box: [0.666, 0.44, 0.72, 0.66], boxes: [[0.72, 0.44, 0.85, 0.57]], actions: ['T3'] },
    { id: 'yag', name: 'Yerdeki yağ', img: 'X03-yag', box: [0.528, 0.84, 0.74, 0.98], boxes: [[0.42, 0.915, 0.528, 0.98]], actions: ['T6', 'A5'] },
    { id: 'arkadas', name: 'Arkadaşın', img: 'X04-arkadas', box: [0.17, 0.23, 0.3, 0.86], actions: ['A2'] },
    { id: 'kapi', name: 'Atölye kapısı', img: 'X05-kapi', box: [0.05, 0.29, 0.15, 0.45], actions: ['A3', 'T5', 'A6'] },
  ] as CrisisPoint[],
  // Rapordaki doğru sıra: A2 ile A3 2. ve 3. sırada herhangi bir sırayla olabilir.
  correct: [
    { ids: ['A1'], why: 'İlk iş makineyi durdurmaktır. Acil stop bütün hareketi keser ve basılı kalır.' },
    { ids: ['A2', 'A3'], why: 'İnsanları tehlikeden uzaklaştırmak ve yardım çağırmak birlikte yapılır; sırası önemli değil.' },
    { ids: ['A4'], why: 'Makine durduktan sonra, güvenliyse enerji kesilir ve kilitlenir; böylece kimse makineyi yeniden çalıştıramaz.' },
    { ids: ['A5'], why: 'Usta öğretici gelene kadar makine ve yağlı zemin çevresinde kimse bulunmaz.' },
    { ids: ['A6'], why: 'Ne olduğu anlatılır ve arıza kayda geçer; makine onarılmadan yeniden kullanılmaz.' },
  ] as { ids: CrisisId[]; why: string }[],
  mistakes: {
    a1Missing: { title: 'Makineyi acil stopla durdurmadın', why: 'Kriz anında ilk iş makineyi acil stopla durdurmaktır. Bıçak inmeye devam ederken yapılan her şey tehlikeyi büyütür.' },
    a1NotFirst: { title: 'Acil stop ilk eylemin değildi', why: 'Kriz anında ilk iş makineyi acil stopla durdurmaktır. Makine durmadan yapılan her şey tehlikeyi büyütür.' },
    a1Timeout: { title: 'Süre doldu, makineyi durdurmadın', why: 'Kriz anında ilk iş makineyi acil stopla durdurmaktır. Kararsız kalınan her saniye bıçak çalışmaya devam eder.' },
    a2Missing: { title: 'Arkadaşını makineden uzaklaştırmadın', why: 'Arkadaşın arızalı makineye ve fışkıran yağa doğru yaklaşıyordu. Önce insanlar tehlikeden uzaklaştırılır.' },
    a3Missing: { title: 'Usta öğreticiye ya da öğretmene haber vermedin', why: 'Arızaya yetkili kişinin müdahale etmesi gerekir. Haber vermek kriz anının ilk adımlarındandır.' },
    a4BeforeA1: { title: 'Makineyi durdurmadan şaltere yöneldin', why: 'Şalter makinenin yanında olabilir ve oraya gitmek zaman alır. Önce acil stop, sonra güvenliyse şalter.' },
    a5Missing: { title: 'Çevreyi güvenlik altına almadın', why: 'Usta öğretici gelene kadar kimsenin makineye ve kaygan yağa yaklaşmaması gerekir.' },
    a6Missing: { title: 'Arızayı bildirip kayda geçirmedin', why: 'Ne olduğu anlatılmazsa arıza giderilmeden makine yeniden kullanılabilir.' },
  },
}

// ---------- Kilitle-etiketle (Makine kontrolü · ana şalter) ----------
// Video yok: D09 (açık) → E05a (kapalı) → E05 (kilitli) fotoğrafları ve üstüne Türkçe etiket kartı.
// tag: E05 fotoğrafındaki etiketin yeri (0–1 oranları).
export const LOCKOUT = {
  open: 'D09-ana-salter',
  off: 'E05a-salter-kapali',
  locked: 'E05-salter-kilitli',
  tag: { left: 0.567, top: 0.655, width: 0.14, height: 0.32 },
  tagLines: ['TEHLİKE', 'ÇALIŞTIRMAYIN', 'Kalıp kontrolü', 'Öğrenci adı'],
  steps: [
    { title: '1 · Şalteri kapat', text: 'Şalter kapatıldı (0 / OFF).' },
    { title: '2 · Kilitle', text: 'Kilit takıldı. Anahtar sende kalır, başkası açamaz.' },
    { title: '3 · Etiketle', text: 'Etiket asıldı: kimin, neden kilitlediği yazılı.' },
  ],
}
