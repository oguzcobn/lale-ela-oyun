# Lale & Ela Oyun Bahçesi — proje durumu
- Canlı: GitHub Pages (oguzcobn/lale-ela-oyun), PWA (sw.js, önbellek sürümü v9)
- Ana ekran + kız sayfaları: konsol tarzı "oyun kütüphanesi" tasarımı (css/library.css; sayfalar index.html içindeki küçük script ile üretiliyor)
- Oyunlar: Sevgi Yolculuğu (adventure*.js), Kart Yarışı (kart.js), Büyülü 3D Dünya (3d-macera/), Balon, Hafıza, Matematik, Resim
- Oyun ekranları eski açık (pastel) temayı kullanıyor
- Yeni Oyunlar rafı (games/): pet-world, bloom-salon, lulu-land (three r128 yerel: games/vendor), yildiz-bahcesi (9 eğitici oyun + ebeveyn paneli, sdk.js)
- Her oyunda sol altta 🏠 düğmesi ana sayfaya döner; Pet World profilleri Lale & Ela; Lulu Land ebeveyn PIN'i 1234
- Sade arayüz: Pet World / Bloom / Lulu Land'e "lx-simple" blok eklendi (yazısız ikonlar, ek düğmeler ⋯ menüsünde); Bloom'da iki parmakla yakınlaştırma; Bloom ve Lulu varsayılan Türkçe, Lulu profilleri Ela/Lale/Baba
- Tam ekran + yön: js/tam-ekran.js (ilk dokunuşta tam ekran; <html data-yon="yatay"> sayfalar yatay kilit, kilit yoksa "Telefonu yan çevir" ekranı). Yatay: Kart Yarışı (#kart), 3D Dünya, Pet World, Bloom, Lulu Land. Manifest display: fullscreen
- Kapak görselleri: img/kapak/*.webp (Gemini ile üretildi, 13 adet)
