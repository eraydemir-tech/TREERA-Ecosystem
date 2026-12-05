# TREERA Ecosystem

Bu repo ana siteyi ve TREERA OS/partner portalı demolarını birlikte tutar. İçerik gerçek Supabase projesine bağlanana kadar buradaki paneller yalnızca örnek veri kullanır.

| Yol | Görev |
| --- | --- |
| `/`, `/gizlilik.html` | Ana site, görünür Portal düğmesi ve gizlilik sayfası |
| `/treex.html` | Eski demo giriş adresi; örnek panel ve müşteri görünümüne yönlendirir |
| `/portal.html` | TREERA OS; Tasarım Stüdyosu ve Müşteri Portalı sekmesi |
| `/portal-studio.html` | Haftalık takvim, aylık grid, kapak provası, örnek ekip onay akışı |
| `/portal-customer.html` | Müşteri görünümü, yayın takvimi, teslim onayı/revize ve talepler |
| `portal-api.mjs`, `*_pilot.sql`, `*.test.*` | Bağlantı istemcisi, migration ve yetki testleri |

## Tek çalışma alanı

Claude veya Cursor’u bu repoda aç. Entegre önizlemeyi çalıştırmak için ayrı repo veya ikinci bir HTML kopyası üretme. Stüdyo ve müşteri ekranı birer kaynak dosyadır; panel bunları açar. Mevcut ana sayfa ve marka kitinin dosya yolları korunur.

```sh
npm ci
npm test
python3 -m http.server 8080 --bind 127.0.0.1
```

Yerelde `http://127.0.0.1:8080/portal.html` aç. Vercel önizlemesi hazırlanırsa aynı `/portal.html` yolunu kullan. Müşteri ekranında bir örnek talep kaydet; panele dönüp Onay Masası altındaki **Müşteri hareketleri** bölümünden gör. Örnek talepler oturumda kalır, yayımlanmaz ve mesaj göndermez.

## Canlı bağlantıdan önce

- Eski `treex.html` arayüzü, demo rol seçimi ve iç operasyon örnekleri yeni girişte kullanılmaz. Görsel kaynak: bu repodaki Treera marka işaretleri ve prototip paleti.
- Müşteriye açılacak sürümde müşteri hesabı, marka üyeliği ve yalnız ekip tarafından paylaşılmış içeriklere erişim **sunucuda** doğrulanır. Ekip, müşteri ve finans erişimi ayrıdır. Bu demo üretim yetkilendirmesi değildir.
- Mevcut migration yalnız ekip pilotunu kurar; müşteri erişimi veya gerçek veri eklemez. Supabase Auth bağlanmadan, yetkisiz hesapla erişim testi yapılmadan ve örnek veri gerçek veriyle değiştirilmeden müşteri daveti yok.
- Public repoya gerçek müşteri verisi, oturum, veritabanı bağlantı dizesi, service role/secret anahtarı veya özel dosya bağlantısı koyma. Gerçek veriyi GitHub’a hiç koyma; sunucu tarafında kalmalı.
