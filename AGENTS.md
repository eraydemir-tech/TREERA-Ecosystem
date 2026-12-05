# TREERA repo çalışma rehberi

Bu repo tek çalışma alanıdır. Yeni sayfa veya ikinci bir proje klasörü oluşturmadan önce aşağıdaki haritayı kullan. Preview dalı: `portal-preview`. Üretim `main` ve Vercel üretim ayarları ayrı onay ister.

## Dosya dili

| Alan | Sayfa | Görsel katman | Davranış |
| --- | --- | --- | --- |
| Ana site | `index.html` | `site.css` + üretilen yardımcı sınıflar `styles.css` | `site.js` |
| TREERA OS | `portal.html` | `portal.css` | `portal.js` |
| İçerik stüdyosu | `portal-studio.html` | `portal-studio.css` | `portal-studio.js` |
| Müşteri görünümü | `portal-customer.html` | `portal-customer.css` | `portal-customer.js` |

- `treex.html` eski adres için bağlantı sayfası; ikinci uygulama olarak geliştirme.
- `gizlilik.html` mevcut aydınlatma sayfası. Marka varlıkları `treera-logo-full/` altında. Sırf bir renk varyantı aktif sayfada kullanılmıyor diye silme.
- Ortak portal kabuğunun renk, köşe, dokunma alanı ve modal gölgesi `portal-foundation.css` içindedir. Stüdyo ve müşteri sayfasına derlemede gömülür; marka renkleri ve içerik görselleri ayrı kalır.
- Görsel değişikliklerde önce ilgili CSS dosyasındaki değişkenleri kullan. İçerik ve yapıyı HTML'de, etkileşimi JS'de tut. Mevcut akışa ikinci bir kopya ekleme. Boş dosya, paketlenmiş ZIP veya üretilen `dist/` çıktısını commit etme.
- `portal-api.mjs` ayrı Supabase istemcisi. HTML demoları bu istemciyi çağırmaz. Migration ve test SQL dosyalarını canlı veriyle çalıştırma. Demo rol değiştirici güvenlik sınırı değildir.
- Açık repoya müşteri verisi, iç planlar, özel linkler, oturumlar veya gizli anahtarlar ekleme. Müşteri erişimi üretimde sunucuda marka yetkisiyle doğrulanmalı. Kapak yoksa sahte ürün görseli kullanma.

## Bitirme kontrolü

1. `npm ci`, `npm test`, `npm run build` çalıştır.
2. `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` ile çıktıyı aç. Ana sayfa → Portal → Müşteri görünümü ve geri dönüşü kontrol et.
3. Etkilenen içerik için mobil ekran ve sekme/klavye kontrolü yap. Notu ve onay düğmesini güvenli örnek veriyle dene.
4. Yalnız önizleme dalında küçük commit yap. Testi ve varsa açık kalanları bildir. Supabase'e gerçek veri taşıma, erişim açma veya üretime alma bu işlerin parçası değildir.
