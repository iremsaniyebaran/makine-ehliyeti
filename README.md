# Makine Ehliyeti · Abkant pres

**Araba kullanmak için ehliyet gerekiyor. Abkant pres kullanmak için gerekmiyor.**

Makine Ehliyeti, meslek lisesi öğrencilerinin bir makineye dokunmadan önce onu gerçekçi fotoğraf ve videolarla öğrendiği, güvenliğini kontrol ettiği, tehlikeleri tanıdığı ve sınavı geçince **makine ehliyeti** aldığı bir simülasyon. Ehliyet öğrenciyle birlikte MESEM işletmesine gider: usta öğretici, öğrencinin hangi makinelerde ehliyeti olduğunu görür ve ehliyeti olmayan makinede onu yalnız bırakmaz.

Eğitim Teknolojileri Hackathonu · 28–29 Kasım 2026

## Neden abkant pres?

- **MEB'de öğretiliyor:** Metal Teknolojisi Alanı, Metal Tasarım ve İmalat dalı, 10. sınıf **Metal Form Verme** dersi (zorunlu, haftada 9 saat). Kazanım: *"Abkant preste değişik kesitlerde bükme işlemleri yapar."* Kaynak: Metal Teknolojisi Alanı Çerçeve Öğretim Programı (Türkiye Yüzyılı Maarif Modeli, 2026), meslek.meb.gov.tr
- **Can aldı:** 14 yaşındaki MESEM öğrencisi Arda Tonbul, Ocak 2024'te İstanbul'da bir metal fabrikasında, başında yalnız bırakıldığı bir sac büküm makinesinde hayatını kaybetti (Bianet, 17.01.2024; BirGün, 16.01.2024).

## Akış

| Adım | Ne oluyor |
|---|---|
| **Giriş** | Kamera atölyeden makineye yaklaşır. |
| **1. Hazırlık** | Öğrenci 8 parça arasından ne giyeceğini seçer (eldiven, gözlük, bot, kulaklık, iş kıyafeti; tuzaklar: yırtık eldiven, bol gömlek ve atkı, saat ve yüzük). Parçaya tıklayınca fotoğraf büyür ve açıklama çıkar. |
| **2. Makine kontrolü** | Makine fotoğrafında 6 nokta: ana şalter, bıçak ve kalıp, ışık perdesi, pedal, acil stop, kontrol paneli. Kilitle-etiketle ve acil stop videoyla gösterilir. Tuzaklar: ışık perdesi bantlı (bildirilmeli), kilitlemeden kalıba dokunmak kritik hata. |
| **3. Büküm** | Sac seçimi (çapaklı sac tuzak), yerleştirme, ellerin konumu, pedal. Sonuç seçimlere göre değişir: normal büküm, ışık perdesinin bıçağı durdurması ya da kaza. En sonda açının hangi aletle ölçüleceği sorulur. |
| **4. Tehlike algısı** | İşletmedeki eski bir abkant presten 6 fotoğraf. Tek tıklama, 15 saniye. |
| **5. Kriz anı** | Pedal bırakıldığı halde bıçak inmeye devam ediyor, hidrolik hortumdan yağ fışkırıyor, arkadaşı makineye yaklaşıyor. Öğrenci arıza fotoğrafındaki 8 noktaya (acil stop, şalter, pedal, bıçak, hortum, yağ, arkadaş, atölye kapısı) tıklar, açılan pencereden eylem seçer ve kendi sırasını kurar. 40 saniye; noktalar aynı görünür, düğme sırası her açılışta karışır, kaç eylem seçileceği yazmaz. İlk eylem acil stop değilse ya da tuzak eylemlerden biri seçildiyse kritik hata. |
| **6. Teorik sınav** | 6 soru, her biri bir MEB öğrenme birimine bağlı. 3 soru kritik. |
| **7. Sonuç ve ehliyet** | Hatalar, tehlikeler, kriz anındaki sıra (doğru sırayla karşılaştırmalı) ve cevaplar açıklamalarıyla raporlanır. Kritik hata varsa ehliyet açılmaz (sürücü sınavındaki ağır hata gibi). Geçen öğrenci ehliyet kartını görür. |

