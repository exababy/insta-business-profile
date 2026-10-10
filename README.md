# insta-business-profile — Bio Link

Bir işletmenin tüm bağlantılarını Instagram tarzı tek bir sayfada toplayan,
**tek dosya veriyle yapılandırılan statik bio link sayfası** (Linktree benzeri).
Sunucu, build adımı, bağımlılık yok — `index.html`'e çift tıkla açılır.

Demo üç farklı işletme içerir; sağ üstteki `DEMO` seçicisinden geçiş yapabilirsiniz:
`#cafe` (Lavanta Kahve) · `#shop` (Mira Mücevher) · `#studio` (Ink & Soul Studio).

| Geniş ekran | Dar ekran (koyu tema) |
|:--:|:--:|
| ![Geniş ekran görünümü](assets/img/screenshot-desktop.png) | ![Dar ekran görünümü](assets/img/screenshot-mobile.png) |

---

<details open>
<summary><b>English summary</b></summary>

A **static, zero-dependency "link in bio" page** styled after Instagram: logo, name, bio, a live
open/closed badge, a row of social icons and a stack of link buttons (with icons, thumbnails,
section headings and a highlighted "featured" link). Every link can be shared or copied; the
whole page has a share button too. Light / dark theme, no server, no build — edit
`data/profile.js` and you're done.

</details>

---

## Özellikler

- **Profil başlığı** — logo (Instagram gradyan halkası), ad, doğrulama rozeti, kullanıcı adı,
  kategori, çok satırlı biyografi
- **Canlı Açık / Kapalı rozeti** — çalışma saatlerinden hesaplanır; tıklayınca adres, telefon,
  e-posta ve haftalık saat tablosunu içeren alt sayfa (bottom-sheet) açılır
- **Sosyal ikon satırı** — Instagram, TikTok, YouTube, X, Facebook, WhatsApp, telefon,
  e-posta, web sitesi (yalnızca dolu olanlar görünür)
- **Bağlantı butonları** — ikon ya da küçük görsel, isteğe bağlı açıklama satırı,
  bölüm başlıkları, gradyan çerçeveli **öne çıkan** bağlantı
- **Paylaş** — her bağlantının yanındaki `⋮` ile tek bağlantıyı, sol üstteki düğmeyle sayfanın
  tamamını paylaşın. Mobilde sistemin paylaşım menüsü, masaüstünde kopyala + WhatsApp / X /
  Facebook / e-posta seçenekleri
- **Açık / koyu tema** — sistem tercihini izler, sol üstteki düğmeyle değiştirilir (`localStorage`)
- Tüm kullanıcı verisi çıktı anında escape edilir; bağlantılarda yalnızca `http(s)`, `tel`,
  `mailto`, `sms` ve göreli yollar kabul edilir (`javascript:` reddedilir)
- Alt sayfalar `Esc`, dışarı tıklama ve cihazın geri tuşuyla kapanır

---

## Hızlı başlangıç

```bash
git clone https://github.com/mertkilic0111/insta-business-profile.git
cd insta-business-profile
```

`index.html` dosyasına çift tıklayın. Yayına almak için klasörü olduğu gibi herhangi bir statik
hosting'e kopyalayın (GitHub Pages, Netlify, Vercel, cPanel…).

## Dosya yapısı

```
index.html                    iskelet + sürümlü (?v=) asset bootstrap
data/profile.js               TÜM veri (window.PROFILE) — düzenlemeniz gereken tek dosya
assets/js/icons.js            inline SVG ikon seti (window.ICONS)
assets/js/app.js              render + etkileşim
assets/css/custom.css         tek CSS dosyası; açık/koyu tema
.github/workflows/pages.yml   main'e her push'ta GitHub Pages'e dağıtır
```

---

## Yapılandırma

