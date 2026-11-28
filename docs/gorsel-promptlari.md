# Gemini için görsel ve video promptları: Abkant pres

**Makine:** Hidrolik abkant pres (sac büküm makinesi).
**MEB karşılığı:** Metal Teknolojisi Alanı, Metal Tasarım ve İmalat dalı, 10. sınıf, Metal Form Verme dersi (zorunlu, haftada 9 saat). Öğrenme birimleri: "Metal Tasarım ve İmalat Atölyelerinde Uygun Çalışma Koşulları" ve "Levha Formundaki Malzemeleri Değişik Profillerde Bükme" ("Abkant preste değişik kesitlerde bükme işlemleri yapar."). Kaynak: Metal Teknolojisi Alanı Çerçeve Öğretim Programı 2026, meslek.meb.gov.tr/upload/cop9/metal_9.pdf

**Simülasyondaki akış:**
1. Hazırlık: KKD, takımlar, tuzaklar
2. Makineyi güvenli hale getirme: ana şalter, kilitle-etiketle, kalıp kontrolü
3. Güvenlik donanımlarını kontrol etme: acil stop, korumalı pedal, ışık perdesi
4. Büküm: sacı yerleştir, arka dayamaya daya, ellerini çek, pedalla bük
5. Tehlike algı testi
6. Teorik sorular
7. Ehliyet

---

## YAPILACAKLAR (sırayla)

Sadece bu listeyi takip edin. Her maddenin promptu aşağıda, aynı dosya adıyla duruyor.

**Bitenler**
- [x] M01 taslağı (makinenin genel görüntüsü)
- [x] V01 büküm videosu

**Sırada (zorunlu)**
1. [ ] **M01 düzeltmesi** → `M01-pres-bos.png` (üst bıçağı ekletmek için)
2. [ ] **D01–D09** yakın planlar (pedal, ışık perdesi, acil stop, panel, kalıp, arka dayama, şalter)
3. [ ] **P01–P08** malzeme ve ölçü aletleri
4. [ ] **K01–K09** koruyucu donanım ve tuzaklar
5. [ ] **H01–H06** tehlike algı fotoğrafları
6. [ ] **V01b–V06** videolar (en altta; her birinde hangi karenin yükleneceği yazıyor)

