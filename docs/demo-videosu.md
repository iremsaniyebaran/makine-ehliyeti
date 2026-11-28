# 1 dakikalık demo videosu

Uygulamanın içinde bir **otomatik demo** var (`P` tuşu). Bütün akışı yaklaşık 55 saniyede, her seferinde aynı zamanlamayla oynatır ve altyazıları ekranda gösterir. Video için en temiz yol budur. Elle tıklayarak kaydetmek de mümkün.

## Senaryo (otomatik demonun zamanlaması)

| Süre | Ekranda | Altyazı |
|---|---|---|
| 0:00–0:04 | Giriş: Ahmet, 10. sınıf | Ahmet, 10. sınıf. Bugün ilk kez sütunlu matkap kullanacak. |
| 0:04–0:06 | Simülasyon ekranı | Önce simülasyon: Ahmet makineyi ve tehlikelerini güvenle öğreniyor. |
| 0:06–0:11 | Eldivenle çalıştırır: makine sarsılır, acil stop yanar, uyarı kartı | Dönen makinede eldiven kullanılmaz. Simülasyon durduruyor ve nedenini anlatıyor. |
| 0:11–0:15 | Eldiveni çıkarır, gözlüğü takar, kapağı kapatır, parçayı mengeneye bağlar, anahtarı çıkarır | Önce simülasyon… |
| 0:15–0:19 | Matkap iner, talaş çıkar, delik açılır | Doğru hazırlık: gözlük, toplanmış saç, kapalı koruyucu, mengenede parça. |
| 0:19–0:32 | 5 soruluk sınav (kazanım satırı, kritik soru etiketi, görselli tehlike sorusu), sonuç 5/5 | Her soru bir MEB kazanımına bağlı. Kritik soruda tek hata sınavı bitirir. |
| 0:32–0:36 | Öğretmen paneli, rubrikte 3 ölçüt “Yeterli”, “ONAYLANDI” mührü | Öğretmen, gözetimli ilk kullanımı dereceli puanlama anahtarıyla değerlendiriyor. |
| 0:36–0:40 | Ehliyet kartı: sütunlu matkap kilitten “Yeni · Ehliyetli”ye döner, pres “18 yaş altına yasak” | Matkap ehliyeti açıldı. Veliye bildirildi; okul atölyesinde ve stajda geçerli. |
| 0:40–0:50 | Usta öğretici ekranı: pres açılır (yasak), kapanır; şerit testere rehberi açılır, 6 adım işaretlenir, kayıt koordinatör öğretmene gider | Pres 18 yaş altına yasak… Testere için ehliyeti yok: usta öğretici onu yalnız bırakmıyor… |
| 0:50–0:55 | Kapanış kartı | Hiçbir çocuk, kullanmayı öğrenmediği bir makinenin başında yalnız kalmasın. |

Zamanlamaları değiştirmek için: `src/autoplay.ts`. Her satır “bir önceki adımdan sonra kaç milisaniye bekle, sonra ne yap” demek.

## Kayıt: otomatik demo ile (önerilen)

1. Bilgisayarın ekran çözünürlüğü 1920×1080 olsun. Tarayıcı yakınlaştırması %100 (`Ctrl+0`).
2. Bildirimleri kapat: Windows’ta “Rahatsız etmeyin”.
3. Uygulamayı aç (`npm run dev`, sonra `http://localhost:5173`).
4. Sırayla bas: `F` (tam ekran), `H` (ipuçlarını gizle), `R` (baştan başlat). Tuşa basmak tarayıcının sesini de açar.
5. Bilgisayarın sesini orta seviyeye getir, diğer bütün ses çıkaran uygulamaları kapat (müzik, bildirim, toplantı).
6. Kaydı başlat. İki seçenek:
   - **Windows ekran kaydı:** `Win + Alt + R` (Xbox Game Bar). Sistem sesini de kaydeder; mikrofonu kapalı tut. Kayıtlar `Videolar\Yakalamalar` klasörüne düşer.
   - **OBS Studio:** “Ekran yakalama” kaynağı, 1920×1080, 30 fps. Ses karıştırıcıda “Masaüstü sesi” açık, “Mikrofon” kapalı olsun.
7. `P` tuşuna bas. Fareye ve klavyeye dokunma.
8. Kapanış kartı birkaç saniye ekranda kaldıktan sonra kaydı durdur.

Sesler: düğme tıkları, sahne geçişi, motor ve delme sesi, kazada acil stop ve siren, sınavda doğru sesi, onay mührü, ehliyet akoru, usta uyarısı. Sesi istemezsen `M` ile kapat.

## Kayıt: elle tıklayarak

Senaryo tablosundaki sırayı izleyin. Fare imleci videoda görünür, bu da “gerçekten kullanılıyor” hissi verir. Sınavda hızlı ilerleyin, toplam süre 60 saniyeyi geçmesin.

## Kesme ve dışa aktarma (Clipchamp, Windows’ta hazır gelir)

1. Clipchamp’i aç, videoyu sürükle.
2. Baştaki ve sondaki fazlalığı kes. Toplam süre en fazla 60 saniye.
3. İsteğe bağlı: “İçerik kitaplığı → Müzik” bölümünden telifsiz, sakin bir parça ekle, ses düzeyini %10–15’e indir. Ses efektleri müziğin üstünde net duyulmalı.
4. **Dışa aktar → 1080p.** Dosya adı: `makine-ehliyeti-demo.mp4`.
5. Dosya boyutu büyükse (100 MB üstü), 720p ile tekrar dışa aktar.

## Kontrol listesi

- [ ] Süre 60 saniyenin altında
- [ ] Altyazılar baştan sona okunuyor
- [ ] Ses efektleri duyuluyor, patlama ya da cızırtı yok, mikrofon sesi girmemiş
- [ ] Kısayol ipuçları (sağ alt) görünmüyor
- [ ] Bildirim, imleç takılması ya da pencere kenarı görünmüyor
- [ ] Kapanış kartında ekip adı doğru
- [ ] Video USB’de ve Google Drive’da yedekli
