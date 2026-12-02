// Değer Kâşifleri – 13 hafta, 91 günlük değer yolculuğu
// Ekranda gösterilen tüm metinler bu dosyadadır. `code` alanı yalnızca iç kayıt içindir, ekranda gösterilmez.
//
// VİDEOLAR kendiliğinden açılır: assets/video/ klasörüne gün numarasıyla koymanız yeterli.
//   1a.mp4 (1. günün açılışı), 1b.mp4 (1. günün kapanışı) … 91a.mp4, 91b.mp4
// ROZETLER kendiliğinden görünür: assets/img/rozet/ klasörüne rozetN.png (renkli) ve rozetNg.png (gri), N = hafta (1–13).
// Değer Kâşifi rozeti: rozetf.png ve rozetfg.png.
// KÂŞİF İŞARETİ SESLERİ kendiliğinden çalar: assets/ses/ klasörüne s1.mp3 … s91.mp3
//   (gün numarasıyla) adlarıyla koymanız yeterli.

export const WEEKS = [
  { id: 1, value: "Sevgi", slug: "sevgi", badge: { title: "Sevgi Kâşifi", text: "Sevgini farklı yollarla göstermeyi keşfettin." } },
  { id: 2, value: "Saygı", slug: "saygi", badge: { title: "Saygı Kâşifi", text: "Başkalarına ve kendine saygı göstermeyi keşfettin." } },
  { id: 3, value: "Sorumluluk", slug: "sorumluluk", badge: { title: "Sorumluluk Kâşifi", text: "Yaptığın işi fark edip sonuna kadar götürmeyi keşfettin." } },
  { id: 4, value: "Yardımseverlik", slug: "yardımseverlik", badge: { title: "Yardımseverlik Kâşifi", text: "Yardım etmeden önce neye ihtiyaç olduğunu görmeyi keşfettin." } },
  { id: 5, value: "Dürüstlük", slug: "dürüstlük", badge: { title: "Dürüstlük Kâşifi", text: "Gördüğünü ve yaptığını olduğu gibi söylemeyi keşfettin." } },
  { id: 6, value: "Sabır", slug: "sabır", badge: { title: "Sabır Kâşifi", text: "Beklemeyi ve yeniden denemeyi keşfettin." } },
  { id: 7, value: "Dostluk", slug: "dostluk", badge: { title: "Dostluk Kâşifi", text: "Birlikte olmanın ve arkadaşına eşlik etmenin güzelliğini keşfettin." } },
  { id: 8, value: "Merhamet", slug: "merhamet", badge: { title: "Merhamet Kâşifi", text: "Başkalarının hâlini fark edip nazikçe yaklaşmayı keşfettin." } },
  { id: 9, value: "Özgürlük", slug: "özgürlük", badge: { title: "Özgürlük Kâşifi", text: "Kendi seçimlerini fark edip söylemeyi keşfettin." } },
  { id: 10, value: "Mahremiyet", slug: "mahremiyet", badge: { title: "Mahremiyet Kâşifi", text: "Kendine ait alanı ve sınırlarını fark etmeyi keşfettin." } },
  { id: 11, value: "Sağlıklı Yaşam", slug: "sağlıklı yaşam", badge: { title: "Sağlıklı Yaşam Kâşifi", text: "Bedenine iyi gelen küçük alışkanlıkları keşfettin." } },
  { id: 12, value: "Çalışkanlık", slug: "çalışkanlık", badge: { title: "Çalışkanlık Kâşifi", text: "Küçük adımların birikerek büyük işlere dönüştüğünü keşfettin." } },
  { id: 13, value: "Duyarlılık", slug: "duyarlılık", badge: { title: "Duyarlılık Kâşifi", text: "Çevrendeki küçük değişimleri fark edip özen göstermeyi keşfettin." } },
];
export const TOTAL_WEEKS = 13;

export const FINAL_BADGE = {
  title: "Değer Kâşifi",
  img: "assets/img/rozet/rozetf.png",
  imgOff: "assets/img/rozet/rozetfg.png",
  text: "13 haftalık değer yolculuğunu tamamladın.",
};

export const weekBadgeImg = (n) => ({ img: `assets/img/rozet/rozet${n}.png`, imgOff: `assets/img/rozet/rozet${n}g.png` });

// Günün videoları gün numarasıyla adlandırılır: 3a.mp4 (açılış), 3b.mp4 (kapanış).
export function signAudio(d) {
  return `assets/ses/s${d.day}.mp3`;
}

// ROZET SESLERİ rozet verilirken çalar: assets/ses/t1.mp3 … t13.mp3 (hafta numarasıyla), Değer Kâşifi rozeti için tf.mp3.
export const badgeAudio = (n) => `assets/ses/t${n}.mp3`;
export const FINAL_BADGE_AUDIO = "assets/ses/tf.mp3";

export function dayVideos(d) {
  return { story: `assets/video/${d.day}a.mp4`, closing: `assets/video/${d.day}b.mp4` };
}

