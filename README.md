# TREERA OS · Rouse Bowl geçiş paketi

## Ne hazır?

- `preview/index.html`: Son tam panel demosu. Tasarım Stüdyosu → Rouse Bowl → Yan panel. Haftalık takvim, aylık grid, yerel kapak provası ve Melisa → Eray onay turu. Canlı bağlantı yok.
- `supabase/migrations/`: İlk, eklemeli Supabase şeması: marka, marka üyeliği, içerik ve onay geçmişi. Gerçek veri veya kullanıcı eklemez.
- `pilot/api.mjs`: Yetkili oturumla marka, takvim ve geçmiş okuyan ve onay komutlarını veritabanına ileten istemci. Tam panelin arayüzüne henüz bağlanmadı.
- `supabase/tests/`: Veritabanı izinleri ve onay döngüsü testi. Örnek kayıtlar test sonunda geri alınır.

## Sıra

1. Özel GitHub reposunu doğrula. Önce ayrı bir dal aç; ana dala birleştirme ve otomatik yayını devre dışı tut. Repo boşsa ilk commit bu paketi içerebilir; çalışan bir repo ise kökü değiştirmeden önce mevcut dosyaları ve CI iş akışlarını incele.
2. Supabase Dashboard’da doğru proje ve mevcut tabloları doğrula. Yalnız seçilen test projesinde bu eklemeli migration’ı dene. Var olan tablolar veya migration geçmişiyle çakışıyorsa dur; veri silme, boşaltma veya sıfırlama yok. CLI kullanılıyorsa önce uzaktaki hedefi ve dry-run çıktısını doğrula. Bu paket hiçbir uzaktaki veritabanına uygulanmadı.
3. İki test hesabı kullan: Eray için marka rolü `reviewer`, Melisa için `editor`. Bir adet örnek Rouse Bowl içerik kartı oluştur; Melisa test hesabına ata. Hesap veya davet gönderimi bu pakette yok. Panelin tarayıcıdaki rol anahtarı yalnız demo; gerçek sürümde rol oturumun marka üyeliğinden okunacak.
4. Supabase Auth oturumunu `pilot/api.mjs` ile bağla. Takvim önce örnek kartı okumalı. Sonra Gönder → Düzeltme iste → Tekrar gönder → Onayla akışını iki ayrı oturumda dene. Yetkisiz hesap aynı kartı okuyamamalı. Onay yayına alma değildir.
5. Gerçek veriye geçmeden önce Notion yedeği ve sütun eşlemesi çıkar. Pilot tutarsa Rouse Bowl içeriklerinin kopyasıyla devam et; kod, tarih ve saat, durum, platform ve linkleri tek tek karşılaştır. Ham fotoğraf ve videolar Drive’da, teklif ve finans bu pilotun dışında. Notion ilk pilot boyunca durur.

Tarayıcıya yalnız publishable veya eski anon anahtarı gelir. Şifre, veritabanı bağlantı dizesi, service-role/secret anahtarı ve oturum token’ı GitHub’a veya sohbet mesajına konmaz. Taslak RLS, Melisa’ya yalnız atanmış ve yetkili markadaki kartları gösterir. Eray yalnız inceleyici olduğu markaları onaylar. Kayıt geçmişi atomik, eski kart sürümüyle yazma reddedilir.

## Yerel kontrol

```sh
npm ci
npm test
```

SQL testi yerel Postgres motorunda test oturumlarıyla çalışır. Canlı Supabase Auth, Dashboard ayarları, dosya depolama ve yayına alma bu paketin kapsamında doğrulanmadı. Önizleme dosyasını Chrome/Safari’de ayrıca açabilirsin.
