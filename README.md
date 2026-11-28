# Makine Ehliyeti

**Araba kullanmak için ehliyet gerekiyor. Torna, pres ya da sütunlu matkap kullanmak için çoğu zaman gerekmiyor.**

Makine Ehliyeti, meslek lisesi öğrencileri için bir makine güvenliği simülasyonu ve dijital makine ehliyeti. Öğrenci makineye dokunmadan önce simülasyonda makineyi ve tehlikelerini öğrenir, sınavı geçer, öğretmeninin gözetiminde ilk kullanımı yapar ve o makinenin ehliyeti açılır. Ehliyet öğrenciyle birlikte staja gider: usta, çırağın hangi makinede ehliyeti olduğunu görür ve ehliyeti olmayan makinede onu yalnız bırakmaz.

Eğitim Teknolojileri Hackathonu · 28–29 Kasım 2026

> **MEB uyumu revizyonu (bu dal):** [docs/meb-uyum.md](docs/meb-uyum.md)
>
> **Yapılacaklar listesi:** [YAPILACAKLAR.md](YAPILACAKLAR.md) · **Demo videosu nasıl kaydedilir:** [docs/demo-videosu.md](docs/demo-videosu.md) · **Canva slaytları ve konuşma metni:** [docs/sunum.md](docs/sunum.md)

![Simülasyon ekranı](docs/ekran/2-simulasyon.jpg)

---

## Akış: Öğren → Kanıtla → Kullan

| Sahne | Ne oluyor | Ekran |
|---|---|---|
| **Giriş** | Ahmet, 10. sınıf. Bugün ilk kez sütunlu matkap kullanacak. | [görsel](docs/ekran/1-giris.jpg) |
| **Öğren: simülasyon** | Öğrenci kişisel koruyucu donanımı ve makine kontrollerini seçer, makineyi çalıştırır. Eldivenle çalıştırırsa makine sarsılır, acil stop yanar ve neden tehlikeli olduğu anlatılır. Eksik hazırlıkta makine çalışmaz, eksikler sarıyla işaretlenir. Doğru hazırlıkta matkap iner, talaş çıkar, delik açılır. | [görsel](docs/ekran/3-eksik-hazirlik.jpg) · [görsel](docs/ekran/4-delik-acildi.jpg) |
| **Kanıtla: sınav** | 5 soruluk ehliyet sınavı. Her soru bir MEB kazanımına bağlı, biri görselli tehlike algı sorusu. Kritik sorularda (eldiven, acil stop) tek hata sınavı bitirir. Her cevapta anında geri bildirim. | |
| **Kanıtla: öğretmen onayı** | Atölye öğretmeni sınıfın durumunu ve en sık yapılan hataları görür, gözetimli ilk kullanımı dereceli puanlama anahtarıyla (rubrik) değerlendirip onaylar. | |
| **Kullan: ehliyet** | Ehliyet kartında yeni makine açılır, veliye bildirilir. 18 yaş altına yasak makine (pres) kartta kilitli görünür. | [görsel](docs/ekran/5-ehliyet.jpg) |
| **Kullan: usta öğretici ekranı** | MESEM'de usta öğretici, öğrencinin ehliyetlerini telefonunda görür. Yaşına yasak makine (pres) hiç açılmaz. Ehliyeti olmayan makinede (şerit testere) uyarı ve adım adım ilk kullanım rehberi çıkar; gözetimli kullanım koordinatör öğretmene iletilir. Öğrenci yalnız bırakılırsa anonim bildirebilir. | [görsel](docs/ekran/6-usta.jpg) |
| **Kapanış** | “Hiçbir çocuk, kullanmayı öğrenmediği bir makinenin başında yalnız kalmasın.” | |

Altyazılar uygulamanın içinde, sahneye ve duruma göre değişir. Video kaydında ayrıca altyazı eklemeye gerek yoktur.

**Ses efektleri** de uygulamanın içinde: düğme tıkları, sahne geçişleri, motor uğultusu ve delme sesi, kazada acil stop ve siren, eksik hazırlıkta uyarı, sınavda doğru/yanlış sesi, onay mührü, ehliyetin açılma akoru, usta ekranındaki uyarı. Hepsi tarayıcıda anında üretilir (Web Audio API), ses dosyası ya da telifli içerik yoktur. Tarayıcılar sesi ancak sayfaya bir kez tıkladıktan ya da bir tuşa bastıktan sonra açar.

## Çalıştırma

