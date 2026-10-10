/* Bio link data, assigned to a global so the page works over file://
 * (no server). Images = local paths or URLs.
 *
 * DEMO MODE: window.PROFILE_DEMOS holds 3 sample businesses; a top-right
 * switcher flips between them (selection kept in URL hash).
 * FOR A REAL BUSINESS: delete PROFILE_DEMOS + the picker block at the bottom and
 * assign window.PROFILE = { ... } directly — the switcher then never renders.
 *
 * social: { instagram, tiktok, youtube, x, facebook, whatsapp, phone, email, website }
 *   -> round icon row under the bio (only filled keys render, in that order).
 * links: list of buttons, top to bottom. Entry kinds:
 *   { title*, url*, desc, icon, thumb, featured }   link button
 *     icon     = a key of window.ICONS (shown when there is no thumb)
 *     thumb    = small square image on the left
 *     featured = highlighted (gradient) button
 *   { title*, action: 'contact' }                   opens the address & hours sheet
 *   { section: 'Başlık' }                           small group heading
 * contact: { address, maps, phone, phoneLabel, email, hours } — hours feed the
 *   live open/closed badge; hours day = ['HH:MM', 'HH:MM'] or null (closed). */

/* ============================ DEMO 1: CAFÉ ============================ */
var DEMO_CAFE = {
  name: 'Lavanta Kahve',
  username: 'lavantakahve',
  category: 'Kahve Dükkânı · Fırın',
  verified: true,
  logo: 'https://picsum.photos/seed/lavanta-logo/240/240',
  bio: 'Üçüncü nesil kahve ve her sabah taze fırın. ☕🥐\nModa\'nın kalbinde, 2014\'ten beri.',

  contact: {
    address: 'Caferağa Mah. Moda Cad. No:12, Kadıköy / İstanbul',
    maps: 'https://www.google.com/maps/search/?api=1&query=Moda+Caddesi+Kadikoy',
    phone: '+902165550123',
    phoneLabel: '+90 216 555 01 23',
    email: 'merhaba@lavantakahve.com',
    hours: { mon: ['07:00', '22:00'], tue: ['07:00', '22:00'], wed: ['07:00', '22:00'], thu: ['07:00', '22:00'], fri: ['07:00', '22:00'], sat: ['08:00', '23:00'], sun: ['08:00', '23:00'] }
  },

  social: {
    instagram: 'https://instagram.com/lavantakahve',
    tiktok: 'https://www.tiktok.com/@lavantakahve',
    whatsapp: 'https://wa.me/902165550123',
    phone: '+902165550123',
    email: 'merhaba@lavantakahve.com'
  },

  links: [
    { title: 'Hafta sonu brunch rezervasyonu', desc: 'WhatsApp\'tan yer ayırtın', url: 'https://wa.me/902165550123?text=Merhaba%2C%20brunch%20rezervasyonu%20yapmak%20istiyorum.', icon: 'calendar', featured: true },
    { title: 'Getir Yemek\'ten sipariş ver', url: 'https://getir.com/yemek/', thumb: 'https://picsum.photos/seed/lk-order/160/160' },
    { title: 'Yemeksepeti', url: 'https://www.yemeksepeti.com/', thumb: 'https://picsum.photos/seed/lk-ys/160/160' },
    { section: 'Bizi ziyaret edin' },
    { title: 'Adres & çalışma saatleri', action: 'contact', icon: 'clock' },
    { title: 'Yol tarifi al', url: 'https://www.google.com/maps/search/?api=1&query=Moda+Caddesi+Kadikoy', icon: 'directions' },
    { title: 'Google\'da yorum bırakın', desc: '⭐ 4,8 · 213 yorum', url: 'https://www.google.com/maps/search/?api=1&query=Lavanta+Kahve', icon: 'star' },
    { section: 'Daha fazlası' },
    { title: 'Çekirdek & ekipman mağazası', url: 'https://example.com/magaza', thumb: 'https://picsum.photos/seed/lk-beans/160/160' },
    { title: 'Kahve atölyesine katıl', desc: 'Her cumartesi 11:00 · V60 & latte art', url: 'https://example.com/atolye', icon: 'ticket' }
  ]
};

