# MEB uyumu: neler değişti, sunumdan önce neler doğrulanmalı

Bu dal (`meb-revize`), İrem'in ilk sürümünün (`main`) üzerine MEB'e uyum ve sınav formatı düzeltmeleri ekler. `main` olduğu gibi duruyor.

## Değişenler

| Alan | Önce | Şimdi |
|---|---|---|
| **Sorular** | 3 ya da 4 şık, bariz çeldiriciler | Her soruda 4 şık, akla yatkın çeldiriciler ("Pense ile tutarım", "Basınçlı havayla üflerim") |
| **Kazanım** | Yok | Her soru bir kazanıma bağlı, ekranda **KAZANIM** satırı olarak görünüyor |
| **Kritik soru** | Yok, 4/5 yeterli | Eldiven ve acil stop soruları **kritik**: biri yanlışsa puan ne olursa olsun sınav geçilmez (sürücü sınavındaki ağır hata gibi) |
| **Tehlike algı sorusu** | Yok | 2. soru görselli: simülasyondaki makinede mandren anahtarı unutulmuş, tehlikeyi bulmak gerekiyor |
| **Öğretmen onayı** | 3 onay kutusu | **Dereceli puanlama anahtarı (rubrik):** Yetersiz / Geliştirilmeli / Yeterli. Bir ölçüt "Yetersiz" ise onay verilemez |
| **Terimler** | Usta, okul | **Usta öğretici**, **koordinatör öğretmen**, **MESEM**: MEB'in kendi terimleri |
| **Pres** | Ehliyeti yok, usta gözetiminde kullanıyor | **18 yaş altına yasak:** gözetimle bile kullanılmaz, kartta ve usta öğretici ekranında kilitli |
| **Gözetimli ilk kullanım** | Pres | **Şerit testere** (6 adımlı rehber) |
| **Öğrencinin sesi** | Yok | "Yalnız bırakılırsa koordinatör öğretmenine anonim bildirir" |
| **Veli** | Yok | Ehliyet açılınca "Veliye bildirildi" satırı |

## Sunumdan önce mutlaka doğrulayın

1. **Ders ve kazanım adları:** [src/config.ts](../src/config.ts) içindeki `MEB_PROGRAM` ile [src/state.ts](../src/state.ts) içindeki her sorunun `kazanim` alanı şu an **örnek metin**. meslek.meb.gov.tr adresinden Makine ve Tasarım Teknolojisi alanının 10. sınıf çerçeve öğretim programını açın. Delme işlemleri ve iş sağlığı ve güvenliği kazanımlarının adını ve kodunu birebir yazın. Uydurma kod jüride en kötü sonucu verir.
2. **Pres yasağı:** "Çocuk ve Genç İşçilerin Çalıştırılma Usul ve Esasları Hakkında Yönetmelik" eklerinde eksantrik presin 18 yaş altına yasak işler arasında olup olmadığını kontrol edin. Değilse [src/state.ts](../src/state.ts) içinde `pres` makinesini `yasak` yerine `none` yapın ve yasak örneği olarak listede olan başka bir makine seçin.
3. **Güvenlik kuralları:** Sorulardaki doğru cevapları bir atölye öğretmenine ya da İSG uzmanına bir kez gösterin.

## Jüriye söylenecek tek cümle

> "Makine Ehliyeti yeni bir sistem kurmuyor. MEB'in kazanımlarını, beceri değerlendirme rubriğini, MESEM'deki usta öğretici ve koordinatör öğretmen rollerini tek bir dijital belgeye bağlıyor."