```js
window.PROFILE = {
  name: 'Lavanta Kahve',
  username: 'lavantakahve',
  category: 'Kahve Dükkânı · Fırın',
  verified: true,
  logo: 'assets/img/logo.jpg',          // yerel dosya ya da URL
  bio: 'Üçüncü nesil kahve. ☕\nModa\'da, 2014\'ten beri.',

  contact: {                            // "Açık/Kapalı" rozeti + adres & saatler sayfası
    address: 'Caferağa Mah. Moda Cad. No:12, Kadıköy / İstanbul',
    maps: 'https://www.google.com/maps/search/?api=1&query=...',
    phone: '+902165550123',             // tel: bağlantısı için ham numara
    phoneLabel: '+90 216 555 01 23',    // ekranda gösterilen biçim
    email: 'merhaba@ornek.com',
    hours: {                            // kapalı gün için null
      mon: ['07:00', '22:00'], tue: ['07:00', '22:00'], wed: ['07:00', '22:00'],
      thu: ['07:00', '22:00'], fri: ['07:00', '22:00'], sat: ['09:00', '23:00'],
      sun: null
    }
  },

  social: {                             // ikon satırı; boş bırakılan görünmez
    instagram: 'https://instagram.com/kullaniciadi',
    tiktok: 'https://www.tiktok.com/@kullaniciadi',
    youtube: 'https://www.youtube.com/@kanal',
    x: 'https://x.com/kullaniciadi',
    facebook: 'https://facebook.com/sayfa',
    whatsapp: 'https://wa.me/902165550123',
    phone: '+902165550123',             // tel: olarak açılır
    email: 'merhaba@ornek.com',         // mailto: olarak açılır
    website: 'https://ornek.com'
  },

  links: [
    { title: 'Rezervasyon yap', desc: 'WhatsApp\'tan yer ayırtın',
      url: 'https://wa.me/902165550123', icon: 'calendar', featured: true },
    { title: 'Online sipariş', url: 'https://...', thumb: 'assets/img/siparis.jpg' },
    { section: 'Bizi ziyaret edin' },                       // bölüm başlığı
    { title: 'Adres & saatler', action: 'contact', icon: 'clock' },  // iletişim sayfasını açar
    { title: 'Yol tarifi', url: 'https://maps.google.com/...', icon: 'directions' }
  ]
};
```

### `links` girdileri

| Alan | Açıklama |
|---|---|
| `title` | Buton metni (zorunlu) |
| `url` | Hedef bağlantı — `https:`, `tel:`, `mailto:`, `sms:` ya da göreli yol |
| `desc` | Başlığın altında küçük açıklama satırı |
| `icon` | `icons.js` içindeki bir ikon adı: `calendar`, `bag`, `tag`, `ticket`, `gift`, `box`, `ruler`, `star`, `help`, `clock`, `location`, `directions`, `globe`, `link`, `phone`, `mail`, `instagram`, `whatsapp`, `tiktok`, `youtube`, `x`, `facebook`… |
| `thumb` | İkon yerine soldaki küçük kare görsel |
| `featured` | `true` → gradyan çerçeveli, öne çıkan buton |
| `action: 'contact'` | `url` yerine; adres & saatler alt sayfasını açar |
| `section` | Tek başına kullanılır; bağlantılar arasına bölüm başlığı ekler |

---

## Demo modundan gerçek işletmeye geçiş

`data/profile.js` dosyasının **sonundaki `DEMO PICKER` bloğunu silin** ve verinizi doğrudan atayın:

```js
window.PROFILE = { /* işletmenizin verisi */ };
```

`window.PROFILE_DEMOS` tanımlı olmadığında sağ üstteki `DEMO` seçicisi hiç görünmez.

## Sürüm ve önbellek

`index.html` içindeki `window.ASSET_VERSION`, CSS ve JS dosyalarına `?v=` parametresi ekler.
Şu an `'2.0'` — **her dağıtımda artırın**, aksi halde ziyaretçilerin tarayıcısı eski kopyayı kullanır.

## Tarayıcı desteği

Güncel Chrome, Edge, Firefox ve Safari (masaüstü + mobil). Kod ES5 uyumludur; derleme adımı yoktur.

## Lisans

[MIT](LICENSE) — Mert Kılıç

Demodaki tüm işletmeler, telefon numaraları, e-postalar ve bağlantılar kurgusaldır.
Görseller [picsum.photos](https://picsum.photos) üzerinden yüklenir.
