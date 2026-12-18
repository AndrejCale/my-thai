/* ===========================================================
   MY THAI — Standorte data
=========================================================== */
const LOCATIONS = [
  { name:'Königstein', full:'MY THAI Königstein', address:'Falkensteinerstr. 2', city:'61462 Königstein im Taunus',
    phone:'06174 6396697', phoneTel:'+4961746396697', hours:'Mo–So 11:00–22:00',
    maps:'https://maps.google.com/?q=Falkensteinerstr.+2,+61462+Königstein',
    order:'express.html#koenigstein', // its own order area on the Online-bestellen page (TODO: shop link once we have it)
    img:'https://images.squarespace-cdn.com/content/v1/694ebb8378ca1f0f06950dd6/313a4eca-ecfd-46e8-940c-2d02104888d4/1.png' },
  { name:'Kelkheim', full:'MY THAI Kelkheim', address:'Bahnstraße 37', city:'65779 Kelkheim (Taunus)',
    phone:'06195 725815', phoneTel:'+496195725815', hours:'Mo–So 11:00–22:00',
    maps:'https://maps.google.com/?q=Bahnstraße+37,+65779+Kelkheim',
    img:'https://images.squarespace-cdn.com/content/v1/694ebb8378ca1f0f06950dd6/5d98b5b0-791a-4c91-8b71-8951ba31e58b/2.png' },
  { name:'Hofheim', full:'MY THAI Hofheim', address:'Hauptstraße 42', city:'65719 Hofheim am Taunus',
    phone:'06192 21095', phoneTel:'+496192021095', hours:'Mo–So 11:00–22:00',
    maps:'https://maps.google.com/?q=Hauptstraße+42,+65719+Hofheim',
    img:'https://images.squarespace-cdn.com/content/v1/694ebb8378ca1f0f06950dd6/69fca743-5523-4039-b8f3-048d4b497f0d/k%C3%B6nigstein.png' },
  { name:'Nordwestzentrum', full:'MY THAI Nordwestzentrum', address:'Nordwestzentrum (neben Media Markt)', city:'60439 Frankfurt am Main',
    phone:'069 58604667', phoneTel:'+496958604667', hours:'Mo–Sa 11:00–20:00 · So Ruhetag',
    maps:'https://maps.google.com/?q=Nordwestzentrum,+60439+Frankfurt',
    img:'https://images.squarespace-cdn.com/content/v1/694ebb8378ca1f0f06950dd6/ccbf8033-3558-442d-8c7a-79f7daeff5de/4.png' },
  { name:'Oberursel', full:'MY THAI Oberursel Express', address:'Feldbergstr. 1 (am Bahnhof)', city:'61440 Oberursel (Taunus)',
    phone:'06171 971866', phoneTel:'+496171971866', hours:'Mo–So 11:00–22:00',
    maps:'https://maps.google.com/?q=Feldbergstr.+1,+61440+Oberursel',
    order:'https://mythai-1.online-karte.com/', // the shop linked from the client's new site ("order here")
    img:'assets/photos/oberursel/aussen.jpg', // photos from the old site — replace the files in assets/photos/oberursel/ (same names) when the new shoot arrives
    photos:['aussen','team','sitzplaetze','theke','kasse','getraenke'].map(n => `assets/photos/oberursel/${n}.jpg`) },
  { name:'Bad Soden', full:'MY THAI Bad Soden', address:'Königsteinerstr. 91', city:'65812 Bad Soden am Taunus',
    phone:'06196 9997379', phoneTel:'+4961969997379', hours:'Mo–So 11:00–22:00',
    maps:'https://maps.google.com/?q=Königsteinerstr.+91,+65812+Bad+Soden',
    img:'assets/photos/badsoden/aussen.jpg', // photos from the old site — replace the files in assets/photos/badsoden/ (same names) when the new shoot arrives
    photos:['aussen','eingang','theke','bar','terrasse','terrasse-tische','fensterplatz','tisch-gerichte','serviert','eistee','drinks-bar'].map(n => `assets/photos/badsoden/${n}.jpg`) },
];

// every place gets a photo list for the gallery popup (falls back to its one card photo)
LOCATIONS.forEach(l => { if (!l.photos) l.photos = l.img ? [l.img] : []; });
