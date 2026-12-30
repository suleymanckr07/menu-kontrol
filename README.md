# Döner Köşesi menü sitesini kendi GitHub'ından yönetme

Menü sitesinin (https://donerkosesi.github.io/menu/) **her şeyi** senin hesabındaki
**menu-kontrol** reposundan gelir: tasarım, yazılar, menü, fiyatlar, fotoğraflar.
Menü reposunda sadece küçük bir yükleyici (`kontrol.js`) ve boş birer sayfa kalır.

Site her açılışta şunu yapar:

1. `durum.json` dosyasına bakar. `"acik": true` değilse ya da dosyaya ulaşamazsa **kapalı ekranı** gösterir.
2. Açıksa, sayfanın kendisini menu-kontrol reposundan alıp gösterir:
   - `index.html` açılınca → `site-index.html`
   - `kvkk.html` açılınca → `site-kvkk.html`
3. Menü ve fiyatlar `fiyatlar.json`, ürün fotoğrafları `gorseller/` klasöründen gelir.

Repo silinir, gizli yapılır ya da Pages kapatılırsa site "Bu site şu an hizmet dışı" yazar.

---

## Menü reposunda yapılacaklar (diğer hesap, bir kere)

`menu-sitesine-eklenecek/` klasöründeki üç dosyayı menü reposuna yükle (eskilerinin üzerine yazar):

- `kontrol.js` (yeni)
- `index.html` (artık sadece yükleyici)
- `kvkk.html` (artık sadece yükleyici)

Sonra menü reposunda **sadece şunlar kalsın**, gerisini sil:

`index.html`, `kvkk.html`, `kontrol.js`, `404.html`, `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`,
`icon-192.png`, `icon-512.png`, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `og.jpg`
(varsa `CNAME` dosyası da kalsın).

Silinecekler: `fiyatlar.json`, `admin.html`, bütün `.webp` fotoğraflar, `hero.jpg`, `kartlar.png`,
bütün `.woff2` yazı tipleri, `LICENSE-Inter.txt`, `LISANS.txt`, `urun.svg`, `urunler`.
Bunların hepsi artık senin reponda.

> Yüklediğin `menu-main.zip` içindeki `fiyatlar.json` 15.12.2026 tarihli. Sitede ondan sonra fiyat değiştirdiysen,
> menü reposundaki güncel `fiyatlar.json` dosyasını silmeden önce indir ve kendi repondakinin yerine yükle.

---

## Yönetim paneli (en kolayı)

https://suleymanckr07.github.io/menu-kontrol/

Telefondan aç, ilk seferde GitHub erişim anahtarını yapıştır (aşağıda nasıl alınacağı yazıyor).
Sonra buradan siteyi açıp kapatabilir, fiyat değiştirebilir, ürün ekleyip silebilir, fotoğraf yükleyebilirsin.
**Kaydet**'e basınca değişiklik 1-2 dakikada sitede görünür.

Anahtar sadece kendi telefonunda/tarayıcında saklanır, repoya yazılmaz. Anahtarı olmayan biri sayfayı açsa bile hiçbir şeyi değiştiremez.
Telefonun kaybolursa ya da şüphelenirsen GitHub'da anahtarı silmen yeterli.

### Erişim anahtarı (token) alma, iPhone'dan

1. Safari'de github.com'a gir, giriş yap.
2. Sağ üstte profil fotoğrafı → **Settings**.
3. En altta **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
4. **Token name**: `menu-panel`. **Expiration**: istediğin süre (ör. 1 yıl; süre bitince yenisini alırsın).
5. **Repository access** → **Only select repositories** → `menu-kontrol` seç.
6. **Permissions** → **Repository permissions** → **Contents** → **Read and write**.
7. En altta **Generate token** → çıkan `github_pat_…` kodunu kopyala.
8. Paneli aç, kodu yapıştır, **Giriş yap**.

Kod bir daha gösterilmez; kaybedersen yenisini oluşturursun.

## Elle düzenleme (github.com üzerinden, menu-kontrol reposunda)

Bir dosyayı düzenlemek için: dosyaya tıkla → sağ üstteki **kalem** simgesi → değiştir → **Commit changes**.
Değişiklik genelde **1-2 dakika** içinde sitede görünür.

Önce kendin bakmak istersen önizleme adresi: https://suleymanckr07.github.io/menu-kontrol/onizleme/
(Gerçek siteyle aynı dosyaları gösterir.)

### Siteyi kapat / aç
`durum.json` → `"acik": false` yap, kaydet. Açmak için `true`.
Kapalı ekranın başlığı ve yazısı: `kapaliBaslik`, `kapaliMesaj`.

### Fiyat değiştir
`fiyatlar.json` → kalem → **⌘F** ile ürün adını ara → `"fiyat": 160` gibi rakamı değiştir.
En üstteki `"guncelleme"` tarihini bugüne çek.

- Bir boyutu gizlemek: fiyatını `null` yap.
- Ürünü gizlemek: `"aktif": false`. Tükendi göstermek: `"tukendi": true`.
- Sitenin üstündeki şerit yazısı: `"duyuru"`.

### Ürün ekle / sil
En kolayı yönetim ekranı: https://suleymanckr07.github.io/menu-kontrol/admin.html
Ürün ekle, sil, fiyat ve fotoğraf değiştir → **Yayınla → Menüyü indir** → inen `fiyatlar.json` dosyasını
repoya **Add file → Upload files** ile yükle. Değişiklik ancak yükleyince sitede görünür.

Elle yapmak istersen `fiyatlar.json` içindeki `"urunler"` listesine ürün ekleyip çıkarabilirsin. Bütün ürünleri silersen menü bölümü boş görünür.

### Fotoğraf değiştir
`gorseller` klasörü → **Add file → Upload files** → aynı adla yükle (ör. `hatay.webp`) → **Commit changes**.
Sonra `fiyatlar.json` içindeki `"guncelleme"` tarihini değiştir ki eski fotoğraf hemen yenilensin.
Farklı adlı ya da `.jpg` bir dosya için ürüne `"gorsel": "gorseller/yeni-foto.jpg",` satırını ekle.

### Tasarımı değiştir
Sayfanın kendisi `site-index.html` dosyasında: başlıklar, yazılar, renkler (dosyanın başındaki `<style>` bölümü),
düzen, her şey. Düzenleyip kaydettiğinde site 1-2 dakikada değişir.
Üst kısımdaki büyük fotoğraf `hero-760.webp` ve `hero-1200.webp`; yemek kartları görseli `kartlar.webp`.
Bunları aynı adla değiştirirsen yeni hali birkaç dakika içinde görünür.

KVKK sayfası: `site-kvkk.html`. Yeni bir sayfa eklemek istersen (ör. `kampanya`), bu repoya `site-kampanya.html`
koy; menü reposuna da `index.html` dosyasının bir kopyasını `kampanya.html` adıyla ekle.

> Tasarımı bozarsan sayfa garip görünebilir. Her kayıt GitHub'da geçmişte durur:
> dosyada **History** → eski sürümü aç → içeriği kopyalayıp geri koyabilirsin.

---

## Erişimi tamamen kesmek

Aşağıdakilerden biri menü sitesini kapatır:

- `durum.json` içinde `"acik": false` (geri açması en kolay olan bu)
- **Settings → Pages → Unpublish site**
- **Settings → General → Danger Zone → Change visibility → Private**
- Repoyu silmek (geri dönüşü yok)

## Bilmen gerekenler

- **Yazım hatası siteyi kapatır.** `durum.json` dosyasında virgül ya da tırnak hatası olursa site kapanır.
  `fiyatlar.json` bozulursa site açılır ama menüde "Menü yüklenemedi" yazar. Kaydettikten sonra siteyi bir aç, kontrol et.
- Sayfa açıkken site kapatılırsa, müşteri sekmeye 5 dakikadan sonra döndüğünde kapalı ekranı görür.
- Repo 12 saniye içinde cevap vermezse site o açılışta kapalı görünür.
- Menü reposunu yöneten kişi oradaki dosyaları değiştirip bu bağlantıyı kaldırabilir. Kurulum, menü reposunun kodu
  değiştirilmediği sürece çalışır; GitHub'da bir siteyi başka hesaptan tamamen kilitlemenin yolu yok.
- Hesap ya da repo adın değişirse menü reposundaki `kontrol.js` dosyasının başındaki şu satırı değiştir:
  `var BASE = 'https://suleymanckr07.github.io/menu-kontrol/';`