/* ======================== DEMO 2: SHOP (jewelry) ======================== */
var DEMO_SHOP = {
  name: 'Mira Mücevher',
  username: 'miramucevher',
  category: 'Takı & Mücevher',
  verified: true,
  logo: 'https://picsum.photos/seed/mira-logo/240/240',
  bio: 'El işçiliği gümüş ve altın takılar. ✨\nİstanbul tasarımı, dünyaya kargo.',

  contact: {
    address: 'Serdar-ı Ekrem Sok. No:8, Galata / İstanbul',
    maps: 'https://www.google.com/maps/search/?api=1&query=Galata+Serdari+Ekrem',
    phone: '+902125550456',
    phoneLabel: '+90 212 555 04 56',
    email: 'siparis@miramucevher.com',
    hours: { mon: ['10:00', '19:00'], tue: ['10:00', '19:00'], wed: ['10:00', '19:00'], thu: ['10:00', '19:00'], fri: ['10:00', '19:00'], sat: ['10:00', '19:00'], sun: null }
  },

  social: {
    instagram: 'https://instagram.com/miramucevher',
    tiktok: 'https://www.tiktok.com/@miramucevher',
    youtube: 'https://www.youtube.com/@miramucevher',
    whatsapp: 'https://wa.me/902125550456',
    email: 'siparis@miramucevher.com'
  },

  links: [
    { title: 'Online mağaza', desc: 'Yeni sezon: Ay Işığı koleksiyonu', url: 'https://example.com/shop', icon: 'bag', featured: true },
    { title: 'İsme özel kolye siparişi', url: 'https://wa.me/902125550456?text=Merhaba%2C%20isme%20%C3%B6zel%20kolye%20sipari%C5%9F%20etmek%20istiyorum.', thumb: 'https://picsum.photos/seed/mr-n2/160/160' },
    { title: 'Trendyol mağazamız', url: 'https://www.trendyol.com/', thumb: 'https://picsum.photos/seed/mr-ty/160/160' },
    { title: 'Etsy (yurt dışı siparişler)', url: 'https://www.etsy.com/', thumb: 'https://picsum.photos/seed/mr-etsy/160/160' },
    { section: 'Yardım' },
    { title: 'Beden rehberi', url: 'https://example.com/beden-rehberi', icon: 'ruler' },
    { title: 'Kargo & iade koşulları', url: 'https://example.com/kargo-iade', icon: 'box' },
    { title: 'Galata atölyesi · adres & saatler', action: 'contact', icon: 'location' }
  ]
};

/* ======================= DEMO 3: STUDIO (tattoo & nails) ======================= */
var DEMO_STUDIO = {
  name: 'Ink & Soul Studio',
  username: 'inkandsoul',
  category: 'Dövme & Tırnak Stüdyosu',
  verified: true,
  logo: 'https://picsum.photos/seed/inksoul-logo/240/240',
  bio: 'Dövme · tırnak · piercing. 🖤\nRandevu ile çalışıyoruz. Hijyen sertifikalı.',

  contact: {
    address: 'İstiklal Cad. No:121, Beyoğlu / İstanbul',
    maps: 'https://www.google.com/maps/search/?api=1&query=Istiklal+Caddesi+Beyoglu',
    phone: '+902125550789',
    phoneLabel: '+90 212 555 07 89',
    email: 'randevu@inkandsoul.com',
    hours: { mon: null, tue: ['12:00', '21:00'], wed: ['12:00', '21:00'], thu: ['12:00', '21:00'], fri: ['12:00', '21:00'], sat: ['12:00', '21:00'], sun: ['12:00', '21:00'] }
  },

  social: {
    instagram: 'https://instagram.com/inkandsoul',
    tiktok: 'https://www.tiktok.com/@inkandsoul',
    x: 'https://x.com/inkandsoul',
    whatsapp: 'https://wa.me/902125550789',
    phone: '+902125550789'
  },

  links: [
    { title: 'Online randevu al', desc: 'Dövme · tırnak · piercing', url: 'https://example.com/randevu', icon: 'calendar', featured: true },
    { title: 'Dövme portfolyosu', url: 'https://example.com/portfolyo', thumb: 'https://picsum.photos/seed/ink1/160/160' },
    { title: 'Nail art seçkisi', url: 'https://example.com/nail-art', thumb: 'https://picsum.photos/seed/ink5a/160/160' },
    { title: 'Fiyat listesi', url: 'https://example.com/fiyatlar', icon: 'tag' },
    { section: 'Bilgi' },
    { title: 'Dövme sonrası bakım rehberi', url: 'https://example.com/bakim', icon: 'help' },
    { title: 'Stüdyo · adres & saatler', action: 'contact', icon: 'location' },
    { title: 'Hediye kartı', desc: 'Sevdiklerinize randevu hediye edin', url: 'https://example.com/hediye-karti', icon: 'gift' }
  ]
};

/* ---------------------------------------------------------------- *
 * DEMO PICKER — selects which business to show.
 * Choice is stored in the URL hash (#cafe / #shop / #studio) so it
 * survives a reload on file:// without needing localStorage. The
 * switcher (in app.js) sets the hash and reloads.
 *
 * Remove this whole block for a real single-business deployment and
 * assign window.PROFILE directly.
 * ---------------------------------------------------------------- */
window.PROFILE_DEMOS = { cafe: DEMO_CAFE, shop: DEMO_SHOP, studio: DEMO_STUDIO };
window.PROFILE_DEMO_LABELS = { cafe: 'Kafe', shop: 'Mağaza', studio: 'Stüdyo' };

(function () {
  var key = (window.location.hash || '').replace(/^#/, '');
  if (!window.PROFILE_DEMOS[key]) key = 'cafe';
  window.PROFILE_DEMO_KEY = key;
  window.PROFILE = window.PROFILE_DEMOS[key];
})();
