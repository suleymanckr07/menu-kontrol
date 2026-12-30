# Döner Köşesi menüsünü kendi GitHub'ından yönetme

Menü sitesi (https://donerkosesi.github.io/menu/) açılırken senin hesabındaki
**menu-kontrol** reposuna bakar:

- `durum.json` içinde `"acik": true` yazıyorsa site normal açılır.
- `"acik": false` yazıyorsa, ya da dosyaya hiç ulaşılamıyorsa (repo silindi, gizli yapıldı,
  Pages kapatıldı, dosyada yazım hatası var) site **kapalı ekranı** gösterir.
- Menü, fiyatlar ve ürün fotoğrafları da bu repodan gelir (`fiyatlar.json`, `gorseller/`).

Klasörde iki bölüm var:

| Klasör | Nereye gidecek |
| --- | --- |
| `kontrol-reposu/` | Senin hesabında açacağın yeni **menu-kontrol** reposu |
| `menu-sitesine-eklenecek/` | Diğer hesaptaki **menu** reposu |

---

## 1. Kendi hesabında kontrol reposunu aç (bir kere)

1. github.com'a **suleymanckr07** hesabıyla gir, sağ üstte **+ → New repository**.
2. Repository name: `menu-kontrol` (adı aynen böyle olmalı, yoksa `kontrol.js` içindeki adresi de değiştirmen gerekir).
3. **Public** seç. Tarayıcı gizli bir repodan dosya okuyamaz ve ücretsiz planda GitHub Pages yalnızca public repoda çalışır.
   İçinde sadece menü ve fiyatlar var; bunları zaten sitede herkes görüyor.
4. **Create repository** de.
5. Açılan sayfada **uploading an existing file** bağlantısına tıkla.
6. Finder'da `kontrol-reposu` klasörünü aç, **içindeki her şeyi** seç (⌘A) ve tarayıcıya sürükle.
   - `.nojekyll` gizli bir dosyadır. Finder'da görmek için **⌘ + Shift + .** tuşlarına bas, sonra ⌘A ile seç.
   - `gorseller` klasörünü de klasör olarak sürükle; GitHub içindekilerle birlikte yükler.
7. Aşağıda **Commit changes** de.
8. Repoda **Settings → Pages** bölümüne gir. **Source: Deploy from a branch**, Branch: **main**, klasör: **/ (root)** seç, **Save** de.
9. 1-2 dakika sonra şu adres açılmalı:
   https://suleymanckr07.github.io/menu-kontrol/durum.json
   Ekranda `"acik": true` yazısını görüyorsan hazır.

## 2. Menü reposuna dosyaları ekle (diğer hesap)

`menu-sitesine-eklenecek/` klasöründeki üç dosyayı menü reposuna yükle (eskilerinin üzerine yazar):

- `kontrol.js` (yeni)
- `index.html` (değişti)
- `kvkk.html` (değişti)

Sonra menü reposundan şunları **sil**, çünkü artık senin reponda duruyorlar:

- `fiyatlar.json`
- `admin.html`
- Ürün fotoğrafları: `ayran-175.webp`, `ayran-275.webp`, `barbeku.webp`, `burger.webp`, `et-doner.webp`, `hatay.webp`,
  `iskender.webp`, `klasik.webp`, `limonata.webp`, `lipton-mango.webp`, `lipton-seftali.webp`, `patates.webp`,
  `patso.webp`, `pepsi-1l.webp`, `pepsi-kutu.webp`, `pepsi-zero-1l.webp`, `pepsi-zero-kutu.webp`, `pilav-et.webp`,
  `pilav-tavuk.webp`, `ranch.webp`, `salgam.webp`, `su-sural.webp`, `sutlac.webp`, `tatlim.webp`, `uludag-gazoz.webp`,
  `uludag-limonata.webp`, `uludag-maden-suyu.webp`, `yedigun.webp`, `zurna.webp`

`hero-760.webp`, `hero-1200.webp`, `kartlar.webp`, yazı tipleri, ikonlar ve `404.html` olduğu gibi kalır.

> **Önemli:** Önce 1. adımı bitir. Kontrol reposu yayında değilken menü sitesini güncellersen site kapalı görünür.

> Yüklediğin `menu-main.zip` içindeki `fiyatlar.json` 15.12.2026 tarihli. Sitede ondan sonra fiyat değiştirdiysen,
> menü reposundaki güncel `fiyatlar.json` dosyasını silmeden önce indir ve kendi repondakinin yerine yükle.

---

## Günlük kullanım (hepsi github.com üzerinden)

Bir dosyayı düzenlemek için: dosyaya tıkla → sağ üstteki **kalem** simgesi → değiştir → **Commit changes**.
Değişiklik genelde **1-2 dakika** içinde sitede görünür.

### Siteyi kapat / aç
`durum.json` dosyasında:

```json
"acik": false
```

yaz, kaydet. Açmak için tekrar `true` yap. Kapalı ekranda yazan başlığı ve mesajı
`kapaliBaslik` ve `kapaliMesaj` satırlarından değiştirebilirsin.

### Fiyat değiştir
`fiyatlar.json` → kalem → **⌘F** ile ürün adını ara → `"fiyat": 160` gibi rakamı değiştir.
En üstteki `"guncelleme": "2026-12-15"` tarihini de bugüne çek; sitede "Fiyatlar … tarihinde güncellendi" yazısı ona göre değişir.

- Bir boyutu gizlemek için fiyatını `null` yap.
- Ürünü tamamen gizlemek için `"aktif": false`.
- "Tükendi" göstermek için ürüne `"tukendi": true` ekle.
- Sitenin üstündeki şerit yazısı: `"duyuru"`.

### Fotoğraf değiştir
1. `gorseller` klasörüne gir → **Add file → Upload files**.
2. Yeni fotoğrafı **aynı adla** yükle (ör. `hatay.webp`), **Commit changes** de. Eskisinin yerine geçer.
3. `fiyatlar.json` içindeki `"guncelleme"` tarihini değiştir. Böyle yapınca müşterilerin telefonundaki eski fotoğraf hemen yenilenir.

Farklı adlı bir dosya kullanmak istersen ürüne şu satırı ekle: `"gorsel": "gorseller/yeni-foto.webp",`
Fotoğraflar kare olmalı. Aynı adla değiştirirken dosya `.webp` olmalı; `.jpg` yüklersen ürüne yukarıdaki `"gorsel"` satırını ekle.

### Kolay düzenleme ekranı (isteğe bağlı)
https://suleymanckr07.github.io/menu-kontrol/admin.html

Burada ürünleri, fiyatları, fotoğrafları formla düzenleyebilirsin. Bitince **Yayınla → Menüyü indir** de,
inen `fiyatlar.json` dosyasını repoya **Add file → Upload files** ile yükle. Değişiklik ancak yükleyince sitede görünür.

---

## Erişimi tamamen kesmek

Aşağıdakilerden herhangi biri menü sitesini "Bu site şu an hizmet dışı" ekranına çevirir:

- `durum.json` içinde `"acik": false` (geri açması en kolay olan bu)
- **Settings → Pages → Unpublish site**
- **Settings → General → Danger Zone → Change visibility → Private**
- Repoyu silmek (geri dönüşü yok, fotoğraflar ve menü de gider)

## Bilmen gerekenler

- **Yazım hatası siteyi kapatır.** `durum.json` dosyasında virgül ya da tırnak hatası olursa site güvenli tarafta kalıp kapanır.
  `fiyatlar.json` bozulursa site açılır ama menü bölümünde "Menü yüklenemedi" yazar. Kaydettikten sonra siteyi bir aç, kontrol et.
- Sayfa açıkken site kapatılırsa, müşteri sekmeye 5 dakikadan sonra geri döndüğünde kapalı ekranı görür.
- Kontrol reposu 12 saniye içinde cevap vermezse site o açılışta kapalı görünür (internet çok yavaşsa bile).
- Menü reposunu yöneten kişi `index.html` dosyasını değiştirip bu bağlantıyı kaldırabilir. Bu kurulum,
  menü reposunun kodu değiştirilmediği sürece çalışır; GitHub'da bir siteyi başka hesaptan tamamen kilitlemenin yolu yok.
- Hesap adın ya da repo adın farklı olursa `kontrol.js` dosyasının en üstündeki şu satırı değiştir:
  `var BASE = 'https://suleymanckr07.github.io/menu-kontrol/';`
