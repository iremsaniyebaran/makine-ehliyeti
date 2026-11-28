# Devir notu: Makine Ehliyeti (yeni oturumdaki ajan için)

Bu dosya, projeye yeni katılan bir ajanın (Claude Code vb.) her şeyi bilerek devam edebilmesi için yazıldı. Önce bunu, sonra `README.md`, `src/data.ts` ve `docs/gorsel-promptlari.md` dosyalarını oku.

## Bağlam
- **Etkinlik:** ODTÜ Teknokent Eğitim Teknolojileri Hackathonu, 28–29 Kasım 2026. 24 saat.
- **Teslim:** Canva'da 3 slayt (Problem, Çözüm, en fazla 60 saniyelik demo videosu) ve 3 dakikalık sunum. Jüri bitmiş ürün değil, **sağlam bir fikir ve çarpıcı bir demo** istiyor.
- **Temalar:** Öğrenmeyi Yeniden Tasarla (ana tema), Öğretimi Zenginleştir, Okulda Etkileşimi Güçlendir.
- **Ekip dili:** Türkçe. Ekip kısa, net cevap ve somut adım istiyor. Mükemmellik değil, çalışan ve inandırıcı bir demo hedefleniyor.

## Fikir
Meslek lisesi ve MESEM öğrencileri, makineye dokunmadan önce gerçekçi görsellerle kurulmuş bir simülasyonda makineyi öğrenir, güvenliğini kontrol eder, tehlikeleri tanır ve sınavı geçince **makine ehliyeti** alır. Ehliyet MESEM işletmesine taşınır: usta öğretici öğrencinin hangi makinede ehliyeti olduğunu görür, ehliyeti olmayan makinede onu yalnız bırakmaz.

Sunumdaki ana cümle: *"Araba kullanmak için ehliyet istiyoruz ama 15 yaşındaki bir çocuğu ehliyetsiz bir şekilde pres makinesinin başına koyuyoruz."*

## Neden abkant pres (doğrulanmış bilgiler)
- **MEB:** Metal Teknolojisi Alanı Çerçeve Öğretim Programı (Türkiye Yüzyılı Maarif Modeli, 2026; meslek.meb.gov.tr/upload/cop9/metal_9.pdf). Metal Tasarım ve İmalat dalı, **10. sınıf Metal Form Verme dersi** (zorunlu, haftada 9 saat).
  - Öğrenme birimi "Metal Tasarım ve İmalat Atölyelerinde Uygun Çalışma Koşulları": KKD kullanır, makinelerin koruyucu donanımlarını kontrol eder.
  - Öğrenme birimi "Levha Formundaki Malzemeleri Değişik Profillerde Bükme": *"Abkant preste değişik kesitlerde bükme işlemleri yapar."*
  - 11–12. sınıf CNC Metal Form Verme dersinde "CNC abkant büküm simülasyonu" içerik olarak geçiyor.
- **Kaza:** Arda Tonbul, 14 yaşında, MESEM öğrencisi. 9 Ocak 2024'te İstanbul'da bir demir-çelik fabrikasında sac büküm makinesine başı sıkıştı, yaklaşık 7 gün sonra hayatını kaybetti. BirGün'e göre makinenin başında yalnız bırakılmış, ayağı pedala çarpmış, 16 dakika fark edilmemiş (babasının anlatımı; Bianet "dengesini kaybetti" diyor). Fabrika müdürü ve İSG uzmanı tutuklandı. Kaynaklar: Bianet 17.01.2024, BirGün 16.01.2024. İlçe kaynaklarda Esenyurt / Büyükçekmece diye farklı geçiyor.
- **İSİG rakamları:** 2025–2026 eğitim yılında en az 95 çocuk çalışırken öldü (metal işkolunda 10). MESEM kapsamında Eylül 2023'ten bu yana en az 18 öğrenci (Bianet 31.01.2026, Evrensel 22.09.2026).
- **Yaş:** Meslek lisesinde bu makine 10. sınıfta (15–16 yaş) öğretmen gözetiminde öğretiliyor. MESEM'e 14 yaşında başlanabiliyor. Bu bir çelişki değil, sunumdaki vurgu.
- **Yasal durum:** "18 yaş altına yasak" **denmemeli**, kanıtlanamıyor. Çocuk ve Genç İşçiler Yönetmeliği (2004) Ek-3'te "pres" geçmiyor; "müteharrik makineler" ve "eğitim/deney eksikliği nedeniyle iş kazası riski taşıyan işler" geçiyor. Önerilen ifade: *"Yönetmelik eğitimi eksik çocuğun riskli işte çalıştırılmasını yasaklıyor ama eğitimin yeterli olup olmadığını kimse ölçmüyor. Makine Ehliyeti tam bunu ölçüyor."*