Gerekenler: [Node.js](https://nodejs.org) 20 veya üstü.

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın. Uygulama 1920×1080 sabit bir sahne olarak tasarlandı ve pencereye göre ölçeklenir. Video kaydı için en iyisi tam ekrandır (`F`).

İnternet gerekmez: yazı tipleri pakete dahildir.

Yayın için derleme:

```bash
npm run build     # dist/ klasörüne çıkar
npm run preview   # derlenmiş hali yerelde açar
```

## Klavye kısayolları

| Tuş | Ne yapar |
|---|---|
| `→` / `PageDown` | Sonraki sahne |
| `←` / `PageUp` | Önceki sahne |
| `P` | **Otomatik demo:** bütün akışı yaklaşık 55 saniyede, her seferinde aynı zamanlamayla oynatır. Video kaydı için. |
| `M` | Sesi aç/kapat |
| `R` | Baştan başlat |
| `C` | Altyazıyı aç/kapat |
| `H` | Sağ alttaki kısayol ipuçlarını gizle (kayıttan önce bas) |
| `F` | Tam ekran |

Otomatik demo sırasında bir yere tıklarsanız demo durur.

## Proje yapısı

```text
src/
  state.ts            Bütün veriler (sorular, öğrenciler, makineler) ve durum makinesi
  autoplay.ts         Otomatik demo senaryosu ve zamanlamaları
  config.ts           Ekip adı (sunumdan önce değiştirin)
  sound.ts            Ses efektleri (Web Audio, dosyasız)
  useSounds.ts        Hangi durumda hangi sesin çalacağı
  App.tsx             Sahne ölçekleme, sahne geçişleri, klavye, otomatik demo
  styles.css          Tasarım sistemi (renkler sunum destesiyle aynı)
  components/
    DrillPress.tsx    Animasyonlu sütunlu matkap çizimi (SVG)
    Chrome.tsx        Üst bar, adım göstergesi, altyazı, kısayollar
  scenes/             Giriş, Simülasyon, Sınav, Öğretmen, Ehliyet, Usta, Kapanış
docs/
  demo-videosu.md     1 dakikalık videonun senaryosu ve kayıt rehberi
  sunum.md            Canva’daki Problem ve Çözüm slaytları, 3 dakikalık konuşma metni
  ekran/              Ekran görüntüleri
```

Teknoloji: Vite, React 19, TypeScript, Motion (animasyon), Lucide (ikonlar), Oswald ve Rubik yazı tipleri.

## Ne gerçek, ne demo

| Parça | Durum |
|---|---|
| Simülasyon mantığı (koruyucu donanım, makine kontrolleri, hata ve eksik tespiti) | Çalışıyor |
| Sınav, anında geri bildirim, puanlama | Çalışıyor |
| Öğretmen onayı, ehliyet kartı, usta ekranı ve ilk kullanım rehberi | Çalışıyor, tek tarayıcıda |
| Öğrenci, öğretmen, usta, okul ve işyeri adları | **Kurgusal** |
| Sınıf listesi ve sınıfın hata istatistikleri | **Örnek veri** |
| Kazanım metinleri ve MEB program adı | **Örnek metin**, sunumdan önce MEB programından doğrulanmalı ([docs/meb-uyum.md](docs/meb-uyum.md)) |
| Pres için 18 yaş altı yasağı | Yönetmelik eklerinden doğrulanmalı |
| Veli bildirimi, öğrencinin anonim bildirimi | Ekranda gösterim, gerçek gönderim yok |
| Ehliyet kartındaki QR | Görsel amaçlı, bir şey içermez |
| Veritabanı, giriş sistemi, okul ile işyeri arasında gerçek veri aktarımı | Yok, yol haritasında |

Sınav sorularındaki güvenlik kuralları (dönen makinede eldiven kullanılmaması, mandren anahtarı, mengene, talaş temizliği, acil stop) genel atölye güvenliği kurallarıdır. Pilot öncesinde bir iş güvenliği uzmanı ve meslek lisesi atölye öğretmeniyle gözden geçirilmelidir. Uygulama, makinenin kendi koruyucularının ve gerçek iş güvenliği eğitiminin yerine geçmez.

## Yol haritası

1. Daha fazla modül: torna, şerit testere, taşlama, eksantrik pres (MEB lise müfredatına göre).
2. Gerçek hesaplar: öğrenci, öğretmen ve usta girişi; ehliyetin okuldan işyerine aktarılması.
3. Kartlı makine kilidi: ehliyeti olmayan kart makineyi çalıştıramaz.
4. Görüntü ile uyarı katmanı: eksik gözlük, dönen makinede eldiven.

## Ekip

`src/config.ts` dosyasındaki ekip adını ve bu bölümü doldurun.