export const DAYS = [
  /* ================= 1. HAFTA · SEVGİ ================= */
  {
    day: 1, week: 1, code: "D15.2.1",
    title: "Sevgi Nasıl Görünür?",
    summary: "Fındık ninesini çok seviyor. Peki, hiç konuşmadan ona sevgisini nasıl gösterebilir?",
    observe: "Sevgisini sözsüz bir yolla gösterdi.",
    story: {
      a: { scene: "Ağaç evin içi. Ceviz Nine kitap okuyor. Fındık sevgisini konuşmadan nasıl gösterebileceğini düşünüyor ve izleyiciden yardım istiyor.",
        vo: ["Anlatıcı", "Fındık ninesini çok seviyor. Peki, hiç konuşmadan ona sevgisini nasıl gösterebilir? Sen olsan ne yapardın? Hadi, Fındık'a göster!"] },
    },
    closing: { scene: "Fındık ninesinin elini üç kez hafifçe sıkıyor. Nine sevgisini anlıyor ve gülümsüyor.",
      vo: ["Anlatıcı", "Fındık, ninesinin elini üç kez hafifçe sıktı. Ninesi hemen anladı. Fındık ona hiç konuşmadan “Seni seviyorum.” demişti!"] },
    prep: {
      goal: "Çocuğumuz sevginin sözsüz yollarla da gösterilebildiğini fark eder.",
      needs: "Malzeme gerekmez. Yan yana oturabileceğimiz rahat bir köşe seçelim.",
      say: "“Sence Fındık ninesine sevgisini nasıl gösterebilir?”",
      avoid: "Doğru cevabı çocuğumuzun yerine söylemek. Fikirlerini düzeltmek ya da karşılaştırmak.",
    },
    questions: [
      { q: "Fındık ninesine ne göstermek istiyor?", note: "Hatırlamazsa hikâyeyi birlikte yeniden izleyebiliriz." },
      { q: "Sen olsan hiç konuşmadan sevgini nasıl gösterirdin?", note: "Doğru cevap aramayalım. Her fikri dinleyelim." },
    ],
    play: {
      title: "Sessiz Sevgi Mesajları", minutes: 10,
      steps: [
        "Karşılıklı oturalım ve “Şimdi hiç konuşmadan sevgimizi göstereceğiz.” diyelim.",
        "Önce biz gösterelim: Sarılalım, gülümseyelim, el sallayalım, ellerimizle kalp yapalım. Çocuğumuz ne gösterdiğimizi tahmin eder.",
        "Sonra sıra çocuğumuzda. O gösterir, biz tahmin edelim. Üç dört tur oynayalım.",
        "Son turda elini tutup üç kez sıkalım ve “Bu bizim gizli işaretimiz: Seni seviyorum!” diyelim.",
      ],
    },
    sign: { title: "Üç Kez El Sıkmak", text: "Gün boyunca birbirinizin elini üç kez sıkın. Bu, ailenizin sözsüz “Seni seviyorum” işareti olsun." },
  },
  {
    day: 2, week: 1, code: "D15.2.1",
    title: "Seni Fark Ettim",
    summary: "Lokum'un kulağında küçük bir sürpriz var ama Fındık bunu henüz fark etmedi.",
    observe: "Bir yakınında değişen ya da güzel olan bir şeyi fark edip söyledi.",
    story: {
      a: { scene: "Orman açıklığı. Lokum kulağındaki papatyayı fark ettirmek istiyor. Fındık kitaba dalmış; sonra izleyiciye merakla bakıyor.",
        vo: ["Anlatıcı", "Bak, Lokum kulağına bir şey takmış. Ama Fındık kitaba öyle dalmış ki hiç fark etmemiş. Dikkatlice bak bakalım, Lokum kulağına ne takmış?"] },
    },
    closing: { scene: "Fındık papatyayı fark ediyor. Lokum arkadaşının dikkatine seviniyor.",
      vo: ["Anlatıcı", "İşte, Fındık da papatyayı fark etti! Lokum'un yüzündeki gülümsemeye bak. Arkadaşının papatyayı fark etmesine ne kadar sevindi!"] },
    prep: {
      goal: "Çocuğumuz sevdiklerine dikkatle bakmanın ve fark ettiğini söylemenin bir sevgi yolu olduğunu keşfeder.",
      needs: "Saç tokası, çorap, şapka gibi üzerimizde kolayca değiştirebileceğimiz birkaç küçük eşya hazırlayalım.",
      say: "“Bugün senin hangi güzel hâlini fark ettim, biliyor musun?”",
      avoid: "Bulamadığında ipucunu hemen vermek. Oyunu yarışa çevirmek.",
    },
    questions: [
      { q: "Lokum neden üzülmüş olabilir?", note: "“Kimse fark etmedi.” cevabına kendisi ulaşabilir." },
      { q: "Biri senin yeni bir şeyini fark edince ne hissedersin?", note: "Duygusunu adlandırmasına yardım edebiliriz: sevinç, mutluluk, gurur." },
    ],
    play: {
      title: "Bende Ne Değişti?", minutes: 10,
      steps: [
        "Karşılıklı duralım ve on saniye boyunca birbirimize dikkatle bakalım.",
        "Çocuğumuz gözlerini kapatır. Biz üzerimizde küçük bir şeyi değiştirelim: tokayı çıkaralım, kolumuzu sıvayalım ya da bir çorabı ters giyelim.",
        "Gözlerini açınca neyin değiştiğini bulur. Sonra sıra ona geçer; o değiştirir, biz bulmaya çalışalım.",
        "Oyunu bitirirken ona sarılıp “Bugün senin … fark ettim.” diyerek güzel bir özelliğini söyleyelim.",
      ],
    },
    sign: { title: "Fark Ettim Cümlesi", text: "Akşama kadar her aile üyesi bir başkasına “Bugün senin … fark ettim.” desin." },
  },
  {
    day: 3, week: 1, code: "D15.1.2",
    title: "Kocaman Kulaklar",
    summary: "Lokum'un oyuncak arabası kırılmış. Bunu Fındık'a göstermek istiyor ama Fındık blok kulesine dalmış, onu dinlemiyor.",
    observe: "Biri konuşurken elindekini bırakıp onu dinledi.",
    story: {
      a: { scene: "Ağaç evin içi. Lokum kırık oyuncak arabasını gösterirken Fındık blok kulesine dalmış. Fındık sonunda kameraya düşünceli bakıyor.",
        vo: ["Anlatıcı", "Lokum'un oyuncak arabası kırılmış. Arkadaşına göstermek istiyor ama Fındık oyununa dalmış. Sence şimdi Fındık ne yapmalı? Hadi, ona göster!"] },
    },
    closing: { scene: "Fındık bloklarla ilgilenmeyi bırakıp Lokum'a dikkatini veriyor. Lokum anlaşılmaktan mutlu oluyor.",
      vo: ["Anlatıcı", "Fındık artık bloklarına değil, Lokum'a bakıyor. Onu dikkatle dinliyor. Lokum da arkadaşının kendisini dinlemesine çok sevindi."] },
    prep: {
      goal: "Çocuğumuz birini dikkatle dinlemenin de sevgi göstermenin bir yolu olduğunu fark eder.",
      needs: "Malzeme gerekmez. Telefonumuzu ve oyuncakları bir kenara bırakalım.",
      say: "“Biri seni dinlediğinde nasıl anlarsın?”",
      avoid: "Çocuğumuz anlatırken telefona bakmak. Sözünü bitirmesini beklemeden cevap vermek.",
    },
    questions: [
      { q: "Lokum neden üzüldü?", note: "Fındık'ın onu dinlemediğini kendisi fark etmeye çalışır." },
      { q: "Biri seni dinlemeyince ne hissedersin?", note: "Anlattıklarını kendi cümlelerimizle tekrar ederek onu dinlediğimizi gösterelim." },
    ],
    play: {
      title: "Kocaman Kulaklar", minutes: 10,
      steps: [
        "Ellerimizi kulaklarımızın arkasına koyup “kocaman kulaklar” yapalım. Çocuğumuz da bize katılır.",
        "Ona bugün başımızdan geçen küçük bir şeyi anlatalım. O da kocaman kulaklarıyla, gözlerimize bakarak dinler.",
        "Anlattığımızdan hatırladığı bir şeyi söyler. Sonra sıra ona geçer; o anlatır, biz dinleyelim.",
        "Birlikte kuralı koyalım: “Biri konuşurken elimizdekini bırakır ve ona bakarız.”",
      ],
    },
    sign: { title: "Seni Dinliyorum", text: "Biri konuşurken elinizi kulağınıza götürün. Bu, “Seni dinliyorum” demek olsun." },
  },
  {
    day: 4, week: 1, code: "D15.3.1",
    title: "Hoş Geldin Misafir",
    summary: "Bilgi Dede misafirliğe gelmiş. Fındık onu nasıl karşılayacağını bilemiyor.",
    observe: "Eve gelen birini güler yüzle karşıladı ya da ona bir şey ikram etti.",
    story: {
      a: { scene: "Ağaç ev. Bilgi Dede elinde bastonu ve çörek sepetiyle kapıda duruyor. Fındık onu nasıl karşılaması gerektiğini düşünüyor.",
        vo: ["Anlatıcı", "Aa, Bilgi Dede misafirliğe gelmiş! Peki, evimize bir misafir geldiğinde onu nasıl karşılarız? Hadi, Fındık'a göster!"] },
    },
    closing: { scene: "Fındık, Bilgi Dede'yi güler yüzle karşılıyor ve masadaki fındıkları eliyle göstererek ikram ediyor.",
      vo: ["Anlatıcı", "Fındık, Bilgi Dede'yi güler yüzle karşıladı. Ona fındık da ikram etti. Bak, Bilgi Dede ne kadar mutlu oldu!"] },
    prep: {
      goal: "Çocuğumuz evine gelen birini sevgiyle karşılamanın yollarını dener.",
      needs: "Bir tepsi ya da tabak, ikramlık birkaç meyve ve misafir olacak bir oyuncak hazırlayalım.",
      say: "“Bize misafir geldiğinde onu nasıl mutlu edebiliriz?”",
      avoid: "Ne söyleyeceğini ezberletmek. Utandığında onu zorlamak.",
    },
    questions: [
      { q: "Bilgi Dede gelince Fındık neden durakladı?", note: "Ne yapacağını bilmediğini kendisi söyleyebilir." },
      { q: "Bize misafir gelince biz neler yaparız?", note: "Kendi ailemizden örnekleri hatırlatabiliriz." },
    ],
    play: {
      title: "Misafirimiz Var", minutes: 10,
      steps: [
        "Bir oyuncak seçelim; o bugünün misafiri olsun. Biz misafiri tutup kapıyı çalalım.",
        "Çocuğumuz kapıyı açar, “Hoş geldin!” der ve misafiri içeri buyur eder.",
        "Misafire oturacak bir yer gösterir, tabağa koyduğu ikramı sunar ve “Nasılsın?” diye sorar.",
        "Misafir giderken onu kapıya kadar uğurlayıp “Yine bekleriz!” der. Sonra rolleri değiştirelim.",
      ],
    },
    sign: { title: "Hoş Geldin Gülümsemesi", text: "Bugün eve gelen herkesi kapıda gülümseyerek “Hoş geldin!” diye karşılayın." },
  },
  {
    day: 5, week: 1, code: "D15.1.1",
    title: "Barış Köprüsü",
    summary: "Fındık da Lokum da aynı topla oynamak istiyor ama bir türlü anlaşamıyorlar. İkisi de bu topla nasıl oynayabilir?",
    observe: "Bir oyuncağı paylaştı ya da sırasını bekledi.",
    story: {
      a: { scene: "Orman açıklığı. İki arkadaş aynı topu istiyor ve anlaşamıyor. Lokum topu bırakıyor, Fındık izleyiciden yardım istiyor.",
        vo: ["Anlatıcı", "Fındık da Lokum da aynı topla oynamak istiyor. Ama bir türlü anlaşamıyorlar. İkisi de bu topla nasıl oynayabilir? Hadi, onlara yardım et!"] },
    },
    closing: { scene: "Fındık ve Lokum topu sırayla birbirlerine veriyor, barışıyor ve gülümsüyor.",
      vo: ["Anlatıcı", "Fındık topu Lokum'a verdi. Lokum da biraz oynadıktan sonra topu arkadaşına geri verdi. Bak, sırayla oynayınca ikisi de mutlu oldu!"] },
    prep: {
      goal: "Çocuğumuz paylaşmayı ve sırayla oynamayı dener.",
      needs: "Bir top ya da çocuğumuzun sevdiği bir oyuncak hazırlayalım.",
      say: "“Sence ikisi de bu topla nasıl oynayabilir?”",
      avoid: "Kimin haklı olduğunu söylemek. Paylaşmayı “Ver ona!” diye emirle istemek.",
    },
    questions: [
      { q: "Fındık ile Lokum neden anlaşamadı?", note: "Olanı kendi sözleriyle anlatmasına izin verelim." },
      { q: "Sence ikisi de bu topla nasıl oynayabilir?", note: "Önerdiği çözümü oyunda birlikte deneyelim." },
    ],
    play: {
      title: "Sırayla Oynayalım", minutes: 10,
      steps: [
        "Topu aramıza koyalım. Birimiz Fındık, birimiz Lokum olsun ve ikimiz de topa aynı anda uzanalım.",
        "Duralım ve soralım: “İkimiz de bu topla nasıl oynayabiliriz?” Çocuğumuzun önerisini dinleyelim.",
        "Sırayla oynayalım. Topu alan ona kadar sayarak oynar, sonra “Sıra sende!” diyerek topu iki eliyle arkadaşına verir.",
        "Birkaç tur oynadıktan sonra serçe parmaklarımızı birleştirip “Barıştık!” diyelim.",
      ],
    },
    sign: { title: "Barış Parmakları", text: "Bugün küçük bir kırgınlık olursa serçe parmaklarımızı birleştirip “Barıştık!” diyelim." },
  },
  {
    day: 6, week: 1, code: "D15.2.2",
    title: "Sevdiğime Bakarım",
    summary: "Fındık çiçeğini sulamayı unutmuş. Çiçek susuz kalmış, yaprakları solmuş. Fındık şimdi ne yapmalı?",
    observe: "Sevdiği bir şeye kendiliğinden özen gösterdi.",
    story: {
      a: { scene: "Ağaç evin içi. Fındık penceredeki susuz kalmış, solmuş çiçeğini fark ediyor ve ne yapması gerektiğini düşünüyor.",
        vo: ["Anlatıcı", "Fındık çiçeğini sulamayı unutmuş. Zavallı çiçek susuz kalmış, yaprakları da solmuş. Sence Fındık şimdi ne yapmalı? Hadi, ona yardım et!"] },
    },
    closing: { scene: "Fındık çiçeğin toprağını suluyor, suyu durduruyor ve kameraya gülümsüyor. Çiçek hemen iyileşmiyor.",
      vo: ["Anlatıcı", "Fındık çiçeğini güzelce suladı. Şimdi biraz zamana ihtiyacı var. Fındık bundan sonra çiçeğini sulamayı unutmayacak."] },
    prep: {
      goal: "Çocuğumuz sevdiği bir şeye bakım göstermenin de sevgi olduğunu fark eder.",
      needs: "Evdeki bir bitkiyi, evcil hayvanımızı ya da çocuğumuzun sevdiği bir oyuncağı seçelim. Bitki seçtiysek küçük bir su kabı hazırlayalım.",
      say: "“Sevdiğimiz bir şeye bakmazsak ne olur?”",
      avoid: "Bakım işini onun yerine yapmak. Unuttuğu için onu suçlamak.",
    },
    questions: [
      { q: "Çiçeğe ne oldu?", note: "Çiçeğin neden solduğunu onunla birlikte düşünelim." },
      { q: "Sen evde neye bakıyorsun? Ona nasıl bakıyorsun?", note: "Oyuncaklarını toplamak da bir bakımdır; küçük örnekleri de değerli bulalım." },
    ],
    play: {
      title: "Küçük Bakıcılar", minutes: 10,
      steps: [
        "Evde birlikte bakabileceğimiz bir şey seçelim: bir bitki, evcil hayvanımız ya da sevdiği bir oyuncak.",
        "Neye ihtiyacı olduğunu konuşalım: Bitkinin suya, hayvanın mamaya, oyuncağın temizlenmeye ihtiyacı var.",
        "Bakımı çocuğumuz yapar: sular, mamasını verir ya da oyuncağını silip yerine koyar.",
        "Bakım bitince “Seni sevdiğim için sana baktım.” demesini isteyelim.",
      ],
    },
    sign: { title: "Günaydın Bakımı", text: "Her sabah seçtiğiniz bitkiye ya da oyuncağa birlikte “Günaydın!” deyip ona bakın." },
  },
  {
    day: 7, week: 1, code: "D15.2.1",
    title: "Sevgi Zinciri",
    summary: "Lokum bir süre büyükannesinin yanında kalacak. Fındık, Lokum gitmeden önce ona bir hediye yapmak istiyor.",
    observe: "Sevdiklerinin adını sayıp onlara sevgisini söyledi.",
    story: {
      a: { scene: "Orman açıklığı. Lokum elinde bavuluyla büyükannesini ziyarete gidecek. Fındık ona veda hediyesi düşünüyor; izleyiciyi kâğıt bulmaya ve yardım etmeye davet ediyor.",
        vo: ["Anlatıcı", "Lokum bir süreliğine büyükannesinin yanına gidiyor. Fındık da ona bir veda hediyesi hazırlamak istiyor. Hadi, sen de evde bir kâğıt bul. Fındık'a birlikte yardım edelim!"] },
    },
    closing: { scene: "Fındık hazırladığı dört halkalı renkli kâğıt zinciri Lokum'a veriyor. İki arkadaş vedalaşıyor.",
      vo: ["Anlatıcı", "Fındık, Lokum'a rengârenk bir kâğıt zincir yapmış. Lokum hediyesini çok beğendi! Güle güle, Lokum! Seni özleyeceğiz!"] },
    prep: {
      goal: "Çocuğumuz sevdiklerini düşünür ve sevgisini bir hediyeyle paylaşır.",
      needs: "Renkli kâğıttan kesilmiş şeritler, yapıştırıcı ya da bant ve kalem hazırlayalım.",
      say: "“Sevgi zincirimize kimleri koymak istersin?”",
      avoid: "Zinciri onun yerine yapmak. Halkaların düzgün olmasını beklemek.",
    },
    questions: [
      { q: "Lokum nereye gidiyor? Fındık neden ona hediye vermek istiyor?", note: "Ayrılığın geçici olduğunu birlikte vurgulayalım." },
      { q: "Sen birinden ayrılırken ona sevgini nasıl gösterirsin?", note: "Sarılmak, el sallamak, bir resim vermek gibi örnekleri dinleyelim." },
    ],
    play: {
      title: "Sevgi Zinciri", minutes: 12,
      steps: [
        "Çocuğumuz sevdiği birinin adını söyler. Biz adı şeride yazalım, o da yanına küçük bir kalp ya da resim çizer.",
        "Şeridi halka yapıp yapıştıralım. Her yeni şeridi bir öncekinin içinden geçirerek zinciri büyütelim.",
        "Her halkada o kişiyi neden sevdiğini soralım: “Ninemi seviyorum çünkü bana masal okuyor.”",
        "Zinciri birlikte evin bir köşesine asalım ya da sevdiğimiz birine hediye edelim.",
      ],
    },
    sign: { title: "Görüşürüz Sarılması", text: "Bugün evden ayrılan herkese kapıda sarılıp “Seni seviyorum, görüşürüz!” deyin." },
  },

  /* ================= 2. HAFTA · SAYGI ================= */
  {
    day: 8, week: 2, code: "D14.1.1",
    title: "Selamın Sihri",
    summary: "Ormana yeni bir komşu geliyor: Kirpi Kestane. Fındık ona selam vermeden geçiyor.",
    observe: "Biriyle karşılaşınca kendiliğinden selam verdi.",
    story: { a: { scene: "Ormana yeni bir komşu gelmiştir: Kestane. Fındık acelesinden ona selam vermeden yanından geçer, sonra durup geri bakar.", vo: ["Anlatıcı", "Ormana yeni bir komşu geldi: Kirpi Kestane! Ama Fındık acele ediyor, ona selam vermeden geçip gitti. Yeni biriyle karşılaşınca ne deriz?"] } },
    closing: { scene: "Fındık geri döner, gülümseyerek el sallar. Kestane de gülümser ve ona el sallar.", vo: ["Anlatıcı", "Fındık geri döndü ve gülümseyerek el salladı: “Merhaba, hoş geldin!” Kestane de ona el salladı. Selam vermek ne güzel!"] },
    prep: {
      goal: "Çocuğumuz selam vermenin karşısındakine saygı göstermek olduğunu fark eder.",
      needs: "Malzeme gerekmez. Evdeki birkaç oyuncak yeterli.",
      say: "“Biri sana selam verince ne hissedersin?”",
      avoid: "Utangaç olduğunda “Hadi, selam ver!” diye zorlamak. Selam vermediğinde onu başkalarının önünde uyarmak.",
    },
    questions: [
      { q: "Kestane neden üzüldü?", note: "Fındık'ın ona selam vermeden geçtiğini kendisi fark eder." },
      { q: "Yeni biriyle karşılaşınca ne deriz? Nasıl selam veririz?", note: "Söz, el sallama ya da gülümseme; her yol değerlidir." },
    ],
    play: {
      title: "Sihirli Selam", minutes: 10,
      steps: [
        "Evdeki oyuncakları farklı odalara yerleştirelim. Hepsi evin komşuları olsun.",
        "Çocuğumuzla birlikte odaları dolaşalım. Her komşuya başka bir selam verelim: “Günaydın!”, “Merhaba!”, el sallama, tokalaşma.",
        "Bir odaya girerken kapıda durup önce selam vermeyi birlikte deneyelim.",
        "Son olarak evdeki herkese gidelim; çocuğumuz kendi seçtiği selamı verir.",
      ],
    },
    sign: { title: "Önce Selam", text: "Bugün bir yere girerken ya da biriyle karşılaşırken çocuğumuzla birlikte önce biz selam verelim." },
  },
  {
    day: 9, week: 2, code: "D14.2.1",
    title: "Benim Bedenim",
    summary: "Kestane, Fındık'a sormadan çok sıkı sarılıyor; Fındık bundan hoşlanmıyor.",
    observe: "Birine dokunmadan önce izin istedi ya da kendisi için “Dur.” diyebildi.",
    story: { a: { scene: "Kestane yeni arkadaşını çok sevmiştir ve ona sormadan sımsıkı sarılır. Fındık bundan rahatsız olur.", vo: ["Anlatıcı", "Kestane yeni arkadaşını çok sevdi ve ona sormadan sımsıkı sarıldı. Ama Fındık bundan hoşlanmadı. Sence Fındık ne demeli?"] } },
    closing: { scene: "Fındık elini kaldırıp “Dur” işareti yapar. Kestane durur, sonra sorar gibi bakar. Fındık gülümser ve çak yaparlar.", vo: ["Anlatıcı", "Fındık elini kaldırdı: “Dur, lütfen.” Kestane durdu ve sordu: “Sarılabilir miyim?” Fındık bugün çak yapmayı seçti!"] },
    prep: {
      goal: "Çocuğumuz bedeninin kendisine ait olduğunu ve başkalarına dokunmadan önce izin istemek gerektiğini öğrenir.",
      needs: "Malzeme gerekmez. Yan yana oturabileceğimiz rahat bir köşe seçelim.",
      say: "“Biri sana sormadan sıkıca sarılırsa ne diyebilirsin?”",
      avoid: "“Hadi, teyzeni öp!” gibi istemediği temasa zorlamak. “Hayır.” dediğinde alınmak.",
    },
    questions: [
      { q: "Fındık neden rahatsız oldu?", note: "Birini sevmenin, ona sıkı sarılmaya izin vermek anlamına gelmediğini konuşalım." },
      { q: "Biri sana sormadan dokunursa ne diyebilirsin?", note: "“Dur.” ve “Hayır.” demenin her zaman doğru olduğunu söyleyelim." },
    ],
    play: {
      title: "Sarılabilir miyim?", minutes: 10,
      steps: [
        "Çocuğumuza dokunmadan önce soralım: “Sarılabilir miyim?” O seçer: sarılma, çak, el sallama ya da “Hayır.”",
        "Ne seçerse güler yüzle kabul edelim. “Hayır.” derse “Tamam, sana el sallıyorum.” diyelim.",
        "Rolleri değiştirelim. O bize sorar; biz bazen “Evet.”, bazen “Şimdi değil.” diyelim.",
        "Birlikte elimizi kaldırıp yüksek sesle “Dur!” demeyi deneyelim. Bu, bedenimizi koruyan sözümüz olsun.",
      ],
    },
    sign: { title: "Önce Soralım", text: "Bugün çocuğumuza sarılmadan önce “Sarılabilir miyim?” diye soralım. Cevabı ne olursa olsun saygı gösterelim." },
  },
  {
    day: 10, week: 2, code: "D14.1.3",
    title: "Bakabilir miyim?",
    summary: "Fındık, Kestane'nin boya kalemlerini sormadan alıyor.",
    observe: "Başkasının eşyasını almadan önce izin istedi.",
    story: { a: { scene: "Kestane resim yaparken Fındık onun boya kalemlerini sormadan almıştır. Kestane üzülür.", vo: ["Anlatıcı", "Kestane güzel bir resim yapıyordu. Fındık onun boya kalemlerini sormadan aldı. Kestane üzüldü. Bir şeyi almadan önce ne deriz?"] } },
    closing: { scene: "Fındık kalemleri kutuya geri koyar ve elini uzatarak izin ister. Kestane gülümser ve başını sallar.", vo: ["Anlatıcı", "Fındık kalemleri geri koydu ve sordu: “Bakabilir miyim?” Kestane gülümseyip başını salladı. Sormak ne güzel!"] },
    prep: {
      goal: "Çocuğumuz başkasının eşyasını kullanmadan önce izin istemeyi dener.",
      needs: "Bir kutu ya da çanta ve içine koyacağımız birkaç kişisel eşya (gözlük, kitap, eşarp) hazırlayalım.",
      say: "“Biri senin oyuncağını sormadan alınca ne hissedersin?”",
      avoid: "Çocuğumuzun eşyalarını ona sormadan başkasına vermek. “Ver, paylaş!” diye zorlamak.",
    },
    questions: [
      { q: "Kestane neden üzüldü?", note: "Kalemlerin Kestane'nin olduğunu hatırlatalım." },
      { q: "Bir şeyi almadan önce ne deriz?", note: "Cevabı bulduğunda oyunda hemen kullanalım." },
    ],
    play: {
      title: "İzin Kutusu", minutes: 10,
      steps: [
        "Kişisel eşyalarımızı bir kutuya koyalım. Kutunun anahtarı sihirli bir soru: “Bakabilir miyim?”",
        "Çocuğumuz her eşyaya bakmadan önce sorar. Biz bazen “Evet.”, bazen “Şimdi olmaz, birazdan.” diyelim.",
        "Sonra sıra onda. O kendi oyuncaklarını kutuya koyarken biz soru soralım; kararı o versin.",
        "Biri “Hayır.” dediğinde neler hissettiğimizi ve beklemenin de saygı olduğunu konuşalım.",
      ],
    },
    sign: { title: "Sihirli Soru", text: "Bugün birbirimizin eşyasını almadan önce “Bakabilir miyim?” diye soralım." },
  },
  {
    day: 11, week: 2, code: "D14.1.2",
    title: "Konuşma Taşı",
    summary: "Akşam sofrasında herkes aynı anda konuşuyor, kimse kimseyi duymuyor.",
    observe: "Konuşmak için sırasını bekledi, sözü kesmeden dinledi.",
    story: { a: { scene: "Akşam sofrasında herkesin anlatacak bir şeyi vardır ve hepsi aynı anda heyecanla anlatmaya çalışır. Kimse kimseyi duymaz.", vo: ["Anlatıcı", "Akşam sofrasında herkesin anlatacak bir şeyi var. Hem de hepsi aynı anda! Kimse kimseyi duymuyor. Sırayla konuşmanın bir yolu var mı?"] } },
    closing: { scene: "Fındık konuşma taşını tutar ve anlatır. Diğerleri sakince dinler. Sonra taşı masanın ortasına geri koyar.", vo: ["Anlatıcı", "Konuşma taşı kimdeyse o konuşuyor, diğerleri dinliyor. Şimdi herkesin sözü duyuluyor!"] },
    prep: {
      goal: "Çocuğumuz sırasını bekleyerek konuşmanın, başkalarının sözüne saygı göstermek olduğunu fark eder.",
      needs: "Avuç içine sığan bir taş ya da küçük bir oyuncak hazırlayalım.",
      say: "“Herkes aynı anda konuşunca ne oluyor?”",
      avoid: "Onun sözünü kesmek. Sırasını beklediğinde bunu fark etmemek.",
    },
    questions: [
      { q: "Sofrada neden kimse kimseyi duymuyor?", note: "Herkesin aynı anda konuştuğunu kendisi söyler." },
      { q: "Sırayla konuşmak için ne yapabiliriz?", note: "Bulduğu fikri oyunda deneyelim." },
    ],
    play: {
      title: "Konuşma Taşı", minutes: 10,
      steps: [
        "Seçtiğimiz taşı ortaya koyalım. Kural tek: Taş kimdeyse o konuşur, diğerleri dinler.",
        "Taşı ilk biz alalım ve “Bugün en çok neyi sevdim, biliyor musun?” diye anlatmaya başlayalım.",
        "Bitirince taşı çocuğumuza verelim. O konuşurken biz sözünü kesmeden dinleyelim.",
        "Birkaç tur oynayalım. Taşı beklerken susmanın zor olduğunu ama herkesin sırasının geldiğini konuşalım.",
      ],
    },
    sign: { title: "Sıra Sende", text: "Akşam sofrasında konuşma taşını kullanalım. Taş kimdeyse o konuşur." },
  },
  {
    day: 12, week: 2, code: "D14.2.2",
    title: "Kendime İyi Bakarım",
    summary: "Fındık oyundan sonra çamurlu elleriyle kurabiye yemek istiyor.",
    observe: "Hatırlatma olmadan ellerini yıkadı ya da kendi bakımını üstlendi.",
    story: { a: { scene: "Fındık ile Kestane bahçede oynamış, elleri çamur olmuştur. Masada kurabiyeler vardır. Fındık tam uzanacakken çamurlu ellerini fark eder.", vo: ["Anlatıcı", "Fındık ile Kestane bahçede oynarken elleri çamur oldu. Tam kurabiyeye uzanacaktı ki… Yemekten önce ne yapmalıyız?"] } },
    closing: { scene: "Fındık ile Kestane ellerini sabunla yıkamıştır. Tertemiz ellerini gösterir, birer kurabiye alırlar.", vo: ["Anlatıcı", "Fındık ile Kestane ellerini sabunla güzelce yıkadı. Tertemiz ellerle kurabiye yemek ne güzel! Kendimize iyi bakıyoruz."] },
    prep: {
      goal: "Çocuğumuz kendi bedenine iyi bakmanın, kendine saygı göstermek olduğunu fark eder.",
      needs: "Sabun ve havlu hazırlayalım.",
      say: "“Kendine iyi bakmak için her gün neler yapıyorsun?”",
      avoid: "El yıkamayı onun yerine yapmak. Kirlendiği için onu azarlamak.",
    },
    questions: [
      { q: "Fındık kurabiyeyi almadan önce ne fark etti?", note: "Çamurlu ellerini kendisi söyler." },
      { q: "Sen kendine iyi bakmak için neler yaparsın?", note: "Diş fırçalamak, uyumak, su içmek gibi örnekleri dinleyelim." },
    ],
    play: {
      title: "Köpük Şarkısı", minutes: 10,
      steps: [
        "Lavaboya birlikte gidelim. Ellerimizi ıslatıp bol köpük yapalım.",
        "Avuç içini, parmak aralarını ve tırnak uçlarını ovarken birlikte yirmiye kadar sayalım ya da kısa bir şarkı söyleyelim.",
        "Durulayıp kuruladıktan sonra ellerimizi koklayalım, temizliği birlikte kutlayalım.",
        "Kendine iyi bakmak için yaptığı başka bir şeyi gösterir: diş fırçalamak, saçını taramak ya da su içmek.",
      ],
    },
    sign: { title: "Köpük Şarkısı", text: "Bugün her el yıkamada birlikte yirmiye kadar sayalım ya da kısa bir şarkı söyleyelim." },
  },
  {
    day: 13, week: 2, code: "D14.3.1",
    title: "Farklıyız, Birlikteyiz",
    summary: "Fındık ile Kestane kovalamaca oynuyor; Bilgi Dede de katılmak istiyor ama onlar kadar hızlı değil.",
    observe: "Kendisinden farklı biriyle oynadı ya da farklılıklara saygıyla yaklaştı.",
    story: { a: { scene: "Fındık ile Kestane kovalamaca oynamak için hoplayıp zıplar. Bilgi Dede de katılmak ister ama onlar kadar hızlı değildir ve geride kalır.", vo: ["Anlatıcı", "Fındık ile Kestane çok hızlı koşuyor. Bilgi Dede de oynamak istiyor ama onlar kadar hızlı değil. Herkesin oynayabileceği bir oyun var mı?"] } },
    closing: { scene: "Üçü heykel oyunu oynar. Fındık ile Kestane kıpırdayıp güler; Bilgi Dede ise hiç kıpırdamadan durur ve oyunu kazanır.", vo: ["Anlatıcı", "Heykel oyununda en iyi Bilgi Dede durdu! Kimimiz hızlı, kimimiz yavaş. Farklıyız ama birlikte oynamak çok güzel!"] },
    prep: {
      goal: "Çocuğumuz herkesin farklı olabileceğini ve farklılıklara saygı duymanın birlikte olmayı kolaylaştırdığını fark eder.",
      needs: "Malzeme gerekmez. Hareket edebileceğimiz boş bir alan seçelim.",
      say: "“Bilgi Dede hızlı koşamıyor. Onunla birlikte nasıl oynayabiliriz?”",
      avoid: "Farklılıkları gülünç bulmak. “O yapamaz.” gibi dışlayan sözler kullanmak.",
    },
    questions: [
      { q: "Bilgi Dede neden arkada kaldı?", note: "Herkesin hızının, boyunun, becerisinin farklı olabileceğini konuşalım." },
      { q: "Herkesin birlikte oynayabileceği hangi oyunları biliyorsun?", note: "Önerdiği oyunu birlikte deneyelim." },
    ],
    play: {
      title: "Benzerim, Farklıyım", minutes: 10,
      steps: [
        "Ellerimizi yan yana koyalım. Birlikte bir benzerlik ve bir farklılık bulalım: Parmak sayısı aynı, büyüklüğü farklı.",
        "Saç rengi, en sevdiği yemek ve en sevdiği renk için de aynısını yapalım. Her farklılıkta “Ne güzel!” diyelim.",
        "Herkesin oynayabileceği bir oyun oynayalım: Müzik ya da şarkı durunca heykel gibi kıpırdamadan duralım.",
        "Oyunun sonunda “Farklıyız ama birlikte oynayabiliriz.” diyerek birbirimize sarılalım ya da çak yapalım.",
      ],
    },
    sign: { title: "Benzerim, Farklıyım", text: "Bugün aile üyelerimiz arasında bir benzerlik ve bir farklılık bulup söyleyelim." },
  },
  {
    day: 14, week: 2, code: "D2.1.2",
    title: "Kâşif Şenliği",
    summary: "Fındık ve arkadaşları büyük bir şenlik hazırlıyor. Şenliğe sürpriz bir konuk geliyor.",
    observe: "Sevdiklerine teşekkür etti ya da sevgisini sözle söyledi.",
    story: { a: { scene: "Ormanda şenlik vardır. Herkes hazırdır. Fındık herkese teşekkür etmek ve sevgisini söylemek ister.", vo: ["Anlatıcı", "Ormanda şenlik var! Herkes burada. Fındık hepsine “Teşekkür ederim.” demek istiyor. Sen kime teşekkür etmek istersin?"] } },
    closing: { scene: "Lokum, 7. günde aldığı sevgi zinciriyle şenliğe gelmiştir. Herkes sevinir. Fındık ile Lokum el ele tutuşur.", vo: ["Anlatıcı", "Bak, Lokum geri döndü! Sevgi zinciri de yanında. Hepimiz yeniden birlikteyiz. Sevgiyle, saygıyla!"] },
    prep: {
      goal: "Çocuğumuz iki hafta boyunca öğrendiği sevgi ve saygı davranışlarını ailesiyle birlikte kutlar.",
      needs: "İsteğe bağlı olarak müzik, sevgi zinciri ve küçük bir ikram hazırlayalım.",
      say: "“Bu şenlikte kime teşekkür etmek istersin?”",
      avoid: "Şenliği bir gösteriye çevirmek. Çocuğumuzdan kusursuz bir sunum beklemek.",
    },
    questions: [
      { q: "Fındık şenlikte ne yapmak istiyor?", note: "Teşekkür etmenin ve sevgiyi söylemenin önemini konuşalım." },
      { q: "Sen kime teşekkür etmek istersin? Neden?", note: "Verdiği her cevabı değerli bulalım." },
    ],
    play: {
      title: "Aile Şenliği", minutes: 15,
      steps: [
        "Evde küçük bir şenlik köşesi hazırlayalım. Sevgi zincirimizi asalım, istersek müzik açalım.",
        "Çocuğumuz iki haftada öğrendiği kâşif işaretlerinden sevdiklerini bize gösterir: üç kez el sıkmak, barış parmakları, önce selam.",
        "Her aile üyesi sırayla bir başkasına “Teşekkür ederim, çünkü …” ve “Seni seviyorum.” der.",
        "Şenliği birlikte bir dans ya da sarılmayla bitirelim. Sarılmadan önce sormayı unutmayalım.",
      ],
    },
    sign: { title: "Kâşif Selamı", text: "Elimizi kalbimize koyup “Sevgiyle, saygıyla!” diyelim. Bu, ailemizin kâşif selamı olsun." },
  },

  /* ================= 3. HAFTA · SORUMLULUK ================= */
  {
    day: 15, week: 3,
    title: "Olanı Görme Dürbünü",
    summary: "Fındık ile Kuş bloklardan bir yol yapıyor. Fındık'ın ayağı yola değiyor ve bloklar dağılıyor. Fındık şimdi ne yapmalı?",
    observe: "Yaptığı bir değişikliği fark edip söyledi.",
    story: { a: { scene: "Fındık ile Kuş salonda yumuşak bloklarla küçük bir yol yapıyordu. Kuş pencerenin yanına bakmak için biraz uzaklaştı. Fındık dönerken ayağıyla yolun bir kısmına dokundu. Bloklar yana kaydı. Fındık bir an durdu. Sonra elleriyle dürbün yaptı, yere baktı ve “Buraya ben değdim” dedi. Kuş yanına geldi. İkisi birlikte yere baktı. Fındık kayan parçaları gösterdi. Sonra yolu birlikte yeniden dizdiler." } },
    prep: {
      goal: "Çocuğumuz yaptığı bir şeyi fark edip saklamadan söylemeyi dener.",
      needs: "İki tuvalet kâğıdı rulosu ya da karton, odadaki 5-6 küçük eşya.",
      say: "“Sence Fındık bloklara bakınca ne demeli?”",
      avoid: "“Kim yaptı?” diye suçlu aramak. Söylediğinde onu azarlamak.",
    },
    questions: [
      { q: "Bloklar neden dağıldı?" },
      { q: "Sen bir şeyi dağıtınca ne yaparsın?" },
    ],
    play: {
      title: "Olanı Görme Dürbünü", minutes: 10,
      steps: [
        "İki tuvalet kâğıdı rulosunu ya da iki kısa kartonu yan yana tutup küçük bir dürbün yapalım.",
        "Yere 5-6 nesne koyalım. Örneğin bir kitap, bir oyuncak, bir çorap, bir kaşık ve bir yastık.",
        "Bu nesnelerden birinde küçük bir değişiklik yapalım. Birini yana kaydıralım, birini ters çevirelim ya da yerini değiştirelim.",
        "Çocuğa dürbünü verelim ve “Bak bakalım burada ne değişmiş?” diyelim.",
        "Çocuk bulunca “Ne oldu?” diye soralım. Kısa ve sade bir cümle kurmasına alan açalım.",
        "Sonra bir tur daha oynayalım. Bu kez küçük değişikliği çocuk yapar, biz dürbünle bakalım.",
        "Değişiklik bulununca nesneyi eski yerine birlikte koyalım.",
        "Günün sonunda “Bir şey değişince bakıp fark edebilirim” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Ben Yaptım Cümlesi", text: "Gün içinde biri bir şeyi devirir ya da dağıtırsa “Bunu ben yaptım, şimdi düzeltiyorum.” der." },
  },
  {
    day: 16, week: 3,
    title: "Yarım Kalanı Bitirme Masası",
    summary: "Fındık masaya peçeteleri koyarken dışarıdan bir ses duyuyor ve işini yarım bırakıyor. Masa böyle mi kalacak?",
    observe: "Yarım kalan bir işi tamamladı.",
    story: { a: { scene: "Fındık sabah Kuş ile küçük bir hazırlık yapıyordu. Masaya peçete koymuş, kaşıkları taşımıştı. Sonra dışarıdan bir ses duydu ve pencereye koştu. Bir süre sonra geri geldi. Masaya baktı ve bir peçetenin eksik olduğunu gördü. “Ben bunu bitirmemişim” dedi. Sonra eksik peçeteyi de koydu. Masa tamamlanınca Kuş kanatlarını hafifçe çırptı. Fındık da bitmiş haline bakıp gülümsedi." } },
    prep: {
      goal: "Çocuğumuz başladığı bir işi sonuna kadar götürmeyi dener.",
      needs: "Üçer tane peçete, kaşık ve bardak.",
      say: "“Sence masada eksik olan ne?”",
      avoid: "Eksik parçayı onun yerine tamamlamak. Acele ettirmek.",
    },
    questions: [
      { q: "Fındık işini neden yarım bıraktı?" },
      { q: "Sen yarım kalan bir işini nasıl bitirirsin?" },
    ],
    play: {
      title: "Yarım Kalanı Bitirme Masası", minutes: 10,
      steps: [
        "Küçük bir hazırlık alanı kuralım. Masaya 3 peçete, 3 kaşık ve 3 bardak koyacağımızı söyleyelim.",
        "Malzemeleri çocuğun görebileceği bir yere birlikte dizelim.",
        "İlk iki parçayı çocuk yerleştirir. Son parçayı bilerek bekletelim.",
        "Birlikte masaya bakalım ve “Burada sence hazır olmayan bir şey var mı?” diye soralım.",
        "Çocuk fark ederse eksik parçayı kendisinin alıp koymasını bekleyelim.",
        "Sonra ikinci tur yapalım. Bu kez farklı bir hazırlık kuralım. İki oyuncak yerine gidecek, biri dışarıda kalacak.",
        "Çocuk yarım kalan işi tamamladıktan sonra hazırlığın bitmiş haline birlikte bakalım.",
        "Günün sonunda “Başladığım şeyi bitirebilirim” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Bitirdim Alkışı", text: "Bugün biri başladığı bir işi bitirdiğinde ona iki kez alkış tutalım ve “Bitirdin!” diyelim." },
  },
  {
    day: 17, week: 3,
    title: "Yerine Koyma Sepetleri",
    summary: "Oyun bitti ama oyuncaklar odanın her yerine dağılmış. Araba masanın altında, çorap minderde, kitap yerde. Fındık ne yapabilir?",
    observe: "Kullandığı eşyayı yerine koydu.",
    story: { a: { scene: "Fındık ile Kuş oyun oynadıktan sonra odada dolaşmaya başladı. Sarı araba masanın altındaydı. Mavi çorap minderin üstünde duruyordu. Kitap da oyuncak kutusunun yanına düşmüştü. Fındık eğildi, arabayı aldı ve araba kutusuna koydu. Sonra çorabı aldı, çorapların yanına bıraktı. En son kitabı götürüp kitap sepetine yerleştirdi. Kuş odaya baktı ve “Şimdi her şey yerine geldi” dedi. Fındık da derin bir nefes alıp gülümsedi." } },
    prep: {
      goal: "Çocuğumuz kullandığı eşyaları ait oldukları yere koymayı dener.",
      needs: "Üç kap ya da sepet, birkaç oyuncak araba, çorap ve kitap.",
      say: "“Sence bu eşyalar nereye gitmek istiyor?”",
      avoid: "Bütün odayı toplatmak. Toplamayı ceza gibi sunmak.",
    },
    questions: [
      { q: "Odada neler dağınık kalmış?" },
      { q: "Senin oyuncaklarının evi nerede?" },
    ],
    play: {
      title: "Yerine Koyma Sepetleri", minutes: 10,
      steps: [
        "Yere üç küçük alan hazırlayalım. Örneğin bir sepet kitaplar için, bir kutu oyuncak arabalar için, bir minder çoraplar için olsun.",
        "Bu eşyalardan birkaç tanesini bilerek karışık şekilde odaya koyalım.",
        "Çocuğa birlikte odanın ortasında yavaşça dönüp bakmayı önerelim.",
        "Sonra “Hangisi nereye gitmek istiyor?” diyerek ilk eşyayı seçmesini isteyelim.",
        "Çocuk her eşyayı alıp uygun yere taşır. Her taşıma arasında odaya yeniden bakması için kısa bir durak verelim.",
        "İş bitince bir tur daha yapalım. Bu kez biz bir eşyayı yanlış yere koyalım, çocuğun fark edip düzeltmesine alan açalım.",
        "Toplama bitince odanın önceki ve sonraki haline birlikte bakalım.",
        "Günün sonunda “Kullandığımı yerine koyabilirim” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Evine Dönüş", text: "Bugün kullandığımız her eşyayı bırakırken “Evine dönüyorsun!” deyip yerine koyalım." },
  },
  {
    day: 18, week: 3,
    title: "Sıra Zili Oyunu",
    summary: "Fındık masayı hazırlarken bezi, bardağı ve peçeteyi aynı anda taşımak istiyor. Hepsi birden olur mu?",
    observe: "Bir işi sırasıyla yaptı.",
    story: { a: { scene: "Fındık ile Kuş mutfakta küçük bir iş yapacaktı. Önce bez masaya konacak, sonra bardak taşınacak, en son peçete yerleşecekti. Fındık hepsini aynı anda yapmak istedi. Elini uzattı, sonra durdu. Kuş küçük bir “çıt” sesi çıkardı. Fındık sesi duyunca ilk işi yaptı. Biraz bekledi. İkinci ses gelince ikinci işe geçti. Üçüncü seste son parçayı da yerine koydu. İş bitince Fındık, “Sırayla olunca daha kolay oldu” dedi." } },
    prep: {
      goal: "Çocuğumuz bir işi sırasıyla, adım adım yapmayı dener.",
      needs: "Peçete, kaşık, bardak ve sıra işareti için bir zil ya da alkış.",
      say: "“Sence Fındık önce hangisini yapmalı?”",
      avoid: "Bütün işleri aynı anda yaptırmak. Sırayı onun yerine yapmak.",
    },
    questions: [
      { q: "Fındık neden zorlandı?" },
      { q: "Sabah giyinirken neyi önce, neyi sonra yaparsın?" },
    ],
    play: {
      title: "Sıra Zili Oyunu", minutes: 10,
      steps: [
        "Bugün için üç küçük görev seçelim. Örneğin peçete koymak, kaşık taşımak, bardağı yerleştirmek.",
        "Bu üç görevi çocuğa sırayla gösterelim ama hepsini aynı anda yaptırmayalım.",
        "Bir alkış ya da küçük bir zil sesi belirleyelim. Her seste yalnızca bir görev yapılacak.",
        "İlk sesi verelim. Çocuk sadece ilk görevi yapar.",
        "Sonra kısa bir bekleme anı verelim. Birlikte derin nefes alalım ya da ellerimizi dizlerimize koyalım.",
        "İkinci sesi verelim. Çocuk ikinci görevi yapar.",
        "Bir kez daha bekleyelim ve üçüncü sesi verelim. Son görev de biter.",
        "İş tamamlanınca “Sıra gelince yapınca iş tamamlandı” diyelim ve bitmiş düzeni birlikte inceleyelim."
      ],
    },
    sign: { title: "Önce, Sonra", text: "Bugün bir işe başlarken “Önce şunu, sonra bunu yapacağım.” diye sırasını birlikte söyleyelim." },
  },
  {
    day: 19, week: 3,
    title: "Ben Yaparım Yolu",
    summary: "Kitap köşesi hazırlanacak. Minder, kitap ve sepet yerine taşınmayı bekliyor. Bu küçük işleri kim üstlenecek?",
    observe: "Küçük bir görevi kendi başına üstlendi.",
    story: { a: { scene: "Fındık ile Kuş öğleden sonra küçük bir köşe hazırlıyordu. Minderler taşınacak, bir kitap yerine konacak, küçük sepet pencerenin yanına götürülecekti. Fındık bir süre baktı. Sonra “Bu küçük işleri ben yaparım” dedi. Önce minderi itti, sonra kitabı aldı, sonra sepeti iki eliyle taşıdı. Kuş yanında yürüdü ama hiçbir şeyi onun yerine yapmadı. Fındık işi bitirince hazırladığı köşeye oturdu ve etrafına baktı." } },
    prep: {
      goal: "Çocuğumuz küçük bir görevi kendi başına üstlenmeyi dener.",
      needs: "Hafif bir minder, bir kitap ve küçük bir sepet.",
      say: "“Bu küçük işi kim üstlenebilir?”",
      avoid: "İşin bir kısmını onun yerine yapmak. Sonucu düzeltmek.",
    },
    questions: [
      { q: "Köşeyi hazırlamak için neler yapılmalı?" },
      { q: "Evde senin yapabileceğin küçük işler neler?" },
    ],
    play: {
      title: "Ben Yaparım Yolu", minutes: 10,
      steps: [
        "Odanın içinde kısa bir görev yolu hazırlayalım. Hafif bir minder, bir kitap ve küçük bir sepet seçelim.",
        "Başta bütün yolu birlikte inceleyelim. Hangi şey nereye gidecek tek tek gösterelim.",
        "Sonra çocuğa “Bugün bu küçük işi sen üstleniyorsun” diyelim.",
        "Çocuk önce minderi belirlenen yere götürür.",
        "Ardından kitabı alıp yerine koyar.",
        "Sonra sepeti iki eliyle taşıyıp hedef yere bırakır.",
        "İşler bitince hazırlanan köşeye birlikte oturalım ve sonucu izleyelim.",
        "Günün sonunda “Küçük bir işi ben üstlenebilirim” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Benim Görevim", text: "Bugün çocuğumuza küçük bir ev görevi verelim. Görev bitince “Bunu sen üstlendin.” diyelim." },
  },
  {
    day: 20, week: 3,
    title: "Düzeltme Bezi",
    summary: "Fındık boyama yaparken su kabını hızlı koyuyor ve su masaya yayılıyor. Şimdi ne yapmalı?",
    observe: "Bir aksilik olduğunda düzeltmeye başladı.",
    story: { a: { scene: "Fındık ile Kuş masada boyama yapıyordu. Fındık su kabını biraz hızlı koyunca suyun bir kısmı masaya yayıldı. Fındık önce suya baktı. Sonra ellerini geriye çekmedi. “Burayı kurulamamız lazım” dedi. Kuş raftan küçük bezi getirdi ama suyu silmedi. Fındık bezi aldı, masayı yavaşça kuruladı, bardağı daha sağlam bir yere koydu. Masa kuruyunca tekrar oturdu. Sonra bir kez daha etrafına baktı." } },
    prep: {
      goal: "Çocuğumuz küçük bir aksilikte kaçmadan düzeltmeye başlamayı dener.",
      needs: "Küçük bir bez ve bir çay kaşığı su.",
      say: "“Sence Fındık suyu görünce ne yapmalı?”",
      avoid: "Dökülmeyi büyütmek ya da kızmak. Bezi alıp onun yerine silmek.",
    },
    questions: [
      { q: "Su neden döküldü?" },
      { q: "Bir şey dökülünce sen ne yaparsın?" },
    ],
    play: {
      title: "Düzeltme Bezi", minutes: 10,
      steps: [
        "Masa üzerinde kolay silinebilir bir alan hazırlayalım ve yanımıza küçük bir bez alalım.",
        "Bir çay kaşığı kadar suyu güvenli şekilde küçük bir tabağa ya da masanın bir köşesine damlatalım.",
        "Çocuğa önce sadece bakması için zaman verelim. “Burada şimdi ne oldu?” diye soralım.",
        "Sonra bezi gösterelim ama hemen biz almayalım.",
        "Çocuk bezi alıp suyu yavaşça kurular.",
        "Ardından bezi katlayıp yerine bırakmasını isteyelim.",
        "İkinci küçük turda bu kez 2-3 kağıdı biraz dağıtalım. Çocuk onları da yeniden toplar.",
        "Günün sonunda “Bir şey olunca düzeltebilirim” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Düzeltirim", text: "Bugün küçük bir aksilik olursa telaşlanmadan birlikte “Düzeltirim!” diyelim ve düzeltelim." },
  },
  {
    day: 21, week: 3,
    title: "Benim Payım Masası",
    summary: "Akşam oturma odası birlikte hazırlanacak. Minderler, kitap ve su şişesi bekliyor. Fındık'ın payına ne düşüyor?",
    observe: "Ortak bir işte kendi payını yaptı.",
    story: { a: { scene: "Akşam olunca Fındık ile Kuş oturma odasında küçük bir hazırlık yapacaktı. Minderler yan yana gelecekti, kitap ortaya konacaktı, su şişesi de yakına bırakılacaktı. Fındık her şeye birden koşmadı. Önce etrafa baktı. Sonra “Ben kendi payımı yapayım” dedi. Bir minderi taşıdı, kitabı yerine koydu, küçük peçeteyi de getirdi. Kuş da başka bir parçayı hazırladı. Az sonra oda birlikte oturulacak gibi hazır oldu. Fındık hazırlanan yere bakıp sessizce gülümsedi." } },
    prep: {
      goal: "Çocuğumuz ortak bir işte kendi payına düşeni yapmayı dener.",
      needs: "Minder, peçete, kitap ve akşam için seçeceğimiz küçük bir köşe.",
      say: "“Sence bu hazırlıkta senin payın ne olabilir?”",
      avoid: "Bütün işi ona bırakmak. Katkısını başkasınınkiyle karşılaştırmak.",
    },
    questions: [
      { q: "Oda hazırlanırken Fındık ne yapabilir?" },
      { q: "Evimizde senin payına düşen işler neler?" },
    ],
    play: {
      title: "Benim Payım Masası", minutes: 10,
      steps: [
        "Akşam için küçük bir ortak alan hazırlamaya karar verelim. Örneğin birlikte kitap bakılacak ya da meyve yenilecek bir köşe olsun.",
        "Bu hazırlık için 3 küçük görev seçelim. Örneğin minderi getirmek, peçeteyi koymak, kitabı taşımak.",
        "Çocuğa bu görevlerden hangilerini yapacağını söyleyelim ya da iki seçenek arasından seçmesini sağlayalım.",
        "İlk görevi yaptıktan sonra hazırlanan alana birlikte bakalım.",
        "Sonra ikinci görevi tamamlar.",
        "Son görev de bitince herkes bir adım geri çekilip ortaya çıkan hazırlığı izler.",
        "Çocuğa “Burada senin yaptığın şeyler neler?” diye soralım ve göstermesine alan açalım.",
        "Günün sonunda “Birlikte yaşarken benim de bir payım var” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Benim Payım", text: "Akşam sofrası hazırlanırken çocuğumuz kendi payına düşen bir işi seçip yapar." },
  },

  /* ================= 4. HAFTA · YARDIMSEVERLIK ================= */
  {
    day: 22, week: 4,
    title: "Kime Yardım Gerek?",
    summary: "Karınca tohumlarını taşıyor ama bazıları yere dökülmüş. Fındık ona nasıl yardım edebilir?",
    observe: "Yardım etmeden önce durup neye ihtiyaç olduğuna baktı.",
    story: { a: { scene: "Fındık sabah yerde minik tohumlar taşıyan Karınca'yı gördü. Karınca biraz yürüyor, sonra geri dönüp etrafa bakıyordu. Fındık hemen koşmadı. Önce sessizce durdu. Karınca'nın bazı tohumları kabın içindeydi, bazıları da yerde kalmıştı. Fındık dizlerinin üstüne çöktü, etrafa baktı ve “Galiba bazı şeylerin bir araya gelmeye ihtiyacı var” dedi. Karınca başını salladı. Fındık önce yerde kalan parçaları buldu. Sonra onları küçük küçük bir araya toplamaya başladı." } },
    prep: {
      goal: "Çocuğumuz yardım etmeden önce durup neye ihtiyaç olduğuna bakmayı dener.",
      needs: "Bir tepsi, birkaç küçük kap ve makarna, düğme, kapak gibi küçük nesneler.",
      say: "“Sence Karınca'nın neye ihtiyacı var?”",
      avoid: "Hemen yardıma koşturmak. Ne yapacağını onun yerine söylemek.",
    },
    questions: [
      { q: "Karınca neden zorlanıyor?" },
      { q: "Birinin yardıma ihtiyacı olduğunu nasıl anlarsın?" },
    ],
    play: {
      title: "Kime Yardım Gerek?", minutes: 10,
      steps: [
        "Bir tepsiye ya da masaya birkaç küçük nesne koyalım. Örneğin makarna, düğme, kapak ve kağıt parçası gibi şeyler kullanalım.",
        "Bazılarını küçük kapların içine koyalım, bazılarını dışarıda bırakalım. Düzen biraz karışık ama güvenli olsun.",
        "Çocuğumuza “Bugün yardım gözlerimizle bakacağız” diyelim ve birlikte masanın başına oturalım.",
        "Çocuğumuzdan önce sadece bakmasını isteyelim. Hemen toplamaz. “Sence burada neyin yardıma ihtiyacı var?” diye soralım.",
        "Çocuk yerde ya da dağınık kalan şeyleri gösterdikçe onları isimlendirelim. “Bunlar ayrı kalmış”, “Bunlar kabına gitmemiş” gibi sade cümleler kuralım.",
        "Sonra çocuğumuzdan uygun gördüğü şeyleri yavaş yavaş bir araya toplamasını isteyelim. İster eliyle ister kaşıkla taşıyabilir.",
        "Toplama bitince birlikte tekrar bakalım. “Başta nasıldı, şimdi nasıl oldu?” diye soralım ve farkı görmesini bekleyelim.",
        "En sonunda “Yardım bazen önce dikkatle bakmaktır” diyelim ve çocuğun bulduğu yardım yerlerini tek tek hatırlayalım."
      ],
    },
    sign: { title: "Gözlerim Açık", text: "Bugün evde yardıma ihtiyacı olan birini fark ettiğimizde birbirimize göz kırpalım ve birlikte yardım edelim." },
  },
  {
    day: 23, week: 4,
    title: "Hangisi Daha İşe Yarar?",
    summary: "Karınca yuvasının önünü temizlemek istiyor. Fındık önce büyük bir dal deniyor ama dal işe yaramıyor. Hangisi işe yarar?",
    observe: "Uygun aracı seçerek yardım etti.",
    story: { a: { scene: "Karınca bugün küçük yuvasının önünü düzenliyordu. Bir yaprağı çekiyor, bir tohumu itiyor, sonra dönüp yeniden bakıyordu. Fındık hemen elini uzatmadı. Önce düşündü. Büyük dal parçası işe yaramadı. Geniş yaprak da kaydı. Sonra Fındık küçük bir kap getirdi. Karınca tohumları o kaba koyunca iş kolaylaştı. Karınca gülümsedi ve “Bu oldu” dedi. Fındık da “Demek yardım, uygun şeyi bulunca daha iyi oluyormuş” diye düşündü." } },
    prep: {
      goal: "Çocuğumuz yardım ederken işe yarayacak aracı seçmeyi dener.",
      needs: "Küçük nesneler ve kaşık, küçük kap, mandal, bez gibi yardımcı araçlar.",
      say: "“Sence bu iş için hangisi daha işe yarar?”",
      avoid: "Doğru aracı hemen göstermek. Denemelerini yanlış diye nitelemek.",
    },
    questions: [
      { q: "Dal neden işe yaramadı?" },
      { q: "Sen yardım ederken hangi aletleri kullanırsın?" },
    ],
    play: {
      title: "Hangisi Daha İşe Yarar?", minutes: 10,
      steps: [
        "Masanın üzerine birkaç küçük nesne koyalım. Yanına da farklı yardımcı araçlar yerleştirelim. Örneğin kaşık, küçük kap, mandal, kağıt parçası ve bez gibi.",
        "Çocuğumuza küçük nesneleri bir yerden başka bir yere götürme görevi verelim. Ama önce hangi aracın daha işe yarayacağını birlikte düşünelim.",
        "İlk olarak bir araç seçmesini isteyelim. Seçtiği araçla birkaç nesneyi taşımayı dener.",
        "Sonra durup “Bu kolay mı oldu, zor mu oldu?” diye soralım. Cevabı hemen biz vermeyelim.",
        "Şimdi başka bir araç denemesini isteyelim. Her denemede sadece birkaç parça taşır ki farkı hissedebilir.",
        "İki ya da üç denemeden sonra en işe yarayan aracı seçmesini isteyelim.",
        "Seçtiği araçla kalan nesneleri taşımaya devam eder. İşin sonunda “Bu araç neden daha iyi geldi?” diye kısa bir konuşma açalım.",
        "Bitirişte “Yardım bazen doğru şeyi seçmektir” diyelim. Çocuğun denediği yolları övmeden, fark ettiği şeyi görünür kılalım."
      ],
    },
    sign: { title: "Doğru Alet", text: "Bugün bir işe yardım ederken önce “Bunun için neye ihtiyacımız var?” diye birlikte soralım." },
  },
  {
    day: 24, week: 4,
    title: "Şimdi Mi, Sonra Mı?",
    summary: "Karınca tohumları dikkatle sıraya diziyor. Fındık hemen yardım etmek istiyor. Şimdi mi yardım etmeli, sonra mı?",
    observe: "Doğru zamanı bekleyerek yardım etti.",
    story: { a: { scene: "Karınca ince ince dizdiği tohumları sıraya koyuyordu. Fındık yardım etmek istedi ve elini uzatacak gibi oldu. Sonra durdu. Karınca tam bir sıra yapıyordu. Fındık biraz bekledi. Karınca dizmeyi bitirince ona baktı. Fındık da “Şimdi taşıyayım mı?” diye sordu. Karınca “Evet, şimdi olur” dedi. Fındık birkaç tohumu dikkatle aldı. O gün Fındık, yardım etmenin bazen doğru zamanı beklemek olduğunu öğrendi." } },
    prep: {
      goal: "Çocuğumuz yardım etmek için doğru zamanı beklemeyi dener.",
      needs: "Renkli kapaklar, bloklar ya da kartlar.",
      say: "“Sence Fındık şimdi mi yardım etmeli, biraz beklemeli mi?”",
      avoid: "Beklerken onu sıkıştırmak. Beklediği için onu övmeyi abartmak.",
    },
    questions: [
      { q: "Fındık hemen yardım etseydi ne olurdu?" },
      { q: "Biri işini bitirmeden ona yardım etmek nasıl olur?" },
    ],
    play: {
      title: "Şimdi Mi, Sonra Mı?", minutes: 10,
      steps: [
        "Bir masaya renkli kapaklar, bloklar ya da kartlar koyalım. Bunlarla kısa bir sıra kurma oyunu hazırlayalım.",
        "Önce biz üç-dört parçalık bir sıra yapalım. Çocuk sadece izler. Ona “Şimdi sadece bakma sırası” diyelim.",
        "Sıra bitince çocuğa “Şimdi sen bir parça ekleyebilirsin” diyelim. Böylece izleme ve katılma zamanı ayrı ayrı yaşanır.",
        "Sonra rolleri değiştirelim. Bu kez çocuk bir sıra kurar, biz de hemen karışmadan bekleyelim.",
        "Çocuk dizmeyi bitirince “Şimdi yardım ister misin?” diye soralım. İsterse bir parça biz ekleyelim, istemezse bekleyelim.",
        "Daha sonra küçük bir alkış ritmi kuralım. Bir alkış bekle, bir alkış ekle. Bekleme ve başlama zamanını bedeniyle hisseder.",
        "Bir tur daha oynayalım. Bu turda çocuk yardımın hangi anda uygun olacağına kendisi karar verir ve söyler.",
        "En sonunda “Yardım bazen hemen yapmak değil, doğru zamanı beklemektir” diyerek günü kapatalım."
      ],
    },
    sign: { title: "Şimdi Olur mu?", text: "Bugün birine yardım etmeden önce “Şimdi yardım edebilir miyim?” diye soralım." },
  },
  {
    day: 25, week: 4,
    title: "Birlikte Tamamlayalım",
    summary: "Karınca yaprak bir gölgelik kurmaya çalışıyor ama yapraklar hep kayıyor. Tek başına zor. Ne yapılabilir?",
    observe: "Bir işi birlikte tamamlamaya katıldı.",
    story: { a: { scene: "Karınca yuvasının yanına küçük bir gölgelik yapmaya çalışıyordu. Yaprakları bir yere koyuyor ama bazıları kayıyordu. Fındık yanına geldi ve bir süre izledi. Sonra bir yaprağı tutup bekledi. Karınca altına küçük dalları yerleştirdi. Fındık üstten tuttu, Karınca alttan düzeltti. İkisi birlikte çalışınca gölgelik bu kez durdu. Fındık gülümsedi. Karınca da “Tek başıma zor oluyordu, birlikte tamamladık” dedi." } },
    prep: {
      goal: "Çocuğumuz bir işi başkasıyla birlikte tamamlamayı dener.",
      needs: "Bardak, kutu, minder ya da bloklar.",
      say: "“Sence bu iş tek başına mı kolay, birlikte mi?”",
      avoid: "Görevleri tek başımıza bitirmek. Onun payını küçük görmek.",
    },
    questions: [
      { q: "Gölgelik neden durmuyor?" },
      { q: "Evde birlikte yaptığımız işler neler?" },
    ],
    play: {
      title: "Birlikte Tamamlayalım", minutes: 10,
      steps: [
        "Evde bardak, kutu, minder ya da bloklarla küçük bir yapı kurma alanı hazırlayalım.",
        "Çocuğumuza bugün yapının tek kişinin değil, iki kişinin işi olduğunu söyleyelim. Görevleri paylaşacağımızı belirtelim.",
        "İlk turda biz bir parçayı tutalım, çocuk başka bir parçayı yerleştirir. Sonra tam tersini yapalım.",
        "Yapı hemen bozulursa bunu soralım etmeyelim. “Birlikte tekrar deneyelim” diyelim ve yeniden kuralım.",
        "Bir aşamada çocuğa “Ben burada ne yaparsam işin kolaylaşır?” diye soralım. O bize görev verir.",
        "Sonraki aşamada biz çocuğumuza küçük ve net bir görev verelim. Örneğin tutmak, getirmek, yerleştirmek ya da düzeltmek gibi.",
        "Yapı tamamlanınca hemen kaldırmayalım. Bir süre karşısına geçip birlikte bakalım. Hangi kısmı kimin yaptığına sakin sakin değinelim.",
        "Günü “Yardım bazen bir işi birlikte bitirmektir” cümlesiyle kapatalım. Ortak emeği görünür kılalım."
      ],
    },
    sign: { title: "Birlikte Bitti", text: "Bugün birlikte bitirdiğimiz her işten sonra ellerimizi birbirine vurup “Birlikte bitti!” diyelim." },
  },
  {
    day: 26, week: 4,
    title: "Yük Biraz Hafiflesin",
    summary: "Karınca yuvasına bir sürü parça taşıyor. Yol uzun, yük ağır. Fındık nasıl yardım edebilir?",
    observe: "Yükü paylaşarak katkı sağladı.",
    story: { a: { scene: "Karınca bugün yuvasına birçok küçük parça taşıyordu. Her seferinde biraz alıyor, sonra geri dönüyordu. Fındık onu izledi. Karınca durmadan çalışıyordu ama yol uzundu. Fındık bir sepet buldu. Sonra yolun ortasına kadar bazı parçaları taşımayı teklif etti. Karınca da kalan kısmı aldı. Böylece iş bir anda bitmedi ama yük biraz hafifledi. Fındık o gün yardım etmenin bazen yükü paylaşmak olduğunu anladı." } },
    prep: {
      goal: "Çocuğumuz bir yükü paylaşarak yardım etmeyi dener.",
      needs: "Bir sepet ya da kutu ve pamuk, küçük oyuncak, kâğıt top gibi hafif nesneler.",
      say: "“Sence Fındık yükün ne kadarını taşıyabilir?”",
      avoid: "Ağır ya da tehlikeli şeyler taşıtmak. Yükün hepsini ona vermek.",
    },
    questions: [
      { q: "Karınca neden yoruldu?" },
      { q: "Biri çok yük taşıyınca sen ne yapabilirsin?" },
    ],
    play: {
      title: "Yük Biraz Hafiflesin", minutes: 10,
      steps: [
        "Bir odanın bir köşesini başlangıç, başka bir köşesini varış noktası olarak belirleyelim. Araya yastık ya da bantla küçük bir yol yapabiliriz.",
        "Taşınacak hafif nesneler seçelim. Örneğin pamuk, küçük oyuncak, kağıt top ve kapak gibi.",
        "Çocuğumuza tüm yükü bir anda değil, küçük küçük taşıyacağımızı söyleyelim. Görevin adı “yükü hafifletme yolu” olsun.",
        "İlk turda çocuk nesneleri başlangıçtan yolun ortasına kadar taşır. Biz de oradan varış noktasına götürelim.",
        "İkinci turda rolleri değiştirelim. Bu kez biz ortaya kadar getirelim, çocuk son kısmı tamamlar.",
        "Sonra birlikte “Hangisi daha kolay geldi? Biraz paylaşınca nasıl oldu?” diye soralım.",
        "İstersek kısa bir mola verelim ve sonra kalan nesneler için yeni bir tur başlatalım. Böylece iş hemen bitmez, süreç hissedilir.",
        "Bitirişte “Yardım bazen yükün hepsini almak değil, birazını hafifletmektir” diyelim."
      ],
    },
    sign: { title: "Yarısı Bende", text: "Bugün market poşeti ya da çamaşır gibi bir yükü taşırken çocuğumuz da hafif bir parçasını taşır." },
  },
  {
    day: 27, week: 4,
    title: "Dağılınca Ne Yapılır?",
    summary: "Fındık'ın kuyruğu bir kaba çarpıyor ve yapraklar, tohumlar, taşlar birbirine karışıyor. Şimdi ne yapmalı?",
    observe: "Dağılan bir durumu toparlamaya katıldı.",
    story: { a: { scene: "Fındık ile Karınca küçük bir hazırlık yapıyordu. Yapraklar, tohumlar ve minik taşlar yan yana duruyordu. Tam o sırada Fındık'ın kuyruğu hafifçe bir kaba değdi. Bazı şeyler karıştı, bazıları yere yayıldı. Fındık bir an durdu. Sonra etrafa baktı ve “Şimdi toparlama zamanı” dedi. Karınca da yanına geldi. İkisi birlikte neyin nereye ait olduğunu buldu ve yavaş yavaş yeniden düzenledi. O gün yardım, suçlu aramadan toparlamaya katılmak oldu." } },
    prep: {
      goal: "Çocuğumuz suçlu aramadan dağılan bir şeyi toparlamaya katılmayı dener.",
      needs: "Lego, kapak, kalem ve kâğıt parçası gibi farklı türde nesneler.",
      say: "“Sence önce neyi toparlayalım?”",
      avoid: "“Kim dağıttı?” diye sormak. Toparlamayı ceza gibi sunmak.",
    },
    questions: [
      { q: "Her şey neden karıştı?" },
      { q: "Bir şey dağılınca birlikte nasıl toparlarız?" },
    ],
    play: {
      title: "Dağılınca Ne Yapılır?", minutes: 10,
      steps: [
        "Farklı türde birkaç nesneyi bir araya koyalım. Örneğin legolar, kapaklar, kalemler ve küçük kağıtlar gibi.",
        "Sonra bunları kontrollü şekilde hafifçe karıştıralım ya da dağınık hale getirelim. Ortam güvenli ve sakin olsun.",
        "Çocuğumuza “Bugün toparlama yardımı yapacağız” diyelim ve önce sadece bakmasını isteyelim.",
        "Birlikte hangi nesnenin hangi kaba ya da hangi alana ait olduğuna karar verelim.",
        "Çocuk toparlamaya başlarken her şeyi hızlı hızlı değil, grup grup ayırır. İster renge, ister türe, ister boyuta göre düzenleyebilir.",
        "Bir süre sonra durup yeniden bakalım. “Hâlâ yardıma ihtiyacı olan bir yer var mı?” diye soralım.",
        "Toparlama bittikten sonra alanı birlikte inceleyelim. Başlangıç ve son hal arasındaki farkı görünür hale getirelim.",
        "Günü “Yardım bazen dağılanı yeniden düzene sokmaktır” diyerek tamamlayalım."
      ],
    },
    sign: { title: "Toparlama Zamanı", text: "Bugün bir şey dağıldığında birlikte “Toparlama zamanı!” diyelim ve birlikte toplayalım." },
  },
  {
    day: 28, week: 4,
    title: "Önce Soralım, Sonra Yardım Edelim",
    summary: "Karınca taşlarını kendi istediği gibi diziyor. Fındık yardım etmek istiyor. Ama Karınca yardım istiyor mu?",
    observe: "Yardım etmeden önce sordu.",
    story: { a: { scene: "Karınca küçük taşları kendi istediği sırayla diziyordu. Fındık ona yardım etmek istedi ve taşlara uzanacak gibi oldu. Sonra durdu. Karınca dikkatle çalışıyordu. Fındık yumuşak bir sesle “Yardım ister misin?” diye sordu. Karınca biraz düşündü. “Evet, şu küçük taşları bana uzatabilirsin” dedi. Fındık da sadece istenen şeyi yaptı. O gün ikisi de yardım ederken sormanın iyi hissettirdiğini fark etti." } },
    prep: {
      goal: "Çocuğumuz yardım etmeden önce sormayı dener.",
      needs: "İki küçük sepet ya da kutu ve içine konacak küçük nesneler.",
      say: "“Sence Fındık yardım etmeden önce ne yapmalı?”",
      avoid: "İzinsiz yardımı övmek. “Hayır” cevabını kabul etmemek.",
    },
    questions: [
      { q: "Karınca'nın taşlarına sormadan dokunulursa ne olur?" },
      { q: "Yardım teklif ederken ne deriz?" },
    ],
    play: {
      title: "Önce Soralım, Sonra Yardım Edelim", minutes: 10,
      steps: [
        "İki küçük sepet ya da kutu hazırlayalım. İçlerine farklı küçük nesneler koyalım.",
        "Bir kukla, oyuncak ya da sizlerden biri “iş yapan kişi” olsun. Diğeri yardım etmek isteyen kişi olsun.",
        "İş yapan kişi küçük bir düzen kurar. Dizmek, ayırmak ya da taşımak gibi basit bir şey yapabilir.",
        "Yardım etmek isteyen kişi hemen dokunmaz. Önce “Yardım ister misin?” cümlesini söyler.",
        "Karşı taraf bazen “Evet, şunu yapabilirsin” der, bazen de “Ben bunu kendim yapmak istiyorum” der. İki durumu da oynayalım.",
        "Çocuk her iki durumda da nasıl davranacağını dener. Yardım istenirse katkı sunar, istenmezse bekler.",
        "Sonra rolleri değiştirelim. Bu kez çocuk işi yapan kişi olsun ve hangi yardımı isteyip istemediğini kendisi söyler.",
        "Bitirişte “Yardım etmek güzel, önce sormak da önemlidir” diyelim ve günün küçük canlandırmasını birlikte hatırlayalım."
      ],
    },
    sign: { title: "Yardım İster misin?", text: "Bugün birine yardım etmeden önce “Yardım ister misin?” diye soralım ve cevabını bekleyelim." },
  },

  /* ================= 5. HAFTA · DÜRÜSTLÜK ================= */
  {
    day: 29, week: 5,
    title: "Olan Biten Dürbünü",
    summary: "Fındık'ın dirseği kutulardan yapılan yola değiyor ve yolun bir bölümü dağılıyor. Tilki bunu görmedi. Fındık ne yapmalı?",
    observe: "Olan bir durumu olduğu gibi söyledi.",
    story: { a: { scene: "Fındık ve Tilki yerde kutularla küçük bir yol yapıyordu. Tilki bir kutu getiriyordu. Fındık da yolu düzeltmeye çalışıyordu. O sırada dirseği bir parçaya değdi ve yolun bir bölümü dağıldı. Fındık önce dağılan yere baktı. Sonra Tilki'ye dönüp “Tilki, buraya ben dokundum. O yüzden dağıldı” dedi. Tilki yere çömeldi, yola baktı ve başını salladı. Sonra ikisi kutuları yeniden yan yana koydu." } },
    prep: {
      goal: "Çocuğumuz olan bir şeyi olduğu gibi söylemeyi dener.",
      needs: "Yol yapmak için 6-8 bardak, kutu ya da blok.",
      say: "“Sence Fındık, Tilki'ye ne söylemeli?”",
      avoid: "Söylediğinde kızmak. “Yalan söyleme” diye uyarmak.",
    },
    questions: [
      { q: "Yol neden dağıldı?" },
      { q: "Bir şey olunca bunu söylemek neden önemli?" },
    ],
    play: {
      title: "Olan Biten Dürbünü", minutes: 10,
      steps: [
        "Yere 6-8 tane bardak, kutu ya da blok koyarak kısa bir yol hazırlayalım.",
        "Çocuğumuzla birlikte bu yolu bir süre düzeltelim, yan yana dizelim ve bakalım.",
        "Sonra oyunun içinde küçük bir değişiklik yapalım. Bir parçayı hafifçe kaydıralım ya da yolun bir bölümünü bozalım.",
        "Çocuğumuza “Burada ne oldu, dürbün gibi bakıp söyleyelim mi?” diyelim.",
        "Çocuğumuzdan sadece gördüğünü söylemesini isteyelim. “Bu düştü”, “Bu kaydı”, “Ben dokundum” gibi kısa cümleler yeterlidir.",
        "Eğer çocuk anlatımı uzatır ya da değiştirirse “Bir cümlede ne oldu?” diye sorup yeniden sadeleştirelim.",
        "Sonra birlikte yolu yeniden kuralım ve her düzeltmeden önce bir kez daha “Şimdi ne oldu?” diye soralım.",
        "Günün sonunda çocuğumuzla oyuna bakıp “Bugün olanı olduğu gibi söyledik” cümlesini birlikte tekrar edelim."
      ],
    },
    sign: { title: "Olanı Söylerim", text: "Bugün bir şey olduğunda “Ne oldu?” diye sakince soralım ve olanı anlatmasına fırsat verelim." },
  },
  {
    day: 30, week: 5,
    title: "Benim İz İşaretim",
    summary: "Masada üst üste yapışmış iki çıkartma var. Tilki “Bunu kim yapmış?” diye soruyor. Fındık biliyor. Ne diyecek?",
    observe: "Yaptığı bir şeyi sahiplendi.",
    story: { a: { scene: "Fındık ve Tilki masanın üstünde küçük yuvarlak çıkartmalarla bir resim alanı hazırlıyordu. Masada sarı, yeşil ve mavi çıkartmalar vardı. Bir süre sonra masanın bir köşesinde üst üste duran iki çıkartma gördüler. Tilki, “Bunu kim yapmış olabilir?” diye sordu. Fındık biraz baktı. Sonra eliyle o köşeyi gösterdi ve “Bunu ben yapıştırdım. Birini de yamuk koydum” dedi. Tilki gülümsedi. Sonra ikisi, hangilerini Fındık'ın yapıştırdığını tek tek işaretledi." } },
    prep: {
      goal: "Çocuğumuz yaptığı bir şeyi sahiplenmeyi dener.",
      needs: "Bir kâğıt ve çıkartmalar ya da küçük kâğıt parçaları.",
      say: "“Sence Fındık bu soruya ne cevap vermeli?”",
      avoid: "Hatalı yapıştırmayı eleştirmek. Sahiplenmeye zorlamak.",
    },
    questions: [
      { q: "Tilki neyi merak ediyor?" },
      { q: "Bugün senin yaptığın bir şeyi bana gösterir misin?" },
    ],
    play: {
      title: "Benim İz İşaretim", minutes: 10,
      steps: [
        "Bir kağıt, birkaç çıkartma ya da küçük kağıt parçaları hazırlayalım.",
        "Kağıdın üzerine birlikte küçük bir alan oluşturalım. Çocuğumuz bazı parçaları yapıştırır, biz de bazı parçaları yapıştıralım.",
        "Bir süre sonra kağıda birlikte bakalım ve “Hangilerini sen yaptın, hangilerini ben yaptım?” diye soralım.",
        "Çocuğumuz kendi yaptıklarını parmağıyla, bir kalemle ya da küçük bir işaretle gösterir.",
        "Eğer bir parça yamuksa ya da iki parça üst üste geldiyse bunu düzeltmeden önce “Bunu kim yaptı?” diye soralım.",
        "Çocuğumuz “Ben yaptım” dediğinde konuyu büyütmeden sadece görünür hale getirelim. İsterse düzeltir, isterse öyle bırakır.",
        "Sonra ikinci tur yapalım. Bu kez çocuğumuz yaptığı her parçadan sonra küçük bir işaret koyar.",
        "Günün sonunda kağıda birlikte bakıp “Benim yaptığım şeyleri gösterebilirim” cümlesini söyleyelim."
      ],
    },
    sign: { title: "Bu Benim İzim", text: "Bugün çocuğumuz yaptığı bir şeyi göstererek “Bunu ben yaptım.” der; biz de dikkatle bakalım." },
  },
  {
    day: 31, week: 5,
    title: "Gördüm Görmedim Sepeti",
    summary: "Tilki bir kesenin içine bir şey koyuyor ve Fındık'a soruyor: “İçinde ne var?” Fındık içini görmedi. Ne diyecek?",
    observe: "Bilmediği yerde “bilmiyorum” dedi.",
    story: { a: { scene: "Tilki küçük bir kesenin içine birkaç nesne koydu. Fındık kesenin dışından baktı ama içini görmedi. Tilki, “Sence içinde zil mi var, taş mı var?” diye sordu. Fındık bir süre düşündü. Sonra omuzlarını kaldırıp “Ben bakmadım. O yüzden bilmiyorum” dedi. Tilki keseyi açtı. İçinden küçük bir tahta parçası çıktı. Fındık gülüp “Demek bunu görmemişim” dedi." } },
    prep: {
      goal: "Çocuğumuz bilmediği bir şey için “Bilmiyorum.” demeyi dener.",
      needs: "İçi görünmeyen bir kese, kutu ya da çorap ve 3-4 küçük nesne.",
      say: "“Görmediğimiz bir şeyi bilebilir miyiz?”",
      avoid: "Tahmin etmeye zorlamak. “Bilmiyorum” cevabını küçümsemek.",
    },
    questions: [
      { q: "Fındık kesenin içini gördü mü?" },
      { q: "Bilmediğin bir şey sorulunca ne dersin?" },
    ],
    play: {
      title: "Gördüm Görmedim Sepeti", minutes: 10,
      steps: [
        "Küçük bir kese, kutu ya da içi görünmeyen bir çorap bulalım. İçine 3-4 küçük nesne koyalım.",
        "Çocuğumuza kutuyu açmadan gösterelim, sallayalım, eline verelim ve sesini dinletelim.",
        "“İçinde ne var?” diye sormadan önce “Bakmadan biliyor muyuz, yoksa tahmin mi ediyoruz?” diye soralım.",
        "Çocuğumuz bir şey söylerse bunu ayıralım. “Bunu gördün mü, yoksa tahmin mi ettin?” diye soralım.",
        "Bir kart ya da iki alan oluşturalım: “Gördüm” ve “Görmedim.” Çocuk söylediği şeyi uygun alana koyar.",
        "Sonra kutuyu açalım ve gerçekten içinde olan nesneyi birlikte inceleyelim.",
        "Bu oyunu birkaç tur tekrarlayalım. Bazen çocuk doğru tahmin etse bile “Doğru bildin ama önce görmemiştik” ayrımını koruyalım.",
        "Günün sonunda “Her şeyi biliyor gibi konuşmak zorunda değilim. Görmediysem bilmiyorum diyebilirim” cümlesini sade biçimde tekrar edelim."
      ],
    },
    sign: { title: "Bilmiyorum Demek", text: "Bugün bilmediğimiz bir soru gelirse biz de “Bilmiyorum, birlikte öğrenelim.” diyelim." },
  },
  {
    day: 32, week: 5,
    title: "Benim Seçim Yolum",
    summary: "Tilki yaprak yolundan gitmek istiyor. Fındık ise taşların yanındaki yolu seçmek istiyor. Fındık bunu söyleyebilecek mi?",
    observe: "Kendi seçimini açıkça ifade etti.",
    story: { a: { scene: "Fındık ile Tilki bahçede iki küçük yolun yanında duruyordu. Bir yol yaprakların yanından gidiyordu. Öteki yol taşların yanından gidiyordu. Tilki, “İstersen yaprak yolundan gidelim” dedi. Fındık biraz baktı. Sonra taşları gösterip “Ben bugün taşların yanından gitmek istiyorum” dedi. Tilki de “Tamam, sen bunu seçtin” dedi. Sonra birlikte o yoldan yürüdüler." } },
    prep: {
      goal: "Çocuğumuz kendi seçimini açıkça söylemeyi dener.",
      needs: "İki oyuncak, iki renk kâğıt ya da iki oturma yeri gibi iki seçenek.",
      say: "“Sen hangisini istiyorsun? Bize söyler misin?”",
      avoid: "Seçimini değiştirmeye çalışmak. Seçimine yorum yapmak.",
    },
    questions: [
      { q: "Fındık hangi yolu istiyor?" },
      { q: "Bir şeyi seçtiğinde bunu nasıl söylersin?" },
    ],
    play: {
      title: "Benim Seçim Yolum", minutes: 10,
      steps: [
        "Evde iki küçük seçenek hazırlayalım. Örneğin iki oyuncak, iki renk kağıt, iki oturma yeri ya da iki kısa oyun yolu.",
        "Bu iki seçeneği yan yana koyalım ve çocuğumuza hemen seçtirmeden önce biraz bakma zamanı verelim.",
        "Sonra “Hangisini istiyorsun?” diye soralım. Çocuğumuzun parmağıyla göstermesine ya da sözle söylemesine izin verelim.",
        "Seçim yaptıktan sonra “Bunu sen seçtin” diyerek seçimini görünür hale getirelim.",
        "İkinci turda seçenekleri değiştirelim. Bu kez küçük bir kararsızlık olursa hemen yönlendirmeyelim, biraz bekleyelim.",
        "Çocuğumuz başka birinin istediğini söylemeye çalışırsa “Senin içinden hangisi geliyor?” diye yumuşakça soralım.",
        "Seçilen şeyle birkaç dakika gerçekten oynayalım ya da orada vakit geçirelim. Seçim sonuç yaşar.",
        "Günün sonunda “Kendi seçtiğimi açıkça söyleyebilirim” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Benim Seçimim", text: "Bugün iki seçenek sunduğumuz her an çocuğumuz “Ben … seçiyorum.” diye seçimini söyler." },
  },
  {
    day: 33, week: 5,
    title: "Küçük Hata Tamir Masası",
    summary: "Fındık resim yaparken fırçası taşıyor ve kâğıdın kenarında bir leke oluyor. Fındık elini lekenin üstüne koyuyor. Ne yapmalı?",
    observe: "Küçük bir hatayı saklamadan gösterdi.",
    story: { a: { scene: "Fındık masada resim yapıyordu. Sarı boyayı alırken fırçası kağıdın kenarına taşınca küçük bir iz oluştu. Fındık önce elini o köşenin üstüne koydu. Sonra elini çekip Tilki'ye baktı ve “Burada küçük bir taşma oldu” dedi. Tilki kağıda baktı. Sonra ikisi bir bez, bir peçete ve yeni bir kağıt parçası alıp ne yapabileceklerine birlikte baktılar." } },
    prep: {
      goal: "Çocuğumuz küçük bir hatayı saklamadan göstermeyi dener.",
      needs: "Kâğıt, boya kalemi, peçete ve küçük bir bant.",
      say: "“Sence Fındık lekeyi saklamalı mı, göstermeli mi?”",
      avoid: "Hatayı büyütmek. Gösterdiğinde kızmak.",
    },
    questions: [
      { q: "Fındık lekeyi neden sakladı?" },
      { q: "Bir hata yapınca ne hissedersin?" },
    ],
    play: {
      title: "Küçük Hata Tamir Masası", minutes: 10,
      steps: [
        "Masaya bir kağıt, boya kalemi ya da kuru boya, bir peçete ve küçük bir bant koyalım.",
        "Çocuğumuzla birlikte kısa bir çizim yapalım. Çizerken acele etmeden bir süre resimde kalalım.",
        "Sonra oyunun doğal akışında küçük bir kayma, taşma ya da çizgi dışına çıkma olduğunda hemen düzeltmeyelim.",
        "Önce resme birlikte bakalım ve “Burada küçük bir şey oldu mu?” diye soralım.",
        "Çocuğumuz fark ederse bunu parmağıyla gösterir ve kısa bir cümle kurar. “Burada taştı” ya da “Burayı ben yamuk yaptım” gibi.",
        "Ardından üç küçük tamir seçeneği sunalım: silmek, üstüne yeni bir parça eklemek ya da olduğu gibi bırakmak.",
        "Çocuğumuz bir tamir yolu seçer ve yavaşça uygular. Son haline yeniden bakalım.",
        "Günün sonunda “Küçük bir hatayı göstermek, düzeltmeye yardım eder” cümlesini sade biçimde söyleyelim."
      ],
    },
    sign: { title: "Oldu ve Düzeltiriz", text: "Bugün küçük bir hata gösterildiğinde “Teşekkürler, birlikte düzeltiriz.” diyelim." },
  },
  {
    day: 34, week: 5,
    title: "Eksik Parça Masası",
    summary: "Tilki kapakları renklere göre diziyor ama sırada bir şey karışmış. Fındık fark edecek mi?",
    observe: "Eksik ya da karışan bir durumu fark edip söyledi.",
    story: { a: { scene: "Tilki küçük kapakları renklere göre dizerken Fındık da ona yardım ediyordu. Bir süre sonra mavi kapakların sırasında bir boşluk gördüler. Başka bir yerde ise iki kırmızı kapak yan yana duruyordu. Fındık eğildi, sıralara dikkatlice baktı ve “Burada bir mavi eksik. Burada da bir tane fazla kırmızı var” dedi. Sonra ikisi kapakların yerini değiştirip sırayı yeniden düzenledi." } },
    prep: {
      goal: "Çocuğumuz eksik ya da karışan bir durumu fark edip söylemeyi dener.",
      needs: "Renkli kapaklar, çorap çiftleri ya da kaşıklar.",
      say: "“Dikkatle bak, burada bir şey karışmış olabilir mi?”",
      avoid: "Hemen ipucu vermek. Bulamadığında acele ettirmek.",
    },
    questions: [
      { q: "Sırada ne karışmış?" },
      { q: "Bir şeyin eksik olduğunu nasıl anlarsın?" },
    ],
    play: {
      title: "Eksik Parça Masası", minutes: 10,
      steps: [
        "Renkli kapaklar, çorap çiftleri, kaşıklar ya da benzer eşyalardan küçük bir düzen hazırlayalım.",
        "Önce çocuğumuzla birlikte eşyaları bir kurala göre dizelim. Örneğin renk sırası, çiftler ya da küçükten büyüğe.",
        "Bu düzeni birkaç dakika birlikte inceleyelim ve nasıl durduğuna bakalım.",
        "Sonra biz fark ettirmeden bir eşyayı yer değiştirelim ya da bir parçayı eksiltelim.",
        "Çocuğumuza “Bir daha bakalım, burada aynı duran ve değişen yerler var mı?” diye soralım.",
        "Çocuk eksik ya da karışık yeri bulunca bunu parmağıyla gösterir ve kısa şekilde söyler.",
        "Ardından eşyaları yeniden doğru yere yerleştirir. İstersek ikinci turda değişikliği bu kez çocuğumuz yapsın, biz bulmaya çalışalım.",
        "Günün sonunda “Dikkatle bakınca eksik ve karışan şeyi fark edebilirim” cümlesini tekrar edelim."
      ],
    },
    sign: { title: "Gördüğümü Söylerim", text: "Bugün evde eksik ya da yanlış yerde duran bir şey görürsek birbirimize söyleyelim." },
  },
  {
    day: 35, week: 5,
    title: "Aslında Ben Kartları",
    summary: "Tilki oyuna devam etmek istiyor. Fındık ise biraz dinlenmek istiyor ama “Ben de devam ederim.” demek üzere. Ne demeli?",
    observe: "İçinden geçenle söylediği şeyi uyumlu hale getirdi.",
    story: { a: { scene: "Fındık ile Tilki minderlerin üstünde oturuyordu. Tilki, oyunu biraz daha sürdürmek istiyordu. Fındık ise biraz dinlenmek istiyordu ama önce “Ben devam ederim” diyecekti. Sonra durdu. Ellerini dizlerine koydu. Biraz düşündü ve “Aslında ben biraz oturmak istiyorum” dedi. Tilki de başını salladı. Sonra ikisi kısa bir dinlenme köşesi hazırladı." } },
    prep: {
      goal: "Çocuğumuz içinden geçeni olduğu gibi söylemeyi dener.",
      needs: "Malzeme gerekmez. Kısa bir oyun ve sakin bir köşe yeterli.",
      say: "“Sence Fındık gerçekten ne istiyor?”",
      avoid: "Söylediğini düzeltmek. Duygusunu yok saymak.",
    },
    questions: [
      { q: "Fındık gerçekte ne istiyor?" },
      { q: "İstediğini söylemek senin için kolay mı?" },
    ],
    play: {
      title: "Aslında Ben Kartları", minutes: 10,
      steps: [
        "İki basit durum hazırlayalım. Örneğin oynamaya devam etmek ya da biraz oturmak, su içmek ya da beklemek, çizmek ya da kitabı kapatmak gibi.",
        "Çocuğumuzla kısa bir oyun oynayalım ve sonra küçük bir duraklama anı oluşturalım.",
        "Bu anda “Şimdi hemen cevap verme, önce içine bakalım” diyerek birkaç saniye bekleyelim.",
        "Basit yüz kartları, el işaretleri ya da iki seçenek kartı kullanarak çocuğumuzun içinden geçeni seçmesini isteyelim.",
        "Çocuğumuz bir şey söyledikten sonra “Aslında başka bir şey mi istiyorsun, aynı mı?” diye yumuşakça soralım.",
        "Eğer çocuk fikrini değiştirirse bunu düzeltme gibi değil, fark etme gibi karşılayalım. “Tamam, şimdi bunu fark ettin” diyelim.",
        "Bu oyunu gün içinde 2-3 küçük anda tekrar edelim. Her seferinde uzun tutmayalım ama gerçekten durup fark etmeyi yaşatalım.",
        "Günün sonunda “Aslında ben…” diye başlayan kısa bir cümle kurmasına alan açalım ve bunu olduğu gibi kabul edelim."
      ],
    },
    sign: { title: "Aslında Ben", text: "Bugün akşam herkes “Aslında ben bugün … istedim.” diye bir cümle söyler; hepsini dinleyelim." },
  },

  /* ================= 6. HAFTA · SABIR ================= */
  {
    day: 36, week: 6,
    title: "Sıra Kabuğu",
    summary: "Fındık ile Salyangoz bahçede bir top buluyor. İkisi de topla oynamak istiyor. Fındık topu hemen almalı mı?",
    observe: "Sırasının gelmesini bekledi.",
    story: { a: { scene: "Fındık ile Salyangoz bahçede küçük bir top buldu. Fındık topu hemen almak istedi. Salyangoz da topa bakıyordu. Fındık elini uzattı, sonra durdu. “Önce sen mi istersin?” diye sordu. Salyangoz topu yavaşça yuvarladı. Sonra topu Fındık'a verdi. Biraz sonra top yine Salyangoz'a geldi. O gün Fındık, istediği şeyin her zaman hemen kendi sırasında olmayabileceğini fark etti." } },
    prep: {
      goal: "Çocuğumuz sırasının gelmesini beklemeyi dener.",
      needs: "Yumuşak bir top, yastık ya da peluş oyuncak.",
      say: "“Sence ikisi de nasıl oynayabilir?”",
      avoid: "Beklerken onu oyalamak için sürekli konuşmak. Sırayı çok uzatmak.",
    },
    questions: [
      { q: "İkisi de topu isteyince ne oldu?" },
      { q: "Sıranı beklerken neler yapabilirsin?" },
    ],
    play: {
      title: "Sıra Kabuğu", minutes: 10,
      steps: [
        "Karşılıklı oturalım ve yumuşak bir top, küçük yastık ya da peluş oyuncak seçelim.",
        "Nesneyi önce biz alalım ve “Şimdi bende” diyelim.",
        "Sonra yavaşça çocuğumuza verelim ve “Şimdi sende” diyelim.",
        "Bu sırayı birkaç tur aynı şekilde sürdürelim.",
        "Sonraki turlarda nesneyi hemen vermeyelim. 2–3 saniye bekleyip sonra verelim.",
        "Beklerken çocuğumuzdan ellerini dizinde ya da kucağında tutmasını isteyelim.",
        "Her turda “Sıra geliyor”, “Birazdan sende”, “Şimdi geçti” gibi kısa cümleler söyleyelim.",
        "Oyunun sonunda 5 tur boyunca sırayla verip alalım ve her turu birlikte sayalım.",
        "İstersek son turda bekleme süresini biraz daha uzatalım.",
        "Etkinliği “Bazen sabır, sıranın gelmesini beklemektir” cümlesiyle kapatalım."
      ],
    },
    sign: { title: "Sıra Sende", text: "Bugün bir şeyi paylaşırken karşımızdakine uzatıp “Sıra sende!” diyelim. Sıra bize geçince çocuğumuz da aynısını söyler." },
  },
  {
    day: 37, week: 6,
    title: "Yavaş Yol Arkadaşı",
    summary: "Fındık patikada zıplayarak hızlı hızlı yürüyor. Salyangoz ise çok geride kalıyor. Fındık ne yapmalı?",
    observe: "Başkasıyla aynı tempoda ilerlemeye çalıştı.",
    story: { a: { scene: "Fındık patikada zıp zıp yürüyordu. Salyangoz ise çok yavaş geliyordu. Fındık birkaç kez dönüp baktı. “Hadi ama, çok yavaşsın” diyecekti ama demedi. Bu kez kendi adımlarını küçülttü. Salyangoz'un yanına geçti. Birlikte yavaş yavaş yürüdüler. Yol uzamadı. Sadece biraz sakinleşti. O gün Fındık, herkesin aynı hızda gitmediğini öğrendi." } },
    prep: {
      goal: "Çocuğumuz başkasının hızına uymayı dener.",
      needs: "Yerde bir yol için bant, ip ya da minder.",
      say: "“Sence Fındık nasıl yürürse Salyangoz yanında kalabilir?”",
      avoid: "Yavaşlığı küçümseyen sözler. Yarışa dönüştürmek.",
    },
    questions: [
      { q: "Salyangoz neden geride kaldı?" },
      { q: "Yavaş yürüyen biriyle nasıl yürürsün?" },
    ],
    play: {
      title: "Yavaş Yol Arkadaşı", minutes: 10,
      steps: [
        "Yere bant, ip ya da minderlerle kısa bir yol hazırlayalım.",
        "Önce bu yolu normal hızda birlikte yürüyelim.",
        "Sonra “Şimdi hızlı Fındık gibi gidelim” deyip biraz daha hızlı yürüyelim.",
        "Ardından “Şimdi Salyangoz'la gidiyoruz” diyerek çok küçük ve yavaş adımlarla aynı yolu tekrar yürüyelim.",
        "Yolun bazı yerlerinde 2–3 saniye durup sonra devam edelim.",
        "Bir turda sessiz yürüyelim ve sadece ayak seslerimizi dinleyelim.",
        "Sonraki turda çocuktan bizim hızımıza değil, yavaş tempoya uyum sağlamasını isteyelim.",
        "İstersek yolun ortasına küçük bir durak noktası ekleyelim ve orada kısa bir süre bekleyelim.",
        "En sonda “Hızlı gitmek nasıldı, yavaş gitmek nasıldı?” diye soralım.",
        "Etkinliği “Bazen sabır, başkasının hızına uyum sağlamaktır” cümlesiyle kapatalım."
      ],
    },
    sign: { title: "Senin Hızında", text: "Bugün dışarıda yürürken bir süre ailenin en yavaş yürüyeninin hızında yürüyelim." },
  },
  {
    day: 38, week: 6,
    title: "Bir Daha Deneyelim Kulesi",
    summary: "Fındık taşları hızlıca üst üste koyuyor ve kule devriliyor. Fındık kaşlarını çatıyor: “Olmadı!” Şimdi ne yapmalı?",
    observe: "Olmayınca bir kez daha denedi.",
    story: { a: { scene: "Fındık ile Salyangoz küçük taşlardan bir kule yapıyordu. Fındık taşı hızlıca üst üste koydu. Kule eğildi ve düştü. Fındık kaşlarını çattı. “Olmadı” dedi. Salyangoz hemen konuşmadı. Sessizce bir taşı yanına çekti. Fındık ona baktı. Sonra bir taş daha aldı ve bu kez dikkatle koydu. Kule yine küçüktü ama ayakta kaldı. O gün Fındık, hemen olmadığında yeniden denemenin de sabır olduğunu gördü." } },
    prep: {
      goal: "Çocuğumuz bir şey olmayınca yeniden denemeyi dener.",
      needs: "Plastik bardak, blok ya da küçük kutular.",
      say: "“Sence Fındık kuleyi yeniden yapabilir mi?”",
      avoid: "Kuleyi onun yerine kurmak. “Ağlama, kolay” demek.",
    },
    questions: [
      { q: "Kule neden devrildi?" },
      { q: "Bir şey olmayınca sen ne yaparsın?" },
    ],
    play: {
      title: "Bir Daha Deneyelim Kulesi", minutes: 10,
      steps: [
        "Plastik bardak, blok ya da küçük kutularla bir kule kuralım.",
        "Önce 3 parçalık küçük bir kule deneyelim.",
        "Kule düşerse hemen biz düzeltmeyelim.",
        "Kısa bir durak verip “Bir daha deneyelim mi?” diyelim.",
        "İkinci denemede parçaları daha yavaş yerleştirmesini isteyelim.",
        "Gerekirse sadece ilk parçayı sabit tutmasına yardım edelim.",
        "Her denemede küçük ilerlemeleri görünür hale getirelim. “Bu kez ilk parça kaldı”, “Şimdi iki parça oldu” gibi.",
        "Kule tamamlanınca hemen bırakmayalım. Kısa bir bakma ve bekleme anı ekleyelim.",
        "Sonra istersek bir kule daha kuralım ve her parçadan önce bir nefes alalım.",
        "Etkinliği “Bazen sabır, hemen olmayınca yeniden denemektir” cümlesiyle kapatalım."
      ],
    },
    sign: { title: "Bir Daha", text: "Bugün bir şey olmadığında yumruğumuzu kaldırıp birlikte “Bir daha!” diyelim ve yeniden deneyelim." },
  },
  {
    day: 39, week: 6,
    title: "Ağır Ağır Yerleştirelim",
    summary: "Fındık mandalları ipe çok hızlı takıyor. Mandallar yere düşüyor, ip sallanıyor. Böyle olur mu?",
    observe: "Acele etmeden, dikkatle yaptı.",
    story: { a: { scene: "Fındık küçük renkli mandalları bir ipin üstüne takıyordu. Çok hızlı davranınca iki mandal yere düştü. Fındık elini hızla uzatınca bu kez ip de sallandı. Salyangoz başını eğip sessizce bekledi. Fındık derin bir nefes aldı. Sonra bir mandalı yavaşça tuttu, dikkatle taktı. Bu kez mandal düşmedi. O gün Fındık, yavaş olmanın bazen işi daha güzel yaptığını fark etti." } },
    prep: {
      goal: "Çocuğumuz acele etmeden dikkatle yapmayı dener.",
      needs: "Mandal, düğme ya da küçük kâğıt parçaları ve iki kap.",
      say: "“Sence Fındık nasıl yaparsa mandallar düşmez?”",
      avoid: "Hız için süre tutmak. Yavaş kaldığında sabırsızlık göstermek.",
    },
    questions: [
      { q: "Mandallar neden düştü?" },
      { q: "Yavaş yapınca ne değişir?" },
    ],
    play: {
      title: "Ağır Ağır Yerleştirelim", minutes: 10,
      steps: [
        "Mandal, küçük kağıt parçaları, düğme ya da benzeri nesneler hazırlayalım.",
        "Bunları bir kaptan alıp başka bir alana tek tek taşıma oyunu kuralım.",
        "İlk turda biraz hızlı yapmasına izin verelim.",
        "Sonra birlikte bakalım. Düşen ya da karışan oldu mu?",
        "İkinci turda “Şimdi ağır ağır yapıyoruz” diyelim.",
        "Her nesneyi almadan önce kısa bir durak verelim.",
        "Nesneyi al, yavaşça taşı, yerine bırak akışını tekrar edelim.",
        "Her yerleştirmeden sonra 1 saniye kadar bekleyelim.",
        "Sonunda bütün nesneleri tekrar toplayıp aynı yavaş düzenle bir tur daha yapalım.",
        "Etkinliği “Bazen sabır, acele etmeden dikkatli yapmaktır” cümlesiyle kapatalım."
      ],
    },
    sign: { title: "Ağır Ağır", text: "Bugün su dökerken ya da bir şey taşırken birlikte “Ağır ağır…” diye fısıldayalım." },
  },
  {
    day: 40, week: 6,
    title: "Küçük Adım Yolu",
    summary: "Fındık yerdeki kocaman yapboza bakıyor ve “Bu çok büyük, ben bunu yapamam.” diyor. Gerçekten yapamaz mı?",
    observe: "Bir görevi küçük adımlarla tamamlanana kadar sürdürdü.",
    story: { a: { scene: "Fındık yerde duran uzun bir yapboza baktı. “Bu çok büyük, ben bunu yapamam” dedi. Salyangoz yapbozun yanına geldi. Bir parçaya dokundu. Sonra bir tane daha. Fındık önce tüm resmi görmek istedi ama sonra sadece bir köşeden başladı. Bir parça, sonra bir parça daha derken küçük bölüm tamamlandı. O gün Fındık, büyük görünen işlerin küçük adımlarla bitebildiğini öğrendi." } },
    prep: {
      goal: "Çocuğumuz büyük bir işi küçük adımlarla sürdürmeyi dener.",
      needs: "Bir yapboz ya da oyuncak toplama gibi küçük adımlara bölünebilecek bir iş.",
      say: "“Sence Fındık nereden başlayabilir?”",
      avoid: "İşin tamamını hemen bitirmesini beklemek. Adımları onun yerine yapmak.",
    },
    questions: [
      { q: "Fındık neden “Yapamam” dedi?" },
      { q: "Büyük bir iş seni korkutunca ne yapabilirsin?" },
    ],
    play: {
      title: "Küçük Adım Yolu", minutes: 10,
      steps: [
        "Küçük bir görev seçelim. Oyuncak toplama, minder düzeltme, kitapları dizme ya da yapboz tamamlama gibi bir şey olabilir.",
        "Bu görevi tek parça halinde vermeyelim. 4 ya da 5 küçük adıma bölelim.",
        "İlk adımı söyleyelim ve tamamlanınca “Bir adım bitti” diyelim.",
        "Sonra ikinci adıma geçelim.",
        "Her adım arasında kısa bir nefes arası verelim.",
        "Çocuk işi büyük görürse bütün görevi değil, sadece sıradaki adımı hatırlatalım.",
        "Üçüncü adımdan sonra geriye kalanları birlikte sayalım.",
        "Son adım tamamlanınca baştan sona nasıl ilerlediğimize birlikte bakalım.",
        "İstersek aynı yöntemle ikinci bir mini görev daha yapalım.",
        "Etkinliği “Bazen sabır, büyük işi küçük adımlarla sürdürmektir” cümlesiyle kapatalım."
      ],
    },
    sign: { title: "Küçük Adım", text: "Bugün büyük görünen bir işi birlikte küçük adımlara bölelim ve her adımı bitirince parmağımızı kaldıralım." },
  },
  {
    day: 41, week: 6,
    title: "Beklerken Nefes İzi",
    summary: "Fırından mis gibi kokular geliyor ama kurabiyeler henüz hazır değil. Fındık yerinde duramıyor. Beklerken ne yapabilir?",
    observe: "Beklerken kendini sakinleştirmeyi denedi.",
    story: { a: { scene: "Fındık, fırından çıkacak kurabiyeleri bekliyordu. Mis gibi kokular geliyordu ama kurabiyeler daha hazır değildi. Fındık yerinde kıpırdanmaya başladı. “Ne zaman olacak?” diye sordu. Salyangoz pencerenin önünde sessizce duruyordu. Fındık onun kıvrımlı izine baktı. Sonra nefesini yavaşça alıp verdi. Bir nefes, bir nefes daha... Beklemek yine kolay değildi ama artık biraz daha sakindi." } },
    prep: {
      goal: "Çocuğumuz beklerken kendini sakinleştirmeyi dener.",
      needs: "Bir kâğıt ve kalem. Kâğıda kıvrımlı bir salyangoz izi çizeceğiz.",
      say: "“Bir şeyi beklerken içinde neler olur?”",
      avoid: "Bekleme süresini sürekli hatırlatmak. Sabırsızlığı ayıplamak.",
    },
    questions: [
      { q: "Fındık neden kıpırdanıyor?" },
      { q: "Sen bir şeyi beklerken ne yaparsın?" },
    ],
    play: {
      title: "Beklerken Nefes İzi", minutes: 10,
      steps: [
        "Kağıda büyük bir salyangoz izi ya da kıvrımlı bir yol çizelim.",
        "Çocuk parmağını yolun başına koyar.",
        "Parmağını ilerletirken burnundan nefes alır, kıvrımın sonunda ağzından nefes verir.",
        "İlk turu birlikte örnek olarak yapalım.",
        "İkinci turda tek başına dener.",
        "Sonra oyuna küçük bekleme anları ekleyelim. Parmağı durur, 2 saniye bekler, sonra devam eder.",
        "Üçüncü turda “Beklerken elimiz ne yapıyor, nefesimiz ne yapıyor?” diye fark ettirelim.",
        "Ardından sevdiği küçük bir nesneyi hemen vermeden önce bu nefes yolunu bir tur daha tamamlayalım.",
        "İstersek ikinci bir salyangoz yolu çizip bir tur daha yapalım.",
        "Etkinliği “Bazen sabır, beklerken kendimizi sakinleştirmektir” cümlesiyle kapatalım."
      ],
    },
    sign: { title: "Salyangoz Nefesi", text: "Bugün bir şeyi beklerken parmağımızla havaya kıvrımlı bir iz çizelim ve birlikte yavaşça nefes alıp verelim." },
  },
  {
    day: 42, week: 6,
    title: "Hazır Olunca Açılır",
    summary: "Masada kapalı bir kutu var. Üstünde “Önce üç işi bitir, sonra aç.” yazıyor. Fındık kutuyu hemen açmak istiyor. Ne yapmalı?",
    observe: "Zamanı gelince yapılan şeyi bekleyebildi.",
    story: { a: { scene: "Fındık masanın üstünde kapalı küçük bir kutu gördü. Kutunun içinde ne olduğunu çok merak etti. Hemen açmak istedi. Salyangoz kutunun yanında durdu. Kutunun üstünde küçük bir işaret vardı: “Önce üç şeyi tamamla, sonra aç.” Fındık önce su bardağını yerine koydu, sonra minderini düzeltti, sonra kitabını kapattı. Son işi de bitirince kutuyu açtı. İçinden küçük bir çıkartma çıktı. O gün Fındık, bazı şeylerin kendi zamanı gelince açıldığını öğrendi." } },
    prep: {
      goal: "Çocuğumuz zamanı gelince yapılacak bir şeyi beklemeyi dener.",
      needs: "Küçük bir kutu ve içine minik bir sürpriz.",
      say: "“Sence Fındık kutuyu ne zaman açmalı?”",
      avoid: "Beklemeyi çok uzatmak. Kutuyu ödül-ceza aracı yapmak.",
    },
    questions: [
      { q: "Kutunun üstünde ne yazıyor?" },
      { q: "Beklediğin bir şey olunca ne hissedersin?" },
    ],
    play: {
      title: "Hazır Olunca Açılır", minutes: 10,
      steps: [
        "Küçük bir kutunun içine minik bir sürpriz koyalım.",
        "Kutuyu görünür bir yere koyalım ama hemen açmayalım.",
        "Önce 3 küçük görev belirleyelim. Örneğin kitabı yerine koymak, kalemi toplamak, oyuncağı sepete atmak gibi.",
        "Görevleri tek tek söyleyelim.",
        "İlk görev bitince kutuya sadece bakalım ama açmayalım.",
        "İkinci görev bitince kutuyu elimize alalım ama yine açmayalım.",
        "Üçüncü görevden önce “Bir tane kaldı” diyelim.",
        "Son görev de bitince kısa bir bekleme daha ekleyelim ve “Şimdi hazır oldu” diyelim.",
        "Kutuyu birlikte yavaşça açalım.",
        "Etkinliği “Bazen sabır, zamanı gelince açılacak şeyi beklemektir” cümlesiyle kapatalım."
      ],
    },
    sign: { title: "Zamanı Gelince", text: "Bugün bir şeyi beklerken “Zamanı gelince!” diyelim; zamanı gelince de birlikte sevinelim." },
  },

  /* ================= 7. HAFTA · DOSTLUK ================= */
  {
    day: 43, week: 7,
    title: "Yan Yana Başlama Köşesi",
    summary: "Fındık, Köpek'i yaprakların yanında görüyor ve ona koşmak istiyor. Ama Köpek sessizce yapraklara bakıyor. Fındık nasıl yaklaşmalı?",
    observe: "Birine yavaşça ve yan yana yaklaşabildi.",
    story: { a: { scene: "Fındık sabah köpeği biraz ileride gördü. Köpek yerde duran yapraklara bakıyordu. Fındık onu görünce hemen üstüne koşmadı. Önce yavaşladı. Sonra köpeğin yanına küçük adımlarla yaklaştı. Tam dibine girmedi. Yanında durabileceği küçük bir yer buldu. Bir süre ikisi de sessizce yapraklara baktı. Sonra köpek kuyruğunu salladı. Fındık da gülümsedi. O gün ikisi, dostluğun bazen yan yana durarak başlamayı bilmek olduğunu fark etti." } },
    prep: {
      goal: "Çocuğumuz birine yavaşça ve yan yana yaklaşmayı dener.",
      needs: "İki yastık ya da minder.",
      say: "“Sence Fındık, Köpek'in yanına nasıl gitmeli?”",
      avoid: "Yaklaşmaya zorlamak. Utandığında onu öne itmek.",
    },
    questions: [
      { q: "Köpek ne yapıyor?" },
      { q: "Yeni biriyle tanışırken nasıl yaklaşırsın?" },
    ],
    play: {
      title: "Yan Yana Başlama Köşesi", minutes: 10,
      steps: [
        "Evde yan yana oturulabilecek küçük bir alan seçelim. Bir köşeye iki yastık ya da minder koyalım.",
        "Yastıklardan birini “Fındık'ın yeri”, diğerini “Köpek'in yeri” olarak söyleyelim.",
        "Önce biz köpek olalım. Seçtiğimiz yerde sessizce oturalım ve bir nesneye bakalım.",
        "Çocuğumuzdan hemen koşmadan bize nasıl yaklaşacağını göstermesini isteyelim.",
        "Çocuk yaklaşınca “Yanımda duracak küçük bir yer bulabilir misin?” diyelim.",
        "Çocuk kendine bir yer seçip oturduktan sonra 15–20 saniye birlikte aynı nesneye sessizce bakalım.",
        "Sonra rolleri değiştirelim. Bu kez çocuk oturur, biz yavaşça yaklaşalım.",
        "En sonda birlikte bu köşeye bir isim verelim. Örneğin “Yan Yana Köşesi” ya da “Dost Köşesi” gibi."
      ],
    },
    sign: { title: "Yan Yana", text: "Bugün birlikte bir şey izlerken ya da yemek yerken bir süre yan yana, omuz omuza oturalım." },
  },
  {
    day: 44, week: 7,
    title: "Birlikte Ritim Yolu",
    summary: "Fındık ile Köpek masaya vurarak ses çıkarıyor. Ama sesler karmakarışık. Birlikte bir ritim tutturabilecekler mi?",
    observe: "Birlikte vakit geçirmeye istek gösterdi.",
    story: { a: { scene: "Fındık ile köpek mutfak masasının yanında duruyordu. Masada iki tahta kaşık vardı. Fındık kaşıklardan birini aldı. Köpek de patisiyle masaya hafifçe dokundu. Fındık bir tık yaptı. Köpek de bir tık yaptı. Sonra ikisi biraz yavaş, biraz hızlı denedi. Sesler bazen aynı anda çıktı, bazen sırayla geldi. Ama ikisi de birbirini dinleyince küçük bir ritim oluştu. O gün Fındık, dostluğun bazen birlikte aynı tempoda kalmak olduğunu düşündü." } },
    prep: {
      goal: "Çocuğumuz biriyle birlikte vakit geçirmeyi ve ona uymayı dener.",
      needs: "İki tahta kaşık, iki kutu ya da iki karton rulo.",
      say: "“Sence ikisi birlikte nasıl güzel bir ses çıkarabilir?”",
      avoid: "Ritmi doğru-yanlış diye değerlendirmek. Çok uzun tutmak.",
    },
    questions: [
      { q: "Sesler neden karıştı?" },
      { q: "Arkadaşınla birlikte oynamayı en çok neyle seversin?" },
    ],
    play: {
      title: "Birlikte Ritim Yolu", minutes: 10,
      steps: [
        "Masaya ya da yere ses çıkarabilecek iki güvenli nesne koyalım. İki kaşık, iki kutu ya da iki karton rulo olabilir.",
        "Birini biz alalım, birini çocuğumuza verelim.",
        "Önce tek tek deneyelim. Hangi ses çıkıyor, birlikte dinleyelim.",
        "Sonra biz bir kez vuralım, çocuk da bir kez vurur. Bir süre sırayla devam edelim.",
        "Ardından “Şimdi aynı anda yapalım” diyelim ve 3–4 kez birlikte ritim çıkaralım.",
        "Biraz yavaş, biraz hızlı deneyelim. Tempo değişince ne olduğunu fark edelim.",
        "İstersek küçük bir yürüyüş ekleyelim. İki adım atıp bir ses çıkaralım.",
        "En sonda “Bizim dostluk ritmimiz buydu” diyerek kısa bir son ritim yapalım."
      ],
    },
    sign: { title: "Dostluk Ritmi", text: "Bugün birbirimizi görünce aileye özel kısa bir ritim çalalım: iki el çırpma, bir dize vurma." },
  },
  {
    day: 45, week: 7,
    title: "Sıra Taşı Oyunu",
    summary: "Fındık da Köpek de kırmızı topla oynamak istiyor. Top bir tane. Oyun nasıl sürecek?",
    observe: "Sıra alarak ya da paylaşarak oyunu sürdürdü.",
    story: { a: { scene: "Fındık ile köpek yerde duran kırmızı topu gördü. Fındık topu almak istedi. Köpek de topa bakıyordu. Fındık topu hemen kucağına alıp saklamadı. Yerde duran küçük taşı eline aldı ve düşündü. Önce top birinde durdu, sonra küçük taş öbürüne geçti. Taş kimin elindeyse sıra ondaysa top da onda kaldı. Biraz sonra top yeniden el değiştirdi. Oyun böyle uzayıp gitti. O gün Fındık, dostlukta bazen sıranın dolaşmasının oyunu güzelleştirdiğini anladı." } },
    prep: {
      goal: "Çocuğumuz sıra alarak ve paylaşarak oyunu sürdürmeyi dener.",
      needs: "Tek bir oyuncak ve “sıra taşı” olacak bir düğme ya da kapak.",
      say: "“Top bir tane. Sence ikisi de nasıl oynar?”",
      avoid: "Kimin önce başlayacağını biz belirlemek. Sırayı adaletsiz uzatmak.",
    },
    questions: [
      { q: "Top bir taneyken ne oluyor?" },
      { q: "Sıra nasıl belli olabilir?" },
    ],
    play: {
      title: "Sıra Taşı Oyunu", minutes: 10,
      steps: [
        "Tek bir oyuncak seçelim. Top, araba, pelüş ya da sevilen bir nesne olabilir.",
        "Küçük bir taş, düğme ya da kapak bulalım. Buna “Sıra Taşı” diyelim.",
        "Çocuğumuza oyuncak ile sıra taşının farklı görevleri olduğunu anlatalım. Oyuncakla oynanır, taş sırayı gösterir.",
        "İlk turda oyuncak çocukta olsun, sıra taşı bizde durur. Kısa bir süre çocuk oyuncakla oynar.",
        "Sonra sıra taşını çocuğa verelim, oyuncağı biz alalım. “Şimdi sıra bende, sonra yine sana gelecek” diyelim.",
        "Bu değişimi birkaç kez sakin biçimde tekrarlayalım. Her tur biraz zaman verelim, hemen el değiştirmeyelim.",
        "İkinci turda çocuktan taş kimin elindeyse sıranın onda olduğunu söylemesini isteyelim.",
        "En sonda sıra taşını ortaya koyup “Bugün sıra dolaştı ve oyun sürdü” diyerek oyunu kapatalım."
      ],
    },
    sign: { title: "Sıra Taşı", text: "Bugün akşam bir oyunda küçük bir taşı sıra işareti olarak kullanalım; taş kimdeyse sıra ondadır." },
  },
  {
    day: 46, week: 7,
    title: "İz Peşinde Dostluk",
    summary: "Fındık, Köpek'i arıyor ama bulamıyor. Odada kaymış bir minder, bir ip parçası ve bir top var. Bunlar ipucu olabilir mi?",
    observe: "Bir arkadaşının duygusunu ya da halini fark etti.",
    story: { a: { scene: "Fındık odanın içinde köpeği arıyordu. Köpek bir şey söylemedi ama yerde küçük izler vardı. Bir minder biraz kaymıştı. Kapının yanında bir ip parçası duruyordu. Masanın altına yakın bir yerde küçük top görünüyordu. Fındık durup etrafına dikkatle baktı. Köpeğin nereye gittiğini anlamaya başladı. İzleri izleyince köpeği pencerenin yanında buldu. İkisi orada birlikte dışarı baktı. O gün Fındık, dostluğun bazen konuşmadan da fark etmek olduğunu hissetti." } },
    prep: {
      goal: "Çocuğumuz bir arkadaşının izini ve durumunu fark etmeyi dener.",
      needs: "Bir pelüş oyuncak ve kurdele, kapak, kâğıt gibi 3-4 ipucu.",
      say: "“Sence Köpek nereye gitmiş olabilir?”",
      avoid: "İpuçlarını hemen göstermek. Oyunu yarışa çevirmek.",
    },
    questions: [
      { q: "Fındık hangi ipuçlarını görebilir?" },
      { q: "Arkadaşının üzgün olduğunu nasıl anlarsın?" },
    ],
    play: {
      title: "İz Peşinde Dostluk", minutes: 10,
      steps: [
        "Evde bir köşeye küçük bir hedef belirleyelim. Bu bir pelüş, top ya da sevilen bir nesne olabilir.",
        "O nesneye giden yolda 3–4 küçük ipucu yerleştirelim. Kaymış bir minder, bir kurdele, bir kapak ya da bir kâğıt gibi.",
        "Çocuğumuza “Bugün izlere bakacağız” diyelim. İpuçlarını hemen göstermeyelim.",
        "İlk ipucunu fark etmesi için birlikte etrafa yavaşça bakalım.",
        "Her bulduğu ipucunda “Bu bize nereye bakmamızı söylüyor olabilir?” diye soralım.",
        "İpuçlarını takip ederek hedef nesneye doğru ilerleyelim.",
        "Nesneyi bulduğumuzda hemen bitirmeyelim. Orada 20–30 saniye durup birlikte bakalım ya da dokunalım.",
        "Sonunda çocuğumuzdan en çok hangi izi fark ettiğini seçmesini isteyelim."
      ],
    },
    sign: { title: "Seni Fark Ettim", text: "Bugün bir aile üyesinin yüzüne bakıp “Bugün mutlu/yorgun görünüyorsun.” gibi fark ettiğimizi söyleyelim." },
  },
  {
    day: 47, week: 7,
    title: "Bozulsa da Yeniden",
    summary: "Fındık ile Köpek kutulardan bir yol kuruyor. Tam oyun güzelleşirken Fındık'ın kolu çarpıyor ve yol bozuluyor. Ne olacak?",
    observe: "Birlikte yapılan bir işi tamamlamaya katıldı.",
    story: { a: { scene: "Fındık ile köpek kutulardan küçük bir yol yapıyordu. Bir kutu köprü olacaktı, biri tünel olacaktı. Tam oyun güzelleşirken Fındık'ın kolu bir kutuya değdi. Yolun bir kısmı bozuldu. Fındık önce durdu. Köpek de yola baktı. Sonra Fındık kutuları dağıtıp bırakmadı. Eğildi, parçaları yeniden topladı. Bu kez köprü başka yere geldi, tünel biraz yana kaydı. Oyun yine kuruldu. Köpek de yanına oturdu. O gün Fındık, dostlukta bazen bozulunca yeniden kurmanın önemli olduğunu gördü." } },
    prep: {
      goal: "Çocuğumuz bozulan bir oyunu arkadaşıyla yeniden kurmayı dener.",
      needs: "Kutular, bardaklar, bloklar ya da yastıklar.",
      say: "“Sence oyun bozulunca bitti mi?”",
      avoid: "Bozan kişiyi suçlamak. Yolu onun yerine kurmak.",
    },
    questions: [
      { q: "Yol neden bozuldu?" },
      { q: "Oyun bozulunca arkadaşınla ne yaparız?" },
    ],
    play: {
      title: "Bozulsa da Yeniden", minutes: 10,
      steps: [
        "Kutular, bardaklar, bloklar ya da yastıklarla yere küçük bir yol kuralım.",
        "Bu yolda bir köprü, bir tünel ya da geçilecek bir durak olsun.",
        "Kurulum bittikten sonra çocuktan kısa bir süre yola bakmasını ve neyin nerede olduğunu söylemesini isteyelim.",
        "Sonra çok küçük bir aksama oluşturalım. Bir parçayı hafifçe yana kaydıralım ya da düşürelim.",
        "Çocuğumuza hemen düzeltmesini söylemeyelim. Önce neyin değiştiğini fark etmesini bekleyelim.",
        "Ardından “Bunu yeniden nasıl kurabiliriz?” diye soralım.",
        "Çocuk yeniden kurarken aynı şekilde yapmak zorunda olmadığını söyleyelim. Yeni bir yol da olabilir.",
        "En sonda kurulan yeni yolu birlikte deneyelim ve “Bozuldu ama yine oldu” cümlesiyle bitirelim."
      ],
    },
    sign: { title: "Yeniden Kurarız", text: "Bugün bir oyun ya da iş bozulursa birlikte “Bozuldu ama yeniden kurarız!” diyelim." },
  },
  {
    day: 48, week: 7,
    title: "Küçük Onarma Seçimi",
    summary: "Fındık bir kâğıdı hızlıca çekiyor ve Köpek'in önündeki düzen kayıyor. Köpek durup bakıyor. Fındık ne yapabilir?",
    observe: "Arkadaşını üzen küçük bir şeyi düzeltti.",
    story: { a: { scene: "Fındık ile köpek yerde kâğıtların üzerinde oyun oynuyordu. Fındık kâğıtlardan birini hızlıca çekince köpeğin önündeki düzen kaydı. Köpek bir an durdu. Fındık da elindeki kâğıda baktı. Sonra “Bunu düzeltebilirim” der gibi yeniden yaklaştı. Kâğıdı yerine koydu, birini düzeltti, birini yeniden yan yana getirdi. Köpek de sessizce bekledi. Az sonra oyun yeniden başladı. O gün Fındık, dostlukta bazen uzun sözlerden çok küçük bir düzeltmenin işe yaradığını öğrendi." } },
    prep: {
      goal: "Çocuğumuz arkadaşını üzen küçük bir şeyi düzeltmeyi dener.",
      needs: "Kâğıt, kapak ya da bloklarla kurulacak basit bir düzen.",
      say: "“Sence Fındık bunu nasıl düzeltebilir?”",
      avoid: "Özür dilemeye zorlamak. Uzun açıklamalar yapmak.",
    },
    questions: [
      { q: "Köpek neden durdu?" },
      { q: "Arkadaşını üzdüğünde ne yapabilirsin?" },
    ],
    play: {
      title: "Küçük Onarma Seçimi", minutes: 10,
      steps: [
        "Kâğıt, kapak, blok ya da küçük ev eşyalarıyla basit bir düzen kuralım. Örneğin iki sıra kapak, küçük bir yol ya da eşleme alanı olabilir.",
        "Çocukla bu düzene kısa süre birlikte bakalım ve neyin nerede olduğunu fark edelim.",
        "Sonra biz çok küçük bir değişiklik yapalım. Bir parçayı kaydıralım ya da yerini değiştirelim.",
        "Çocuğumuza “Burada bir şey değişti mi?” diye soralım.",
        "Eğer fark ederse “Bunu nasıl onarabiliriz?” diye soralım.",
        "Çocuğumuza birkaç seçenek sunalım. Yerine koymak, yanına eklemek, yeniden dizmek ya da birlikte düzeltmek gibi.",
        "Çocuk bir seçim yaptıktan sonra onarımı tamamlaması için zaman verelim.",
        "Sonunda “Bazen küçük bir düzeltme oyunu geri getirir” diyerek düzeni birlikte inceleyelim."
      ],
    },
    sign: { title: "Küçük Onarım", text: "Bugün birinin canı sıkılırsa birlikte küçük bir şey düzeltelim; bir eşyayı yerine koymak bile yeter." },
  },
  {
    day: 49, week: 7,
    title: "Dostluk İzi Panosu",
    summary: "Hafta bitiyor. Fındık ile Köpek birlikte neler yaptıklarını hatırlamaya çalışıyor. Hepsini nasıl saklayabilirler?",
    observe: "Hafta içindeki ortak anları hatırladı.",
    story: { a: { scene: "Hafta boyunca Fındık ile köpek birlikte pek çok şey yaptı. Bazen yan yana durdular, bazen sırayla oynadılar, bazen bir izi takip ettiler. Bir gün bozulan yolu yeniden kurdular. Bir gün de küçük bir şeyi düzelttiler. Haftanın sonunda Fındık yerde duran küçük parçaları topladı. Bir yaprak, bir kâğıt, bir çizgi, bir işaret... Köpek de yanına uzandı. Fındık bunları yan yana koyduğunda haftadan küçük bir iz kaldı. O gün ikisi, dostluğun birlikte kalan küçük şeyler de olduğunu gördü." } },
    prep: {
      goal: "Çocuğumuz arkadaşıyla yaşadığı ortak anları hatırlamayı dener.",
      needs: "Büyükçe bir kâğıt ya da karton, yaprak, kapak, kâğıt parçası gibi küçük şeyler.",
      say: "“Bu hafta birlikte en çok neyi sevdin?”",
      avoid: "Her etkinliği hatırlamasını beklemek. Panoyu güzel olsun diye düzeltmek.",
    },
    questions: [
      { q: "Fındık ile Köpek bu hafta neler yaptı?" },
      { q: "Sen bu hafta kimle neler yaptın?" },
    ],
    play: {
      title: "Dostluk İzi Panosu", minutes: 10,
      steps: [
        "Büyükçe bir kâğıt, karton ya da düz bir zemin hazırlayalım.",
        "Hafta içindeki etkinlikleri hatırlatacak küçük şeyler seçelim. Bir yaprak, bir kapak, bir çizim ya da küçük bir kâğıt parçası gibi.",
        "Çocuktan bu parçaları tek tek seçmesini isteyelim. Hepsini bizim seçmemiz gerekmez.",
        "Her parçayı koymadan önce “Bu bize neyi hatırlatıyor?” diye kısa kısa soralım.",
        "Parçaları yan yana mı, daire gibi mi, yol gibi mi dizmek istediğine çocuk karar verir.",
        "İsterse bazı yerlere çizgi, nokta ya da küçük işaretler ekler.",
        "Pano tamamlanınca birlikte biraz geriye çekilip bakalım. Hemen kaldırmayalım.",
        "En sonda panoya bir isim verelim. Örneğin “Dostluk İzi”, “Birlikte Yaptıklarımız” ya da “Fındık ve Köpek Haftası” gibi."
      ],
    },
    sign: { title: "Dostluk Panosu", text: "Panoyu evde görünür bir yere asalım. Akşam ona bakıp bugünün güzel bir anını birbirimize anlatalım." },
  },

  /* ================= 8. HAFTA · MERHAMET ================= */
  {
    day: 50, week: 8,
    title: "Durup Bakma Yaprağı",
    summary: "Fındık ile Geyik patikada yürürken yaprakları eğilmiş küçük bir bitki görüyor. Fındık hızla geçip gidecekti. Durmalı mı?",
    observe: "Birinin ya da bir şeyin zorlandığını fark etti.",
    story: { a: { scene: "Fındık ile geyik patikada yürüyordu. Bir taşın yanında yaprakları biraz aşağı eğilmiş küçük bir bitki gördüler. Fındık önce yürümeye devam edecekti. Sonra durdu. Eğildi ve dikkatlice baktı. “Bu bitki biraz zorlanıyor gibi” dedi. Geyik hemen koparmadı, çekmedi. Sadece Fındık'ın yanında durdu. İkisi bir süre sessizce baktı. Yaprağın biri kuruydu. Toprağı da biraz sert görünüyordu. Fındık o gün, bir şeyi sevmek için önce onu fark etmek gerektiğini düşündü." } },
    prep: {
      goal: "Çocuğumuz zorlanan bir canlıyı fark edip durup bakmayı dener.",
      needs: "Bir bitki, yaprak, çiçek ya da küçük bir dal.",
      say: "“Sence bu bitki nasıl hissediyor olabilir?”",
      avoid: "Hemen ne yapılacağını söylemek. Bitkiyi kopartmasına izin vermek.",
    },
    questions: [
      { q: "Bitkiye ne olmuş?" },
      { q: "Bir canlının zorlandığını nasıl anlarsın?" },
    ],
    play: {
      title: "Durup Bakma Yaprağı", minutes: 10,
      steps: [
        "Evin içinde ya da balkonda bir bitki, yaprak, çiçek ya da kuru dal bulalım. Gerçek bitki yoksa bir yaprak ya da küçük dal da olur.",
        "Çocuğumuza hemen konuşmadan önce sadece bakmayı önerelim. “Bir bakalım, burada ne görüyorsun?” diyelim.",
        "Bitkinin ya da yaprağın yanına çömelelim. 10 saniye kadar sessizce birlikte bakalım.",
        "Sonra sırayla küçük şeyler söyleyelim. “Yaprağı aşağı bakıyor”, “Toprağı kuru”, “Bir kenarı kıvrılmış” gibi.",
        "Çocuğumuzdan gördüğü 3 şeyi seçmesini isteyelim. İster söyler ister parmağıyla gösterir.",
        "Bir tabağın ya da kâğıdın üstünde “Fark Ettiklerimiz” köşesi yapalım. Çocuk isterse küçük bir yaprak, taş ya da dal koyar.",
        "Bir süre sonra aynı şeye tekrar bakalım. “İlk bakınca ne gördün, şimdi ne görüyorsun?” diye soralım.",
        "Günün sonunda “Bugün önce ne yaptık?” diye soralım ve “Önce durup baktık” cümlesini birlikte söyleyelim."
      ],
    },
    sign: { title: "Dur ve Bak", text: "Bugün dışarıda ya da evde bir bitkiye, böceğe ya da hayvana birlikte durup sessizce bakalım." },
  },
  {
    day: 51, week: 8,
    title: "Yavaş Adım Yolu",
    summary: "Kestane çimenlerin üstünde kıvrılmış uyuyor. Fındık ona koşarak gitmek istiyor. Böyle giderse ne olur?",
    observe: "Durup dikkatlice bakabildi ve yavaşça yaklaştı.",
    story: { a: { scene: "Fındık bir gün çimenlerin yanında kıvrılıp duran küçük bir kirpi gördü. Ona hemen koşmak istedi. Geyik başını hafifçe salladı. Fındık durdu. Sonra ayaklarını küçücük adımlarla atmaya başladı. Yaklaştıkça sesi de yavaşladı. Kirpi yerinden kıpırdamadı. Fındık onun yanına gelince çömeldi ama dokunmadı. Sadece sessizce baktı. O gün Fındık, bazen iyi bir şey yapmanın koşmak değil, yavaşlamak olduğunu öğrendi." } },
    prep: {
      goal: "Çocuğumuz dinlenen ya da ürken birine yavaşça yaklaşmayı dener.",
      needs: "Yerde kısa bir yol için bant ya da yastık, uyuyan rolü için bir pelüş.",
      say: "“Sence Fındık Kestane'ye nasıl yaklaşmalı?”",
      avoid: "Uyuyan birini “şaka” için uyandırmak. Hızlı koşmayı oyun yapmak.",
    },
    questions: [
      { q: "Kestane ne yapıyor?" },
      { q: "Biri uyurken nasıl davranırız?" },
    ],
    play: {
      title: "Yavaş Adım Yolu", minutes: 10,
      steps: [
        "Yere bant, ip ya da yastıklarla kısa bir yol hazırlayalım. Yol düz olabilir, küçük dönüşler de ekleyebiliriz.",
        "Yolun sonuna uyuyan bir oyuncak, pelüş ya da minder koyalım. “Dinleniyor” diyebiliriz.",
        "Önce normal yürüyelim. Sonra “Şimdi hızlı gidelim mi, yavaş mı?” diye soralım.",
        "Çocuktan ikinci denemede minicik adımlarla yürümesini isteyelim. Ayak sesini de azaltmaya çalışır.",
        "Yolun ortasında kısa bir durma noktası koyalım. Orada 5'e kadar birlikte sessizce sayalım.",
        "Yolun sonuna gelince çömelmesini isteyelim. Oyuncağa hemen dokunmaz, önce sadece bakar.",
        "İkinci turda farklı deneyelim. Bir tur biraz hızlı, bir tur çok yavaş gidelim. Hangisinde daha sakin olduğunu konuşalım.",
        "Günün sonunda “Bugün merhamet için bedenimiz ne yaptı?” diye soralım ve “Yavaşladık” cevabını birlikte bulalım."
      ],
    },
    sign: { title: "Pati Adımı", text: "Bugün evde uyuyan ya da dinlenen biri olursa parmak uçlarımızda “pati adımlarıyla” yürüyelim." },
  },
  {
    day: 52, week: 8,
    title: "Nazik Dokunuş Sepeti",
    summary: "Fındık yerdeki tüyü hızlıca almaya çalışıyor ama tüy uçup gidiyor. Bir yaprağı düzeltirken de çok sert dokunuyor. Nasıl dokunmalı?",
    observe: "Nazikçe yaklaşmayı ve dokunmayı denedi.",
    story: { a: { scene: "Fındık yerde duran küçük tüyü almak istedi. Ama elini hızlıca uzatınca tüy uçtu. Sonra bir yaprağı düzeltmek istedi. Bu kez parmakları çok sert geldi. Geyik, Fındık'ın yanına pamuk gibi yumuşak bir yosun bıraktı. Fındık önce ona dokundu. Sonra elini daha hafif kullandı. Bazı şeylere sert dokununca rahatsız olabileceğini fark etti. Bazı şeylere ise hiç dokunmamak daha doğruydu. O gün Fındık, merhametin elinde de yaşadığını düşündü." } },
    prep: {
      goal: "Çocuğumuz canlılara ve eşyalara nazikçe dokunmayı dener.",
      needs: "Bir sepet ve pamuk, sünger, fırça, bez, tahta blok gibi farklı dokular.",
      say: "“Sence her şeye aynı şekilde mi dokunuruz?”",
      avoid: "Sert dokunduğunda elini çekmek. Uzun açıklamalar yapmak.",
    },
    questions: [
      { q: "Tüy neden uçtu?" },
      { q: "Nazik eller nasıl dokunur?" },
    ],
    play: {
      title: "Nazik Dokunuş Sepeti", minutes: 10,
      steps: [
        "Bir sepete farklı dokular koyalım. Örneğin pamuk, sünger, küçük fırça, bez, kaşık, tahta blok ve yumuşak oyuncak gibi.",
        "Masaya ayrıca hafif şeyler koyalım. Yaprak, kâğıt parçası, tüy yerine hafif mendil parçası ve minik oyuncak gibi şeyler olabilir.",
        "Çocuğumuza önce her nesneye tek tek dokunmasını söyleyelim. “Bu sert mi, yumuşak mı?” diye soralım.",
        "Sonra hafif bir nesneyi seçelim. “Buna nasıl dokunursak rahat eder?” diye birlikte düşünelim.",
        "Pamukla, parmakla, kaşıkla ve bezle sırayla deneyelim. Hangisi daha uygun geliyor bakalım.",
        "Sonra “Hiç dokunmamak gereken bir şey var mı?” diye soralım. Çocuk seçim yapar.",
        "İki küçük alan oluşturalım: “Nazik Dokunuş” ve “Dokunmadan Bak”. Çocuk nesneleri uygun alana yerleştirir.",
        "Sonunda elini kalbinin üstüne koyup şu cümleyi söyleyelim: “Ellerim bazen hafif olur, bazen bekler.”"
      ],
    },
    sign: { title: "Nazik Eller", text: "Bugün bir eşyaya, bitkiye ya da birine dokunurken birlikte “Nazik eller.” diyelim." },
  },
  {
    day: 53, week: 8,
    title: "Ne İyi Gelir Masası",
    summary: "Fındık ile Geyik bir köşede boş bir kap, buruşmuş bir örtü ve devrilmiş bir sepet görüyor. Önce hangisine bakmalı?",
    observe: "Bir ihtiyaca yumuşak bir şekilde karşılık verdi.",
    story: { a: { scene: "Bir sabah Fındık ile geyik küçük açıklıkta dolaşırken bir köşede dağılmış şeyler gördüler. Bir kap boştu, yanındaki örtü buruşmuştu, küçük sepet de devrilmişti. Fındık hepsini aynı anda toplamaya koşmadı. Önce baktı. Sonra düşündü: “Burada önce ne iyi gelir?” Geyik hiçbir şey söylemedi. Fındık boş kaba su koymayı seçti. Sonra örtüyü düzeltti. En son sepeti yerine koydu. O gün Fındık, merhametin sadece istemek değil, neye ihtiyaç olduğunu anlamaya çalışmak olduğunu fark etti." } },
    prep: {
      goal: "Çocuğumuz neye ihtiyaç olduğunu düşünüp ona göre yardım etmeyi dener.",
      needs: "Boş bardak, küçük örtü, devrilmiş kutu gibi bakım isteyen birkaç eşya.",
      say: "“Sence burada önce ne iyi gelir?”",
      avoid: "Sırayı onun yerine belirlemek. Hepsini hızlıca toplatmak.",
    },
    questions: [
      { q: "Köşede neler dağınık?" },
      { q: "Biri üzgünken ona ne iyi gelir?" },
    ],
    play: {
      title: "Ne İyi Gelir Masası", minutes: 10,
      steps: [
        "Masaya ya da yere küçük bir bakım köşesi hazırlayalım. Boş bardak, küçük örtü, devrilmiş kutu, kuru görünen oyuncak saksı ve dağınık mendil gibi şeyler kullanabiliriz.",
        "Çocuğumuza “Burada birkaç şey var. Sence önce neye bakalım?” diye soralım.",
        "Birlikte 15-20 saniye hiçbir şeyi düzeltmeden sadece bakalım.",
        "Sonra 3 seçenek sunalım: su koymak, örtüyü düzeltmek, kutuyu kaldırmak. Çocuk ilk seçimini yapar.",
        "Seçtiği işi yapar. Sonra tekrar bakalım. “Şimdi sırada ne olabilir?” diyelim.",
        "İkinci ve üçüncü adımı da tamamlayalım ama sırayı çocuk belirler.",
        "İşler bitince önceki haliyle son halini karşılaştıralım. “Ne değişti?” diye soralım.",
        "Günün sonunda “Bugün iyi olmak için ne yaptık?” yerine “Neye önce baktık, neyi sonra seçtik?” diye soralım."
      ],
    },
    sign: { title: "Ne İyi Gelir?", text: "Bugün yorgun ya da üzgün görünen birine “Sana ne iyi gelir?” diye soralım." },
  },
  {
    day: 54, week: 8,
    title: "Küçük Bakım Sırası",
    summary: "Fındık saksıya bir kez su veriyor ve işinin bittiğini düşünüyor. Ama ertesi gün toprak yine kurumuş. Ne yapmalı?",
    observe: "Canlılara ya da eşyalara özenli davrandı.",
    story: { a: { scene: "Fındık, köşedeki saksının yaprağına bir kez su verince her şeyin hemen düzeleceğini düşündü. Ama geyik ertesi gün yine aynı saksının yanına geldi. Toprak biraz daha dikkat istiyordu. Fındık bu kez acele etmedi. Önce toprağa baktı, sonra azıcık su verdi, sonra pencerenin yanına koydu. Bir süre sonra tekrar dönüp kontrol etti. O gün Fındık, merhametin bazen tek bir hareket değil, küçük küçük ilgilenmek olduğunu öğrendi." } },
    prep: {
      goal: "Çocuğumuz bir canlıya ya da eşyaya düzenli olarak bakmayı dener.",
      needs: "Bir bitki ya da bakım yapılabilecek bir oyuncak bebek veya pelüş.",
      say: "“Sence bir bitkiye bir kez bakmak yeter mi?”",
      avoid: "Bakımı tamamen bizim yapmamız. Unuttuğunda kızmak.",
    },
    questions: [
      { q: "Toprak neden yine kurudu?" },
      { q: "Bakım isteyen neler biliyorsun?" },
    ],
    play: {
      title: "Küçük Bakım Sırası", minutes: 10,
      steps: [
        "Bir bitki, oyuncak bebek, pelüş ya da bakım yapılabilecek bir eşya seçelim.",
        "Çocuğumuza “Buna küçük bir bakım sırası yapacağız” diyelim.",
        "Birinci adımı birlikte belirleyelim: bakmak. Çocuk nesneye dikkatlice bakar.",
        "İkinci adımı seçelim. Örneğin az su vermek, tozunu silmek, örtüsünü düzeltmek ya da uygun yere koymak gibi.",
        "Üçüncü adımı ekleyelim: biraz beklemek. 1-2 dakika birlikte başka bir şey yapıp sonra geri dönelim.",
        "Tekrar yanına gelince “Şimdi yine bakalım” diyelim. Çocuk bir şey fark ederse söyler ya da gösterir.",
        "İsterse kağıda 3 küçük işaret koyar: baktım, ilgilendim, tekrar baktım.",
        "Günün sonunda bakım sırasını yeniden söyleyelim: “Önce baktık, sonra ilgilendik, sonra tekrar baktık.”"
      ],
    },
    sign: { title: "Bakım Saati", text: "Bugün sabah ve akşam aynı bitkiye ya da oyuncağa birlikte küçük bir bakım yapalım." },
  },
  {
    day: 55, week: 8,
    title: "Toparlama Yuva Oyunu",
    summary: "Rüzgâr esiyor ve küçük bir yuvanın dalları, yaprakları dağılıyor. Fındık “Bunu kim yaptı?” diye bakınıyor. Ama önemli olan bu mu?",
    observe: "Zorlanan birine yardımcı olmaya istek gösterdi.",
    story: { a: { scene: "Rüzgâr geçince küçük dallar ve yapraklar bir köşede karışmıştı. Fındık önce “Bunu kim yaptı?” diye bakındı. Sonra durdu. Geyik de sessizce yanına geldi. İkisi dalları ayırdı, yaprakları topladı, küçük yuva gibi duran köşeyi yeniden düzenledi. Fındık o sırada suçlu aramayı bıraktı. Çünkü bazen önemli olan önce düzeltmeye başlamaktı. O gün Fındık, merhametin bozulan şeyi birlikte toparlamak olduğunu düşündü." } },
    prep: {
      goal: "Çocuğumuz suçlu aramadan zorlanan birine yardım etmeyi dener.",
      needs: "Yastık, blok, mandal, kâğıt parçası ve küçük bir kutu.",
      say: "“Sence yuva dağılınca önce ne yapmalı?”",
      avoid: "Dağınıklığı birinin suçu gibi anlatmak. Çok büyük bir dağınıklık yapmak.",
    },
    questions: [
      { q: "Yuva neden dağıldı?" },
      { q: "Bir şey bozulunca suçlu aramak mı, düzeltmek mi iyi gelir?" },
    ],
    play: {
      title: "Toparlama Yuva Oyunu", minutes: 10,
      steps: [
        "Yastık, blok, mandal, kâğıt parçası ve küçük kutu gibi malzemelerle minik bir köşe hazırlayalım.",
        "Sonra o köşeyi hafifçe dağıtalım. Çok büyük bir dağınıklık yapmayalım. Çocuğun toparlayabileceği kadar olsun.",
        "Çocuğumuza “Burayı yeniden nasıl rahat hale getirebiliriz?” diye soralım.",
        "Önce malzemeleri ayırır. Yastıklar bir yana, küçük parçalar bir yana, kâğıtlar bir yana gider.",
        "Sonra seçtiği sıraya göre yerleştirir. İster yuva, ister dinlenme köşesi, ister küçük ev gibi kurar.",
        "Yerleştirirken acele etmemesi için arada kısa durup bakmasını söyleyelim. “Sence şimdi nasıl görünüyor?” diye soralım.",
        "İş bitince oyuncak bir hayvanı ya da pelüşü o alana yerleştirelim. “Şimdi burada daha rahat mı?” diye soralım.",
        "Günün sonunda çocuktan bir cümle alalım: “Bugün bozulan bir yeri yeniden düzenledim.”"
      ],
    },
    sign: { title: "Yuva Kuralım", text: "Bugün dağılan bir şey olursa “Kim yaptı?” yerine “Hadi birlikte düzeltelim.” diyelim." },
  },
  {
    day: 56, week: 8,
    title: "Özen İzleri Kutusu",
    summary: "Hafta boyunca Fındık birçok küçük iyilik yaptı. Ama hiçbirini göremiyor. İyiliklerin izi kalır mı?",
    observe: "Gün içinde gösterdiği küçük özenleri fark etti.",
    story: { a: { scene: "Fındık o hafta birçok küçük şey fark etmişti. Kimi zaman yavaş yürümüş, kimi zaman nazik dokunmuş, kimi zaman bir köşeyi düzeltmişti. Geyik yerde küçük izlere baktı ve gülümsedi. Fındık da düşündü: “Merhamet bazen tek bir anda olmaz. Gün içinde küçük küçük izler bırakır.” O gün Fındık, sadece bir kez değil, gün boyunca nereye özen gösterdiğini fark etmeye başladı. Bir yaprağı yerine koydu, su kabına baktı, dağılmış örtüyü düzeltti. Akşam olunca o küçük özenlerin hepsi sanki görünmeyen izler gibi arkasında kalmıştı." } },
    prep: {
      goal: "Çocuğumuz gün içinde gösterdiği küçük özenleri fark etmeyi dener.",
      needs: "Bir kutu ya da kavanoz ve düğme, nohut ya da taş gibi küçük nesneler.",
      say: "“Bugün kime ya da neye özen gösterdin?”",
      avoid: "Özenleri saymayı yarışa çevirmek. Az bulduğunda hayal kırıklığı göstermek.",
    },
    questions: [
      { q: "Fındık bu hafta nelere özen gösterdi?" },
      { q: "Senin bugünkü özenin neydi?" },
    ],
    play: {
      title: "Özen İzleri Kutusu", minutes: 10,
      steps: [
        "Küçük bir kutu, kavanoz ya da kase hazırlayalım. Adını “Özen İzleri Kutusu” koyalım.",
        "Yanına küçük kâğıtlar, nohut, düğme, taş ya da çıkartmalar koyalım.",
        "Çocuğumuza gün içinde bir şeye özen gösterdiğinde kutuya bir tane iz bırakabileceğini söyleyelim.",
        "Örnek verelim ama yönlendirmeyi az tutalım. Bir örtüyü düzeltmek, bitkiye bakmak, oyuncağı nazikçe yerine koymak ya da su kabını kontrol etmek gibi şeyler olabilir.",
        "Gün içinde 2-3 kez kutunun yanına dönelim. “Bugün bir özen izi var mı?” diye soralım.",
        "Her iz bırakıldığında kısa bir cümle kuralım. “Bunu fark ettin”, “Nazik davrandın”, “Bakıp düzelttin” gibi.",
        "Akşam kutuyu birlikte açalım ya da içindekilere bakalım. Her bir iz için ne olduğunu kısaca hatırlayalım.",
        "Günün sonunda haftayı bağlayalım: “Merhamet bazen küçük küçük görünür. Ama izleri çoğalır.”"
      ],
    },
    sign: { title: "Özen İzleri", text: "Bugün yaptığımız her küçük özen için kutuya bir düğme atalım. Akşam birlikte sayalım." },
  },

  /* ================= 9. HAFTA · ÖZGÜRLÜK ================= */
  {
    day: 57, week: 9,
    title: "Kendi Yolumu Seçerim",
    summary: "Fındık'ın önünde üç yol var: taşlı yol, çiçekli yol ve gölgeli yol. Kartal hangisini seçeceğini merak ediyor. Fındık nasıl karar verecek?",
    observe: "Kendi seçimini yaptı.",
    story: { a: { scene: "Fındık sabah yürüyüşe çıktığında önünde üç küçük yol gördü. Biri taşların yanından gidiyordu, biri çiçeklerin yanından gidiyordu, biri de gölgeli ağacın altından uzanıyordu. Kartal yukarıdan bakıp “Ben hepsini görüyorum ama bugün hangi yolu sen seçmek istersin?” dedi. Fındık biraz durdu. Yollara tek tek baktı. Taşlı yola baktı, çiçekli yola baktı, gölgeli yola baktı. Sonra gülümseyip çiçeklerin yanındaki yolu seçti. Yolda yürürken sarı bir yaprak buldu, yere düşen yumuşak bir tüy gördü ve küçük bir uğur böceğini fark etti. Kartal yanına inip “Bugün bu yolu sen seçtin” dedi. Fındık da mutlu mutlu başını salladı." } },
    prep: {
      goal: "Çocuğumuz kendi seçimini yapmayı dener.",
      needs: "Yerde üç yol için bant, ip ya da yastık.",
      say: "“Sen hangi yolu seçerdin?”",
      avoid: "Seçimini yönlendirmek. Seçtiği yolu eleştirmek.",
    },
    questions: [
      { q: "Yollar birbirinden nasıl farklı?" },
      { q: "Sen bugün neyi kendin seçtin?" },
    ],
    play: {
      title: "Kendi Yolumu Seçerim", minutes: 10,
      steps: [
        "Evde yere bant, ip, yastık ya da örtü kullanarak üç küçük yol hazırlayalım.",
        "Yollara küçük farklar ekleyelim. Birine kâğıt parçaları, birine yastık, birine oyuncak ya da kitap koyalım.",
        "Çocuğumuzu yolun başına çağıralım ve hemen yönlendirmeden önce üç yolu birlikte inceleyelim.",
        "“İstersen önce bakabiliriz, sonra birini seçebilirsin” diyerek acele ettirmeden bekleyelim.",
        "Çocuk bir yolu seçince o yolda yavaşça ilerler. Yürürken gördüğü şeyleri tek tek fark etmesine alan açalım.",
        "Yolun sonunda küçük bir nesne saklayalım. Çocuk seçtiği yolun sonunda onu bulur ve eline alır.",
        "İkinci turda isterse farklı bir yol daha seçmesine izin verelim. Böylece seçimin değişebileceğini de yaşar.",
        "Günün sonunda “Bugün hangi yolu sen seçtin?” diye soralım ve seçtiği yolu birkaç kelimeyle anlatmasını isteyelim."
      ],
    },
    sign: { title: "Ben Seçtim", text: "Bugün giyeceği tişört ya da okuyacağımız kitap gibi küçük bir şeyi çocuğumuz seçer ve “Ben seçtim.” der." },
  },
  {
    day: 58, week: 9,
    title: "İsterim, İstemem",
    summary: "Kartal, Fındık'a yaprak şapka, uzun dal, küçük çanta ve yumuşak bir tüy getiriyor. Fındık hepsini istemiyor. Bunu söyleyebilir mi?",
    observe: "İstemediği bir şeyi ifade etti.",
    story: { a: { scene: "Kartal bir gün Fındık için birkaç şey getirdi. Kocaman bir yaprak şapka, uzun bir dal, küçük bir çanta ve yumuşacık bir tüy. “Bunlardan hangilerini denemek istersin?” diye sordu. Fındık önce yaprak şapkayı başına koydu ama biraz sonra çıkardı. “Bunu istemedim” dedi. Sonra küçük çantayı omzuna taktı ve onu sevdi. Uzun dala baktı ama eline almak istemedi. Yumuşak tüyü ise yanağına değdirip gülümsedi. Kartal, Fındık'ın seçtiklerine de seçmediklerine de karışmadı. Fındık o gün, bazı şeylere “İsterim”, bazı şeylere “İstemem” diyebildiğini fark etti." } },
    prep: {
      goal: "Çocuğumuz istemediği bir şeyi rahatça söylemeyi dener.",
      needs: "Şapka, atkı, çanta, yumuşak bez gibi 4-5 eşya.",
      say: "“Bir şeyi istemediğinde bunu nasıl söylersin?”",
      avoid: "“Ama çok güzel” diye ısrar etmek. “İstemem” cevabına alınmak.",
    },
    questions: [
      { q: "Fındık hangilerini istedi, hangilerini istemedi?" },
      { q: "İstememek kötü bir şey mi?" },
    ],
    play: {
      title: "İsterim, İstemem", minutes: 10,
      steps: [
        "Masaya ya da yere 4-5 farklı eşya koyalım. Şapka, atkı, küçük çanta, yumuşak bez, oyuncak gibi şeyler olabilir.",
        "Çocuğumuza “Bunlara bakabiliriz, istersen bazılarını deneyebilirsin” diyelim.",
        "Önce bir eşyayı eline alıp kısaca incelemesine izin verelim. Nasıl hissettirdiğini hemen sormayalım, önce dener.",
        "Bir şeyi denedikten sonra “Bunu ister misin, istemez misin?” diye sade bir soru soralım.",
        "İstersek bir köşe “İsterim”, bir köşe “İstemem” alanı yapalım ve eşyaları buna göre ayırır.",
        "İkinci turda çocuk daha önce istemediği bir şeye yeniden bakmak isterse izin verelim. İstemiyorsa zorlamayalım.",
        "Etkinliği biraz uzatmak için eşyaları bir kez daha karıştıralım ve yeniden seçmesini isteyelim.",
        "Günün sonunda seçtiği iki şeyi ve istemediği iki şeyi gösterip “Bunları sen seçtin” diyerek kararını görünür kılalım."
      ],
    },
    sign: { title: "İsterim, İstemem", text: "Bugün çocuğumuza bir şey sunarken “İster misin?” diye soralım ve cevabına saygı gösterelim." },
  },
  {
    day: 59, week: 9,
    title: "Başka Türlü Yapabilirim",
    summary: "Kozalaklar sepete taşınacak. Kartal “Tek tek taşı.” diyor. Ama Fındık'ın aklına başka bir yol geliyor. Denemeli mi?",
    observe: "Kendi yöntemini denedi.",
    story: { a: { scene: "Fındık ile Kartal yerde duran birkaç hafif kozalak buldu. Bunları küçük sepete götürmeleri gerekiyordu. Kartal, “İstersen tek tek taşı” dedi. Fındık önce eline bir kozalak aldı ama sonra durdu. Bir yaprak buldu, kozalakları onun üstüne koydu ve yavaşça çekmeye başladı. Biraz sonra bunun da zor olduğunu fark etti. Bu kez iki kozalak aldı, sonra bıraktı, sonra küçük bir kutu bulup içine koydu. Kartal gülümseyip onu izledi. Fındık sonunda kendi denediği yolun daha iyi geldiğini gördü. O gün, bir işi yapmak için tek bir yol olmadığını öğrendi." } },
    prep: {
      goal: "Çocuğumuz bir işi kendi yöntemiyle yapmayı dener.",
      needs: "Mandal, top, çorap gibi hafif nesneler ve bir kutu ya da sepet.",
      say: "“Sence bunu başka nasıl yapabiliriz?”",
      avoid: "Tek doğru yolu göstermek. Yöntemi işe yaramazsa hemen müdahale etmek.",
    },
    questions: [
      { q: "Kartal hangi yolu söyledi?" },
      { q: "Bir işi kendi bildiğin yolla yapmak nasıl hissettirir?" },
    ],
    play: {
      title: "Başka Türlü Yapabilirim", minutes: 10,
      steps: [
        "Bir köşeye hafif nesneler koyalım. Mandal, top, çorap, kâğıt topu, küçük oyuncak gibi şeyler olabilir.",
        "Başka bir köşeye bir kutu ya da sepet yerleştirelim.",
        "Çocuğumuza nesneleri diğer köşeye götüreceğimizi söyleyelim ama nasıl götüreceğini biz söylemeyelim.",
        "Yakınına birkaç yardımcı malzeme bırakalım. Kaşık, tabak, küçük kutu, bez parçası, poşet gibi şeyler olabilir.",
        "Çocuk önce bir yöntem dener. Zor gelirse hemen düzeltmeyelim, başka ne deneyebileceğini düşünmesine fırsat verelim.",
        "Taşıma sırasında isterse durup kullandığı yöntemi değiştirir. Bu değişikliği doğal kabul edelim.",
        "Tüm nesneler bitince aynı oyunu ikinci kez kuralım ve bu kez önceki yöntemden farklı bir yol denemek ister mi diye soralım.",
        "Günün sonunda “Bugün bunu hangi yolla taşıdın?” diyerek kendi yöntemini göstermesini isteyelim."
      ],
    },
    sign: { title: "Benim Yolum", text: "Bugün bir işi (sofra kurmak, oyuncak toplamak) çocuğumuz kendi bulduğu yolla yapar." },
  },
  {
    day: 60, week: 9,
    title: "Hazır Olunca Başlarım",
    summary: "Kartal hemen uçmak istiyor. Fındık ise önce etrafa bakmak, dinlenmek istiyor. Fındık hazır olmadan başlamalı mı?",
    observe: "Bir işe hazır olduğunda başladı ve bunu söyledi.",
    story: { a: { scene: "Kartal sabah kanatlarını açıp hemen uçmak istedi. Fındık ise önce etrafa bakmak istedi. Ağaçların sesini dinledi, yere oturdu, ayakkabısının ucuyla toprağa küçük bir çizgi yaptı. Kartal bir süre yukarıda döndü, sonra aşağı inip bekledi. Fındık biraz sonra ayağa kalktı ve “Şimdi hazırım” dedi. Birlikte yürümeye başladılar. Yolda bazen yavaşladılar, bazen hızlandılar, bazen de kısa bir an durup dinlediler. Kartal o gün Fındık'ın hemen değil, hazır olunca başladığını gördü. Fındık da kendi zamanını hissedebildi." } },
    prep: {
      goal: "Çocuğumuz bir işe hazır olduğunda başlamayı ve bunu söylemeyi dener.",
      needs: "Malzeme gerekmez. Yürüyebileceğimiz bir alan ve el çırparak tutacağımız bir ritim.",
      say: "“Bir işe başlamaya hazır olduğunu nasıl anlarsın?”",
      avoid: "“Hadi çabuk” diye sıkıştırmak. Hazırlanma süresini çok uzatmak.",
    },
    questions: [
      { q: "Fındık neden hemen başlamadı?" },
      { q: "Sen bir işe başlamadan önce neye ihtiyaç duyarsın?" },
    ],
    play: {
      title: "Hazır Olunca Başlarım", minutes: 10,
      steps: [
        "Evde küçük bir yürüme alanı belirleyelim ve el çırparak ya da masaya hafif vurarak ritim oluşturalım.",
        "İlk turda çocuk ritim varken yürür, ritim durunca o da durur.",
        "Sonra ritmi çok yavaş verelim. Çocuğun da yavaşlamasına izin verelim.",
        "Bir sonraki turda ritmi biraz hızlandıralım ama çocuğu zorlamayalım. Sadece fark etmesini sağlayalım.",
        "Araya “Bekleme anı” ekleyelim ve birkaç saniye birlikte sessizce duralım.",
        "İkinci bölümde çocuğa ritmi bizim değil onun başlatmasına izin verelim. Ne zaman başlayacağını kendisi seçer.",
        "İsterse oyuna küçük görevler ekleyelim. Durunca çömelmek, başlayınca iki adım atmak, beklerken nefes almak gibi.",
        "Günün sonunda “En rahat hangi hızda yürüdün?” diye soralım ve kendi zamanını fark etmesini destekleyelim."
      ],
    },
    sign: { title: "Hazırım!", text: "Bugün bir işe geçmeden önce çocuğumuza “Hazır mısın?” diye soralım; hazır olunca “Hazırım!” der." },
  },
  {
    day: 61, week: 9,
    title: "Benim Küçük Alanım",
    summary: "Fındık yerde kendine küçük bir yer hazırlıyor. Kartal gittikçe yaklaşıyor. Fındık biraz alan istiyor. Ne yapmalı?",
    observe: "Kendi alanını fark etti.",
    story: { a: { scene: "Fındık yerde kendine küçük bir yer hazırladı. İnce bir ipi yuvarlak yaptı, ortasına da yumuşak bir minder koydu. Kartal önce biraz uzaktan baktı. Sonra bir adım yaklaştı. Fındık rahatça oturmaya devam etti. Kartal biraz daha yaklaşınca Fındık elini kaldırıp “Biraz burada kal” dedi. Kartal durdu. Sonra Fındık yeniden gülümsedi ve “Şimdi biraz yaklaşabilirsin” dedi. Kartal da onun söylediği yerde durdu. Fındık o gün, bazen yakınlığın güzel olduğunu ama kendi alanını hissetmenin de önemli olduğunu fark etti." } },
    prep: {
      goal: "Çocuğumuz kendine ait alanı fark etmeyi ve bunu söylemeyi dener.",
      needs: "Yerde çember için ip, bant ya da örtü ve bir minder.",
      say: "“Sana çok yaklaşılınca ne hissedersin?”",
      avoid: "Alanına izinsiz girmek. “Bana küstün mü?” gibi sitem etmek.",
    },
    questions: [
      { q: "Kartal yaklaşınca Fındık ne hissetti?" },
      { q: "Biraz alan istediğinde ne diyebilirsin?" },
    ],
    play: {
      title: "Benim Küçük Alanım", minutes: 10,
      steps: [
        "Yere ip, bant ya da bir örtü ile küçük bir çember yapalım.",
        "Çemberin içine minder, yastık ya da sevdiği küçük bir oyuncak koyalım.",
        "Çocuğumuza “Burası senin küçük alanın olsun” diyelim ve içine yerleşmesine izin verelim.",
        "Biz önce biraz uzakta duralım, sonra yavaşça bir adım yaklaşalım ve “Burada rahat mısın?” diye soralım.",
        "Çocuk isterse el işaretiyle ya da sözle bizi durdurur. Söylediği yerde kalalım.",
        "Bir süre sonra biz geri çekilelim. Sonra çocuk isterse yeniden yaklaşmamıza izin verir.",
        "İkinci turda roller değişir. Bu kez biz bir alan kuralım ve çocuk bize yaklaşır, böylece farkı görür.",
        "Günün sonunda “Yakın olunca mı rahat ettin, biraz uzakta olunca mı?” diye sorup beden alanını fark etmesine yardım edelim."
      ],
    },
    sign: { title: "Benim Çemberim", text: "Bugün çocuğumuz biraz yalnız kalmak isterse kollarıyla bir çember yapar; biz de alanına saygı gösterelim." },
  },
  {
    day: 62, week: 9,
    title: "Bugün Buna Karar Verdim",
    summary: "Fındık'ın önünde birçok seçenek var: taş dizmek, yaprak toplamak, resim yapmak. Kartal “Bugün buna sen karar ver.” diyor. Fındık ne seçecek?",
    observe: "Birden fazla seçenek arasından karar verdi.",
    story: { a: { scene: "Fındık o sabah ne yapacağına bakmak için durdu. Önünde birkaç şey vardı. Küçük taşları dizmek, yaprakları toplamak, resim yapmak ya da oyuncakları sıralamak. Kartal yukarıdan bakıp “Hepsini görebiliyorum ama bugün hangisini seçeceğini ben söylemeyeceğim” dedi. Fındık önce birine baktı, sonra öbürüne geçti. Elini taşlara uzattı, sonra geri çekti. Biraz düşündü. Sonra yaprakları toplamak istediğine karar verdi. Seçimini yapınca işe daha kolay başladı. Kartal da “Bugün buna sen karar verdin” dedi." } },
    prep: {
      goal: "Çocuğumuz birkaç seçenek arasından karar vermeyi dener.",
      needs: "Evde yapılabilecek 3-4 küçük etkinlik için birer nesne ya da kart.",
      say: "“Bugün hangisini yapmak istersin?”",
      avoid: "Kararını hızlandırmak. Seçtiği şeyi “Onu değil, bunu” diye değiştirmek.",
    },
    questions: [
      { q: "Fındık'ın seçenekleri neler?" },
      { q: "Karar vermek senin için kolay mı?" },
    ],
    play: {
      title: "Bugün Buna Karar Verdim", minutes: 10,
      steps: [
        "Evde yapılabilecek 3 ya da 4 küçük seçenek hazırlayalım. Kitap bakma, oyuncak dizme, resim yapma, çorap eşleme gibi şeyler olabilir.",
        "Her seçenek için küçük bir nesne ya da kart koyalım ve hepsini yan yana yerleştirelim.",
        "Çocuğumuzla birlikte seçeneklere bakalım ama hangisini seçmesi gerektiğini söylemeyelim.",
        "“İstersen önce hepsine bak, sonra birini seç” diyerek zaman tanıyalım.",
        "Çocuk seçimini yaptıktan sonra o etkinliği sakin biçimde başlatalım ve bir süre onunla kalalım.",
        "İşi bitince isterse ikinci bir seçim daha yapmasına izin verelim. İstemezse zorlamayalım.",
        "Karar verme süresini biraz uzatmak için ortada duran seçenekleri yer değiştirelim ve yeniden bakmasını sağlayalım.",
        "Günün sonunda seçtiği etkinlik kartını ya da nesnesini eline alıp “Bugün buna karar verdim” demesini destekleyelim."
      ],
    },
    sign: { title: "Bugünün Kararı", text: "Bugün akşam ne oynanacağına çocuğumuz karar verir; herkes onun seçimine katılır." },
  },
  {
    day: 63, week: 9,
    title: "Benim Yerim, Senin Yerin, Ortak Yer",
    summary: "Fındık koşmak, Kartal kanatlarını açmak istiyor. İkisi de aynı yere yöneliyor. Açıklık ikisine yetecek mi?",
    observe: "Ortak alan ile kendi alanını ayırt etti.",
    story: { a: { scene: "Fındık geniş bir açıklığa geldiğinde koşmak istedi. Kartal da yere inip kanatlarını açmak istedi. Bir süre ikisi de aynı yere yöneldi. Sonra durdular. Fındık yerde küçük taşlarla bir yer çizdi. “Burası benim koşma yerim olsun” dedi. Kartal da kanatlarını açabileceği başka bir yeri gösterdi. Ortada da birlikte durabilecekleri küçük bir alan bıraktılar. Biraz sonra Fındık kendi yerinde hareket etti, Kartal kendi yerinde kanatlarını açtı. Sonra ortak yerde yan yana geldiler. O gün ikisi de hem kendi alanlarını korudu, hem birlikte olabildi." } },
    prep: {
      goal: "Çocuğumuz kendi alanı ile ortak alanı ayırt etmeyi dener.",
      needs: "Üç alan belirlemek için ip, bant, yastık ya da küçük oyuncaklar.",
      say: "“Sence burası kimin yeri olabilir?”",
      avoid: "Ortak alanı “hepsi senin” diye vermek. Alanları biz belirleyip bitirmek.",
    },
    questions: [
      { q: "İkisi aynı yere gidince ne oldu?" },
      { q: "Evde senin yerin neresi, ortak yerimiz neresi?" },
    ],
    play: {
      title: "Benim Yerim, Senin Yerin, Ortak Yer", minutes: 10,
      steps: [
        "Yerde üç bölüm hazırlayalım. Bir alan çocuğun, bir alan bizim, bir alan ortak kullanım için olsun.",
        "Bu alanları ip, bant, yastık ya da küçük oyuncaklarla görünür hale getirelim.",
        "Önce çocuğa kendi alanında ne yapmak istediğini soralım. Zıplamak, oturmak, oyuncak dizmek gibi bir şey seçer.",
        "Biz de kendi alanımız için küçük bir hareket seçelim. Böylece iki ayrı alanın varlığını görünür kılalım.",
        "Sonra ortak alana bir nesne koyalım ve birlikte orada kısa bir şey yapalım. Top yuvarlama, kitap bakma ya da oyuncak yerleştirme gibi.",
        "Bir süre sonra yeniden herkes kendi alanına döner. Çocuk farkı yaşar.",
        "İkinci turda alanların yerini birlikte yeniden düzenleyelim. İsterse ortak alanı büyütür ya da küçültür.",
        "Günün sonunda “Burası benim yerim, burası senin yerin, burası ortak yer” diyerek kurduğu düzeni göstermesini isteyelim."
      ],
    },
    sign: { title: "Benim, Senin, Bizim", text: "Bugün evde “benim yerim”, “senin yerin” ve “bizim yerimiz” olan yerleri birlikte gösterelim." },
  },

  /* ================= 10. HAFTA · MAHREMIYET ================= */
  {
    day: 64, week: 10,
    title: "Benim Sessiz Köşem",
    summary: "Fındık evde kendine sessiz bir köşe yapıyor ve biraz tek başına oturmak istiyor. Tam o sırada Bilgi Dede geliyor. Ne olacak?",
    observe: "Kendine ait bir alan istedi.",
    story: { a: { scene: "Fındık bir gün evde kendine küçük, sakin bir köşe yapmak istedi. Bir örtü aldı, iki minder koydu ve sevdiği oyuncağını yanına yerleştirdi. Tam köşesine oturmuşken Bilgi Dede geldi. İçeri girmek için acele etmedi. Dışarıda durup baktı ve “Bu senin köşen mi?” diye sordu. Fındık başını salladı. Sonra “Biraz burada tek başıma oturacağım” dedi. Bilgi Dede de “Tamam, ben burada beklerim” dedi. Bir süre sonra Fındık gülümsedi ve “Şimdi gelebilirsin” dedi. Bilgi Dede içeri girdi. O gün Fındık, bazen insanın kendine ait küçük bir alan isteyebileceğini fark etti." } },
    prep: {
      goal: "Çocuğumuz kendine ait bir alan istemeyi ve bunu söylemeyi dener.",
      needs: "Bir örtü, minder ya da yastık ve sevdiği küçük bir oyuncak.",
      say: "“Bazen tek başına kalmak ister misin?”",
      avoid: "Köşesine izinsiz girmek. Yalnız kalma isteğini küskünlük gibi görmek.",
    },
    questions: [
      { q: "Fındık köşesinde ne yapmak istiyor?" },
      { q: "Senin sessiz köşen nerede olsun isterdin?" },
    ],
    play: {
      title: "Benim Sessiz Köşem", minutes: 10,
      steps: [
        "Bir örtü, bir minder ya da yastık ve sevdiği küçük bir oyuncağı hazırlayalım.",
        "Evde sakin bir yer seçelim. Çocuğumuza “İstersen burada kendine küçük bir köşe yapabilirsin” diyelim.",
        "Örtüyü serelim ya da sandalyeye örtüp küçük bir alan oluşturalım. Minderi içine koyalım.",
        "Çocuğun sevdiği bir oyuncağı ya da kitabı bu köşeye birlikte yerleştirelim.",
        "Alan hazır olunca dışarıda duralım ve hemen içeri girmeyelim. “Burası senin köşen mi?” diye soralım.",
        "Çocuk isterse bir süre bu köşede tek başına oturur, oyuncağına bakar ya da sessizce durur. Bu süre kısa da olabilir, biraz uzun da olabilir.",
        "Bir süre sonra kapı çalar gibi yapalım ve “Yanına gelebilir miyim?” diye soralım. Çocuk evet derse girelim, hayır derse bekleyelim.",
        "Etkinliğin sonunda “Bazen insanın kendine ait küçük bir köşesi olabilir” cümlesini söyleyelim ve köşenin adını birlikte belirleyelim."
      ],
    },
    sign: { title: "Sessiz Köşe", text: "Bugün evde çocuğumuzun sessiz köşesi olsun. Oraya girmeden önce kapıyı tıklatır gibi iki kez vuralım." },
  },
  {
    day: 65, week: 10,
    title: "Önce Sorarım, Sonra Yaklaşırım",
    summary: "Bilgi Dede yerde taşlarla ve kutularla kendine bir düzen kurmuş. Fındık çok merak ediyor ve elini uzatacak gibi oluyor. Ne yapmalı?",
    observe: "Birinin alanına girmeden önce durdu ya da sordu.",
    story: { a: { scene: "Bilgi Dede yerde küçük taşlar, yapraklar ve kutularla kendine bir düzen kurmuştu. Fındık uzaktan bunu gördü ve çok merak etti. Hemen elini uzatacak gibi oldu ama sonra durdu. Biraz eğildi, baktı ve “Yanına gelebilir miyim?” diye sordu. Bilgi Dede gülümsedi. “Evet, ama yaprakları dağıtmayalım” dedi. Fındık yavaşça yaklaştı. Sonra küçük kutuya da bakmak istedi. Bu kez yine sordu: “Buna dokunabilir miyim?” Bilgi Dede “Bu kutu bana özel, sadece bakabilirsin” dedi. Fındık da kutuya dokunmadan baktı. O gün Fındık, merak etse bile önce sormanın iyi hissettirdiğini öğrendi." } },
    prep: {
      goal: "Çocuğumuz birinin alanına girmeden önce sormayı dener.",
      needs: "Blok, kutu, yaprak ya da oyuncaklarla kurulacak küçük bir düzen.",
      say: "“Başkasının eşyasına dokunmadan önce ne deriz?”",
      avoid: "İzin almadan çocuğumuzun eşyalarına dokunmak. “Hayır” cevabını yok saymak.",
    },
    questions: [
      { q: "Fındık neyi merak ediyor?" },
      { q: "Biri sormadan eşyana dokunsa ne hissedersin?" },
    ],
    play: {
      title: "Önce Sorarım, Sonra Yaklaşırım", minutes: 10,
      steps: [
        "Evde bir masa, minder üstü ya da halının bir köşesinde küçük bir düzen kuralım. Bunun için blok, kutu, yaprak, kalem ya da oyuncak kullanabiliriz.",
        "Bu düzeni önce biz kurabilir ya da çocuğun kurmasını isteyebiliriz. Kurulan alanın bir kişiye ait olduğunu söyleyelim.",
        "Çocuğu birkaç adım geride durduralım. “Bakabilirsin ama hemen dokunma” diyelim.",
        "Şimdi birlikte üç adımı çalışalım: dur, bak, sor. Her adımı yavaşça yapalım.",
        "Çocuk “Yanına gelebilir miyim?” diye sorar. Uygunsa yaklaşmasına izin verelim.",
        "Sonra içindeki bir nesne için ayrıca sormasını isteyelim: “Buna dokunabilir miyim?”",
        "Bazı şeylere “evet”, bazı şeylere “sadece bakabiliriz”, bazı şeylere “şimdi değil” cevabı verelim. Böylece her şeyin aynı olmadığını görür.",
        "Etkinliğin sonunda kısa bir tekrar yapalım: “Bir şey merak ettiğimizde önce dururuz, bakarız, sonra sorarız.”"
      ],
    },
    sign: { title: "Önce Sorarım", text: "Bugün kimsenin eşyasına ya da odasına sormadan dokunmayalım, girmeyelim. Önce “Bakabilir miyim?” diyelim." },
  },
  {
    day: 66, week: 10,
    title: "Yakın mı Uzak mı?",
    summary: "Fındık ile Bilgi Dede oyun oynuyor. Bilgi Dede bazen çok yaklaşıyor. Fındık geri çekiliyor. Fındık bunu nasıl söyleyebilir?",
    observe: "Rahatsız olduğu bir durumda bunu söyledi.",
    story: { a: { scene: "Fındık ile Bilgi Dede salonda oyun oynuyordu. Bilgi Dede bazen Fındık'a çok yaklaşıyor, bazen biraz uzakta duruyordu. Fındık bir an geri çekildi. Bilgi Dede hemen durdu ve “Çok mu yaklaştım?” diye sordu. Fındık “Biraz” dedi. Sonra yerde bir çizgi yaptılar. Fındık hangi uzaklığın iyi geldiğini gösterdi. Bazen yan yana durmak hoşuna gidiyordu, bazen biraz boşluk istiyordu. Bilgi Dede de buna dikkat etti. O gün Fındık, bedenine neyin iyi geldiğini fark edip söyleyebileceğini anladı." } },
    prep: {
      goal: "Çocuğumuz kendisine iyi gelen uzaklığı fark edip söylemeyi dener.",
      needs: "Yerde bir çizgi için ip ya da bant.",
      say: "“Biri sana çok yaklaşınca ne dersin?”",
      avoid: "Sarılmaya ya da öpmeye zorlamak. “Ayıp” demek.",
    },
    questions: [
      { q: "Fındık neden geri çekildi?" },
      { q: "Sana iyi gelen uzaklığı nasıl gösterirsin?" },
    ],
    play: {
      title: "Yakın mı Uzak mı?", minutes: 10,
      steps: [
        "Yere bir ip, bant ya da hayali bir çizgi belirleyelim. Bu çizgi oyunun ortası olsun.",
        "Çocuğumuz bir tarafta durur, biz ya da bir oyuncak diğer tarafta durur.",
        "Yavaşça bir adım yaklaşalım ve “Burası iyi mi?” diye soralım.",
        "Çocuk isterse “Tamam”, “Biraz uzak”, “Dur” gibi kısa cevaplar verir. Konuşmak istemezse eliyle işaret eder.",
        "Bu oyunu birkaç kez tekrarlayalım. Her seferinde farklı uzaklıklarda duralım.",
        "Sonra rolleri değiştirelim. Bu kez çocuk yaklaşır, biz “Burası iyi”, “Biraz uzak olalım” gibi örnek cümleler kullanalım.",
        "İstersek sevdiği bir oyuncakla da deneyelim. Oyuncağı çok yakına, ortaya ve uzağa koyup hangisinin iyi geldiğini seçer.",
        "Etkinliğin sonunda “Bedenimize iyi gelen uzaklığı seçebiliriz” cümlesini söyleyelim."
      ],
    },
    sign: { title: "Kolum Kadar", text: "Bugün birine sarılmadan ya da yaklaşmadan önce soralım. Çocuğumuz isterse kolunu uzatıp “Bu kadar yeter.” diyebilir." },
  },
  {
    day: 67, week: 10,
    title: "Bu Bana Ait mi Ortak mı?",
    summary: "Fındık'ın içinde tokası, taşı ve kalemi olan bir kutusu var. Bilgi Dede kutuyu çok merak ediyor. Her şey ortak mı?",
    observe: "Bir başkasının özel eşyasına saygı gösterdi.",
    story: { a: { scene: "Fındık küçük eşyalarını bir kutuya koymayı seviyordu. Toka, küçük taş, sevdiği kalem ve minik resmi o kutudaydı. Bilgi Dede kutuyu gördü ve çok merak etti. Ama kapağını hemen açmadı. Fındık kutuyu yanına aldı. Sonra yerde başka şeyler de vardı: ortak kullanılan kalemler, birlikte oynadıkları bloklar ve su şişesi. Fındık bir süre baktı. Bazı şeylerin herkesin kullanabildiği şeyler olduğunu, bazı şeylerin ise kendine ait olduğunu fark etti. Bilgi Dede de “Demek her şey aynı değil” dedi. Fındık gülümsedi. “Evet, bazı şeyleri sormadan almıyoruz” dedi." } },
    prep: {
      goal: "Çocuğumuz kendine ait eşyalarla ortak eşyaları ayırt etmeyi dener.",
      needs: "Bir kutu ya da çanta, çocuğa ait birkaç eşya ve ortak kullanılan birkaç eşya.",
      say: "“Bu sana mı ait, herkese mi?”",
      avoid: "Özel eşyasını paylaşmaya zorlamak. Ortak eşyaları sahiplenmesine göz yummak.",
    },
    questions: [
      { q: "Kutuda neler var?" },
      { q: "Senin özel eşyaların hangileri?" },
    ],
    play: {
      title: "Bu Bana Ait mi Ortak mı?", minutes: 10,
      steps: [
        "Bir kutu ya da çanta hazırlayalım. İçine çocuğa ait birkaç küçük eşya koyalım.",
        "Ayrıca ortaya herkesin kullanabildiği birkaç eşya koyalım. Örneğin ortak kalem, blok, top ya da kitap.",
        "Yere iki alan yapalım. Birine “Bana Ait”, diğerine “Ortak” diyelim.",
        "Eşyaları tek tek elimize alalım ve çocuğa soralım: “Bu nereye gider?”",
        "Çocuk eşyaları uygun alana yerleştirir. Kararsız kalırsa birlikte düşünelim.",
        "Sonra birkaç örnek verelim: “Bu bana aitse ne yaparız?”, “Bu ortaksa nasıl kullanırız?”",
        "Bir kutuya ait olan eşyalar için “Sormadan almayız” cümlesini örnek olarak söyleyelim. Ortak eşyalar için “Birlikte kullanabiliriz” diyelim.",
        "Etkinliğin sonunda küçük bir toplama yapalım ve çocuğun kendi kutusunu kapatmasına izin verelim."
      ],
    },
    sign: { title: "Özel Kutum", text: "Bugün çocuğumuzla bir “özel kutu” belirleyelim. Kutuya sadece onun izniyle bakalım." },
  },
  {
    day: 68, week: 10,
    title: "Şimdi Göstermem, Sonra Belki",
    summary: "Fındık bir resim yapıyor ama resmi hemen göstermek istemiyor. Bilgi Dede çok merak ediyor. Fındık göstermek zorunda mı?",
    observe: "Tek başına kalma ya da paylaşmama isteğini ifade etti.",
    story: { a: { scene: "Fındık bir resim yaptı. Resminde sadece kendisinin bildiği küçük ayrıntılar vardı. Resmi bitirince hemen göstermek istemedi. Önce biraz kendi baktı. Sonra resmi katlayıp yanına koydu. Bilgi Dede resmi merak etti ama çekip almadı. “İstersen bana sonra gösterirsin” dedi. Bir süre sonra Fındık resmi yeniden açtı. Bir kısmını gösterdi, bir kısmını göstermedi. Bilgi Dede buna saygı duydu. O gün Fındık, bazı şeyleri hemen paylaşmak istememenin normal olduğunu fark etti." } },
    prep: {
      goal: "Çocuğumuz bir şeyi paylaşıp paylaşmamaya kendisinin karar verebileceğini fark eder.",
      needs: "Kâğıt ve boya kalemleri.",
      say: "“Bir şeyi göstermek istemezsen ne diyebilirsin?”",
      avoid: "Resmine izinsiz bakmak. “Neden saklıyorsun?” diye üstelemek.",
    },
    questions: [
      { q: "Fındık resmi neden hemen göstermedi?" },
      { q: "Sen hangi şeyleri kendine saklamak istersin?" },
    ],
    play: {
      title: "Şimdi Göstermem, Sonra Belki", minutes: 10,
      steps: [
        "Çocuğa bir resim kâğıdı ve boya kalemleri verelim.",
        "Ona “İstersen sadece senin için bir resim yapabilirsin” diyelim.",
        "Resim yaparken başında bekleyip bakmayalım. Biraz alan tanıyalım.",
        "Resim bittikten sonra üç seçenek sunalım: “Şimdi gösterebilirsin”, “Sonra gösterebilirsin”, “Bugün göstermeyebilirsin.”",
        "Bu seçenekleri sözle ya da küçük kartlarla görünür yapalım.",
        "Çocuk bir seçim yapar. Seçimi ne olursa olsun saygıyla karşılayalım.",
        "Eğer isterse resmi bir zarfa, dosyaya ya da kitabın arasına koyar. Sonra isterse yeniden çıkarıp bakabilir.",
        "Etkinliğin sonunda “Bazı şeyleri hemen paylaşmak zorunda değiliz” cümlesini sakince söyleyelim."
      ],
    },
    sign: { title: "Belki Sonra", text: "Bugün çocuğumuz bir şeyi göstermek istemezse “Belki sonra.” der; biz de bu cevaba saygı gösterelim." },
  },
  {
    day: 69, week: 10,
    title: "Dururum, Uzaklaşırım, Söylerim",
    summary: "Fındık oyun oynarken hoşuna gitmeyen bir şey oluyor. Olduğu yerde donup kalıyor. Fındık ne yapmalı?",
    observe: "Bir sınırı fark edip gösterdi.",
    story: { a: { scene: "Fındık oyun oynarken hoşuna gitmeyen bir şey fark etti. Önce olduğu yerde kaldı. Sonra yüzü biraz değişti. Bilgi Dede bunu gördü ve oyunu durdurdu. Fındık bir adım geri gitti. Sonra annesine doğru yürüdü ve ne olduğunu anlattı. Annesi onu dinledi. Bilgi Dede de “Fındık kendini korudu” dedi. O gün Fındık, rahatsız olduğunda susup kalmak zorunda olmadığını öğrendi." } },
    prep: {
      goal: "Çocuğumuz rahatsız olduğunda durmayı, uzaklaşmayı ve güvendiği bir büyüğe söylemeyi dener.",
      needs: "“Dururum”, “Uzaklaşırım” ve “Söylerim” için üç kâğıt ya da durak.",
      say: "“Hoşuna gitmeyen bir şey olursa ne yapabilirsin?”",
      avoid: "Konuyu korkutucu anlatmak. Anlattığında onu suçlamak ya da sorguya çekmek.",
    },
    questions: [
      { q: "Fındık'ın yüzü neden değişti?" },
      { q: "Hoşuna gitmeyen bir şey olursa kime söylersin?" },
    ],
    play: {
      title: "Dururum, Uzaklaşırım, Söylerim", minutes: 10,
      steps: [
        "Yerde üç küçük durak hazırlayalım. Birine “Dururum”, birine “Uzaklaşırım”, birine “Söylerim” diyelim. İstersek kâğıda yazıp yere koyalım.",
        "Çocuğa bu üç durağı sırayla gösterelim ve ne anlama geldiklerini çok kısa anlatalım.",
        "Şimdi küçük bir canlandırma yapalım. Örneğin bir oyuncak çok yakına gelir ya da istemeden oyunu bozar.",
        "Canlandırma olur olmaz çocuk ilk durağa geçer ve durur.",
        "Sonra ikinci durağa geçip bir adım geri çekilir ya da başka bir köşeye yürür.",
        "Son olarak üçüncü durağa geçer ve bize kısa bir cümle kurar: “İstemiyorum”, “Rahatsız oldum” ya da “Sana söylemek istiyorum.”",
        "Bu sırayı birkaç kez kısa kısa tekrar edelim. Uzun tutmayalım ama hareketlerin yerleşmesine izin verelim.",
        "Etkinliğin sonunda üç adımı birlikte tekrar söyleyelim: “Dururum. Uzaklaşırım. Güvendiğim bir büyüğe söylerim.”"
      ],
    },
    sign: { title: "Dururum, Uzaklaşırım, Söylerim", text: "Bugün üç adımı el işaretleriyle birlikte tekrar edelim: Avuç ileri “Dururum”, geri adım “Uzaklaşırım”, eller ağza “Söylerim”." },
  },
  {
    day: 70, week: 10,
    title: "Kime Söylerim?",
    summary: "Bilgi Dede, Fındık'a üç kart getiriyor: herkese, tanıdıklara ve güvenli büyüğe söylenenler. Fındık neyi kime söyleyeceğini nasıl bilecek?",
    observe: "Kime ne söyleyeceğini ayırt etmeye başladı.",
    story: { a: { scene: "Bilgi Dede o gün Fındık'a üç küçük kart getirdi. Bir kartta herkesle paylaşılabilecek şeyler vardı. Bir kartta tanıdığı kişilerle paylaşılabilecek şeyler vardı. Bir kartta ise sadece annesi, babası ya da güvendiği bir büyükle paylaşacağı şeyler vardı. Fındık kartlara baktı. Yeni öğrendiği bir şarkıyı herkesle paylaşabileceğini düşündü. Sevdiği oyuncağını bazen arkadaşına gösterebilirdi. Ama onu rahatsız eden bir şeyi mutlaka güvenli bir büyüğe söylemesi gerektiğini anladı. Bilgi Dede başını salladı. Fındık da “Her şeyi herkesle söylemem gerekmiyor” dedi." } },
    prep: {
      goal: "Çocuğumuz neyi kime söyleyeceğini ayırt etmeye başlar.",
      needs: "Üç kutu, tabak ya da zarf ve küçük resim kartları.",
      say: "“Seni rahatsız eden bir şeyi kime söylersin?”",
      avoid: "Sır tutmasını istemek. Güvenli büyükleri sadece aileyle sınırlamak.",
    },
    questions: [
      { q: "Kartlarda neler var?" },
      { q: "Senin güvendiğin büyükler kimler?" },
    ],
    play: {
      title: "Kime Söylerim?", minutes: 10,
      steps: [
        "Üç küçük alan hazırlayalım. Bunlar kutu, tabak, kâğıt ya da zarf olabilir.",
        "Birine “Herkese”, birine “Tanıdığıma”, birine “Güvenli Büyüğe” diyelim.",
        "Şimdi basit örnekler söyleyelim ya da küçük kartlara çizelim. Örneğin: yeni şarkı, yaptığı resim, canını sıkan bir durum, düşen diş, sevdiği oyuncak, korktuğu bir şey.",
        "Her örneği söyledikten sonra çocuğa soralım: “Bunu kime söyleriz?”",
        "Çocuk kartı uygun alana koyar. Kararsız kaldığı yerlerde birlikte düşünelim.",
        "Özellikle rahatsız eden, korkutan ya da kafasını karıştıran örneklerde “Bunu güvenli bir büyüğe söyleriz” cümlesini net kuralım.",
        "Sonra çocuğa kendi örneklerinden bir iki tane söyleme hakkı verelim. İsterse yeni kart ekleyelim.",
        "Etkinliğin sonunda üç alanı yeniden gözden geçirelim ve “Her şeyi herkese söylemek zorunda değiliz; bazen doğru kişiyi seçeriz” diyelim."
      ],
    },
    sign: { title: "Güvendiğim Büyük", text: "Bugün çocuğumuzla birlikte güvendiği üç büyüğü sayalım ve “Bunlara her şeyi söyleyebilirim.” diyelim." },
  },

  /* ================= 11. HAFTA · SAĞLIKLI YAŞAM ================= */
  {
    day: 71, week: 11,
    title: "Bedenim Ne Söylüyor?",
    summary: "Fındık oyunun ortasında duruyor. Elini karnına koyuyor, sonra ağzına dokunuyor. Bedeni ona bir şey söylüyor. Ne olabilir?",
    observe: "Bedenine iyi gelen bir şeyi fark etti.",
    story: { a: { scene: "Fındık ile maymun evde minderlerle küçük bir oyun kurmuştu. Bir oraya gidiyorlar, bir buraya zıplıyorlardı. Bir süre sonra Fındık oyunu durdurdu. Elini karnına koydu, sonra ağzına dokundu, sonra da yere oturdu. Maymun ona baktı ve “Bir şey mi oldu?” dedi. Fındık hemen cevap vermedi. Biraz bekledi. Sonra “Galiba bedenim bana bir şey söylüyor” dedi. Önce acıktığını sandı. Sonra biraz daha düşündü. Ağzı kurumuştu. Su içmek istediğini fark etti. Bir bardak su içince yüzü ferahladı. Sonra bu kez biraz uzanmak istediğini de fark etti. Fındık o gün bedenini dinleyince neye ihtiyacı olduğunu daha iyi anladı." } },
    prep: {
      goal: "Çocuğumuz bedeninin ihtiyacını fark etmeyi dener.",
      needs: "Bir bardak su, küçük bir minder, boş bir tabak ve ince bir battaniye.",
      say: "“Bedenin sana bir şey söylediğinde nasıl anlarsın?”",
      avoid: "İhtiyacını onun yerine söylemek. Acıkma ya da yorgunluğu küçümsemek.",
    },
    questions: [
      { q: "Fındık neden durdu?" },
      { q: "Susadığını, yorulduğunu nasıl anlarsın?" },
    ],
    play: {
      title: "Bedenim Ne Söylüyor?", minutes: 10,
      steps: [
        "Bir bardak su, küçük bir minder, boş bir tabak ve ince bir battaniye hazırlayalım.",
        "Bu eşyaları odanın farklı yerlerine koyalım. Su içme, dinlenme, yemek ve oturma gibi küçük ihtiyaç köşeleri oluşur.",
        "Çocuğumuza “Şimdi bedenimiz ne söylüyor oyunu oynayacağız” diyelim.",
        "Birlikte odada yavaşça yürüyelim, sonra duralım ve “Ağzın nasıl, karnın nasıl, bedenin hızlı mı yavaş mı?” diye soralım.",
        "Çocuk isterse su bardağına gider, isterse mindere oturur, isterse battaniyeyi seçer. Seçimini hemen düzeltmeyelim.",
        "Seçim yaptıktan sonra kısa bir süre bekleyelim ve “Şimdi bedenin nasıl hissediyor?” diye soralım.",
        "Sonra yerleri değiştirelim ve oyunu bir kez daha tekrarlayalım. Bu kez biz bir beden sinyali söyleyelim, çocuk uygun köşeyi seçer.",
        "Etkinliğin sonunda çocuğumuzla birlikte en çok hangi köşeye gitmek istediğini konuşalım ve o köşeyi gün içinde bir süre daha hazır bırakalım."
      ],
    },
    sign: { title: "Bedenim Ne Diyor?", text: "Bugün gün içinde birkaç kez durup birlikte soralım: “Bedenim şimdi ne istiyor?”" },
  },
  {
    day: 72, week: 11,
    title: "Su Durağı",
    summary: "Fındık parkurda hızlı hızlı koşuyor. Sonra yavaşlıyor, dudaklarını birbirine bastırıyor. Ağzı kurumuş. Ne yapmalı?",
    observe: "Su içmeyi kendiliğinden hatırladı.",
    story: { a: { scene: "Fındık ile maymun evin içinde mavi kurdelelerden küçük bir yol yapmıştı. Yolun sonunda yastık ada, sandalyeden köprü ve kutudan tünel vardı. Fındık önce çok hızlı yürüdü. Sonra dudaklarını birbirine bastırdı. Biraz yavaşladı. Maymun da onun peşinden gidiyordu ama Fındık eskisi kadar hızlı değildi. Tam köprünün önünde durdu ve ağzını açıp kapattı. “Ağzım biraz kurudu galiba” dedi. Maymun etrafa bakındı. Masanın üstünde bir sürahi ve bardak vardı. Fındık oraya gidip su doldurdu. Küçük yudumlarla içti. Sonra omuzlarını gevşetti. “Şimdi kendimi daha iyi hissediyorum” dedi. İkisi yolu yeniden geçti ama bu kez Fındık su içmeyi oyunun ortasında da hatırladı." } },
    prep: {
      goal: "Çocuğumuz susadığını fark edip su içmeyi hatırlamayı dener.",
      needs: "Bir sürahi ya da şişe su, bardak ve yerde yol için bant.",
      say: "“Susadığını nasıl anlarsın?”",
      avoid: "Su içmeye zorlamak. Su yerine şekerli içecek sunmak.",
    },
    questions: [
      { q: "Fındık neden yavaşladı?" },
      { q: "Gün içinde ne zaman su içersin?" },
    ],
    play: {
      title: "Su Durağı", minutes: 10,
      steps: [
        "Bir sürahi ya da şişe su, bir bardak ve yere yapıştırmak için birkaç parça bant hazırlayalım.",
        "Yerde kısa bir yol yapalım. Bantlarla başlangıç, durak ve bitiş noktaları belirleyelim.",
        "Yolun ortasına bir “Su Durağı” kuralım. Bardağı ve suyu çocuğun ulaşabileceği yere koyalım.",
        "Çocuğumuzla birlikte yolda yürüyelim. Bazen yavaş, bazen parmak ucunda, bazen kollar açık ilerleyelim.",
        "Orta noktaya gelince durup “Bedenin şimdi ne istiyor olabilir?” diye soralım.",
        "Çocuk isterse kendi bardağına su doldurur. Küçük yudumlarla içmesi için acele etmeden bekleyelim.",
        "Su içtikten sonra yolu bir kez daha tamamlayalım. Bu kez çocuğumuz su durağına ne zaman uğramak istediğine kendi karar verir.",
        "Etkinliğin sonunda evde kolay ulaşılacak küçük bir su köşesi hazırlayalım ve gün içinde ara ara oraya birlikte uğrayalım."
      ],
    },
    sign: { title: "Su Molası", text: "Bugün gün içinde üç kez “Su molası!” deyip birlikte birer bardak su içelim." },
  },
  {
    day: 73, week: 11,
    title: "Kıpır Kıpır Yol",
    summary: "Fındık uzun süre oturup bloklarına baktı. Şimdi içinde zıplamak isteyen bir şey var. Bedeni hareket istiyor. Ne yapabilir?",
    observe: "Gün içinde hareket etmeye katıldı.",
    story: { a: { scene: "Fındık sabah uzun süre aynı yerde oturup bloklarına bakmıştı. Maymun ise kanepe kenarında kollarını sallayıp duruyordu. Bir süre sonra Fındık da omuzlarını çevirdi, ayaklarını oynattı. “İçimde zıplamak isteyen bir şey var gibi” dedi. Maymun hemen gülüp yere iki yastık koydu. Sonra bir ipin üstünden atladı, mindere bastı, sandalyenin yanından döndü. Fındık da onun peşinden geçti. İlk turda yavaş yürüdü. İkinci turda kollarını açtı. Üçüncü turda küçük bir zıplama da ekledi. Birkaç tur sonra Fındık derin bir nefes aldı. “Bedenim şimdi açıldı” dedi. Maymun da yere uzanıp güldü. İkisi o gün, beden bazen hareket isteyince bunu yapmanın ne kadar iyi geldiğini fark etti." } },
    prep: {
      goal: "Çocuğumuz bedeninin hareket ihtiyacını fark edip hareket etmeyi dener.",
      needs: "İki yastık, bir minder, bir ip ya da şerit ve bir sandalye.",
      say: "“Bedenin hareket etmek isteyince ne yaparsın?”",
      avoid: "Tehlikeli zıplamalara izin vermek. Hareketi yarışa çevirmek.",
    },
    questions: [
      { q: "Fındık neden kıpır kıpır oldu?" },
      { q: "Hareket edince bedenin nasıl hissediyor?" },
    ],
    play: {
      title: "Kıpır Kıpır Yol", minutes: 10,
      steps: [
        "İki yastık, bir minder, bir ip ya da şerit ve bir sandalye hazırlayalım.",
        "Ev içinde kısa ve güvenli bir hareket yolu kuralım. Yastığa basma, ipin üstünden geçme, sandalyenin etrafından dönme gibi 3-4 durak yeterlidir.",
        "Çocuğumuza “Şimdi bedenimize küçük bir hareket yolu açıyoruz” diyelim.",
        "Önce biz yavaşça parkuru gösterelim. Koşmadan, güvenli biçimde ilerleyelim.",
        "Sonra çocuğumuz parkuru bir kez dener. İlk turda sadece yürür.",
        "İkinci turda bir değişiklik ekleyelim. Kollarını açmak, zıplamak, eğilmek ya da esnemek gibi.",
        "Üçüncü turun sonunda birlikte duralım, ellerimizi kalbimize ya da karnımıza koyalım ve “Şimdi bedenimiz nasıl?” diye soralım.",
        "Etkinliğin sonunda parkuru hemen kaldırmayalım. Bir süre daha odada kalır ve gün içinde çocuk isterse tekrar kullanabilir."
      ],
    },
    sign: { title: "Kıpır Kıpır Dakika", text: "Bugün uzun süre oturduktan sonra birlikte bir dakika kıpır kıpır dans edelim." },
  },
  {
    day: 74, week: 11,
    title: "Bakım Sırası",
    summary: "Fındık ile Maymun boya yaptıktan sonra elleri ve burunları boyaya bulanmış. Sabun, havlu, tarak ve diş fırçası karışık duruyor. Önce hangisi?",
    observe: "Gün içindeki küçük bakım rutinlerine katıldı.",
    story: { a: { scene: "Fındık ile maymun boya yapıyordu. İşleri bitince Fındık ellerine baktı. Parmaklarında boya izleri vardı. Maymun bir aynaya baktı. Burnunun ucunda da küçük bir leke kalmıştı. İkisi önce gülüştü. Sonra Fındık “Şimdi bedenimize bakım zamanı” dedi. Lavaboya gitmeden önce ne yapacaklarını düşündüler. Maymun havluyu getirdi. Fındık sabunu aldı. Sonra ellerini yıkadılar, yüzlerini sildiler, saçlarını düzelttiler. Fındık en son diş fırçasına da baktı ve “Bazı şeylerin de bir sırası var” dedi. Maymun başını salladı. O gün ikisi bakım yapmanın yalnızca kiri çıkarmak değil, bedene özen göstermek olduğunu fark etti." } },
    prep: {
      goal: "Çocuğumuz beden bakımını bir sıra içinde yapmayı dener.",
      needs: "Havlu, sabun, tarak, diş fırçası ve küçük bir sepet.",
      say: "“Sence önce hangisini kullanmalıyız?”",
      avoid: "Bakımı onun yerine hızlıca yapmak. Kirlendiği için azarlamak.",
    },
    questions: [
      { q: "Fındık ile Maymun'un nereleri boyanmış?" },
      { q: "Sen her gün kendine nasıl bakarsın?" },
    ],
    play: {
      title: "Bakım Sırası", minutes: 10,
      steps: [
        "Bir havlu, sabun, tarak, diş fırçası ve küçük bir sepet hazırlayalım.",
        "Bu eşyaları bir masaya ya da sandalyeye karışık şekilde yerleştirelim.",
        "Çocuğumuza “Bakım sıramızı kuracağız” diyelim.",
        "Birlikte eşyaları inceleyelim ve “Sence hangisi önce olabilir?” diye soralım.",
        "Çocuk seçtikçe eşyaları sıraya dizelim. El yıkama, yüz silme, saç tarama, diş fırçalama gibi bir akış oluşturalım.",
        "Sonra bu sırayı gerçekten uygulayalım. Her adım arasında acele etmeden kısa geçişler yapalım.",
        "İşimiz bitince eşyaları birlikte sepete yerleştirelim ve bakım köşesi oluşturalım.",
        "Etkinliğin sonunda çocuğumuzdan bakım sırasını bize göstermesini isteyelim. İster sözle, ister işaretle, ister eşyaları yeniden dizerek anlatır."
      ],
    },
    sign: { title: "Bakım Sırası", text: "Bugün akşam el yıkama, diş fırçalama ve tarakla bakım sırasını çocuğumuz bize gösterir." },
  },
  {
    day: 75, week: 11,
    title: "Dinlenme Adası",
    summary: "Fındık ile Maymun bir oyundan ötekine koşuyor. Fındık yavaşça yere oturuyor. Maymun hemen yeni oyuna geçmek istiyor. Fındık ne yapmalı?",
    observe: "Dinlenme ile hareket arasındaki farkı yaşadı.",
    story: { a: { scene: "Fındık ile maymun sabah evin içinde bir oyundan öbürüne gidiyordu. Bir blok yaptılar, sonra top yuvarladılar, sonra da minderleri taşıdılar. Bir süre sonra Fındık konuşmayı bıraktı. Yavaşça oturdu. Ellerini dizlerine koydu. Maymun önce “Yeni oyuna geçelim mi?” dedi ama Fındık başını hafifçe salladı. “Biraz durmak istiyorum” dedi. Maymun bu kez sessizleşti. Bir battaniye getirdi. Küçük bir köşe yaptılar. Fındık battaniyenin altına girip derin bir nefes aldı. Bir süre sadece oturdular. Sonra Fındık başını kaldırdı. “Şimdi yeniden hazırım” dedi. Maymun gülümsedi. O gün ikisi, yorulunca durmanın da oyunun bir parçası olabileceğini öğrendi." } },
    prep: {
      goal: "Çocuğumuz yorulduğunda dinlenmenin de gerekli olduğunu fark eder.",
      needs: "Bir battaniye, iki yastık ve sevdiği küçük bir oyuncak.",
      say: "“Yorulunca ne yaparsın?”",
      avoid: "Dinlenmeyi ceza gibi sunmak. Dinlenirken ekran açmak.",
    },
    questions: [
      { q: "Fındık neden durdu?" },
      { q: "Dinlenmek sana nasıl iyi gelir?" },
    ],
    play: {
      title: "Dinlenme Adası", minutes: 10,
      steps: [
        "Bir battaniye, iki yastık ve sevdiği küçük bir oyuncak hazırlayalım.",
        "Evde sakin bir köşe seçelim. Yastıkları yerleştirip battaniyeyle küçük bir dinlenme alanı kuralım.",
        "Çocuğumuza “Burası bizim dinlenme adamız” diyelim.",
        "Önce birlikte odada kısa bir hareket yapalım. 1-2 dakika yürüyelim, esneyelim ya da hafifçe zıplayalım.",
        "Sonra dinlenme adasına geçelim. Oturalım ya da uzanalım. Hemen konuşmaya başlamayalım.",
        "Birlikte üç yavaş nefes alalım. Nefes alırken karnın yükselmesini, verirken yavaşlamasını fark edelim.",
        "Çocuğumuza “Biraz daha kalmak ister misin, yoksa hazır mısın?” diye soralım ve seçimine saygı gösterelim.",
        "Etkinliğin sonunda dinlenme adasını hemen kaldırmayalım. Gün içinde çocuk isterse oraya yeniden gidip kısa mola verebilir."
      ],
    },
    sign: { title: "Dinlenme Adası", text: "Bugün yorulduğumuzda dinlenme adasına gidelim ve birlikte beş yavaş nefes alalım." },
  },
  {
    day: 76, week: 11,
    title: "Bedene İyi Gelen Seçim",
    summary: "Masada su ve boş bir fincan, yerde top ve battaniye var. Maymun hep hızlı seçiyor. Fındık durup düşünüyor: “Şimdi bedenime ne iyi gelir?”",
    observe: "Sağlıklı bir alışkanlığı sözle ya da işaretle gösterdi.",
    story: { a: { scene: "Fındık ile maymun bugün küçük seçimler oyunu oynuyordu. Masada iki şey vardı: bir bardak su ve boş bir fincan; yerde ise bir top ve battaniye. Maymun bazen çok hızlı karar veriyordu. Fındık ise biraz durup bakıyordu. “Şimdi bedenime ne iyi gelir?” diye düşündü. Önce suyu seçti. Sonra biraz top yuvarladı. Bir süre geçince yeniden durdu. Bu kez battaniyenin yanına oturdu. Maymun onu izledi. “Hep aynı şeyi seçmiyorsun” dedi. Fındık gülümseyip “Çünkü bedenim bazen başka şey ister” dedi. O gün ikisi, sağlıklı seçimlerin her zaman aynı olmadığını, zamana göre değişebildiğini fark etti." } },
    prep: {
      goal: "Çocuğumuz o an bedenine iyi gelecek seçimi yapmayı dener.",
      needs: "Su bardağı-boş fincan, top-kitap, minder-battaniye gibi ikili seçenekler.",
      say: "“Şimdi bedenine ne iyi gelir?”",
      avoid: "“Doğru” seçimi söylemek. Seçimini sağlıksız diye ayıplamak.",
    },
    questions: [
      { q: "Fındık'ın önünde hangi seçenekler var?" },
      { q: "Bedenine en çok ne iyi gelir?" },
    ],
    play: {
      title: "Bedene İyi Gelen Seçim", minutes: 10,
      steps: [
        "İkişerli birkaç seçenek hazırlayalım. Su bardağı-boş fincan, top-kitap, minder-battaniye gibi.",
        "Bu çiftleri odanın farklı yerlerine yerleştirelim.",
        "Çocuğumuza “Şimdi seçim oyunu oynayacağız. Her seferinde bedenine iyi geleni seçeceksin” diyelim.",
        "İlk çiftin yanına gidelim ve “Şimdi hangisi bedenine daha iyi gelir gibi?” diye soralım.",
        "Çocuk bir seçim yaptıktan sonra onu kısa süre gerçekten kullanır. Suyu içer, mindere oturur, topu yuvarlar gibi.",
        "Sonra başka bir çifte geçelim. Her seçimden önce kısa bir durma anı ekleyelim.",
        "Bir turdan sonra rolleri değiştirelim. Bu kez biz seçim yapalım, çocuk bizim neden onu seçtiğimizi tahmin eder.",
        "Etkinliğin sonunda o gün en iyi gelen iki seçimi birlikte hatırlayalım ve bunları gün içinde tekrar ulaşılabilir halde bırakalım."
      ],
    },
    sign: { title: "İyi Gelen Seçim", text: "Bugün ara öğünde iki seçenek sunalım; çocuğumuz bedenine iyi geleni seçip nedenini söyler." },
  },
  {
    day: 77, week: 11,
    title: "Sağlıklı Gün Şeridi",
    summary: "Akşam oldu. Fındık ile Maymun gün boyu bedenlerine iyi gelen neler yaptıklarını hatırlamaya çalışıyor. Bir şerit hazırlıyorlar. Neler olacak?",
    observe: "Gün akışında bedenine iyi gelen bir şeyi hatırladı.",
    story: { a: { scene: "Fındık ile maymun akşam olunca gün boyunca neler yaptıklarını konuşmaya başladı. Fındık “Sabah su içtim, sonra hareket ettim, sonra ellerimi yıkadım” dedi. Maymun da “Bir ara dinlenme adasına gitmiştik” diye ekledi. İkisi yere uzun bir kâğıt serdi. Günün başına güneş, ortasına oyun, yanına bardak, altına havlu, biraz ilerisine battaniye çizdiler. Sonra sıraya baktılar. Fındık “Sağlıklı yaşam bir tane şey değilmiş” dedi. “Gün içinde küçük küçük geliyormuş.” Maymun da kâğıdın sonuna bir ay çizdi. İkisi o gün, bedene iyi gelen şeylerin gün içine yayıldığını gördü." } },
    prep: {
      goal: "Çocuğumuz gün içinde bedenine iyi gelen şeyleri hatırlamayı dener.",
      needs: "Uzun bir kâğıt şerit, kalem ve istersek çıkartmalar.",
      say: "“Bugün bedenine iyi gelen neler yaptın?”",
      avoid: "Eksik kalanları hatırlatıp sitem etmek. Şeridi biz doldurmak.",
    },
    questions: [
      { q: "Fındık sabahtan beri neler yaptı?" },
      { q: "Yarın bedenin için neler yapmak istersin?" },
    ],
    play: {
      title: "Sağlıklı Gün Şeridi", minutes: 10,
      steps: [
        "Uzun bir kâğıt ya da birkaç sayfayı birleştirerek bir şerit hazırlayalım. Kalem ve istersek küçük çıkartmalar alalım.",
        "Kâğıdın en başına sabahı, ortasına günü, sonuna akşamı gösterecek basit işaretler çizelim.",
        "Çocuğumuza “Bugün bedenimize iyi gelen şeyleri sıraya koyacağız” diyelim.",
        "Birlikte düşünelim. Su içme, hareket etme, el yıkama, dinlenme, bakım yapma gibi şeylerden hangileri bugün oldu?",
        "Her birini resimle, küçük simgeyle ya da bizim çizimimizle şeride ekleyelim. Çocuğun parmağıyla göstermesi de yeterlidir.",
        "Her eklemeden sonra kısa bir cümle kuralım. “Bu ne zaman olmuştu?”, “Bundan sonra ne gelmişti?” gibi.",
        "Şerit tamamlanınca baştan sona birlikte yavaşça bakalım ve günün akışını yeniden anlatalım.",
        "Etkinliğin sonunda şeridi görünür bir yere asalım. Gün içinde çocuk isterse gelip sırayı yeniden gösterebilir."
      ],
    },
    sign: { title: "Sağlıklı Gün Şeridi", text: "Şeridi görünür bir yere asalım. Bugün su içtikçe, hareket ettikçe ya da dinlendikçe şeride bir işaret koyalım." },
  },

  /* ================= 12. HAFTA · ÇALIŞKANLIK ================= */
  {
    day: 78, week: 12,
    title: "İlk Taşı Koymak",
    summary: "Fındık ile Kunduz'un önünde kutular, kâğıtlar ve küçük parçalar var. Yapılacak çok iş var ama henüz kimse başlamadı. Nereden başlanır?",
    observe: "Bir işe başlamaya istek gösterdi.",
    story: { a: { scene: "Fındık ile kunduz yerde duran kutuya, kâğıtlara ve küçük parçalara bakıyordu. Yapacakları şey daha başlamamıştı. Fındık bir süre sadece baktı. Sonra içlerinden bir kâğıdı seçti, kutunun yanına koydu ve “Ben buradan başlıyorum” dedi. Kunduz da yanına oturdu. Ortada kocaman bir iş yoktu artık. Sadece başlamış küçük bir iş vardı." } },
    prep: {
      goal: "Çocuğumuz bir işe başlamaya istek göstermeyi ve ilk adımı atmayı dener.",
      needs: "Bir kutu ya da tepsi, 3-4 kâğıt, birkaç küçük ev eşyası ve bir kalem.",
      say: "“Sence Fındık işe nereden başlamalı?”",
      avoid: "İlk adımı onun yerine atmak. Başlamadığında acele ettirmek.",
    },
    questions: [
      { q: "Fındık neden başlayamıyor?" },
      { q: "Bir işe başlamak senin için kolay mı?" },
    ],
    play: {
      title: "İlk Taşı Koymak", minutes: 10,
      steps: [
        "Bir kutu ya da tepsi, 3-4 kâğıt, 2-3 küçük ev eşyası ve bir kalem hazırlayalım.",
        "Malzemeleri çocuğun önüne karışık ama görülebilecek şekilde yerleştirelim.",
        "Çocuğumuza “Bugün küçük bir işe başlayacağız. Önce sadece bakalım” diyelim ve kısa bir süre birlikte malzemelere bakalım.",
        "Ardından “Sence ilk hangisini seçmek istersin?” diye soralım. Çocuğun bir parça seçmesini bekleyelim.",
        "Seçtiği parçayı kutunun ya da tepsinin yanına koymasını isteyelim. Bu, başlangıç noktası olsun.",
        "Sonra ikinci ve üçüncü parçayı da yavaş yavaş seçip aynı alana yerleştirmesine alan açalım.",
        "İsterse seçtiği parçaların yanına küçük çizgiler, noktalar ya da basit işaretler ekler. Böylece “Başlanan İş Köşesi” oluşur.",
        "En sonda yapılan köşeye birlikte bakalım ve “Bugün ilk adımı attın, işin başladı” diyerek çalışmayı görünür kılalım."
      ],
    },
    sign: { title: "İlk Adım", text: "Bugün bir işe başlarken birlikte “Buradan başlıyorum!” diyelim." },
  },
  {
    day: 79, week: 12,
    title: "Adım Adım Yol",
    summary: "Fındık her şeyi aynı anda yerleştirmeye çalışıyor ve parçalar birbirine karışıyor. Nasıl yaparsa daha kolay olur?",
    observe: "Küçük bir adımı tamamladı.",
    story: { a: { scene: "Fındık ile kunduz küçük bir düzen kurmak istiyordu. Fındık önce her şeyi aynı anda koymaya çalıştı. Parçalar karıştı. Sonra durdu. Yerdeki parçaları tek tek önüne aldı. Önce birini, sonra ikincisini, sonra üçüncüsünü yerleştirdi. Kunduz sessizce sıraya baktı. Fındık işi bitirince gülümsedi: “Hepsini bir anda değil, sıra sıra yaptım.”" } },
    prep: {
      goal: "Çocuğumuz bir işi adım adım tamamlamayı dener.",
      needs: "3-5 küçük oyuncak, kâğıt şeritler ya da kartlar ve birkaç mandal.",
      say: "“Sence hepsini birden mi, sırayla mı yapmalı?”",
      avoid: "Adımları onun yerine sıralamak. Karıştığında sabırsızlanmak.",
    },
    questions: [
      { q: "Parçalar neden karıştı?" },
      { q: "Sen bir işi adım adım nasıl yaparsın?" },
    ],
    play: {
      title: "Adım Adım Yol", minutes: 10,
      steps: [
        "3-5 küçük oyuncak, kâğıt şerit ya da kart ve birkaç mandal hazırlayalım.",
        "Yere ya da masaya soldan sağa küçük bir yol alanı belirleyelim.",
        "Çocuğumuza “Bugün her şeyi sırayla yapacağız” diyelim ve parçaları karışık halde önüne koyalım.",
        "İlk olarak bir parçayı seçip yolun başına koymasını isteyelim.",
        "Sonra ikinci parçayı bulup ilkinin yanına yerleştirir. Her yerleştirmeden sonra kısa bir durup bakalım.",
        "İstersek her adım için küçük kâğıtlara nokta, çizgi ya da rakam benzeri işaretler koyup sırayı görünür hale getirelim.",
        "Parçaların hepsi dizildikten sonra yolu baştan sona parmağıyla takip etmesini isteyelim ve “Önce bu, sonra bu” diye anlatmasına alan açalım.",
        "En sonda kurduğu sıraya birlikte bakalım ve “Sen adım adım ilerledin” diyerek günü kapatalım."
      ],
    },
    sign: { title: "Adım Adım", text: "Bugün bir işi yaparken her adımı bitirince bir parmağımızı açalım: “Bir adım, iki adım…”" },
  },
  {
    day: 80, week: 12,
    title: "Gözüm İşimde",
    summary: "Fındık parçaları ayırmaya başlıyor ama odada dikkatini çeken bir sürü şey var. Gözü sürekli işinden kayıyor. İşi yarım mı kalacak?",
    observe: "Yarım kalan işe geri döndü.",
    story: { a: { scene: "Fındık küçük parçaları ayırmak için masaya oturdu. Tam o sırada odada başka şeyler de vardı: bir yastık, bir oyuncak, açık duran bir kapı. Fındık önce etrafa baktı. Sonra küçük kasenin yanına geldi ve parçaları tek tek içine koymaya başladı. Bazen başını kaldırdı ama sonra yine elindeki işe döndü. Kunduz da yanına küçük bir tepsi getirdi. İş bitince Fındık, “Gözüm yine işime döndü” dedi." } },
    prep: {
      goal: "Çocuğumuz dikkati dağıldığında yeniden işine dönmeyi dener.",
      needs: "Bir tepsi, iki küçük kap ve düğme, makarna ya da ponpon gibi ayrılacak nesneler.",
      say: "“Dikkatin dağılınca işine nasıl dönersin?”",
      avoid: "Ortamda televizyon ya da tablet açık tutmak. Her kayışta uyarmak.",
    },
    questions: [
      { q: "Fındık'ın dikkatini neler dağıttı?" },
      { q: "Seni işinden en çok ne uzaklaştırır?" },
    ],
    play: {
      title: "Gözüm İşimde", minutes: 10,
      steps: [
        "Bir tepsi, iki küçük kap ve ayırabileceğimiz küçük materyaller hazırlayalım. Örneğin düğme, büyük makarna, ponpon ya da kâğıt parçaları kullanabiliriz.",
        "Materyalleri tepsinin ortasına dökelim ve kapları iki yana yerleştirelim.",
        "Çocuğumuza “Bugün gözümüzü işimize getireceğiz” diyelim.",
        "Önce parçaları birlikte inceleyelim. Sonra bir özelliğe göre ayırma seçelim. Örneğin büyük-küçük ya da renkli-düz gibi.",
        "Çocuk parçaları tek tek kaplara koyarken acele ettirmeyelim. Arada durup tepsiye bakmasına izin verelim.",
        "Bir an dikkati başka yere giderse “Hazırsan yine buradan devam edebilirsin” diyerek işe dönmesini kolaylaştıralım.",
        "Kaplar dolmaya başladığında birlikte kısa kısa kontrol edelim. Yanlış koyduğu bir parça varsa hemen düzeltmeyelim, fark etmesine alan açalım.",
        "En sonda tepsiye ve dolan kaplara birlikte bakalım, “Bugün elin ve gözün işte kaldı” diyerek çalışmayı tamamlayalım."
      ],
    },
    sign: { title: "Gözüm İşimde", text: "Bugün bir işe dönmesi gerektiğinde iki parmağımızı gözlerimizden işe doğru uzatalım: “Gözüm işimde.”" },
  },
  {
    day: 81, week: 12,
    title: "Bir Daha Deneyelim",
    summary: "Fındık ile Kunduz kutulardan kule yapıyor. Üçüncü kutuyu koyunca kule devriliyor. Fındık bırakacak mı?",
    observe: "Denemeyi sürdürdü.",
    story: { a: { scene: "Fındık ile kunduz küçük kutulardan bir kule yapıyordu. Fındık iki kutuyu üst üste koydu. Üçüncüyü koyunca kule yana kaydı ve düştü. Fındık bir süre kuleye baktı. Kutuları hemen kenara itmedi. Birini yeniden aldı, altına daha düzgün koydu. Sonra bir daha denedi. Bu kez kule biraz daha uzun durdu. Fındık gülümseyip “Olmadı diye bırakmadım” dedi." } },
    prep: {
      goal: "Çocuğumuz olmadığında bırakmadan denemeyi sürdürmeyi dener.",
      needs: "Üst üste konabilecek kutular, bardaklar ya da bloklar.",
      say: "“Bir şey olmayınca ne yaparsın?”",
      avoid: "Kuleyi onun yerine kurmak. Düştüğünde gülmek ya da üzülmek.",
    },
    questions: [
      { q: "Kule neden devrildi?" },
      { q: "Bir kez olmayınca vazgeçer misin?" },
    ],
    play: {
      title: "Bir Daha Deneyelim", minutes: 10,
      steps: [
        "Üst üste konabilecek kutular, plastik bardaklar, bloklar ya da yumuşak küçük kaplar hazırlayalım.",
        "Yere ya da masaya sakin bir alan açalım ve malzemeleri çocuğun önüne koyalım.",
        "Çocuğumuza “Bugün bir şey kuracağız; düşerse yeniden bakacağız” diyelim.",
        "Önce 2-3 parçalık küçük bir kule ya da dizilim yapmasını isteyelim.",
        "Eğer yapı düşerse hemen müdahale etmeyelim. Birkaç saniye sadece bakmasına izin verelim.",
        "Sonra “Sence yeniden denerken neyi değiştirmek istersin?” diye soralım. Alt parçayı büyütmek, yavaş koymak ya da sırayı değiştirmek gibi seçimler yapabilir.",
        "İlk deneme ve ikinci deneme arasında fark oluşursa bunu görünür kılalım. Örneğin “Bu kez alttaki parça daha sağlam oldu” gibi sade cümleler kullanalım.",
        "En sonda kurduğu yapıya birlikte bakalım ve “Bugün bırakmadan bir daha denedin” diyerek günü bitirelim."
      ],
    },
    sign: { title: "Bırakmadım", text: "Bugün zorlandığı bir işi yeniden denediğinde ona “Bırakmadın!” diyelim." },
  },
  {
    day: 82, week: 12,
    title: "Parça Parça Tamam",
    summary: "Yerde çoraplar, kâğıtlar ve küçük parçalar dağınık duruyor. Fındık hepsine birden uzanmak istiyor. Bu iş nasıl biter?",
    observe: "Bir işi küçük parçalara bölerek tamamladı.",
    story: { a: { scene: "Fındık yerde duran dağınık şeylere baktı. Bir çorap burada, bir kâğıt orada, birkaç küçük parça da başka yerdeydi. Hepsine aynı anda uzanmak istedi ama sonra durdu. Önce çorapları eşleştirdi. Sonra kâğıtları bir araya getirdi. En son küçük parçaları topladı. Kunduz yanına oturup biten her küçük işe baktı. Fındık sonunda “Kocaman iş değilmiş, küçük küçükmüş” dedi." } },
    prep: {
      goal: "Çocuğumuz bir işi parça parça bölerek tamamlamayı dener.",
      needs: "Çorap eşleme, kâğıt toplama ve oyuncak ayırma için üç küçük alan.",
      say: "“Bu işi küçük parçalara bölebilir miyiz?”",
      avoid: "Bütün görevleri birden vermek. Bitmeyen görev için sitem etmek.",
    },
    questions: [
      { q: "Fındık neden zorlandı?" },
      { q: "Büyük bir işi nasıl küçültürüz?" },
    ],
    play: {
      title: "Parça Parça Tamam", minutes: 10,
      steps: [
        "Evden üç küçük görev seçelim. Örneğin çorap eşleme, kâğıt toplama ve oyuncak ayırma gibi.",
        "Bu görevleri aynı anda değil, yan yana üç küçük alan olarak hazırlayalım.",
        "Çocuğumuza “Bugün büyük görünen işi küçük parçalara ayıracağız” diyelim.",
        "İlk alanı seçmesini isteyelim. Örneğin önce çorapları eşleştirir.",
        "İlk küçük görev bitince kısa bir durup yapılan işe birlikte bakalım. Sonra ikinci alana geçelim.",
        "İkinci görevde kâğıtları bir deste yapmak, renklerine göre ayırmak ya da tek yere toplamak gibi basit bir hedef verelim.",
        "Üçüncü görevde küçük oyuncakları ya da materyalleri bir kaba toplar, isterse benzer olanları yan yana koyar.",
        "En sonda üç küçük göreve birlikte bakalım ve “Sen işi parça parça tamamladın” diyerek günü kapatalım."
      ],
    },
    sign: { title: "Parça Parça", text: "Bugün bir işi üçe bölelim. Her parça bitince “Bir parça tamam!” diyelim." },
  },
  {
    day: 83, week: 12,
    title: "Emeğimi Yerine Koyuyorum",
    summary: "Fındık ile Kunduz bir çalışma yaptılar ama ortalık kâğıt ve parçalarla dolu. Fındık işini bitirdi mi?",
    observe: "İşini bitirince malzemeleri yerine koydu.",
    story: { a: { scene: "Fındık ile kunduz küçük bir çalışma yaptıktan sonra yerde kâğıtlar, parçalar ve kaplar kaldı. Fındık önce yapılan şeye baktı. Sonra malzemeleri tek tek toplamaya başladı. Kalem bir kaba girdi, kâğıtlar üst üste kondu, küçük parçalar kutuya yerleşti. Kunduz da boş kutuyu yanında tuttu. Ortalık değişince Fındık gülümsedi: “Yaptığım şeyi şimdi daha iyi görebiliyorum.”" } },
    prep: {
      goal: "Çocuğumuz emeğinin sonunda malzemeleri yerine koyup yaptığını sahiplenmeyi dener.",
      needs: "Bir kutu, sepet ya da saklama kapları ve kâğıt, kalem, blok gibi malzemeler.",
      say: "“Bir işin bittiğini nasıl anlarız?”",
      avoid: "Toplamayı onun yerine yapmak. Toplamayı ceza gibi sunmak.",
    },
    questions: [
      { q: "Çalışmadan sonra ortalık nasıl oldu?" },
      { q: "Bir işi bitirince malzemeleri ne yaparsın?" },
    ],
    play: {
      title: "Emeğimi Yerine Koyuyorum", minutes: 10,
      steps: [
        "Bir kutu, bir sepet ya da küçük saklama kapları hazırlayalım.",
        "Masaya ya da yere birkaç çalışma malzemesini kontrollü şekilde çıkaralım. Kâğıt, kalem, küçük oyuncak, blok ya da düğme gibi şeyler olabilir.",
        "Çocuğumuza önce bu malzemelerle kısa bir mini düzen ya da küçük bir çalışma yaptıralım. Örneğin kâğıtları dizer, blokları yan yana koyar.",
        "Çalışma bittikten sonra “Şimdi emeğimize yer açalım” diyelim.",
        "Malzemeleri türüne göre ayırmasını isteyelim. Kalemler bir yere, kâğıtlar bir yere, küçük parçalar bir yere gider.",
        "İstersek kutulara küçük işaretler koyalım. Nokta, çizgi ya da basit resimle hangi şeyin nereye gideceğini görünür hale getirelim.",
        "Yerleştirme bitince çalışma alanına yeniden bakalım ve önceki haliyle şimdiki halini karşılaştıralım.",
        "En sonda “Bugün yaptığını korudun ve yerine koydun” diyerek çalışmayı tamamlayalım."
      ],
    },
    sign: { title: "İşim Tamam", text: "Bugün bir işi bitirip malzemeleri yerine koyunca çocuğumuz başparmağını kaldırıp “İşim tamam!” der." },
  },
  {
    day: 84, week: 12,
    title: "Emek Yolu",
    summary: "Hafta bitiyor. Fındık yaptığı işlere bakmak istiyor ama hepsi farklı yerlerde. Emeğini nasıl görebilir?",
    observe: "Emeğine dönüp baktı ve yaptıklarını anlattı.",
    story: { a: { scene: "Hafta boyunca Fındık bazen başladı, bazen sıraya koydu, bazen yeniden denedi, bazen de topladı. O gün kunduz ipi iki sandalye arasına gerdi. Fındık hafta içinde yaptığı küçük şeylere baktı. Bir kâğıt, bir düzen, bir eşleştirme, küçük bir iz... Hepsini yan yana görünce durdu. “Ben bunların hepsini yaptım” dedi. Kunduz başını salladı. O an Fındık yaptığı işi yeniden gördü." } },
    prep: {
      goal: "Çocuğumuz emeğine dönüp bakmayı ve bir süreci tamamlamayı dener.",
      needs: "Hafta içinde yapılan ürünler, bir ip ya da sergi için ayrılmış bir alan.",
      say: "“Bu hafta neler yaptın?”",
      avoid: "Ürünleri güzel-çirkin diye ayırmak. Sergiyi biz düzenleyip bitirmek.",
    },
    questions: [
      { q: "Fındık bu hafta neler yaptı?" },
      { q: "En çok hangi işinle gurur duyuyorsun?" },
    ],
    play: {
      title: "Emek Yolu", minutes: 10,
      steps: [
        "Hafta içinde yapılan küçük ürünleri, kâğıtları, eşleştirmeleri ya da o gün yeniden hazırlanabilecek benzer küçük parçaları toplayalım.",
        "Odaya küçük bir sergi alanı kuralım. Bir ip, sandalye arkası, duvar kenarı ya da yere ayrılmış bir alan kullanabiliriz.",
        "Çocuğumuza “Bugün emek yolumuza bakacağız” diyelim.",
        "Toplanan parçaları tek tek önüne koyalım ve her biri için kısa bir bakma zamanı verelim.",
        "İsterse parçaları sıraya dizer, isterse mandalla asar, isterse yere yol gibi yerleştirir.",
        "Her parçayı koyarken “Burada ne yapmıştın?” diye sade sorular soralım. Uzun açıklama istemeyelim.",
        "Yerleştirme bitince baştan sona birlikte gezelim. Çocuk parmağıyla ya da yürüyerek kendi emek yolunu takip edebilir.",
        "En sonda “Bu hafta başladın, denedin, tamamladın ve baktın” diyerek sergiyi sakin bir kapanışla bitirelim."
      ],
    },
    sign: { title: "Emek Sergisi", text: "Akşam ailece sergiyi gezelim. Çocuğumuz her işini gösterip nasıl yaptığını anlatır." },
  },

  /* ================= 13. HAFTA · DUYARLILIK ================= */
  {
    day: 85, week: 13,
    title: "Küçük Fark Dedektifi",
    summary: "Fındık oyun köşesine geliyor ve bir şeylerin değiştiğini hissediyor. Ama ne değişti? Kelebek bir minderden ötekine konuyor.",
    observe: "Çevredeki küçük değişiklikleri fark etti.",
    story: { a: { scene: "Fındık sabah oyun köşesine geldiğinde bir şeyin biraz değiştiğini fark etti. Minderlerden biri ters dönmüştü. Küçük tahta kaşık da kutunun yanında kalmıştı. Kelebek bir minderin üstüne kondu, sonra başka bir yere uçtu. Fındık etrafına yeniden baktı. “Burada küçük küçük değişiklikler var” dedi. Önce minderi düzeltti. Sonra kaşığı kutusuna koydu. Köşe yine tanıdık görünmeye başladı. Fındık o gün, bazen küçücük şeyleri fark etmenin de önemli olduğunu düşündü." } },
    prep: {
      goal: "Çocuğumuz çevresindeki küçük değişiklikleri fark etmeyi dener.",
      needs: "Minder, oyuncak, kaşık, kitap ve kutu gibi 4-5 eşya.",
      say: "“Burada ne değişmiş olabilir?”",
      avoid: "Değişikliği hemen söylemek. Bulamadığında hayal kırıklığı göstermek.",
    },
    questions: [
      { q: "Oyun köşesinde ne değişmiş?" },
      { q: "Evimizde değişen bir şeyi fark ettin mi?" },
    ],
    play: {
      title: "Küçük Fark Dedektifi", minutes: 10,
      steps: [
        "Evde bir köşe seçelim. Bir minder, bir oyuncak, bir kaşık, bir kitap ve bir kutu gibi 4–5 eşya kullanalım.",
        "Çocuğumuz bakarken eşyaları kısa süre birlikte inceleyelim. “Burada neler var?” diye soralım.",
        "Sonra çocuğumuz başka tarafa bakarken iki küçük değişiklik yapalım. Örneğin minderi ters çevirelim ve kaşığı kutunun dışına bırakalım.",
        "Çocuğumuzu tekrar köşeye çağıralım ve “Burada küçük bir fark var mı?” diyelim.",
        "Bulduğu her farktan sonra hemen yenisine geçmeyelim. Önce fark ettiği şeyi göstermesini isteyelim.",
        "Bulduğu eşyayı yerine koymasına ya da düzeltmesine izin verelim.",
        "İstersek aynı oyunu bu kez çocuk düzenler, biz farkları bulmaya çalışalım.",
        "Etkinliğin sonunda “Bugün en zor fark ettiğin şey neydi?” diye sorup kısa bir değerlendirme yapalım."
      ],
    },
    sign: { title: "Fark Dedektifi", text: "Bugün akşam bir odada küçük bir şeyin yerini değiştirelim. Çocuğumuz fark edince birlikte gülelim." },
  },
  {
    day: 86, week: 13,
    title: "Bugün Neye Gerek Var?",
    summary: "Pencerenin yanındaki saksının toprağı kurumuş, örtü yere sarkmış. Kimse bir şey söylemiyor. Fındık neye gerek olduğunu anlayabilir mi?",
    observe: "Bir şeyin neye ihtiyacı olduğunu fark etti.",
    story: { a: { scene: "Fındık öğleden sonra pencerenin yanına gitti. Bir saksının toprağı kuru görünüyordu. Yanındaki örtü de yere biraz sarkmıştı. Kelebek önce saksının kenarına kondu, sonra örtünün ucuna geçti. Fındık etrafına baktı. “Burada neye ihtiyaç var acaba?” diye düşündü. Önce parmağıyla toprağa dokundu. Sonra biraz su getirdi. Daha sonra yere sarkan örtüyü de düzeltti. O gün Fındık, bazı şeylerin konuşmadan da neye ihtiyaç duyduğunu anlayabildiğini fark etti." } },
    prep: {
      goal: "Çocuğumuz konuşmadan da bir şeyin neye ihtiyacı olduğunu anlamayı dener.",
      needs: "Kuru görünen bir saksı, açık kalmış bir kutu, düşmüş bir bez ve su, kapak gibi çözümler.",
      say: "“Sence burada neye ihtiyaç var?”",
      avoid: "İhtiyacı onun yerine söylemek. Hızlı karar vermesi için baskı yapmak.",
    },
    questions: [
      { q: "Saksıya ne olmuş?" },
      { q: "Bir şeyin yardıma ihtiyacı olduğunu nasıl anlarsın?" },
    ],
    play: {
      title: "Bugün Neye Gerek Var?", minutes: 10,
      steps: [
        "Bir tepsi ya da masa üstüne 3 küçük durum hazırlayalım. Örneğin kuru görünen bir saksı, açık kalmış bir kutu, yere düşmüş küçük bir bez.",
        "Yanına birkaç çözüm materyali koyalım. Küçük su bardağı, bez, kapak, kaşık gibi.",
        "Çocuğumuzla birlikte hazırladığımız alana bakalım ve “Burada sence bugün neye gerek var?” diye soralım.",
        "Önce sadece göstermesini isteyelim. Hemen yapmasına geçmeyelim.",
        "Seçimini yaptıktan sonra neden onu seçtiğini kısa bir cümleyle anlatmasına fırsat verelim.",
        "Sonra seçtiği şeyi uygulamasına izin verelim. Örneğin bezi alıp siler ya da suyu dikkatlice döker.",
        "Her durum için ayrı ayrı zaman tanıyalım. Hepsini bir anda bitirmeyelim.",
        "Etkinliğin sonunda “Bir şey konuşmadan da sana ne lazım dedi mi?” gibi sade bir soruyla günü kapatalım."
      ],
    },
    sign: { title: "Neye Gerek Var?", text: "Bugün evde bir köşeye bakıp birlikte soralım: “Burada neye gerek var?”" },
  },
  {
    day: 87, week: 13,
    title: "Yavaş Yer, Hızlı Yer",
    summary: "Fındık halıda hoplayarak ilerliyor. Ama kitap köşesine gelince de hoplamaya devam ederse ne olur?",
    observe: "Bulunduğu yere göre hareketlerini ayarladı.",
    story: { a: { scene: "Fındık bir odadan öbür odaya giderken her yerde aynı şekilde hareket etmiyordu. Halının üstünde hoplayarak ilerledi, ama kitap köşesine gelince adımlarını yavaşlattı. Kelebek kitapların yanına gelince daha sakin uçtu. Fındık bunu fark etti. Sonra mutfak kapısının yanında da dikkatli yürüdü. “Her yerde aynı şekilde davranmıyorum” dedi. O gün Fındık, bulunduğu yere göre bazen yavaş, bazen sessiz, bazen de daha neşeli olunabileceğini gördü." } },
    prep: {
      goal: "Çocuğumuz bulunduğu yere göre davranışını ayarlamayı dener.",
      needs: "Evde üç alan: halı üstü, kitap köşesi ve masa yanı.",
      say: "“Her yerde aynı şekilde mi hareket ederiz?”",
      avoid: "Sürekli “Sessiz ol!” diye uyarmak. Neşeli hareketi bastırmak.",
    },
    questions: [
      { q: "Kitap köşesinde nasıl hareket edilir?" },
      { q: "Evimizde sessiz olunan yerler neresi?" },
    ],
    play: {
      title: "Yavaş Yer, Hızlı Yer", minutes: 10,
      steps: [
        "Evde üç küçük alan seçelim. Örneğin halı üstü, kitap köşesi ve masa yanı.",
        "Her alan için küçük bir isim koyalım. “Zıp zıp yer”, “Sessiz yer”, “Dikkatli yer” gibi.",
        "Çocuğumuzla birlikte önce alanları gezelim ve her yerin nasıl bir hareket istediğini birlikte deneyelim.",
        "Sonra başlangıç noktasına dönelim ve alanlar arasında sırayla ilerleyelim.",
        "Bir alana gelince hareketini değiştirmesini isteyelim. Örneğin kitap köşesinde küçük adım, halıda rahat adım gibi.",
        "İkinci turda bu kez biz bir alan adı söyleyelim, çocuğumuz uygun hareketi seçer.",
        "Üçüncü turda çocuk bize yön verir; biz onun seçtiği harekete uyalım.",
        "Etkinliğin sonunda “En çok hangi yerde nasıl yürümek iyi geldi?” diye sorarak farkındalığı pekiştirelim."
      ],
    },
    sign: { title: "Yere Göre Adım", text: "Bugün evin farklı yerlerine girerken “Burası zıp zıp yer mi, sessiz yer mi?” diye birlikte karar verelim." },
  },
  {
    day: 88, week: 13,
    title: "Nazik Eller Günü",
    summary: "Fındık ayısını sepetten hızlıca çekiyor. Ayının kulağı sepete takılıyor. Fındık durup bakıyor. Nasıl tutmalıydı?",
    observe: "Eşyalara nazik ellerle davrandı.",
    story: { a: { scene: "Fındık oyuncak sepetinden ayısını aldı. Önce hızlıca çekince ayının kulağı sepete takıldı. Fındık durdu. Kelebek ayının koluna kondu, sonra yavaşça havalandı. Fındık bu kez iki eliyle dikkatlice tuttu. Sonra kitabı da yavaşça açtı, battaniyeyi de düzce serdi. “Nazik olunca her şey daha rahat oluyor” dedi. O gün Fındık, eşyaları kullanırken elinin nasıl davrandığının da önemli olduğunu fark etti." } },
    prep: {
      goal: "Çocuğumuz eşyaları kullanırken nazik davranmayı dener.",
      needs: "Bir oyuncak, bir kitap, bir battaniye ve bir yastık.",
      say: "“Sevdiğin oyuncağını nasıl tutarsın?”",
      avoid: "Sert hareketi azarlamak. Nazikliği sadece eşyalara özgü göstermek.",
    },
    questions: [
      { q: "Ayının kulağı neden takıldı?" },
      { q: "Nazik ellerle neler yaparsın?" },
    ],
    play: {
      title: "Nazik Eller Günü", minutes: 10,
      steps: [
        "Bir oyuncak, bir kitap, bir battaniye ya da örtü ve bir yastık hazırlayalım.",
        "Çocuğumuzla birlikte bu eşyaların yanına oturalım ve “Bugün nazik eller deneyeceğiz” diyelim.",
        "Önce bir eşyayı hızlıca değil, yavaşça alma denemesi yapalım. Kitabı çekmeden, iki elle almayı gösterelim.",
        "Sonra çocuğumuzdan oyuncağı nazikçe kaldırmasını, yerine bırakmasını isteyelim.",
        "Battaniyeyi buruşturmadan açıp düzeltmesini birlikte deneyelim.",
        "Kitabın sayfalarını tek tek ve yavaş çevirmesine zaman verelim.",
        "İstersek ikinci turda “Şimdi bu eşyaya en yumuşak nasıl dokunuruz?” oyunu oynayalım.",
        "Etkinliğin sonunda “Bugün elin en çok hangi eşyada nazik oldu?” diye sorup günü kapatalım."
      ],
    },
    sign: { title: "Nazik Eller Günü", text: "Bugün her eşyayı yerine koyarken “Nazik eller…” diye fısıldayalım." },
  },
  {
    day: 89, week: 13,
    title: "Sıra Nerede Akıyor?",
    summary: "Fındık ile Kelebek masayı hazırlayacak. Fındık peçeteyi, kaşığı ve bardağı aynı anda almak istiyor. Bir sırası olmalı mı?",
    observe: "Bir işi sırasıyla ve özenle yaptı.",
    story: { a: { scene: "Fındık ve Kelebek küçük bir hazırlık yapıyordu. Masaya peçete, kaşık ve bardak koyacaklardı. Fındık önce hepsini bir anda almak istedi. Sonra durdu. Masada bazı şeylerin bir sırayla yerleşmesinin daha kolay olduğunu fark etti. Önce peçeteyi koydu, sonra kaşığı, en son bardağı dikkatlice yerleştirdi. Araya girmeden, acele etmeden iş daha düzenli oldu. Fındık o gün, bazen akışı izleyip sırasını beklemenin işi kolaylaştırdığını gördü." } },
    prep: {
      goal: "Çocuğumuz bir işin akışını izleyip sırasıyla yapmayı dener.",
      needs: "Peçete, kaşık, bardak ve küçük bir tabak.",
      say: "“Bunları nasıl bir sırayla koysak?”",
      avoid: "Sırayı biz belirlemek. Karıştırdığında düzeltmek.",
    },
    questions: [
      { q: "Fındık hepsini aynı anda alınca ne olur?" },
      { q: "Sofrayı kurarken neyi önce koyarız?" },
    ],
    play: {
      title: "Sıra Nerede Akıyor?", minutes: 10,
      steps: [
        "Masaya yerleştirilecek 3–4 şey hazırlayalım. Peçete, kaşık, bardak, küçük tabak gibi.",
        "Çocuğumuzla birlikte bunlara bakalım ve “Bunları nasıl bir sırayla koysak?” diye soralım.",
        "Önce seçtiği sırayı söylemesine ya da göstermesine fırsat verelim.",
        "Sonra her nesneyi tek tek taşımasını isteyelim. Hepsini aynı anda almasına gerek olmadığını hatırlatalım.",
        "Her nesneden sonra kısa bir durup bakma anı yapalım. “Şimdi sıra hangisinde?” diyelim.",
        "İkinci turda biz küçük bir görev akışı kuralım. Örneğin önce peçete, sonra kaşık, sonra bardak.",
        "Üçüncü turda akışı çocuğun belirlemesine izin verelim ve biz onu takip edelim.",
        "Etkinliğin sonunda “Sıra olunca iş nasıl oldu?” diye sorup düzen duygusunu görünür kılalım."
      ],
    },
    sign: { title: "Sıra Akışı", text: "Bugün sofrayı kurarken çocuğumuz sırayı belirler; herkes o sırayla yerleştirir." },
  },
  {
    day: 90, week: 13,
    title: "Bozulanı Toparlama Yolu",
    summary: "Fındık oynarken kutudaki parçalar yere saçılıyor. Biri mindere, biri masanın altına gidiyor. Fındık ne yapmalı?",
    observe: "Dağılan bir şeyi nazikçe toparladı.",
    story: { a: { scene: "Fındık oyun oynarken kutudan birkaç parça yere saçıldı. Bir tanesi mindere, biri masanın altına gitti. Kelebek yere inip tekrar havalandı. Fındık önce etrafa baktı. “Bir şey bozulmuş gibi oldu” dedi. Sonra parçaları tek tek toplamaya başladı. Kutuyu dik tuttu, parçaları içeri yerleştirdi, minderi de düzeltti. O gün Fındık, bir şey bozulduğunda bakıp küçük küçük toparlamanın iyi geldiğini anladı." } },
    prep: {
      goal: "Çocuğumuz bozulan bir şeyi nazikçe toparlamayı dener.",
      needs: "Üç blok, bir bez ve bir kutu kapağı gibi birkaç küçük eşya.",
      say: "“Bir şey dağılınca nasıl toparlarız?”",
      avoid: "Dağınıklık için kızmak. Toplamayı onun yerine yapmak.",
    },
    questions: [
      { q: "Parçalar nereye saçıldı?" },
      { q: "Toparlayınca ortam nasıl değişir?" },
    ],
    play: {
      title: "Bozulanı Toparlama Yolu", minutes: 10,
      steps: [
        "Yere kontrollü şekilde birkaç şey yerleştirelim. 3 blok, 1 bez, 1 kutu kapağı gibi.",
        "Çocuğumuzla alana bakalım ve “Burada düzeltilmesi gereken bir şey var mı?” diye soralım.",
        "Önce sadece göstermesini isteyelim. Hemen toplamaya başlamaz.",
        "Sonra bir plan yapalım. Önce hangisi, sonra hangisi gelecek birlikte belirleyelim.",
        "Parçaları tek tek toplamasına izin verelim. Acele etmeden, her birini yerine koyar.",
        "Kutunun kapağı açıksa kapatmasını, bez yamulduysa düzeltmesini isteyelim.",
        "İstersek ikinci turda biz küçük bir dağınıklık hazırlayalım, çocuk toparlar; üçüncü turda çocuk hazırlar, biz toparlayalım.",
        "Etkinliğin sonunda “Toparlayınca burada ne değişti?” diye sorarak gözlem yapmasını sağlayalım."
      ],
    },
    sign: { title: "Toparlayalım, Rahatlayalım", text: "Bugün bir şey saçılırsa birlikte toplayalım ve bitince derin bir nefes alıp “Oh, rahatladık!” diyelim." },
  },
  {
    day: 91, week: 13,
    title: "Sessiz İşaret Avı",
    summary: "Kelebek kimseye bir şey söylemeden uçuyor ve gittiği yerlerde küçük izler bırakıyor. Fındık bu sessiz işaretleri izleyebilir mi?",
    observe: "Sessiz bir işareti fark edip izledi.",
    story: { a: { scene: "Fındık bugün kimsenin ona bir şey söylemediği bir oyun kurdu. Kelebek bir minderin çevresinde dolandı, sonra masanın altına doğru uçtu, sonra pencerenin yanına kondu. Fındık, kelebeğin dolaştığı yerlere dikkatle baktı. Bir yerde küçük bir top, bir yerde katlanmış kâğıt, bir yerde de unutulmuş bir oyuncak vardı. Fındık hiçbir sesli ipucu duymadan hepsini tek tek buldu. “Bazen sessiz işaretler de yol gösteriyor” dedi." } },
    prep: {
      goal: "Çocuğumuz sessiz işaretleri fark edip izlemeyi dener.",
      needs: "Renkli kâğıt, ok işareti, mandal gibi 3 ipucu ve bulunacak küçük nesneler.",
      say: "“Hiç konuşmadan bir yol nasıl gösterilir?”",
      avoid: "Sesli ipucu vermek. İpuçlarını zor yerlere saklamak.",
    },
    questions: [
      { q: "Kelebek neler bıraktı?" },
      { q: "Bugün fark ettiğin küçük bir şeyi anlatır mısın?" },
    ],
    play: {
      title: "Sessiz İşaret Avı", minutes: 10,
      steps: [
        "Evde 3 küçük ipucu noktası hazırlayalım. Örneğin bir minderin yanına renkli kâğıt, bir masanın altına küçük ok işareti, bir örtünün ucuna mandal koyalım.",
        "Bu ipuçlarının yakınına bulunacak küçük nesneler yerleştirelim.",
        "Çocuğumuza “Bugün sessiz işaretleri izleyeceğiz” diyelim.",
        "İlk ipucunu birlikte bulalım ve sadece “Buraya bir daha bakalım mı?” gibi küçük yönlendirme yapalım.",
        "Bulduğu nesneden sonra hemen diğerine geçmeyelim. Nereden anladığını göstermesini isteyelim.",
        "İkinci ve üçüncü ipuçlarında daha az yardım edelim; kendi başına bakmasına fırsat tanıyalım.",
        "Etkinliğin sonunda isterse kendi sessiz işaret oyununu kurar ve bu kez bize uygulatalım.",
        "Bugünü “En çok hangi işaret sana yol gösterdi?” sorusuyla bitirelim."
      ],
    },
    sign: { title: "Sessiz İşaret", text: "Bugün bir kez sözsüz bir işaretle (göz kırpma, el işareti) çocuğumuza bir şey söyleyelim; o da anlamaya çalışır." },
  },
];

// Bilgi ekranı (ebeveyne yönelik)
export const INFO_INTRO = {
  bubble: "Merhaba! Ben Fındık. Değerleri keşfetmeye çıktım. Bana yardım eder misin?",
  title: "Değer Kâşifleri",
  text: "Değer Kâşifleri, Türkiye Yüzyılı Maarif Modeli temel alınarak hazırlanmış dijital bir değer uygulamasıdır. Uygulamanın kahramanı Fındık, ormandaki arkadaşlarıyla birlikte sevgi, saygı ve daha birçok değeri keşfetmeye çıkan meraklı bir sincaptır. Fındık her gün yeni bir sorunla karşılaşır ve çözümü bulmak için çocuğumuzdan yardım ister. Biz de çocuğumuzla birlikte Fındık'ın hikâyelerini izler, evde oynadığımız oyunlarla ona yardım eder ve her gün bir değeri yaşayarak keşfederiz.",
};

export const INFO = [
  {
    id: "kullanim",
    title: "Nasıl Kullanılır?",
    list: [
      "Günü başlatmadan önce ebeveyn ekranını tek başımıza okuyalım. Günün amacını ve hazırlamamız gerekenleri orada bulacağız.",
      "Fındık'ın kısa hikâyesini çocuğumuzla birlikte izleyelim. Hikâye bir sorunla yarım kalır ve Fındık çocuğumuzdan yardım ister.",
      "Video bitince ekrandaki soruları çocuğumuza soralım ve cevaplarını dinleyelim.",
      "Telefonu bir kenara bırakıp günün oyununu birlikte oynayalım. Oyunla çocuğumuz hikâyeyi kendisi tamamlar.",
      "Oyundan sonra hikâyenin sonunu izleyelim, ardından günün kâşif işaretini ve evde yapılacak görevi birlikte dinleyelim. Bu işareti gün boyunca birlikte kullanalım.",
      "Günde bir etkinlik yapmamız önerilir. Bir günün tamamı yaklaşık 15 dakika sürer.",
      "Akşam, Rozetler ekranındaki gözlem defterinde çocuğumuzda gördüğümüz davranışı işaretleyelim.",
    ],
  },
  {
    id: "yolculuk",
    title: "Yolculuk Yapısı",
    list: [
      "Değer Kâşifleri 13 hafta, toplam 91 günlük bir değer yolculuğudur.",
      "Her hafta bir değere ayrılmıştır ve 7 günlük içerikten oluşur.",
      "Her gün bir açılış videosu, evde oynanan bir oyun, kısa bir kapanış videosu ve günün kâşif işaretinden oluşur.",
      "Günler kilitli değildir; dilediğimiz günü haritadan istediğimiz zaman açabiliriz.",
      "Bir haftanın bütün günleri tamamlandığında o haftanın rozeti kazanılır. 13 haftanın tamamı bittiğinde çocuğumuz Değer Kâşifi rozetini kazanır.",
    ],
  },
  {
    id: "amac",
    title: "Amaç",
    body: [
      "Değer Kâşifleri'nin amacı, Türkiye Yüzyılı Maarif Modeli'nde yer alan değerleri çocukların hikâyeler ve oyunlar aracılığıyla tanımalarını, hissetmelerini ve günlük yaşamda deneyimlemelerini desteklemektir.",
      "Asıl öğrenme ekran başında değil, bizimle birlikte oynanan oyunda ve gün içindeki küçük anlarda gerçekleşir. Çocuğumuzdan doğru cevaplar beklememiz gerekmez. Onu dinlememiz, fikirlerine değer vermemiz ve davranışlarımızla ona örnek olmamız yeterlidir.",
    ],
  },
];

export const COPYRIGHT = ["2026 ©", "Türkiye Cumhuriyeti Millî Eğitim Bakanlığı", "Tüm Hakları Saklıdır."];
