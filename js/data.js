// Değer Kaşifleri – 14 günlük Sevgi ve Saygı programı
// İçeriği hazır olan günlerde `ready: true` ve `content` alanı doldurulur.
// Yeni bir gün eklemek için: videoları assets/video/ altına koyun, aşağıdaki gün
// nesnesine `content` ekleyin ve sw.js içindeki DAY_ASSETS listesine dosyaları yazın.

export const WEEKS = [
  {
    id: 1,
    value: "Sevgi",
    title: "Kalpten Kalbe",
    friend: "Lokum",
    badge: { title: "SEVGİ KAŞİFİ", img: "assets/img/rozet-1.png", imgOff: "assets/img/rozet-1-gri.png",
      text: "Sevgini farklı yollarla göstermeyi keşfettin." },
  },
  {
    id: 2,
    value: "Saygı",
    title: "Önce Sor",
    friend: "Kestane",
    badge: { title: "SAYGI KAŞİFİ", img: "assets/img/rozet-2.png", imgOff: "assets/img/rozet-2-gri.png",
      text: "Başkalarının alanına, sözüne ve sınırına özen göstermeyi keşfettin." },
  },
];

export const FINAL_BADGE = {
  title: "DEĞER KAŞİFİ",
  img: "assets/img/rozet-final.png",
  imgOff: "assets/img/rozet-final-gri.png",
  text: "Sevgi ve saygı yolculuğunu tamamladın.",
};

export const DAYS = [
  {
    day: 1, week: 1, title: "Sevgi Nasıl Görünür?", code: "D15.2.1",
    summary: "Fındık ninesini sevdiğini göstermek istiyor ama nasıl yapacağını bilmiyor.",
    ready: true,
    content: {
      prep: {
        goal: "Çocuğunuz sevginin sözsüz yollarla da gösterilebildiğini fark eder.",
        outcome: "D15.2.1 Sevgisini farklı yollarla ifade eder.",
        needs: "Malzeme gerekmez. Yan yana oturabileceğiniz rahat bir köşe yeterli.",
        say: "“Sence Fındık ninesine sevgisini nasıl gösterebilir?”",
        avoid: "Doğru cevabı siz söylemeyin. Çocuğunuzun her fikri değerlidir.",
      },
      storyVideo: "assets/video/sevgi-1.mp4",
      storyPoster: "assets/video/sevgi-1-poster.jpg",
      storyLastFrame: "assets/video/sevgi-1-son.jpg",
      question: "Fındık ninesine ne göstermek istiyor? Sen olsan hiç konuşmadan sevgini nasıl gösterirdin?",
      play: {
        title: "Sevgi Pandomimi",
        minutes: 10,
        steps: [
          "Karşılıklı oturun ve “Şimdi hiç konuşmadan sevgimizi göstereceğiz” deyin.",
          "Önce siz gösterin: sarılmak, gülümsemek, el sallamak, elle kalp yapmak. Çocuğunuz ne gösterdiğinizi tahmin etsin.",
          "Sonra sıra çocuğunuzda. O göstersin, siz tahmin edin. 3-4 tur oynayın.",
          "Son turda elini tutup üç kez sıkın: “Bu bizim gizli işaretimiz: Seni seviyorum!”",
        ],
      },
      closingVideo: "assets/video/sevgi-1.2.mp4",
      closingPoster: "assets/video/sevgi-1.2-poster.jpg",
      sign: {
        title: "Üç Kez El Sıkmak",
        text: "Gün boyunca birbirinizin elini üç kez sıkın. Bu, ailenizin sözsüz “Seni seviyorum” işareti olsun.",
      },
      observe: "Çocuğunuz bugün sevgisini sözsüz bir yolla gösterdi mi?",
    },
  },
  { day: 2, week: 1, title: "Seni Fark Ettim", code: "D15.2.1",
    summary: "Lokum yeni bir papatya takmış, kimse fark etmemiş." },
  { day: 3, week: 1, title: "Kocaman Kulaklar", code: "D15.1.2",
    summary: "Lokum üzülüp bir şey anlatıyor, Fındık ise oynamaya devam ediyor." },
  { day: 4, week: 1, title: "Hoş Geldin Misafir", code: "D15.3.1",
    summary: "Yeni komşu Kestane kapıda utangaç duruyor." },
  { day: 5, week: 1, title: "Barış Köprüsü", code: "D15.1.1",
    summary: "Fındık ile Lokum aynı salıncakta ısrar edip küsüşüyor." },
  { day: 6, week: 1, title: "Sevdiğime Bakarım", code: "D15.2.2",
    summary: "Fındık çiçeğini sulamayı unutmuş, çiçek solmuş." },
  { day: 7, week: 1, title: "Sevgi Zinciri", code: "D15.2.1",
    summary: "Fındık sevdiklerine bir sürpriz hazırlamak istiyor." },
  { day: 8, week: 2, title: "Selamın Sihri", code: "D14.1.1",
    summary: "Fındık fırına selam vermeden giriyor." },
  { day: 9, week: 2, title: "Benim Bedenim", code: "D14.2.1",
    summary: "Kestane çok sıkı sarılıyor, Fındık bundan hoşlanmıyor." },
  { day: 10, week: 2, title: "Bakabilir miyim?", code: "D14.1.3",
    summary: "Fındık arkadaşının boya kalemini sormadan alıyor." },
  { day: 11, week: 2, title: "Konuşma Taşı", code: "D14.1.2",
    summary: "Sofrada herkes aynı anda konuşuyor." },
  { day: 12, week: 2, title: "Kendime İyi Bakarım", code: "D14.2.2",
    summary: "Fındık çamurlu elle yemek yiyor." },
  { day: 13, week: 2, title: "Farklıyız, Birlikteyiz", code: "D14.3.1",
    summary: "Uzaktan gelen yeni arkadaş Kivi farklı bir dil konuşuyor." },
  { day: 14, week: 2, title: "Kaşif Şenliği", code: "D2.1.2",
    summary: "Fındık, Lokum ve Kestane bir şenlik hazırlıyor." },
];