**Vakit kalırsa (isteğe bağlı)**
- [ ] M02, M03, M04 (M01'in düzenlenmiş halleri)
- [ ] C01, C02, C03 (yakın kadraj)

Mükemmel olması gerekmiyor. Makine tanınıyorsa, her görselde aynı makine gibi görünüyorsa ve üzerinde yazı ya da bozuk harf yoksa yeterli.

---

## Nasıl kullanılır
- Promptlar İngilizce, çünkü Gemini İngilizce promptla daha tutarlı sonuç veriyor.
- **Her kod bloğu tek başına tam bir prompt.** Ortak stil blokları zaten içine eklendi; bloğu olduğu gibi kopyalayıp Gemini'ye yapıştırın.
- **Yazı, logo ve marka istemiyoruz.** Çıkarsa yeniden üretin. Türkçe etiketleri ben kodla ekleyeceğim.
- **Kişi yüzü yok.** Sadece eldivenli eller ve iş ayakkabılı ayak görünecek.
- Dosyaları tablolardaki **adlarla** kaydedin. Görseller PNG ya da JPG, videolar MP4 olabilir.

---

## M · Makine, ana sahne (16:9, sabit kamera)

**`M01-pres-bos.png`** (önce bunu üretin)
```
Photorealistic photograph of a compact modern hydraulic press brake (sheet metal bending machine) in a clean, well-lit vocational school metal workshop. Camera on a tripod at the operator's position, chest height, looking straight at the front of the machine, perfectly centered and symmetrical, the whole machine visible with some floor in front. The upper beam (ram) with a long straight punch is in the fully raised position. Below it, the lower bed holds a long V-die. Vertical safety light curtain columns stand on the left and right edges of the working area. A foot pedal with a protective metal cover sits on the floor in front of the machine, connected by a cable. A large red emergency stop button on a yellow base is mounted on the front of the machine. A control panel with a blank dark screen is on the right side. Machine painted in light grey with yellow safety accents. Neutral daylight, sharp focus, realistic industrial detail. No people, no text, no logos, no brand names. 16:9.
```

**`M01` düzeltmesi** (ilk denemede üst bıçak eksik çıktı; M01'i yükleyip düzenletin, sonucu `M01-pres-bos.png` olarak kaydedin)
```
Edit this image. Keep the camera, lighting, machine and background exactly the same. Only change: add a long straight steel punch (upper bending blade) clamped along the full length under the row of tool clamps on the upper beam, its sharp lower edge pointing straight down toward the V-die, leaving a clear gap above the die. Nothing else changes.
```

**`M02-pres-sac.png`** (M01'i yükleyip düzenletin)
```
Edit this image. Keep the camera, lighting, machine and background exactly the same. Only change: a flat rectangular steel sheet (about 50 cm wide, 2 mm thick, bare grey metal) now lies across the V-die, pushed back against the back gauge. The ram stays fully raised. Nothing else changes.
```

**`M03-pres-bukulmus.png`** (M02'yi yükleyip düzenletin)
```
Edit this image. Keep the camera, lighting, machine and background exactly the same. Only change: the ram is now fully lowered, the punch pressing the steel sheet into the V-die, and the sheet is bent into a clean 90 degree angle with both sides rising upward. Nothing else changes.
```

**`M04-pres-kilitli.png`** (M01'i yükleyip düzenletin)
```
Edit this image. Keep the camera, lighting, machine and background exactly the same. Only change: on the side of the machine, the main power switch is turned to OFF and secured with a red lockout padlock and a blank red and white danger tag (no text on the tag). Nothing else changes.
```

## C · Çalışma alanı, yakın sabit kamera (16:9)

M01'de makine karenin ancak üçte birini kaplıyor, büküm bölgesi çok küçük kalıyor. Öğrencinin tıklayıp etkileşeceği sahne bu yakın kadraj olacak. **Önce C01'i üretin, C02 ve C03'ü C01'i düzenleterek yapın.**

**`C01-calisma-alani.png`**
```
Photorealistic photograph of the working area of a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop. Camera on a tripod at the operator's position, chest height, looking straight at the machine, perfectly centered and symmetrical. The frame shows only the working zone filling the image: the upper beam with its row of tool clamps and a long straight steel punch in the fully raised position, the lower bed with a long V-die, a clear gap between them, and the two yellow vertical safety light curtain columns at the left and right edges of the frame. The back gauge fingers are visible behind the die. Neutral daylight, sharp focus, realistic industrial detail. No people, no text, no logos, no brand names. 16:9.
```

**`C02-calisma-alani-sac.png`** (C01'i yükleyip düzenletin)
```
Edit this image. Keep the camera, lighting, machine and background exactly the same. Only change: a flat rectangular steel sheet (2 mm thick, bare grey metal) now lies across the V-die, pushed back against the back gauge fingers. The punch stays fully raised. Nothing else changes.
```

**`C03-calisma-alani-bukulmus.png`** (C02'yi yükleyip düzenletin)
```
Edit this image. Keep the camera, lighting, machine and background exactly the same. Only change: the upper beam and punch are now fully lowered, pressing the steel sheet into the V-die, and the sheet is bent into a clean 90 degree angle with both sides rising upward. Nothing else changes.
```

---

## D · Yakın planlar (4:3)

Tıklanınca büyüyen bilgi kartları için. Her prompt, makineyle aynı renkleri taşısın diye ortak başlıkla birleştirildi; olduğu gibi kopyalayın.

**`D01-pedal.png`**
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. A foot pedal on the floor with a sturdy protective metal cover over the top, so it can only be pressed by deliberately sliding the foot in from the front. Connected by a cable.
```

**`D02-pedal-korumasiz.png`** (tuzak)
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. The same type of foot pedal but the protective cover is missing, the bare pedal is fully exposed on the floor.
```

**`D03-isik-perdesi.png`**
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. A vertical safety light curtain column mounted at the side of the working area, a row of small lenses along its length, a small status lamp at the top.
```

**`D04-isik-perdesi-bantli.png`** (tuzak: devre dışı bırakılmış güvenlik)
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. The same vertical safety light curtain column, but several of its lenses are covered over with grey duct tape.
```

**`D05-acil-stop.png`**
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. A large red mushroom-head emergency stop push button on a yellow round base, mounted on the machine front.
```

**`D06-kontrol-paneli.png`**
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. The machine control panel: a blank dark touchscreen, a key selector switch, a green start button and a white reset button. The screen shows nothing.
```

**`D07-ust-bicak-alt-kalip.png`**
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. The upper punch and the lower V-die, seen from the front at their level, the ram raised so a clear gap is visible between them.
```

**`D08-arka-dayama.png`**
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. The back gauge behind the V-die: two adjustable metal stop fingers on a rail that the sheet is pushed against.
```

**`D09-ana-salter.png`**
```
Photorealistic close-up photograph of a detail on a light grey hydraulic press brake with yellow safety accents, in a clean school metal workshop, soft daylight, sharp focus, no people, no text, no logos, 4:3. The main power rotary switch on the side of the machine's electrical cabinet, in the ON position, with a hole for a lockout padlock.
```


## P · Malzeme ve takımlar (1:1)

Ortak stil her promptun başına eklendi; olduğu gibi kopyalayın.

**`P01-sac.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A flat rectangular sheet of bare grey cold-rolled steel, 2 mm thick, clean straight edges.
```

**`P02-sac-capakli.png`** (tuzak: çapaklı kenar, kesilme riski)
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A flat rectangular steel sheet with rough sharp burrs along one cut edge, clearly visible jagged metal.
```

**`P03-parca-l.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A steel sheet bent once into a clean 90 degree L profile, lying on its side.
```

**`P04-parca-u.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A steel sheet bent twice into a clean U channel profile, lying on its side.
```

**`P05-gonye.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A steel engineer's try square (90 degree), lying flat.
```

**`P06-aci-olcer.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A stainless steel protractor angle gauge with a rotating arm, lying flat, no readable numbers.
```

**`P07-kumpas.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A stainless steel vernier caliper, lying flat, no readable numbers.
```

**`P08-serit-metre.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A compact yellow tape measure with the tape slightly extended, no readable numbers.
```


## K · Kişisel koruyucu donanım ve hazırlık (1:1)

Ortak stil her promptun başına eklendi; olduğu gibi kopyalayın.

**`K01-eldiven.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A pair of grey cut-resistant work gloves with a dark nitrile coated palm, laid flat side by side.
```

**`K02-eldiven-yirtik.png`** (tuzak)
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A single grey cut-resistant work glove laid flat with a clearly visible tear across the palm.
```

**`K03-gozluk.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A pair of clear polycarbonate safety glasses with side shields, folded.
```

**`K04-ayakkabi.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A pair of black leather safety boots with steel toe caps and thick rubber soles, seen from above.
```

**`K05-kulaklik.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A pair of yellow over-ear hearing protection earmuffs.
```

**`K06-tulum.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A neatly folded navy blue work overall with long fitted sleeves and cuffs.
```

**`K07-bol-gomlek.png`** (tuzak: makineye takılabilecek giysi)
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A loose casual shirt with wide flowing sleeves and a long scarf next to it.
```

**`K08-saat-yuzuk.png`** (tuzak)
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A metal wristwatch and a plain metal ring lying next to each other.
```

**`K09-kilit-etiket.png`**
```
Photorealistic studio product photograph, shot from directly above (top-down, 90 degrees), on a seamless flat light grey background (#E4E4E4), soft even diffused lighting, a very soft natural shadow directly beneath the object, sharp focus, true-to-life colors and materials, 1:1 square image, object centered and filling about 70% of the frame. No text, no readable labels, no logos, no brand names, no watermark, no hands, no other objects. A red lockout padlock and a blank red and white danger tag attached with a zip tie, the tag has no text.
```


## H · Tehlike algı fotoğrafları (16:9)

Her fotoğrafta tek bir ana tehlike var, yeri promptta yazıyor. Tıklanacak alanı ben işaretleyeceğim. Ortak başlık eklendi; olduğu gibi kopyalayın.

**`H01-perde-bantli.png`** (Işık perdesi bantla kapatılmış)
```
Photorealistic eye-level photograph in a vocational school metal workshop, a light grey hydraulic press brake with yellow safety accents, natural workshop lighting, no faces, no text, no logos, 16:9. On the left edge of the working area, the vertical safety light curtain column has its lenses covered with grey duct tape. Everything else looks normal.
```

**`H02-pedal-koridorda.png`** (Pedal ve kablosu yürüme yolunda; üretilen görselde pedalın kapağı var)
```
Photorealistic eye-level photograph in a vocational school metal workshop, a light grey hydraulic press brake with yellow safety accents, natural workshop lighting, no faces, no text, no logos, 16:9. In the lower right of the image, the foot pedal without its protective cover lies in the walkway beside the machine, where someone could step on it by accident.
```

**`H03-el-kalipta.png`** (El, kalkık bıçağın altında)
```
Photorealistic eye-level photograph in a vocational school metal workshop, a light grey hydraulic press brake with yellow safety accents, natural workshop lighting, no faces, no text, no logos, 16:9. In the center of the image, a gloved hand reaches between the raised punch and the V-die to straighten a steel sheet, while the machine is clearly powered on.
```

**`H04-kilitsiz-bakim.png`** (Kalıp değişiminde kilit yok)
```
Photorealistic eye-level photograph in a vocational school metal workshop, a light grey hydraulic press brake with yellow safety accents, natural workshop lighting, no faces, no text, no logos, 16:9. In the center of the image, gloved hands are changing the lower V-die, while on the right the main power switch is clearly ON with no padlock and no tag.
```

**`H05-yerde-yag.png`** (Pedalın önünde yağ)
```
Photorealistic eye-level photograph in a vocational school metal workshop, a light grey hydraulic press brake with yellow safety accents, natural workshop lighting, no faces, no text, no logos, 16:9. In the lower left of the image, a slippery puddle of hydraulic oil on the floor right where the operator stands in front of the pedal.
```

**`H06-sac-atiklari.png`** (Yerde keskin sac parçaları)
```
Photorealistic eye-level photograph in a vocational school metal workshop, a light grey hydraulic press brake with yellow safety accents, natural workshop lighting, no faces, no text, no logos, 16:9. In the lower center of the image, sharp offcuts and scraps of sheet metal lie scattered on the floor in front of the machine.
```

---

## V · Videolar (Flow, 16:9) — D görselleri bittikten sonra

Kural: Her videoda Flow'a **sadece aşağıda yazan kareyi** yükleyin. Bitiş karesi yazmıyorsa boş bırakın. Yeni bir görsel üretmenize gerek yok.

- **V01** ✅ Bitti. Tekrar üretmeyin.
- Gereken hazır kareler **`docs/video-kareleri/`** klasöründe, dosya adında hangi videonun ilk ya da son karesi olduğu yazıyor.

**`V01b-bicak-kalkar.mp4`** (büküm sonrası bıçağın kalkması)
- **İlk kare:** `docs/video-kareleri/V01b-ILK-KARE.png` (hazır, Flow'a bunu yükleyin)

  ![V01b ilk kare](video-kareleri/V01b-ILK-KARE.png)
- **Son kare:** yok, boş bırakın
```
Use the provided image as the first frame. Keep the camera completely still and the machine exactly as in the image. The entire upper beam with its tool clamps and the punch rises straight up as one rigid piece at a slow steady speed, back to its fully raised position. The bent steel sheet stays resting on the V-die and does not change shape or move. Realistic hydraulic motion, no people, no hands, no text. 3 seconds.
```

**`V02-perde-durdurur.mp4`** (ışık perdesi adımı)
- **İlk kare:** `docs/video-kareleri/V02-ILK-KARE.png` (hazır, Flow'a bunu yükleyin)

  ![V02 ilk kare](video-kareleri/V02-ILK-KARE.png)
- **Son kare:** yok, boş bırakın
```
Use the provided image as the first frame. Keep the camera completely still and the machine exactly as in the image. The upper beam with the punch starts to descend slowly as one rigid piece. A hand in a grey work glove reaches in from the front between the two yellow light curtain columns toward the sheet, and at that moment the punch stops instantly in mid-air and stays completely still. The sheet stays flat. No faces, no text. 4 seconds.
```

**`V03-acil-stop.mp4`** (acil stop adımı)
- **İlk kare:** `D05-acil-stop.png` (listede 2. maddede ürettireceğiniz görsel)
- **Son kare:** yok, boş bırakın
```
Use the provided image as the first frame. Keep the camera completely still and the button exactly as in the image. A hand in a grey work glove enters the frame and presses down firmly on the red mushroom emergency stop button, which stays pushed in. No faces, no text. 3 seconds.
```

**`V04-pedal.mp4`** (pedal adımı)
- **İlk kare:** `D01-pedal.png` (listede 2. maddede ürettireceğiniz görsel)
- **Son kare:** yok, boş bırakın
```
Use the provided image as the first frame. Keep the camera completely still and the pedal exactly as in the image. A foot in a black steel-toe safety boot slides in from the front under the protective cover and presses the pedal down. No text. 3 seconds.
```

**`V05-kilitle-etiketle.mp4`** (kilitle-etiketle adımı)
- **İlk kare:** `D09-ana-salter.png` (listede 2. maddede ürettireceğiniz görsel)
- **Son kare:** yok, boş bırakın
```
Use the provided image as the first frame. Keep the camera completely still and the cabinet exactly as in the image. A hand in a grey work glove turns the main rotary power switch to OFF, then hangs a red lockout padlock through it, clicks it shut, and attaches a blank red and white tag with no text. No faces. 5 seconds.
```

**`V06-atolye-giris.mp4`** (açılış)
- **İlk kare:** `docs/video-kareleri/V06-ILK-KARE.jpg` (hazır, bıçağı düzeltilmiş M01)
- **Son kare:** yok, boş bırakın
- Not: Kamera makineden **geriye doğru** uzaklaşıyor. Videoyu uygulamada ben tersten oynatacağım, böylece izleyici makineye yaklaşıyormuş gibi görecek. Varsayılan model (Omni) bu şekilde sorunsuz çalışır.

  ![V06 ilk kare](video-kareleri/V06-ILK-KARE.jpg)
```
Use the provided image as the first frame. Starting exactly on the provided image, a slow, smooth cinematic dolly shot moves straight backward away from the light grey hydraulic press brake, through a clean vocational school metal workshop, revealing more workbenches and machines on both sides. Steady camera, no rotation, daylight from large windows, no people, calm and realistic, no text. 6 seconds.
```

---

## Kriz anı (isteğe bağlı)

Kriz anı sahnesi artık `X01-kriz` fotoğrafını kullanıyor. Sahneye hareket eklemek isterseniz aşağıdaki videoyu Flow ile üretin (şu an kullanılmıyor). Kanlı ya da korkutucu bir şey olmayacak: insan yok, sadece makine ve yağ.

**`V07-hortum-arizasi.mp4`**
- **İlk kare:** `public/img/V01-son-kare.jpg` (bıçak inmiş, sac bükülmüş kare)
- **Son kare:** yok, boş bırakın
```
Use the provided image as the first frame. Keep the camera completely still and the machine exactly as in the image. A thin hydraulic hose on the right side of the machine starts leaking: a fine spray of amber hydraulic oil mists out sideways from a hose fitting and drips onto the floor, forming a small glossy puddle. The machine stays in place. No people, no hands, no text, no fire, no smoke. Calm, realistic industrial footage. 4 seconds.
```