Çalışma sırasında doğru ya da yanlış hiçbir renkle belli edilmez. Hataların açıklaması en sondaki raporda gösterilir.

**Geçme koşulu:** kritik hata yok (kriz anı dahil), tehlike algısında en az 4/6, teorik sınavda en az 5/6 (kritik sorular doğru).

## Çalıştırma

Gerekenler: [Node.js](https://nodejs.org) 20 veya üstü.

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın. Uygulama 1920×1080 sabit bir sahne olarak tasarlandı ve pencereye göre ölçeklenir.

| Tuş | Ne yapar |
|---|---|
| `Shift` + `→` / `←` | Sonraki / önceki sahne (sunum için) |
| `F` | Tam ekran |
| `M` | Sesi aç/kapat |

### Node.js olmadan tek dosya

`tools/build_artifact.py` uygulamayı Node.js gerektirmeden tek bir HTML dosyasına paketler (React ve kütüphaneler CDN'den yüklenir, kod tarayıcıda derlenir):

```bash
python tools/build_artifact.py
```

Çıktı `dist-artifact/` klasörüne düşer; görseller ve videolar da yanına kopyalanır.

## Proje yapısı

```text
src/
  data.ts            Bütün içerik: KKD parçaları, kontrol noktaları, tehlike fotoğrafları, sorular, MEB bilgisi
  App.tsx            Sahne ölçekleme, sahneler arası geçiş, kısayollar
  ui.tsx             Üst bar, modal, video oynatıcı, düğmeler
  types.ts           Öğrencinin bir turdaki durumu (hatalar, cevaplar)
  sound.ts           Ses efektleri (Web Audio, dosyasız)
  styles.css         Tasarım
  scenes/            Intro, Hazirlik, Kontrol, Bukum, Tehlike, Kriz, Sinav, Sonuc
public/
  img/               Uygulamanın kullandığı küçültülmüş görseller
  video/             Uygulamanın kullandığı videolar
  gorseller/         Gemini ile üretilmiş orijinal görseller
docs/
  gorsel-promptlari.md   Görsel ve videoların Gemini/Flow promptları
  meb-uyum.md            MEB uyumu notları
  sunum.md               Sunum metni
tools/
  build_artifact.py  Tek dosyalık HTML paketleyici
```

## Ne gerçek, ne demo

| Parça | Durum |
|---|---|
| Akış, hata kaydı, puanlama, rapor | Çalışıyor |
| Görseller ve videolar | Yapay zekâ ile üretildi (Gemini, Flow) |
| MEB dersi ve kazanım metni | MEB çerçeve programından alındı |
| Öğrenci adı, ehliyet numarası, QR kod | Örnek |
| Veli bildirimi, usta öğretici ekranı, öğretmen onayı | Ekranda gösterim, gerçek gönderim yok |
| Veritabanı, giriş sistemi | Yok, yol haritasında |

Sorulardaki, kriz anı kartlarındaki ve hata açıklamalarındaki güvenlik kuralları genel atölye güvenliği kurallarıdır. Pilot öncesinde bir iş güvenliği uzmanı ve atölye öğretmeniyle gözden geçirilmelidir. Uygulama, makinenin kendi koruyucularının ve gerçek iş güvenliği eğitiminin yerine geçmez.

## Yol haritası

1. Diğer Metal Form Verme makineleri: giyotin makas, şerit testere, silindir bükme.
2. Gerçek hesaplar: öğrenci, öğretmen ve usta öğretici girişi; ehliyetin okuldan işletmeye aktarılması.
3. Usta öğretici ekranı: QR okutunca öğrencinin ehliyetleri; ehliyeti olmayan makinede gözetimli kullanım kaydı.
4. Kartlı makine kilidi: ehliyeti olmayan kart makineyi çalıştıramaz.