// Bilgi ekranı. Kurum metinlerini onaylı metinlerle değiştirebilirsiniz.
export const INFO = [
  {
    id: "uygulama",
    title: "Değer Kaşifleri Hakkında",
    body: [
      "Değer Kaşifleri, okul öncesi dönemdeki çocuklar ve aileleri için hazırlanmış bir değerler eğitimi uygulamasıdır. Uygulama ebeveynin telefonunda çalışır.",
      "Her gün kısa bir video hikâye ile başlar. Hikâye bir sorunda yarım kalır ve Fındık çocuğa seslenir. Çocuk, ailesiyle evde oynadığı oyunla hikâyeyi kendisi tamamlar. Ardından kısa bir kapanış videosu hikâyeyi bitirir.",
      "Bir günün tamamı yaklaşık 15 dakika sürer. Ekran süresi bunun yalnızca küçük bir bölümüdür; asıl öğrenme evdeki oyunda gerçekleşir.",
    ],
  },
  {
    id: "kullanim",
    title: "Nasıl Kullanılır?",
    list: [
      "Önce ebeveyn ekranını okuyun: bugünün amacı ve ihtiyacınız olanlar orada yazar.",
      "Hikâyeyi çocuğunuzla birlikte izleyin ve Fındık’ın sorusunu ona sorun.",
      "Telefonu bırakıp oyunu oynayın. Adımlar ekranda kalır.",
      "Oyun bitince kapanış videosunu izleyin ve günün kaşif işaretini öğrenin.",
      "Akşam, çocuğunuzda gördüklerinizi tek dokunuşla işaretleyin.",
      "Günler kilitli değildir; istediğiniz günü istediğiniz zaman açabilirsiniz.",
    ],
  },
  {
    id: "maarif",
    title: "Türkiye Yüzyılı Maarif Modeli",
    body: [
      "İçerikler, Türkiye Yüzyılı Maarif Modeli Okul Öncesi Eğitim Programı’ndaki Erdem: Değer-Eylem Çerçevesi esas alınarak hazırlanmıştır. Her gün, programdaki bir sevgi (D15) ya da saygı (D14) eylemine dayanır.",
      "Programda değerlerin edinimi ailede başlar, okulda ve toplumda pekiştirilir. Uygulama bu nedenle aile katılımını merkeze alır ve oyunlarda Maarifin Kalbinde Oyun bülteninden yararlanır.",
    ],
  },
  {
    id: "meb",
    title: "Millî Eğitim Bakanlığı",
    body: [
      "Millî Eğitim Bakanlığı, Türkiye’de okul öncesinden ortaöğretime kadar eğitim ve öğretim hizmetlerini planlayan ve yürüten kurumdur.",
    ],
    link: { text: "meb.gov.tr", href: "https://www.meb.gov.tr" },
  },
  {
    id: "tegm",
    title: "Temel Eğitim Genel Müdürlüğü",
    logo: "assets/img/tegm.png",
    body: [
      "Temel Eğitim Genel Müdürlüğü, Millî Eğitim Bakanlığına bağlı olarak okul öncesi eğitim ve ilkokul kademelerindeki eğitim ve öğretim hizmetlerini yürütür.",
    ],
    link: { text: "tegm.meb.gov.tr", href: "https://tegm.meb.gov.tr" },
  },
];