## Ekibin kesin istekleri
- **Çalışma sırasında renkli doğru/yanlış ipucu yok** (ekip bunlara "kopya" diyor). Seçimler nötr işaretlenir; hatalar en sondaki raporda açıklanır.
- **Gerçekçi fotoğraf ve videolar.** Görseller Gemini, videolar Flow ile üretildi. Yeni görsel gerekirse prompt yaz ve ekip üretsin. Ekibin üretmediği bir görseli video karesi olarak isteme; videodan kare gerekiyorsa sen çıkar.
- **Parçaya tıklayınca fotoğraf büyür ve kısa açıklama çıkar.**
- **Akış:** hazırlık → makine kontrolü → büküm → tehlike algı testi → kriz anı → teorik sorular → ehliyet.
- **Kriz anı (28 Kas'ta eklendi):** arıza anında doğru eylemleri doğru sırayla seçme. Kontrol sahnesi gibi `X01-kriz` fotoğrafında tıklanabilir noktalarla çalışır; nokta, eylem ve tıklama alanları `CRISIS` (data.ts) içinde. Değerlendirme `evaluateCrisis` (scenes/Kriz.tsx), hatalar `kriz-` önekiyle `run.mistakes`'e girer; rapor bunları ayrı bölümde gösterir. İpucu yok: noktalar aynı görünür ve seçilince işaretlenmez, düğme sırası karışır, eylem sayısı yazmaz, geri bildirim yalnızca raporda. Hortum, yağ, arkadaş ve kapı pencerelerindeki yakın planlar (`X02–X05`) X01'den kırpıldı. `public/gorseller/X01-kriz.png` sohbete yapıştırılan kopyadan kaydedildi; ekibin orijinal dosyası varsa onunla değiştirilmeli.

## Teknik durum
- **Repo:** github.com/iremsaniyebaran/makine-ehliyeti, çalışılan dal **`meb-revize`**. `main` İrem'in ilk sürümü (sütunlu matkap); dokunma.
- **Yığın:** Vite, React 19, TypeScript, Motion (`motion/react`), Lucide ikonları.
- **İçerik:** `src/data.ts`. KKD parçaları, kontrol noktaları (fotoğrafa oranla 0–1 koordinatlar), tehlike fotoğrafları ve tıklama alanları, sorular, MEB metinleri.
- **Sahneler:** `src/scenes/` altında Intro, Hazirlik, Kontrol, Bukum, Tehlike, Kriz, Sinav, Sonuc. Durum `src/types.ts` (`Run`: hatalar, perdeReported, tehlike sonuçları, crisisOrder, crisisTimedOut, cevaplar). Kabuk ve kısayollar `src/App.tsx`, ortak bileşenler `src/ui.tsx`.
- **Varlıklar:** `public/img` (küçültülmüş, uygulama bunu kullanır), `public/video` (H.264, sessiz; V06 ters çevrildi), `public/gorseller` (orijinaller, adlandırma kodları M/C/D/P/K/H). `C03` ve `M03` hatalı çıktı ve kullanılmıyor.
- **Geçme:** kritik hata yok, tehlike en az 4/6, sınav en az 5/6 ve kritik sorular doğru.
- **Kısayollar:** Shift + ←/→ sahne, F tam ekran, M ses.
- **Node.js'siz paket:** `python tools/build_artifact.py` → `dist-artifact/` (tek HTML; React 18 UMD, framer-motion 11, lucide 0.460 ve Babel CDN'den; kod tarayıcıda derlenir). Claude artifact'i bu paketle yayınlandı.
- **Doğrulandı (28 Kas 2026):** Node 24 ile `npm install`, `npm run build` (tsc dahil) ve `npm run dev` hatasız çalıştı; bütün sahneler tarayıcıda açıldı, konsolda hata yok.

## Açık işler (öncelik sırasıyla)
1. ~~`npm run dev` ve `npm run build` ile doğrula, hataları düzelt.~~ Bitti (28 Kas), hata çıkmadı.
2. 60 saniyelik demo videosu için akış: eski otomatik demo (P tuşu) kaldırıldı. Gerekirse yeniden ekle ya da ekibin elle kayıt yapabilmesi için akışı hızlandır.
3. `docs/sunum.md` ve `YAPILACAKLAR.md` hâlâ sütunlu matkap sürümünü anlatıyor; abkant prese ve yukarıdaki doğrulanmış bilgilere göre güncelle.
4. İsteğe bağlı: usta öğretici ekranı (QR okutunca öğrencinin ehliyetleri, ehliyeti olmayan makinede gözetimli kullanım), öğretmen onay ekranı, veli bildirimi.
5. Animasyonlar arka planda yavaş çalışabiliyor; test betiklerinde geçişleri bekle.

## Dikkat
- Gerçek bir çocuğun adı geçiyor; saygılı dil kullan.
- Rakamları ve iddiaları yalnızca yukarıdaki kaynaklarla kullan; yeni rakam uydurma.
- Commit'leri `meb-revize` dalına at; `main`'e birleştirmeyi ekip karar verince yap.
