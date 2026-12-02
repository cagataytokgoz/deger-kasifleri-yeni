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
      goal: "Çocuğunuz sevginin sözsüz yollarla da gösterilebildiğini fark eder.",
      needs: "Malzeme gerekmez. Yan yana oturabileceğiniz rahat bir köşe seçin.",
      say: "“Sence Fındık ninesine sevgisini nasıl gösterebilir?”",
      avoid: "Doğru cevabı çocuğunuzun yerine söylemek. Fikirlerini düzeltmek ya da karşılaştırmak.",
    },
    questions: [
      { q: "Fındık ninesine ne göstermek istiyor?", note: "Hatırlamazsa hikâyeyi birlikte yeniden izleyebilirsiniz." },
      { q: "Sen olsan hiç konuşmadan sevgini nasıl gösterirdin?", note: "Doğru cevap aramayın. Her fikri dinleyin." },
    ],
    play: {
      title: "Sessiz Sevgi Mesajları", minutes: 10,
      steps: [
        "Karşılıklı oturun ve “Şimdi hiç konuşmadan sevgimizi göstereceğiz.” deyin.",
        "Önce siz gösterin: Sarılın, gülümseyin, el sallayın, ellerinizle kalp yapın. Çocuğunuz ne gösterdiğinizi tahmin etsin.",
        "Sonra sıra çocuğunuzda. O göstersin, siz tahmin edin. Üç dört tur oynayın.",
        "Son turda elini tutup üç kez sıkın ve “Bu bizim gizli işaretimiz: Seni seviyorum!” deyin.",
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
      goal: "Çocuğunuz sevdiklerine dikkatle bakmanın ve fark ettiğini söylemenin bir sevgi yolu olduğunu keşfeder.",
      needs: "Saç tokası, çorap, şapka gibi üzerinizde kolayca değiştirebileceğiniz birkaç küçük eşya hazırlayın.",
      say: "“Bugün senin hangi güzel hâlini fark ettim, biliyor musun?”",
      avoid: "Bulamadığında ipucunu hemen vermek. Oyunu yarışa çevirmek.",
    },
    questions: [
      { q: "Lokum neden üzülmüş olabilir?", note: "“Kimse fark etmedi.” cevabına kendisi ulaşsın." },
      { q: "Biri senin yeni bir şeyini fark edince ne hissedersin?", note: "Duygusunu adlandırmasına yardım edebilirsiniz: sevinç, mutluluk, gurur." },
    ],
    play: {
      title: "Bende Ne Değişti?", minutes: 10,
      steps: [
        "Karşılıklı durun ve on saniye boyunca birbirinize dikkatle bakın.",
        "Çocuğunuz gözlerini kapatsın. Siz üzerinizde küçük bir şeyi değiştirin: tokayı çıkarın, kolunuzu sıvayın, bir çorabı ters giyin.",
        "Gözlerini açınca neyin değiştiğini bulsun. Sonra sıra ona geçsin; o değiştirsin, siz bulun.",
        "Oyunu bitirirken ona sarılıp “Bugün senin … fark ettim.” diyerek güzel bir özelliğini söyleyin.",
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
      goal: "Çocuğunuz birini dikkatle dinlemenin de sevgi göstermenin bir yolu olduğunu fark eder.",
      needs: "Malzeme gerekmez. Telefonunuzu ve oyuncakları bir kenara bırakın.",
      say: "“Biri seni dinlediğinde nasıl anlarsın?”",
      avoid: "Çocuğunuz anlatırken telefona bakmak. Sözünü bitirmesini beklemeden cevap vermek.",
    },
    questions: [
      { q: "Lokum neden üzüldü?", note: "Fındık'ın onu dinlemediğini kendisi fark etsin." },
      { q: "Biri seni dinlemeyince ne hissedersin?", note: "Anlattıklarını kendi cümlelerinizle tekrar ederek onu dinlediğinizi gösterin." },
    ],
    play: {
      title: "Kocaman Kulaklar", minutes: 10,
      steps: [
        "Ellerinizi kulaklarınızın arkasına koyup “kocaman kulaklar” yapın. Çocuğunuz da yapsın.",
        "Ona bugün başınızdan geçen küçük bir şeyi anlatın. O, kocaman kulaklarıyla ve gözlerinize bakarak dinlesin.",
        "Anlattığınızdan hatırladığı bir şeyi söylesin. Sonra sıra ona geçsin; o anlatsın, siz dinleyin.",
        "Birlikte kuralı koyun: “Biri konuşurken elimizdekini bırakır ve ona bakarız.”",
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
      goal: "Çocuğunuz evine gelen birini sevgiyle karşılamanın yollarını dener.",
      needs: "Bir tepsi ya da tabak, ikramlık birkaç meyve ve misafir olacak bir oyuncak hazırlayın.",
      say: "“Bize misafir geldiğinde onu nasıl mutlu edebiliriz?”",
      avoid: "Ne söyleyeceğini ezberletmek. Utandığında onu zorlamak.",
    },
    questions: [
      { q: "Bilgi Dede gelince Fındık neden durakladı?", note: "Ne yapacağını bilmediğini kendisi söylesin." },
      { q: "Bize misafir gelince biz neler yaparız?", note: "Kendi ailenizden örnekleri hatırlatabilirsiniz." },
    ],
    play: {
      title: "Misafirimiz Var", minutes: 10,
      steps: [
        "Bir oyuncak seçin; o bugünün misafiri olsun. Siz misafiri tutup kapıyı çalın.",
        "Çocuğunuz kapıyı açsın, “Hoş geldin!” desin ve misafiri içeri buyur etsin.",
        "Misafire oturacak bir yer göstersin, tabağa koyduğu ikramı sunsun ve “Nasılsın?” diye sorsun.",
        "Misafir giderken onu kapıya kadar uğurlayıp “Yine bekleriz!” desin. Sonra rolleri değiştirin.",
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
      goal: "Çocuğunuz paylaşmayı ve sırayla oynamayı dener.",
      needs: "Bir top ya da çocuğunuzun sevdiği bir oyuncak hazırlayın.",
      say: "“Sence ikisi de bu topla nasıl oynayabilir?”",
      avoid: "Kimin haklı olduğunu söylemek. Paylaşmayı “Ver ona!” diye emirle istemek.",
    },
    questions: [
      { q: "Fındık ile Lokum neden anlaşamadı?", note: "Olanı kendi sözleriyle anlatmasına izin verin." },
      { q: "Sence ikisi de bu topla nasıl oynayabilir?", note: "Önerdiği çözümü oyunda birlikte deneyin." },
    ],
    play: {
      title: "Sırayla Oynayalım", minutes: 10,
      steps: [
        "Topu aranıza koyun. Biriniz Fındık, biriniz Lokum olsun ve ikiniz de topa aynı anda uzanın.",
        "Durun ve sorun: “İkimiz de bu topla nasıl oynayabiliriz?” Çocuğunuzun önerisini dinleyin.",
        "Sırayla oynayın. Topu alan ona kadar sayarak oynasın, sonra “Sıra sende!” diyerek topu iki eliyle arkadaşına versin.",
        "Birkaç tur oynadıktan sonra serçe parmaklarınızı birleştirip “Barıştık!” deyin.",
      ],
    },
    sign: { title: "Barış Parmakları", text: "Bugün küçük bir kırgınlık olursa serçe parmaklarınızı birleştirip “Barıştık!” deyin." },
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
      goal: "Çocuğunuz sevdiği bir şeye bakım göstermenin de sevgi olduğunu fark eder.",
      needs: "Evdeki bir bitkiyi, evcil hayvanınızı ya da çocuğunuzun sevdiği bir oyuncağı seçin. Bitki seçtiyseniz küçük bir su kabı hazırlayın.",
      say: "“Sevdiğimiz bir şeye bakmazsak ne olur?”",
      avoid: "Bakım işini onun yerine yapmak. Unuttuğu için onu suçlamak.",
    },
    questions: [
      { q: "Çiçeğe ne oldu?", note: "Çiçeğin neden solduğunu kendisi düşünsün." },
      { q: "Sen evde neye bakıyorsun? Ona nasıl bakıyorsun?", note: "Oyuncaklarını toplamak da bir bakımdır; küçük örnekleri de değerli bulun." },
    ],
    play: {
      title: "Küçük Bakıcılar", minutes: 10,
      steps: [
        "Evde birlikte bakabileceğiniz bir şey seçin: bir bitki, evcil hayvanınız ya da sevdiği bir oyuncak.",
        "Neye ihtiyacı olduğunu konuşun: Bitkinin suya, hayvanın mamaya, oyuncağın temizlenmeye ihtiyacı var.",
        "Bakımı çocuğunuz yapsın: sulasın, mamasını versin ya da oyuncağını silip yerine koysun.",
        "Bakım bitince “Seni sevdiğim için sana baktım.” demesini isteyin.",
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
      goal: "Çocuğunuz sevdiklerini düşünür ve sevgisini bir hediyeyle paylaşır.",
      needs: "Renkli kâğıttan kesilmiş şeritler, yapıştırıcı ya da bant ve kalem hazırlayın.",
      say: "“Sevgi zincirimize kimleri koymak istersin?”",
      avoid: "Zinciri onun yerine yapmak. Halkaların düzgün olmasını beklemek.",
    },
    questions: [
      { q: "Lokum nereye gidiyor? Fındık neden ona hediye vermek istiyor?", note: "Ayrılığın geçici olduğunu birlikte vurgulayın." },
      { q: "Sen birinden ayrılırken ona sevgini nasıl gösterirsin?", note: "Sarılmak, el sallamak, bir resim vermek gibi örnekleri dinleyin." },
    ],
    play: {
      title: "Sevgi Zinciri", minutes: 12,
      steps: [
        "Çocuğunuz sevdiği birinin adını söylesin. Siz adı şeride yazın, o yanına küçük bir kalp ya da resim çizsin.",
        "Şeridi halka yapıp yapıştırın. Her yeni şeridi bir öncekinin içinden geçirerek zinciri büyütün.",
        "Her halkada o kişiyi neden sevdiğini sorun: “Ninemi seviyorum çünkü bana masal okuyor.”",
        "Zinciri birlikte evin bir köşesine asın ya da sevdiğiniz birine hediye edin.",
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
    story: {
      a: { scene: "Orman yolu. Kestane kutularını yeni evine taşıyor. Fındık koşarak gelip Kestane'nin önünden selam vermeden geçiyor ve Bilgi Dede'nin evine doğru gidiyor.",
        vo: ["Anlatıcı", "Ormana yeni bir komşu geldi: Kirpi Kestane! Fındık ise koşa koşa Bilgi Dede'ye gidiyor."] },
      b: { scene: "Kestane başını öne eğip kutusuna sarılıyor. Fındık yolun sonunda durup geri dönüyor, kameraya bakıyor.",
        vo: ["Fındık", "Eyvah, Kestane'ye selam vermeden geçtim! Yeni biriyle karşılaşınca ne deriz? Bana evde göster!"] },
    },
    closing: { scene: "Fındık Kestane'ye el sallayıp gülümsüyor. Kestane kutusunu bırakıp el sallıyor, ikisi tokalaşıyor.",
      vo: ["Fındık", "“Merhaba, ben Fındık! Hoş geldin!” dedim. Kestane hemen gülümsedi. Selam vermek sihirli bir anahtar gibi!"] },
    prep: {
      goal: "Çocuğunuz selam vermenin karşısındakine saygı göstermek olduğunu fark eder.",
      needs: "Malzeme gerekmez. Evdeki birkaç oyuncak yeterli.",
      say: "“Biri sana selam verince ne hissedersin?”",
      avoid: "Utangaç olduğunda “Hadi, selam ver!” diye zorlamak. Selam vermediğinde onu başkalarının önünde uyarmak.",
    },
    questions: [
      { q: "Kestane neden üzüldü?", note: "Fındık'ın ona selam vermeden geçtiğini kendisi fark etsin." },
      { q: "Yeni biriyle karşılaşınca ne deriz? Nasıl selam veririz?", note: "Söz, el sallama ya da gülümseme; her yol değerlidir." },
    ],
    play: {
      title: "Sihirli Selam", minutes: 10,
      steps: [
        "Evdeki oyuncakları farklı odalara yerleştirin. Hepsi evin komşuları olsun.",
        "Çocuğunuzla birlikte odaları dolaşın. Her komşuya başka bir selam verin: “Günaydın!”, “Merhaba!”, el sallama, tokalaşma.",
        "Bir odaya girerken kapıda durup önce selam vermeyi birlikte deneyin.",
        "Son olarak evdeki herkese gidin; çocuğunuz kendi seçtiği selamı versin.",
      ],
    },
    sign: { title: "Önce Selam", text: "Bugün bir yere girerken ya da biriyle karşılaşırken önce siz selam verin; çocuğunuz da size katılsın." },
  },
  {
    day: 9, week: 2, code: "D14.2.1",
    title: "Benim Bedenim",
    summary: "Kestane, Fındık'a sormadan çok sıkı sarılıyor; Fındık bundan hoşlanmıyor.",
    observe: "Birine dokunmadan önce izin istedi ya da kendisi için “Dur.” diyebildi.",
    story: {
      a: { scene: "Orman açıklığı. Kestane, Fındık'ı görünce sevinçle koşup ona sımsıkı sarılıyor. Fındık'ın yanakları sıkışıyor.",
        vo: ["Anlatıcı", "Kestane yeni arkadaşını çok sevdi. Onu görünce hemen kocaman sarıldı."] },
      b: { scene: "Fındık kollarının arasından kurtulmaya çalışıyor, rahatsız bir yüz ifadesiyle kameraya bakıyor.",
        vo: ["Fındık", "Kestane'yi seviyorum ama bu sarılma bana çok sıkı geldi. Ne demeliyim? Bana evde göster!"] },
    },
    closing: { scene: "Fındık elini kaldırıp “Dur.” işareti yapıyor. Kestane geri çekilip soruyor; Fındık gülümseyip elini uzatıyor ve çak yapıyorlar.",
      vo: ["Fındık", "“Dur, lütfen.” dedim. Kestane de “Sarılabilir miyim?” diye sordu. Bugün çak yapmayı seçtim!"] },
    prep: {
      goal: "Çocuğunuz bedeninin kendisine ait olduğunu ve başkalarına dokunmadan önce izin istemek gerektiğini öğrenir.",
      needs: "Malzeme gerekmez. Yan yana oturabileceğiniz rahat bir köşe seçin.",
      say: "“Biri sana sormadan sıkıca sarılırsa ne diyebilirsin?”",
      avoid: "“Hadi, teyzeni öp!” gibi istemediği temasa zorlamak. “Hayır.” dediğinde alınmak.",
    },
    questions: [
      { q: "Fındık neden rahatsız oldu?", note: "Birini sevmenin, ona sıkı sarılmaya izin vermek anlamına gelmediğini konuşun." },
      { q: "Biri sana sormadan dokunursa ne diyebilirsin?", note: "“Dur.” ve “Hayır.” demenin her zaman doğru olduğunu söyleyin." },
    ],
    play: {
      title: "Sarılabilir miyim?", minutes: 10,
      steps: [
        "Çocuğunuza dokunmadan önce sorun: “Sarılabilir miyim?” O seçsin: sarılma, çak, el sallama ya da “Hayır.”",
        "Ne seçerse güler yüzle kabul edin. “Hayır.” derse “Tamam, sana el sallıyorum.” deyin.",
        "Rolleri değiştirin. O size sorsun; siz bazen “Evet.”, bazen “Şimdi değil.” deyin.",
        "Birlikte elinizi kaldırıp yüksek sesle “Dur!” demeyi deneyin. Bu, bedenimizi koruyan sözümüz olsun.",
      ],
    },
    sign: { title: "Önce Sor", text: "Bugün çocuğunuza sarılmadan önce “Sarılabilir miyim?” diye sorun. Cevabı ne olursa olsun saygı gösterin." },
  },
  {
    day: 10, week: 2, code: "D14.1.3",
    title: "Bakabilir miyim?",
    summary: "Fındık, Kestane'nin boya kalemlerini sormadan alıyor.",
    observe: "Başkasının eşyasını almadan önce izin istedi.",
    story: {
      a: { scene: "Ağaç evin içi, masa başı. Kestane resim yapıyor, yanında renkli boya kalemleri var. Fındık gelip sormadan birkaç kalemi alıyor.",
        vo: ["Anlatıcı", "Kestane güzel bir resim yapıyor. Fındık da çok renkli bir resim yapmak istiyor."] },
      b: { scene: "Kestane kalemlerin gittiği yere şaşkınca bakıyor, kaşları çatılıyor. Fındık elindeki kalemlere bakıp kameraya dönüyor.",
        vo: ["Fındık", "Kalemleri sormadan aldım, Kestane üzüldü. Bir şeyi almadan önce ne deriz? Bana evde göster!"] },
    },
    closing: { scene: "Fındık kalemleri geri veriyor, sonra elini uzatıp soruyor. Kestane bir kalem uzatıyor, ikisi aynı kâğıda birlikte resim yapıyor.",
      vo: ["Fındık", "Kalemleri geri verdim ve “Bakabilir miyim?” diye sordum. Kestane paylaştı, birlikte resim yaptık!"] },
    prep: {
      goal: "Çocuğunuz başkasının eşyasını kullanmadan önce izin istemeyi dener.",
      needs: "Bir kutu ya da çanta ve içine koyacağınız birkaç kişisel eşya (gözlük, kitap, eşarp) hazırlayın.",
      say: "“Biri senin oyuncağını sormadan alınca ne hissedersin?”",
      avoid: "Çocuğunuzun eşyalarını ona sormadan başkasına vermek. “Ver, paylaş!” diye zorlamak.",
    },
    questions: [
      { q: "Kestane neden üzüldü?", note: "Kalemlerin Kestane'nin olduğunu hatırlatın." },
      { q: "Bir şeyi almadan önce ne deriz?", note: "Cevabı bulduğunda oyunda hemen kullanın." },
    ],
    play: {
      title: "İzin Kutusu", minutes: 10,
      steps: [
        "Kişisel eşyalarınızı bir kutuya koyun. Kutunun anahtarı sihirli bir soru: “Bakabilir miyim?”",
        "Çocuğunuz her eşyaya bakmadan önce sorsun. Siz bazen “Evet.”, bazen “Şimdi olmaz, birazdan.” deyin.",
        "Sonra sıra onda. O kendi oyuncaklarını kutuya koysun, siz sorun; o karar versin.",
        "Biri “Hayır.” dediğinde neler hissettiğinizi ve beklemenin de saygı olduğunu konuşun.",
      ],
    },
    sign: { title: "Sihirli Soru", text: "Bugün birbirinizin eşyasını almadan önce “Bakabilir miyim?” diye sorun." },
  },
  {
    day: 11, week: 2, code: "D14.1.2",
    title: "Konuşma Taşı",
    summary: "Akşam sofrasında herkes aynı anda konuşuyor, kimse kimseyi duymuyor.",
    observe: "Konuşmak için sırasını bekledi, sözü kesmeden dinledi.",
    story: {
      a: { scene: "Ağaç evde akşam sofrası. Ceviz Nine, Fındık, Kestane ve Bilgi Dede masada. Hepsi aynı anda heyecanla konuşup el kol hareketi yapıyor.",
        vo: ["Anlatıcı", "Akşam sofrasında herkesin anlatacak bir şeyi var. Hem de hepsi aynı anda!"] },
      b: { scene: "Sesler karışıyor, kimse kimseyi duymuyor. Fındık kulaklarını kapatıp kameraya dönüyor.",
        vo: ["Fındık", "Herkes aynı anda konuşunca kimse kimseyi duymuyor. Sırayla konuşmanın bir yolu var mı? Bana evde göster!"] },
    },
    closing: { scene: "Ceviz Nine masaya pürüzsüz bir taş koyuyor. Taşı tutan konuşuyor, diğerleri dinliyor; taş elden ele geçiyor.",
      vo: ["Fındık", "Taş kimdeyse o konuşuyor, diğerleri dinliyor. Artık herkesin sözü duyuluyor!"] },
    prep: {
      goal: "Çocuğunuz sırasını bekleyerek konuşmanın, başkalarının sözüne saygı göstermek olduğunu fark eder.",
      needs: "Avuç içine sığan bir taş ya da küçük bir oyuncak hazırlayın.",
      say: "“Herkes aynı anda konuşunca ne oluyor?”",
      avoid: "Onun sözünü kesmek. Sırasını beklediğinde bunu fark etmemek.",
    },
    questions: [
      { q: "Sofrada neden kimse kimseyi duymuyor?", note: "Herkesin aynı anda konuştuğunu kendisi söylesin." },
      { q: "Sırayla konuşmak için ne yapabiliriz?", note: "Bulduğu fikri oyunda deneyin." },
    ],
    play: {
      title: "Konuşma Taşı", minutes: 10,
      steps: [
        "Seçtiğiniz taşı ortaya koyun. Kural tek: Taş kimdeyse o konuşur, diğerleri dinler.",
        "Taşı ilk siz alın ve “Bugün en çok neyi sevdim, biliyor musun?” diye anlatmaya başlayın.",
        "Bitirince taşı çocuğunuza verin. O konuşurken siz sözünü kesmeden dinleyin.",
        "Birkaç tur oynayın. Taşı beklerken susmanın zor olduğunu ama herkesin sırasının geldiğini konuşun.",
      ],
    },
    sign: { title: "Sıra Sende", text: "Akşam sofrasında konuşma taşını kullanın. Taş kimdeyse o konuşsun." },
  },
  {
    day: 12, week: 2, code: "D14.2.2",
    title: "Kendime İyi Bakarım",
    summary: "Fındık oyundan sonra çamurlu elleriyle kurabiye yemek istiyor.",
    observe: "Hatırlatma olmadan ellerini yıkadı ya da kendi bakımını üstlendi.",
    story: {
      a: { scene: "Ağaç evin mutfağı. Fındık ve Kestane çamurlu ellerle içeri giriyor. Ceviz Nine tezgâha sıcak kurabiyeler koyuyor.",
        vo: ["Anlatıcı", "Fındık ile Kestane bütün gün su birikintilerinde oynadı. Şimdi karınları çok aç!"] },
      b: { scene: "Fındık kurabiyeye uzanırken ellerindeki çamuru fark ediyor, ellerine bakıp kameraya dönüyor.",
        vo: ["Fındık", "Ellerim çamur içinde! Yemekten önce ne yapmalıyım? Bana evde göster!"] },
    },
    closing: { scene: "Fındık ve Kestane lavaboda köpüklü sabunla ellerini yıkıyor, sonra temiz elleriyle kurabiyelerini alıp afiyetle yiyor.",
      vo: ["Fındık", "Ellerimizi sabunla yıkadık, yirmiye kadar saydık. Kendime iyi bakmak da bir saygı!"] },
    prep: {
      goal: "Çocuğunuz kendi bedenine iyi bakmanın, kendine saygı göstermek olduğunu fark eder.",
      needs: "Sabun ve havlu hazırlayın.",
      say: "“Kendine iyi bakmak için her gün neler yapıyorsun?”",
      avoid: "El yıkamayı onun yerine yapmak. Kirlendiği için onu azarlamak.",
    },
    questions: [
      { q: "Fındık kurabiyeyi almadan önce ne fark etti?", note: "Çamurlu ellerini kendisi söylesin." },
      { q: "Sen kendine iyi bakmak için neler yaparsın?", note: "Diş fırçalamak, uyumak, su içmek gibi örnekleri dinleyin." },
    ],
    play: {
      title: "Köpük Şarkısı", minutes: 10,
      steps: [
        "Lavaboya birlikte gidin. Ellerinizi ıslatıp bol köpük yapın.",
        "Avuç içini, parmak aralarını ve tırnak uçlarını ovarken birlikte yirmiye kadar sayın ya da kısa bir şarkı söyleyin.",
        "Durulayıp kuruladıktan sonra ellerinizi koklayın, temizliği birlikte kutlayın.",
        "Kendine iyi bakmak için yaptığı başka bir şeyi göstersin: diş fırçalamak, saçını taramak ya da su içmek.",
      ],
    },
    sign: { title: "Köpük Şarkısı", text: "Bugün her el yıkamada birlikte yirmiye kadar sayın ya da kısa bir şarkı söyleyin." },
  },
  {
    day: 13, week: 2, code: "D14.3.1",
    title: "Farklıyız, Birlikteyiz",
    summary: "Fındık ile Kestane kovalamaca oynuyor; Bilgi Dede de katılmak istiyor ama onlar kadar hızlı değil.",
    observe: "Kendisinden farklı biriyle oynadı ya da farklılıklara saygıyla yaklaştı.",
    story: {
      a: { scene: "Orman açıklığı. Fındık ile Kestane kovalamaca oynuyor, hızla koşuyorlar. Kaplumbağa Bilgi Dede yavaş adımlarla yanlarına geliyor ve oyuna katılmak istiyor.",
        vo: ["Anlatıcı", "Fındık ile Kestane çok hızlı koşuyor. Bilgi Dede de oynamak istiyor ama o çok yavaş yürüyor."] },
      b: { scene: "Fındık ve Kestane koşup uzaklaşıyor, Bilgi Dede arkada kalıp duruyor. Fındık durup geri bakıyor, sonra kameraya dönüyor.",
        vo: ["Fındık", "Bilgi Dede bize yetişemiyor. Ama onunla da oynamak istiyoruz! Herkesin oynayabileceği bir oyun var mı? Bana evde göster!"] },
    },
    closing: { scene: "Üçü heykel oyunu oynuyor: Fındık ve Kestane kıpırdayıp gülüyor, Bilgi Dede kıpırdamadan duruyor ve oyunu kazanıyor. Hep birlikte kahkahalarla gülüyorlar.",
      vo: ["Fındık", "Heykel oyununda en iyi Bilgi Dede durdu! O yavaş, biz hızlıyız. Farklıyız ama birlikte oynamak çok güzel!"] },
    prep: {
      goal: "Çocuğunuz herkesin farklı olabileceğini ve farklılıklara saygı duymanın birlikte olmayı kolaylaştırdığını fark eder.",
      needs: "Malzeme gerekmez. Hareket edebileceğiniz boş bir alan seçin.",
      say: "“Bilgi Dede hızlı koşamıyor. Onunla birlikte nasıl oynayabiliriz?”",
      avoid: "Farklılıkları gülünç bulmak. “O yapamaz.” gibi dışlayan sözler kullanmak.",
    },
    questions: [
      { q: "Bilgi Dede neden arkada kaldı?", note: "Herkesin hızının, boyunun, becerisinin farklı olabileceğini konuşun." },
      { q: "Herkesin birlikte oynayabileceği hangi oyunları biliyorsun?", note: "Önerdiği oyunu birlikte deneyin." },
    ],
    play: {
      title: "Benzerim, Farklıyım", minutes: 10,
      steps: [
        "Ellerinizi yan yana koyun. Birlikte bir benzerlik ve bir farklılık bulun: Parmak sayısı aynı, büyüklüğü farklı.",
        "Saç rengi, en sevdiği yemek ve en sevdiği renk için de aynısını yapın. Her farklılıkta “Ne güzel!” deyin.",
        "Herkesin oynayabileceği bir oyun oynayın: Müzik ya da şarkı durunca heykel gibi kıpırdamadan durun.",
        "Oyunun sonunda “Farklıyız ama birlikte oynayabiliriz.” diyerek birbirinize sarılın ya da çak yapın.",
      ],
    },
    sign: { title: "Benzerim, Farklıyım", text: "Bugün aile üyeleriniz arasında bir benzerlik ve bir farklılık bulup söyleyin." },
  },
  {
    day: 14, week: 2, code: "D2.1.2",
    title: "Kâşif Şenliği",
    summary: "Fındık ve arkadaşları büyük bir şenlik hazırlıyor. Şenliğe sürpriz bir konuk geliyor.",
    observe: "Sevdiklerine teşekkür etti ya da sevgisini sözle söyledi.",
    story: {
      a: { scene: "Süslenmiş orman açıklığı. Fındık ve Kestane bayrak asıyor; Ceviz Nine kurabiye tepsisi getiriyor, Bilgi Dede masayı hazırlıyor.",
        vo: ["Anlatıcı", "Ormanda şenlik var! Herkes hazırlık yapıyor. Ceviz Nine kurabiye bile pişirdi."] },
      b: { scene: "Fındık açıklığın ortasında durup herkese bakıyor, sonra kameraya dönüp elini kalbine koyuyor.",
        vo: ["Fındık", "Şenlikte herkese “Teşekkür ederim.” ve “Seni seviyorum.” demek istiyorum. Sen kime söylemek istersin? Bana evde göster!"] },
    },
    closing: { scene: "Ağaçların arasından elinde sevgi zinciriyle Lokum çıkıyor. Herkes sevinçle onu karşılıyor; Fındık önce soruyor, sonra Lokum'a sarılıyor.",
      vo: ["Fındık", "Lokum geri döndü! Sevgi zinciri de yanında. Hepimiz birlikteyiz. Sen de artık bir Değer Kâşifisin!"] },
    prep: {
      goal: "Çocuğunuz iki hafta boyunca öğrendiği sevgi ve saygı davranışlarını ailesiyle birlikte kutlar.",
      needs: "İsteğe bağlı olarak müzik, sevgi zinciri ve küçük bir ikram hazırlayın.",
      say: "“Bu şenlikte kime teşekkür etmek istersin?”",
      avoid: "Şenliği bir gösteriye çevirmek. Çocuğunuzdan kusursuz bir sunum beklemek.",
    },
    questions: [
      { q: "Fındık şenlikte ne yapmak istiyor?", note: "Teşekkür etmenin ve sevgiyi söylemenin önemini konuşun." },
      { q: "Sen kime teşekkür etmek istersin? Neden?", note: "Verdiği her cevabı değerli bulun." },
    ],
    play: {
      title: "Aile Şenliği", minutes: 15,
      steps: [
        "Evde küçük bir şenlik köşesi hazırlayın. Sevgi zincirinizi asın, isterseniz müzik açın.",
        "Çocuğunuz iki haftada öğrendiği kâşif işaretlerinden sevdiklerini size göstersin: üç kez el sıkmak, barış parmakları, önce selam.",
        "Her aile üyesi sırayla bir başkasına “Teşekkür ederim, çünkü …” ve “Seni seviyorum.” desin.",
        "Şenliği birlikte bir dans ya da sarılmayla bitirin. Sarılmadan önce sormayı unutmayın.",
      ],
    },
    sign: { title: "Kâşif Selamı", text: "Elinizi kalbinize koyup “Sevgiyle, saygıyla!” deyin. Bu, ailenizin kâşif selamı olsun." },
  },

  /* ================= 3. HAFTA · SORUMLULUK ================= */
  {
    day: 15, week: 3,
    title: "Olanı Görme Dürbünü",
    summary: "Fındık ile Kuş bloklardan bir yol yapıyor. Fındık'ın ayağı yola değiyor ve bloklar dağılıyor. Fındık şimdi ne yapmalı?",
    observe: "Yaptığı bir değişikliği fark edip söyledi.",
    story: { a: { scene: "Fındık ile Kuş salonda yumuşak bloklarla küçük bir yol yapıyordu. Kuş pencerenin yanına bakmak için biraz uzaklaştı. Fındık dönerken ayağıyla yolun bir kısmına dokundu. Bloklar yana kaydı. Fındık bir an durdu. Sonra elleriyle dürbün yaptı, yere baktı ve “Buraya ben değdim” dedi. Kuş yanına geldi. İkisi birlikte yere baktı. Fındık kayan parçaları gösterdi. Sonra yolu birlikte yeniden dizdiler." } },
    prep: {
      goal: "Çocuğunuz yaptığı bir şeyi fark edip saklamadan söylemeyi dener.",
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
        "İki tuvalet kâğıdı rulosunu ya da iki kısa kartonu yan yana tutup küçük bir dürbün yapın.",
        "Yere 5-6 nesne koyun. Örneğin bir kitap, bir oyuncak, bir çorap, bir kaşık ve bir yastık.",
        "Bu nesnelerden birinde küçük bir değişiklik yapın. Birini yana kaydırın, birini ters çevirin ya da yerini değiştirin.",
        "Çocuğa dürbünü verin ve “Bak bakalım burada ne değişmiş?” deyin.",
        "Çocuk bulunca “Ne oldu?” diye sorun. Kısa ve sade bir cümle kurmasına alan açın.",
        "Sonra bir tur daha oynayın. Bu kez küçük değişikliği çocuk yapsın, siz dürbünle bakın.",
        "Değişiklik bulununca nesneyi eski yerine birlikte koyun.",
        "Günün sonunda “Bir şey değişince bakıp fark edebilirim” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Ben Yaptım Cümlesi", text: "Gün içinde biri bir şeyi devirir ya da dağıtırsa “Bunu ben yaptım, şimdi düzeltiyorum.” desin." },
  },
  {
    day: 16, week: 3,
    title: "Yarım Kalanı Bitirme Masası",
    summary: "Fındık masaya peçeteleri koyarken dışarıdan bir ses duyuyor ve işini yarım bırakıyor. Masa böyle mi kalacak?",
    observe: "Yarım kalan bir işi tamamladı.",
    story: { a: { scene: "Fındık sabah Kuş ile küçük bir hazırlık yapıyordu. Masaya peçete koymuş, kaşıkları taşımıştı. Sonra dışarıdan bir ses duydu ve pencereye koştu. Bir süre sonra geri geldi. Masaya baktı ve bir peçetenin eksik olduğunu gördü. “Ben bunu bitirmemişim” dedi. Sonra eksik peçeteyi de koydu. Masa tamamlanınca Kuş kanatlarını hafifçe çırptı. Fındık da bitmiş haline bakıp gülümsedi." } },
    prep: {
      goal: "Çocuğunuz başladığı bir işi sonuna kadar götürmeyi dener.",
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
        "Küçük bir hazırlık alanı kurun. Masaya 3 peçete, 3 kaşık ve 3 bardak koyacağınızı söyleyin.",
        "Malzemeleri çocuğun görebileceği bir yere birlikte dizin.",
        "İlk iki parçayı çocuk yerleştirsin. Son parçayı bilerek bekletin.",
        "Birlikte masaya bakın ve “Burada sence hazır olmayan bir şey var mı?” diye sorun.",
        "Çocuk fark ederse eksik parçayı kendisinin alıp koymasını bekleyin.",
        "Sonra ikinci tur yapın. Bu kez farklı bir hazırlık kurun. İki oyuncak yerine gidecek, biri dışarıda kalacak.",
        "Çocuk yarım kalan işi tamamladıktan sonra hazırlığın bitmiş haline birlikte bakın.",
        "Günün sonunda “Başladığım şeyi bitirebilirim” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Bitirdim Alkışı", text: "Bugün biri başladığı bir işi bitirdiğinde ona iki kez alkış tutun ve “Bitirdin!” deyin." },
  },
  {
    day: 17, week: 3,
    title: "Yerine Koyma Sepetleri",
    summary: "Oyun bitti ama oyuncaklar odanın her yerine dağılmış. Araba masanın altında, çorap minderde, kitap yerde. Fındık ne yapabilir?",
    observe: "Kullandığı eşyayı yerine koydu.",
    story: { a: { scene: "Fındık ile Kuş oyun oynadıktan sonra odada dolaşmaya başladı. Sarı araba masanın altındaydı. Mavi çorap minderin üstünde duruyordu. Kitap da oyuncak kutusunun yanına düşmüştü. Fındık eğildi, arabayı aldı ve araba kutusuna koydu. Sonra çorabı aldı, çorapların yanına bıraktı. En son kitabı götürüp kitap sepetine yerleştirdi. Kuş odaya baktı ve “Şimdi her şey yerine geldi” dedi. Fındık da derin bir nefes alıp gülümsedi." } },
    prep: {
      goal: "Çocuğunuz kullandığı eşyaları ait oldukları yere koymayı dener.",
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
        "Yere üç küçük alan hazırlayın. Örneğin bir sepet kitaplar için, bir kutu oyuncak arabalar için, bir minder çoraplar için olsun.",
        "Bu eşyalardan birkaç tanesini bilerek karışık şekilde odaya koyun.",
        "Çocuğa birlikte odanın ortasında yavaşça dönüp bakmayı önerin.",
        "Sonra “Hangisi nereye gitmek istiyor?” diyerek ilk eşyayı seçmesini isteyin.",
        "Çocuk her eşyayı alıp uygun yere taşısın. Her taşıma arasında odaya yeniden bakması için kısa bir durak verin.",
        "İş bitince bir tur daha yapın. Bu kez siz bir eşyayı yanlış yere koyun, çocuğun fark edip düzeltmesine alan açın.",
        "Toplama bitince odanın önceki ve sonraki haline birlikte bakın.",
        "Günün sonunda “Kullandığımı yerine koyabilirim” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Evine Dönüş", text: "Bugün kullandığınız her eşyayı bırakırken “Evine dönüyorsun!” deyip yerine koyun." },
  },
  {
    day: 18, week: 3,
    title: "Sıra Zili Oyunu",
    summary: "Fındık masayı hazırlarken bezi, bardağı ve peçeteyi aynı anda taşımak istiyor. Hepsi birden olur mu?",
    observe: "Bir işi sırasıyla yaptı.",
    story: { a: { scene: "Fındık ile Kuş mutfakta küçük bir iş yapacaktı. Önce bez masaya konacak, sonra bardak taşınacak, en son peçete yerleşecekti. Fındık hepsini aynı anda yapmak istedi. Elini uzattı, sonra durdu. Kuş küçük bir “çıt” sesi çıkardı. Fındık sesi duyunca ilk işi yaptı. Biraz bekledi. İkinci ses gelince ikinci işe geçti. Üçüncü seste son parçayı da yerine koydu. İş bitince Fındık, “Sırayla olunca daha kolay oldu” dedi." } },
    prep: {
      goal: "Çocuğunuz bir işi sırasıyla, adım adım yapmayı dener.",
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
        "Bugün için üç küçük görev seçin. Örneğin peçete koymak, kaşık taşımak, bardağı yerleştirmek.",
        "Bu üç görevi çocuğa sırayla gösterin ama hepsini aynı anda yaptırmayın.",
        "Bir alkış ya da küçük bir zil sesi belirleyin. Her seste yalnızca bir görev yapılacak.",
        "İlk sesi verin. Çocuk sadece ilk görevi yapsın.",
        "Sonra kısa bir bekleme anı verin. Birlikte derin nefes alın ya da ellerinizi dizlerinize koyun.",
        "İkinci sesi verin. Çocuk ikinci görevi yapsın.",
        "Bir kez daha bekleyin ve üçüncü sesi verin. Son görev de bitsin.",
        "İş tamamlanınca “Sıra gelince yapınca iş tamamlandı” deyin ve bitmiş düzeni birlikte inceleyin."
      ],
    },
    sign: { title: "Önce, Sonra", text: "Bugün bir işe başlarken “Önce şunu, sonra bunu yapacağım.” diye sırasını birlikte söyleyin." },
  },
  {
    day: 19, week: 3,
    title: "Ben Yaparım Yolu",
    summary: "Kitap köşesi hazırlanacak. Minder, kitap ve sepet yerine taşınmayı bekliyor. Bu küçük işleri kim üstlenecek?",
    observe: "Küçük bir görevi kendi başına üstlendi.",
    story: { a: { scene: "Fındık ile Kuş öğleden sonra küçük bir köşe hazırlıyordu. Minderler taşınacak, bir kitap yerine konacak, küçük sepet pencerenin yanına götürülecekti. Fındık bir süre baktı. Sonra “Bu küçük işleri ben yaparım” dedi. Önce minderi itti, sonra kitabı aldı, sonra sepeti iki eliyle taşıdı. Kuş yanında yürüdü ama hiçbir şeyi onun yerine yapmadı. Fındık işi bitirince hazırladığı köşeye oturdu ve etrafına baktı." } },
    prep: {
      goal: "Çocuğunuz küçük bir görevi kendi başına üstlenmeyi dener.",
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
        "Odanın içinde kısa bir görev yolu hazırlayın. Hafif bir minder, bir kitap ve küçük bir sepet seçin.",
        "Başta bütün yolu birlikte inceleyin. Hangi şey nereye gidecek tek tek gösterin.",
        "Sonra çocuğa “Bugün bu küçük işi sen üstleniyorsun” deyin.",
        "Çocuk önce minderi belirlenen yere götürsün.",
        "Ardından kitabı alıp yerine koysun.",
        "Sonra sepeti iki eliyle taşıyıp hedef yere bıraksın.",
        "İşler bitince hazırlanan köşeye birlikte oturun ve sonucu izleyin.",
        "Günün sonunda “Küçük bir işi ben üstlenebilirim” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Benim Görevim", text: "Bugün çocuğunuza küçük bir ev görevi verin. Görev bitince “Bunu sen üstlendin.” deyin." },
  },
  {
    day: 20, week: 3,
    title: "Düzeltme Bezi",
    summary: "Fındık boyama yaparken su kabını hızlı koyuyor ve su masaya yayılıyor. Şimdi ne yapmalı?",
    observe: "Bir aksilik olduğunda düzeltmeye başladı.",
    story: { a: { scene: "Fındık ile Kuş masada boyama yapıyordu. Fındık su kabını biraz hızlı koyunca suyun bir kısmı masaya yayıldı. Fındık önce suya baktı. Sonra ellerini geriye çekmedi. “Burayı kurulamamız lazım” dedi. Kuş raftan küçük bezi getirdi ama suyu silmedi. Fındık bezi aldı, masayı yavaşça kuruladı, bardağı daha sağlam bir yere koydu. Masa kuruyunca tekrar oturdu. Sonra bir kez daha etrafına baktı." } },
    prep: {
      goal: "Çocuğunuz küçük bir aksilikte kaçmadan düzeltmeye başlamayı dener.",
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
        "Masa üzerinde kolay silinebilir bir alan hazırlayın ve yanınıza küçük bir bez alın.",
        "Bir çay kaşığı kadar suyu güvenli şekilde küçük bir tabağa ya da masanın bir köşesine damlatın.",
        "Çocuğa önce sadece bakması için zaman verin. “Burada şimdi ne oldu?” diye sorun.",
        "Sonra bezi gösterin ama hemen siz almayın.",
        "Çocuk bezi alıp suyu yavaşça kurulasın.",
        "Ardından bezi katlayıp yerine bırakmasını isteyin.",
        "İkinci küçük turda bu kez 2-3 kağıdı biraz dağıtın. Çocuk onları da yeniden toplasın.",
        "Günün sonunda “Bir şey olunca düzeltebilirim” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Düzeltirim", text: "Bugün küçük bir aksilik olursa telaşlanmadan birlikte “Düzeltirim!” deyin ve düzeltin." },
  },
  {
    day: 21, week: 3,
    title: "Benim Payım Masası",
    summary: "Akşam oturma odası birlikte hazırlanacak. Minderler, kitap ve su şişesi bekliyor. Fındık'ın payına ne düşüyor?",
    observe: "Ortak bir işte kendi payını yaptı.",
    story: { a: { scene: "Akşam olunca Fındık ile Kuş oturma odasında küçük bir hazırlık yapacaktı. Minderler yan yana gelecekti, kitap ortaya konacaktı, su şişesi de yakına bırakılacaktı. Fındık her şeye birden koşmadı. Önce etrafa baktı. Sonra “Ben kendi payımı yapayım” dedi. Bir minderi taşıdı, kitabı yerine koydu, küçük peçeteyi de getirdi. Kuş da başka bir parçayı hazırladı. Az sonra oda birlikte oturulacak gibi hazır oldu. Fındık hazırlanan yere bakıp sessizce gülümsedi." } },
    prep: {
      goal: "Çocuğunuz ortak bir işte kendi payına düşeni yapmayı dener.",
      needs: "Minder, peçete, kitap ve akşam için seçeceğiniz küçük bir köşe.",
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
        "Akşam için küçük bir ortak alan hazırlamaya karar verin. Örneğin birlikte kitap bakılacak ya da meyve yenilecek bir köşe olsun.",
        "Bu hazırlık için 3 küçük görev seçin. Örneğin minderi getirmek, peçeteyi koymak, kitabı taşımak.",
        "Çocuğa bu görevlerden hangilerini yapacağını söyleyin ya da iki seçenek arasından seçmesini sağlayın.",
        "İlk görevi yaptıktan sonra hazırlanan alana birlikte bakın.",
        "Sonra ikinci görevi tamamlasın.",
        "Son görev de bitince herkes bir adım geri çekilip ortaya çıkan hazırlığı izlesin.",
        "Çocuğa “Burada senin yaptığın şeyler neler?” diye sorun ve göstermesine alan açın.",
        "Günün sonunda “Birlikte yaşarken benim de bir payım var” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Benim Payım", text: "Akşam sofrası hazırlanırken çocuğunuz kendi payına düşen bir işi seçip yapsın." },
  },

  /* ================= 4. HAFTA · YARDIMSEVERLIK ================= */
  {
    day: 22, week: 4,
    title: "Kime Yardım Gerek?",
    summary: "Karınca tohumlarını taşıyor ama bazıları yere dökülmüş. Fındık ona nasıl yardım edebilir?",
    observe: "Yardım etmeden önce durup neye ihtiyaç olduğuna baktı.",
    story: { a: { scene: "Fındık sabah yerde minik tohumlar taşıyan Karınca'yı gördü. Karınca biraz yürüyor, sonra geri dönüp etrafa bakıyordu. Fındık hemen koşmadı. Önce sessizce durdu. Karınca'nın bazı tohumları kabın içindeydi, bazıları da yerde kalmıştı. Fındık dizlerinin üstüne çöktü, etrafa baktı ve “Galiba bazı şeylerin bir araya gelmeye ihtiyacı var” dedi. Karınca başını salladı. Fındık önce yerde kalan parçaları buldu. Sonra onları küçük küçük bir araya toplamaya başladı." } },
    prep: {
      goal: "Çocuğunuz yardım etmeden önce durup neye ihtiyaç olduğuna bakmayı dener.",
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
        "Bir tepsiye ya da masaya birkaç küçük nesne koyun. Örneğin makarna, düğme, kapak ve kağıt parçası gibi şeyler kullanın.",
        "Bazılarını küçük kapların içine koyun, bazılarını dışarıda bırakın. Düzen biraz karışık ama güvenli olsun.",
        "Çocuğunuza “Bugün yardım gözlerimizle bakacağız” deyin ve birlikte masanın başına oturun.",
        "Çocuğunuzdan önce sadece bakmasını isteyin. Hemen toplamasın. “Sence burada neyin yardıma ihtiyacı var?” diye sorun.",
        "Çocuk yerde ya da dağınık kalan şeyleri gösterdikçe onları isimlendirin. “Bunlar ayrı kalmış”, “Bunlar kabına gitmemiş” gibi sade cümleler kurun.",
        "Sonra çocuğunuzdan uygun gördüğü şeyleri yavaş yavaş bir araya toplamasını isteyin. İster eliyle ister kaşıkla taşıyabilir.",
        "Toplama bitince birlikte tekrar bakın. “Başta nasıldı, şimdi nasıl oldu?” diye sorun ve farkı görmesini bekleyin.",
        "En sonunda “Yardım bazen önce dikkatle bakmaktır” deyin ve çocuğun bulduğu yardım yerlerini tek tek hatırlayın."
      ],
    },
    sign: { title: "Gözlerim Açık", text: "Bugün evde yardıma ihtiyacı olan birini fark ettiğinizde birbirinize göz kırpın ve birlikte yardım edin." },
  },
  {
    day: 23, week: 4,
    title: "Hangisi Daha İşe Yarar?",
    summary: "Karınca yuvasının önünü temizlemek istiyor. Fındık önce büyük bir dal deniyor ama dal işe yaramıyor. Hangisi işe yarar?",
    observe: "Uygun aracı seçerek yardım etti.",
    story: { a: { scene: "Karınca bugün küçük yuvasının önünü düzenliyordu. Bir yaprağı çekiyor, bir tohumu itiyor, sonra dönüp yeniden bakıyordu. Fındık hemen elini uzatmadı. Önce düşündü. Büyük dal parçası işe yaramadı. Geniş yaprak da kaydı. Sonra Fındık küçük bir kap getirdi. Karınca tohumları o kaba koyunca iş kolaylaştı. Karınca gülümsedi ve “Bu oldu” dedi. Fındık da “Demek yardım, uygun şeyi bulunca daha iyi oluyormuş” diye düşündü." } },
    prep: {
      goal: "Çocuğunuz yardım ederken işe yarayacak aracı seçmeyi dener.",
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
        "Masanın üzerine birkaç küçük nesne koyun. Yanına da farklı yardımcı araçlar yerleştirin. Örneğin kaşık, küçük kap, mandal, kağıt parçası ve bez gibi.",
        "Çocuğunuza küçük nesneleri bir yerden başka bir yere götürme görevi verin. Ama önce hangi aracın daha işe yarayacağını birlikte düşünün.",
        "İlk olarak bir araç seçmesini isteyin. Seçtiği araçla birkaç nesneyi taşımayı denesin.",
        "Sonra durup “Bu kolay mı oldu, zor mu oldu?” diye sorun. Cevabı hemen siz vermeyin.",
        "Şimdi başka bir araç denemesini isteyin. Her denemede sadece birkaç parça taşısın ki farkı hissedebilsin.",
        "İki ya da üç denemeden sonra en işe yarayan aracı seçmesini isteyin.",
        "Seçtiği araçla kalan nesneleri taşımaya devam etsin. İşin sonunda “Bu araç neden daha iyi geldi?” diye kısa bir konuşma açın.",
        "Bitirişte “Yardım bazen doğru şeyi seçmektir” deyin. Çocuğun denediği yolları övmeden, fark ettiği şeyi görünür kılın."
      ],
    },
    sign: { title: "Doğru Alet", text: "Bugün bir işe yardım ederken önce “Bunun için neye ihtiyacımız var?” diye birlikte sorun." },
  },
  {
    day: 24, week: 4,
    title: "Şimdi Mi, Sonra Mı?",
    summary: "Karınca tohumları dikkatle sıraya diziyor. Fındık hemen yardım etmek istiyor. Şimdi mi yardım etmeli, sonra mı?",
    observe: "Doğru zamanı bekleyerek yardım etti.",
    story: { a: { scene: "Karınca ince ince dizdiği tohumları sıraya koyuyordu. Fındık yardım etmek istedi ve elini uzatacak gibi oldu. Sonra durdu. Karınca tam bir sıra yapıyordu. Fındık biraz bekledi. Karınca dizmeyi bitirince ona baktı. Fındık da “Şimdi taşıyayım mı?” diye sordu. Karınca “Evet, şimdi olur” dedi. Fındık birkaç tohumu dikkatle aldı. O gün Fındık, yardım etmenin bazen doğru zamanı beklemek olduğunu öğrendi." } },
    prep: {
      goal: "Çocuğunuz yardım etmek için doğru zamanı beklemeyi dener.",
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
        "Bir masaya renkli kapaklar, bloklar ya da kartlar koyun. Bunlarla kısa bir sıra kurma oyunu hazırlayın.",
        "Önce siz üç-dört parçalık bir sıra yapın. Çocuk sadece izlesin. Ona “Şimdi sadece bakma sırası” deyin.",
        "Sıra bitince çocuğa “Şimdi sen bir parça ekleyebilirsin” deyin. Böylece izleme ve katılma zamanı ayrı ayrı yaşansın.",
        "Sonra rolleri değiştirin. Bu kez çocuk bir sıra kursun, siz de hemen karışmadan bekleyin.",
        "Çocuk dizmeyi bitirince “Şimdi yardım ister misin?” diye sorun. İsterse bir parça siz ekleyin, istemezse bekleyin.",
        "Daha sonra küçük bir alkış ritmi kurun. Bir alkış bekle, bir alkış ekle. Bekleme ve başlama zamanını bedeniyle hissetsin.",
        "Bir tur daha oynayın. Bu turda çocuk yardımın hangi anda uygun olacağına kendisi karar versin ve söylesin.",
        "En sonunda “Yardım bazen hemen yapmak değil, doğru zamanı beklemektir” diyerek günü kapatın."
      ],
    },
    sign: { title: "Şimdi Olur mu?", text: "Bugün birine yardım etmeden önce “Şimdi yardım edebilir miyim?” diye sorun." },
  },
  {
    day: 25, week: 4,
    title: "Birlikte Tamamlayalım",
    summary: "Karınca yaprak bir gölgelik kurmaya çalışıyor ama yapraklar hep kayıyor. Tek başına zor. Ne yapılabilir?",
    observe: "Bir işi birlikte tamamlamaya katıldı.",
    story: { a: { scene: "Karınca yuvasının yanına küçük bir gölgelik yapmaya çalışıyordu. Yaprakları bir yere koyuyor ama bazıları kayıyordu. Fındık yanına geldi ve bir süre izledi. Sonra bir yaprağı tutup bekledi. Karınca altına küçük dalları yerleştirdi. Fındık üstten tuttu, Karınca alttan düzeltti. İkisi birlikte çalışınca gölgelik bu kez durdu. Fındık gülümsedi. Karınca da “Tek başıma zor oluyordu, birlikte tamamladık” dedi." } },
    prep: {
      goal: "Çocuğunuz bir işi başkasıyla birlikte tamamlamayı dener.",
      needs: "Bardak, kutu, minder ya da bloklar.",
      say: "“Sence bu iş tek başına mı kolay, birlikte mi?”",
      avoid: "Görevleri tek başınıza bitirmek. Onun payını küçük görmek.",
    },
    questions: [
      { q: "Gölgelik neden durmuyor?" },
      { q: "Evde birlikte yaptığımız işler neler?" },
    ],
    play: {
      title: "Birlikte Tamamlayalım", minutes: 10,
      steps: [
        "Evde bardak, kutu, minder ya da bloklarla küçük bir yapı kurma alanı hazırlayın.",
        "Çocuğunuza bugün yapının tek kişinin değil, iki kişinin işi olduğunu söyleyin. Görevleri paylaşacağınızı belirtin.",
        "İlk turda siz bir parçayı tutun, çocuk başka bir parçayı yerleştirsin. Sonra tam tersini yapın.",
        "Yapı hemen bozulursa bunu sorun etmeyin. “Birlikte tekrar deneyelim” deyin ve yeniden kurun.",
        "Bir aşamada çocuğa “Ben burada ne yaparsam işin kolaylaşır?” diye sorun. O size görev versin.",
        "Sonraki aşamada siz çocuğunuza küçük ve net bir görev verin. Örneğin tutmak, getirmek, yerleştirmek ya da düzeltmek gibi.",
        "Yapı tamamlanınca hemen kaldırmayın. Bir süre karşısına geçip birlikte bakın. Hangi kısmı kimin yaptığına sakin sakin değinin.",
        "Günü “Yardım bazen bir işi birlikte bitirmektir” cümlesiyle kapatın. Ortak emeği görünür kılın."
      ],
    },
    sign: { title: "Birlikte Bitti", text: "Bugün birlikte bitirdiğiniz her işten sonra ellerinizi birbirine vurup “Birlikte bitti!” deyin." },
  },
  {
    day: 26, week: 4,
    title: "Yük Biraz Hafiflesin",
    summary: "Karınca yuvasına bir sürü parça taşıyor. Yol uzun, yük ağır. Fındık nasıl yardım edebilir?",
    observe: "Yükü paylaşarak katkı sağladı.",
    story: { a: { scene: "Karınca bugün yuvasına birçok küçük parça taşıyordu. Her seferinde biraz alıyor, sonra geri dönüyordu. Fındık onu izledi. Karınca durmadan çalışıyordu ama yol uzundu. Fındık bir sepet buldu. Sonra yolun ortasına kadar bazı parçaları taşımayı teklif etti. Karınca da kalan kısmı aldı. Böylece iş bir anda bitmedi ama yük biraz hafifledi. Fındık o gün yardım etmenin bazen yükü paylaşmak olduğunu anladı." } },
    prep: {
      goal: "Çocuğunuz bir yükü paylaşarak yardım etmeyi dener.",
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
        "Bir odanın bir köşesini başlangıç, başka bir köşesini varış noktası olarak belirleyin. Araya yastık ya da bantla küçük bir yol yapabilirsiniz.",
        "Taşınacak hafif nesneler seçin. Örneğin pamuk, küçük oyuncak, kağıt top ve kapak gibi.",
        "Çocuğunuza tüm yükü bir anda değil, küçük küçük taşıyacağınızı söyleyin. Görevin adı “yükü hafifletme yolu” olsun.",
        "İlk turda çocuk nesneleri başlangıçtan yolun ortasına kadar taşısın. Siz de oradan varış noktasına götürün.",
        "İkinci turda rolleri değiştirin. Bu kez siz ortaya kadar getirin, çocuk son kısmı tamamlasın.",
        "Sonra birlikte “Hangisi daha kolay geldi? Biraz paylaşınca nasıl oldu?” diye sorun.",
        "İsterseniz kısa bir mola verin ve sonra kalan nesneler için yeni bir tur başlatın. Böylece iş hemen bitmesin, süreç hissedilsin.",
        "Bitirişte “Yardım bazen yükün hepsini almak değil, birazını hafifletmektir” deyin."
      ],
    },
    sign: { title: "Yarısı Bende", text: "Bugün market poşeti ya da çamaşır gibi bir yükü taşırken çocuğunuz da hafif bir parçasını taşısın." },
  },
  {
    day: 27, week: 4,
    title: "Dağılınca Ne Yapılır?",
    summary: "Fındık'ın kuyruğu bir kaba çarpıyor ve yapraklar, tohumlar, taşlar birbirine karışıyor. Şimdi ne yapmalı?",
    observe: "Dağılan bir durumu toparlamaya katıldı.",
    story: { a: { scene: "Fındık ile Karınca küçük bir hazırlık yapıyordu. Yapraklar, tohumlar ve minik taşlar yan yana duruyordu. Tam o sırada Fındık'ın kuyruğu hafifçe bir kaba değdi. Bazı şeyler karıştı, bazıları yere yayıldı. Fındık bir an durdu. Sonra etrafa baktı ve “Şimdi toparlama zamanı” dedi. Karınca da yanına geldi. İkisi birlikte neyin nereye ait olduğunu buldu ve yavaş yavaş yeniden düzenledi. O gün yardım, suçlu aramadan toparlamaya katılmak oldu." } },
    prep: {
      goal: "Çocuğunuz suçlu aramadan dağılan bir şeyi toparlamaya katılmayı dener.",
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
        "Farklı türde birkaç nesneyi bir araya koyun. Örneğin legolar, kapaklar, kalemler ve küçük kağıtlar gibi.",
        "Sonra bunları kontrollü şekilde hafifçe karıştırın ya da dağınık hale getirin. Ortam güvenli ve sakin olsun.",
        "Çocuğunuza “Bugün toparlama yardımı yapacağız” deyin ve önce sadece bakmasını isteyin.",
        "Birlikte hangi nesnenin hangi kaba ya da hangi alana ait olduğuna karar verin.",
        "Çocuk toparlamaya başlarken her şeyi hızlı hızlı değil, grup grup ayırsın. İster renge, ister türe, ister boyuta göre düzenleyebilir.",
        "Bir süre sonra durup yeniden bakın. “Hâlâ yardıma ihtiyacı olan bir yer var mı?” diye sorun.",
        "Toparlama bittikten sonra alanı birlikte inceleyin. Başlangıç ve son hal arasındaki farkı görünür hale getirin.",
        "Günü “Yardım bazen dağılanı yeniden düzene sokmaktır” diyerek tamamlayın."
      ],
    },
    sign: { title: "Toparlama Zamanı", text: "Bugün bir şey dağıldığında birlikte “Toparlama zamanı!” deyin ve birlikte toplayın." },
  },
  {
    day: 28, week: 4,
    title: "Önce Sor, Sonra Yardım Et",
    summary: "Karınca taşlarını kendi istediği gibi diziyor. Fındık yardım etmek istiyor. Ama Karınca yardım istiyor mu?",
    observe: "Yardım etmeden önce sordu.",
    story: { a: { scene: "Karınca küçük taşları kendi istediği sırayla diziyordu. Fındık ona yardım etmek istedi ve taşlara uzanacak gibi oldu. Sonra durdu. Karınca dikkatle çalışıyordu. Fındık yumuşak bir sesle “Yardım ister misin?” diye sordu. Karınca biraz düşündü. “Evet, şu küçük taşları bana uzatabilirsin” dedi. Fındık da sadece istenen şeyi yaptı. O gün ikisi de yardım ederken sormanın iyi hissettirdiğini fark etti." } },
    prep: {
      goal: "Çocuğunuz yardım etmeden önce sormayı dener.",
      needs: "İki küçük sepet ya da kutu ve içine konacak küçük nesneler.",
      say: "“Sence Fındık yardım etmeden önce ne yapmalı?”",
      avoid: "İzinsiz yardımı övmek. “Hayır” cevabını kabul etmemek.",
    },
    questions: [
      { q: "Karınca'nın taşlarına sormadan dokunulursa ne olur?" },
      { q: "Yardım teklif ederken ne deriz?" },
    ],
    play: {
      title: "Önce Sor, Sonra Yardım Et", minutes: 10,
      steps: [
        "İki küçük sepet ya da kutu hazırlayın. İçlerine farklı küçük nesneler koyun.",
        "Bir kukla, oyuncak ya da sizlerden biri “iş yapan kişi” olsun. Diğeri yardım etmek isteyen kişi olsun.",
        "İş yapan kişi küçük bir düzen kursun. Dizmek, ayırmak ya da taşımak gibi basit bir şey yapabilir.",
        "Yardım etmek isteyen kişi hemen dokunmasın. Önce “Yardım ister misin?” cümlesini söylesin.",
        "Karşı taraf bazen “Evet, şunu yapabilirsin” desin, bazen de “Ben bunu kendim yapmak istiyorum” desin. İki durumu da oynayın.",
        "Çocuk her iki durumda da nasıl davranacağını denesin. Yardım istenirse katkı sunsun, istenmezse beklesin.",
        "Sonra rolleri değiştirin. Bu kez çocuk işi yapan kişi olsun ve hangi yardımı isteyip istemediğini kendisi söylesin.",
        "Bitirişte “Yardım etmek güzel, önce sormak da önemlidir” deyin ve günün küçük canlandırmasını birlikte hatırlayın."
      ],
    },
    sign: { title: "Yardım İster misin?", text: "Bugün birine yardım etmeden önce “Yardım ister misin?” diye sorun ve cevabını bekleyin." },
  },

  /* ================= 5. HAFTA · DÜRÜSTLÜK ================= */
  {
    day: 29, week: 5,
    title: "Olan Biten Dürbünü",
    summary: "Fındık'ın dirseği kutulardan yapılan yola değiyor ve yolun bir bölümü dağılıyor. Tilki bunu görmedi. Fındık ne yapmalı?",
    observe: "Olan bir durumu olduğu gibi söyledi.",
    story: { a: { scene: "Fındık ve Tilki yerde kutularla küçük bir yol yapıyordu. Tilki bir kutu getiriyordu. Fındık da yolu düzeltmeye çalışıyordu. O sırada dirseği bir parçaya değdi ve yolun bir bölümü dağıldı. Fındık önce dağılan yere baktı. Sonra Tilki'ye dönüp “Tilki, buraya ben dokundum. O yüzden dağıldı” dedi. Tilki yere çömeldi, yola baktı ve başını salladı. Sonra ikisi kutuları yeniden yan yana koydu." } },
    prep: {
      goal: "Çocuğunuz olan bir şeyi olduğu gibi söylemeyi dener.",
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
        "Yere 6-8 tane bardak, kutu ya da blok koyarak kısa bir yol hazırlayın.",
        "Çocuğunuzla birlikte bu yolu bir süre düzeltin, yan yana dizin ve bakın.",
        "Sonra oyunun içinde küçük bir değişiklik yapın. Bir parçayı hafifçe kaydırın ya da yolun bir bölümünü bozun.",
        "Çocuğunuza “Burada ne oldu, dürbün gibi bakıp söyleyelim mi?” deyin.",
        "Çocuğunuzdan sadece gördüğünü söylemesini isteyin. “Bu düştü”, “Bu kaydı”, “Ben dokundum” gibi kısa cümleler yeterlidir.",
        "Eğer çocuk anlatımı uzatır ya da değiştirirse “Bir cümlede ne oldu?” diye sorup yeniden sadeleştirin.",
        "Sonra birlikte yolu yeniden kurun ve her düzeltmeden önce bir kez daha “Şimdi ne oldu?” diye sorun.",
        "Günün sonunda çocuğunuzla oyuna bakıp “Bugün olanı olduğu gibi söyledik” cümlesini birlikte tekrar edin."
      ],
    },
    sign: { title: "Olanı Söylerim", text: "Bugün bir şey olduğunda “Ne oldu?” diye sakince sorun ve olanı anlatmasına fırsat verin." },
  },
  {
    day: 30, week: 5,
    title: "Benim İz İşaretim",
    summary: "Masada üst üste yapışmış iki çıkartma var. Tilki “Bunu kim yapmış?” diye soruyor. Fındık biliyor. Ne diyecek?",
    observe: "Yaptığı bir şeyi sahiplendi.",
    story: { a: { scene: "Fındık ve Tilki masanın üstünde küçük yuvarlak çıkartmalarla bir resim alanı hazırlıyordu. Masada sarı, yeşil ve mavi çıkartmalar vardı. Bir süre sonra masanın bir köşesinde üst üste duran iki çıkartma gördüler. Tilki, “Bunu kim yapmış olabilir?” diye sordu. Fındık biraz baktı. Sonra eliyle o köşeyi gösterdi ve “Bunu ben yapıştırdım. Birini de yamuk koydum” dedi. Tilki gülümsedi. Sonra ikisi, hangilerini Fındık'ın yapıştırdığını tek tek işaretledi." } },
    prep: {
      goal: "Çocuğunuz yaptığı bir şeyi sahiplenmeyi dener.",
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
        "Bir kağıt, birkaç çıkartma ya da küçük kağıt parçaları hazırlayın.",
        "Kağıdın üzerine birlikte küçük bir alan oluşturun. Çocuğunuz bazı parçaları yapıştırsın, siz de bazı parçaları yapıştırın.",
        "Bir süre sonra kağıda birlikte bakın ve “Hangilerini sen yaptın, hangilerini ben yaptım?” diye sorun.",
        "Çocuğunuz kendi yaptıklarını parmağıyla, bir kalemle ya da küçük bir işaretle göstersin.",
        "Eğer bir parça yamuksa ya da iki parça üst üste geldiyse bunu düzeltmeden önce “Bunu kim yaptı?” diye sorun.",
        "Çocuğunuz “Ben yaptım” dediğinde konuyu büyütmeden sadece görünür hale getirin. İsterse düzeltsin, isterse öyle bıraksın.",
        "Sonra ikinci tur yapın. Bu kez çocuğunuz yaptığı her parçadan sonra küçük bir işaret koysun.",
        "Günün sonunda kağıda birlikte bakıp “Benim yaptığım şeyleri gösterebilirim” cümlesini söyleyin."
      ],
    },
    sign: { title: "Bu Benim İzim", text: "Bugün çocuğunuz yaptığı bir şeyi göstererek “Bunu ben yaptım.” desin; siz de dikkatle bakın." },
  },
  {
    day: 31, week: 5,
    title: "Gördüm Görmedim Sepeti",
    summary: "Tilki bir kesenin içine bir şey koyuyor ve Fındık'a soruyor: “İçinde ne var?” Fındık içini görmedi. Ne diyecek?",
    observe: "Bilmediği yerde “bilmiyorum” dedi.",
    story: { a: { scene: "Tilki küçük bir kesenin içine birkaç nesne koydu. Fındık kesenin dışından baktı ama içini görmedi. Tilki, “Sence içinde zil mi var, taş mı var?” diye sordu. Fındık bir süre düşündü. Sonra omuzlarını kaldırıp “Ben bakmadım. O yüzden bilmiyorum” dedi. Tilki keseyi açtı. İçinden küçük bir tahta parçası çıktı. Fındık gülüp “Demek bunu görmemişim” dedi." } },
    prep: {
      goal: "Çocuğunuz bilmediği bir şey için “Bilmiyorum.” demeyi dener.",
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
        "Küçük bir kese, kutu ya da içi görünmeyen bir çorap bulun. İçine 3-4 küçük nesne koyun.",
        "Çocuğunuza kutuyu açmadan gösterin, sallayın, eline verin ve sesini dinletin.",
        "“İçinde ne var?” diye sormadan önce “Bakmadan biliyor muyuz, yoksa tahmin mi ediyoruz?” diye sorun.",
        "Çocuğunuz bir şey söylerse bunu ayırın. “Bunu gördün mü, yoksa tahmin mi ettin?” diye sorun.",
        "Bir kart ya da iki alan oluşturun: “Gördüm” ve “Görmedim.” Çocuk söylediği şeyi uygun alana koysun.",
        "Sonra kutuyu açın ve gerçekten içinde olan nesneyi birlikte inceleyin.",
        "Bu oyunu birkaç tur tekrarlayın. Bazen çocuk doğru tahmin etse bile “Doğru bildin ama önce görmemiştik” ayrımını koruyun.",
        "Günün sonunda “Her şeyi biliyor gibi konuşmak zorunda değilim. Görmediysem bilmiyorum diyebilirim” cümlesini sade biçimde tekrar edin."
      ],
    },
    sign: { title: "Bilmiyorum Demek", text: "Bugün bilmediğiniz bir soru gelirse siz de “Bilmiyorum, birlikte öğrenelim.” deyin." },
  },
  {
    day: 32, week: 5,
    title: "Benim Seçim Yolum",
    summary: "Tilki yaprak yolundan gitmek istiyor. Fındık ise taşların yanındaki yolu seçmek istiyor. Fındık bunu söyleyebilecek mi?",
    observe: "Kendi seçimini açıkça ifade etti.",
    story: { a: { scene: "Fındık ile Tilki bahçede iki küçük yolun yanında duruyordu. Bir yol yaprakların yanından gidiyordu. Öteki yol taşların yanından gidiyordu. Tilki, “İstersen yaprak yolundan gidelim” dedi. Fındık biraz baktı. Sonra taşları gösterip “Ben bugün taşların yanından gitmek istiyorum” dedi. Tilki de “Tamam, sen bunu seçtin” dedi. Sonra birlikte o yoldan yürüdüler." } },
    prep: {
      goal: "Çocuğunuz kendi seçimini açıkça söylemeyi dener.",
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
        "Evde iki küçük seçenek hazırlayın. Örneğin iki oyuncak, iki renk kağıt, iki oturma yeri ya da iki kısa oyun yolu.",
        "Bu iki seçeneği yan yana koyun ve çocuğunuza hemen seçtirmeden önce biraz bakma zamanı verin.",
        "Sonra “Hangisini istiyorsun?” diye sorun. Çocuğunuzun parmağıyla göstermesine ya da sözle söylemesine izin verin.",
        "Seçim yaptıktan sonra “Bunu sen seçtin” diyerek seçimini görünür hale getirin.",
        "İkinci turda seçenekleri değiştirin. Bu kez küçük bir kararsızlık olursa hemen yönlendirmeyin, biraz bekleyin.",
        "Çocuğunuz başka birinin istediğini söylemeye çalışırsa “Senin içinden hangisi geliyor?” diye yumuşakça sorun.",
        "Seçilen şeyle birkaç dakika gerçekten oynayın ya da orada vakit geçirin. Seçim sonuç yaşasın.",
        "Günün sonunda “Kendi seçtiğimi açıkça söyleyebilirim” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Benim Seçimim", text: "Bugün iki seçenek sunduğunuz her an çocuğunuz “Ben … seçiyorum.” diye seçimini söylesin." },
  },
  {
    day: 33, week: 5,
    title: "Küçük Hata Tamir Masası",
    summary: "Fındık resim yaparken fırçası taşıyor ve kâğıdın kenarında bir leke oluyor. Fındık elini lekenin üstüne koyuyor. Ne yapmalı?",
    observe: "Küçük bir hatayı saklamadan gösterdi.",
    story: { a: { scene: "Fındık masada resim yapıyordu. Sarı boyayı alırken fırçası kağıdın kenarına taşınca küçük bir iz oluştu. Fındık önce elini o köşenin üstüne koydu. Sonra elini çekip Tilki'ye baktı ve “Burada küçük bir taşma oldu” dedi. Tilki kağıda baktı. Sonra ikisi bir bez, bir peçete ve yeni bir kağıt parçası alıp ne yapabileceklerine birlikte baktılar." } },
    prep: {
      goal: "Çocuğunuz küçük bir hatayı saklamadan göstermeyi dener.",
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
        "Masaya bir kağıt, boya kalemi ya da kuru boya, bir peçete ve küçük bir bant koyun.",
        "Çocuğunuzla birlikte kısa bir çizim yapın. Çizerken acele etmeden bir süre resimde kalın.",
        "Sonra oyunun doğal akışında küçük bir kayma, taşma ya da çizgi dışına çıkma olduğunda hemen düzeltmeyin.",
        "Önce resme birlikte bakın ve “Burada küçük bir şey oldu mu?” diye sorun.",
        "Çocuğunuz fark ederse bunu parmağıyla göstersin ve kısa bir cümle kursun. “Burada taştı” ya da “Burayı ben yamuk yaptım” gibi.",
        "Ardından üç küçük tamir seçeneği sunun: silmek, üstüne yeni bir parça eklemek ya da olduğu gibi bırakmak.",
        "Çocuğunuz bir tamir yolu seçsin ve yavaşça uygulasın. Son haline yeniden bakın.",
        "Günün sonunda “Küçük bir hatayı göstermek, düzeltmeye yardım eder” cümlesini sade biçimde söyleyin."
      ],
    },
    sign: { title: "Oldu ve Düzeltiriz", text: "Bugün küçük bir hata gösterildiğinde “Teşekkürler, birlikte düzeltiriz.” deyin." },
  },
  {
    day: 34, week: 5,
    title: "Eksik Parça Masası",
    summary: "Tilki kapakları renklere göre diziyor ama sırada bir şey karışmış. Fındık fark edecek mi?",
    observe: "Eksik ya da karışan bir durumu fark edip söyledi.",
    story: { a: { scene: "Tilki küçük kapakları renklere göre dizerken Fındık da ona yardım ediyordu. Bir süre sonra mavi kapakların sırasında bir boşluk gördüler. Başka bir yerde ise iki kırmızı kapak yan yana duruyordu. Fındık eğildi, sıralara dikkatlice baktı ve “Burada bir mavi eksik. Burada da bir tane fazla kırmızı var” dedi. Sonra ikisi kapakların yerini değiştirip sırayı yeniden düzenledi." } },
    prep: {
      goal: "Çocuğunuz eksik ya da karışan bir durumu fark edip söylemeyi dener.",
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
        "Renkli kapaklar, çorap çiftleri, kaşıklar ya da benzer eşyalardan küçük bir düzen hazırlayın.",
        "Önce çocuğunuzla birlikte eşyaları bir kurala göre dizin. Örneğin renk sırası, çiftler ya da küçükten büyüğe.",
        "Bu düzeni birkaç dakika birlikte inceleyin ve nasıl durduğuna bakın.",
        "Sonra siz fark ettirmeden bir eşyayı yer değiştirin ya da bir parçayı eksiltin.",
        "Çocuğunuza “Bir daha bakalım, burada aynı duran ve değişen yerler var mı?” diye sorun.",
        "Çocuk eksik ya da karışık yeri bulunca bunu parmağıyla göstersin ve kısa şekilde söylesin.",
        "Ardından eşyaları yeniden doğru yere yerleştirsin. İsterseniz ikinci turda değişikliği bu kez çocuk yapsın, siz bulun.",
        "Günün sonunda “Dikkatle bakınca eksik ve karışan şeyi fark edebilirim” cümlesini tekrar edin."
      ],
    },
    sign: { title: "Gördüğümü Söylerim", text: "Bugün evde eksik ya da yanlış yerde duran bir şey görürseniz birbirinize söyleyin." },
  },
  {
    day: 35, week: 5,
    title: "Aslında Ben Kartları",
    summary: "Tilki oyuna devam etmek istiyor. Fındık ise biraz dinlenmek istiyor ama “Ben de devam ederim.” demek üzere. Ne demeli?",
    observe: "İçinden geçenle söylediği şeyi uyumlu hale getirdi.",
    story: { a: { scene: "Fındık ile Tilki minderlerin üstünde oturuyordu. Tilki, oyunu biraz daha sürdürmek istiyordu. Fındık ise biraz dinlenmek istiyordu ama önce “Ben devam ederim” diyecekti. Sonra durdu. Ellerini dizlerine koydu. Biraz düşündü ve “Aslında ben biraz oturmak istiyorum” dedi. Tilki de başını salladı. Sonra ikisi kısa bir dinlenme köşesi hazırladı." } },
    prep: {
      goal: "Çocuğunuz içinden geçeni olduğu gibi söylemeyi dener.",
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
        "İki basit durum hazırlayın. Örneğin oynamaya devam etmek ya da biraz oturmak, su içmek ya da beklemek, çizmek ya da kitabı kapatmak gibi.",
        "Çocuğunuzla kısa bir oyun oynayın ve sonra küçük bir duraklama anı oluşturun.",
        "Bu anda “Şimdi hemen cevap verme, önce içine bakalım” diyerek birkaç saniye bekleyin.",
        "Basit yüz kartları, el işaretleri ya da iki seçenek kartı kullanarak çocuğunuzun içinden geçeni seçmesini isteyin.",
        "Çocuğunuz bir şey söyledikten sonra “Aslında başka bir şey mi istiyorsun, aynı mı?” diye yumuşakça sorun.",
        "Eğer çocuk fikrini değiştirirse bunu düzeltme gibi değil, fark etme gibi karşılayın. “Tamam, şimdi bunu fark ettin” deyin.",
        "Bu oyunu gün içinde 2-3 küçük anda tekrar edin. Her seferinde uzun tutmayın ama gerçekten durup fark etmeyi yaşatın.",
        "Günün sonunda “Aslında ben…” diye başlayan kısa bir cümle kurmasına alan açın ve bunu olduğu gibi kabul edin."
      ],
    },
    sign: { title: "Aslında Ben", text: "Bugün akşam herkes “Aslında ben bugün … istedim.” diye bir cümle söylesin; hepsini dinleyin." },
  },

  /* ================= 6. HAFTA · SABIR ================= */
  {
    day: 36, week: 6,
    title: "Sıra Kabuğu",
    summary: "Fındık ile Salyangoz bahçede bir top buluyor. İkisi de topla oynamak istiyor. Fındık topu hemen almalı mı?",
    observe: "Sırasının gelmesini bekledi.",
    story: { a: { scene: "Fındık ile Salyangoz bahçede küçük bir top buldu. Fındık topu hemen almak istedi. Salyangoz da topa bakıyordu. Fındık elini uzattı, sonra durdu. “Önce sen mi istersin?” diye sordu. Salyangoz topu yavaşça yuvarladı. Sonra topu Fındık'a verdi. Biraz sonra top yine Salyangoz'a geldi. O gün Fındık, istediği şeyin her zaman hemen kendi sırasında olmayabileceğini fark etti." } },
    prep: {
      goal: "Çocuğunuz sırasının gelmesini beklemeyi dener.",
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
        "Karşılıklı oturun ve yumuşak bir top, küçük yastık ya da peluş oyuncak seçin.",
        "Nesneyi önce siz alın ve “Şimdi bende” deyin.",
        "Sonra yavaşça çocuğunuza verin ve “Şimdi sende” deyin.",
        "Bu sırayı birkaç tur aynı şekilde sürdürün.",
        "Sonraki turlarda nesneyi hemen vermeyin. 2–3 saniye bekleyip sonra verin.",
        "Beklerken çocuğunuzdan ellerini dizinde ya da kucağında tutmasını isteyin.",
        "Her turda “Sıra geliyor”, “Birazdan sende”, “Şimdi geçti” gibi kısa cümleler söyleyin.",
        "Oyunun sonunda 5 tur boyunca sırayla verip alın ve her turu birlikte sayın.",
        "İsterseniz son turda bekleme süresini biraz daha uzatın.",
        "Etkinliği “Bazen sabır, sıranın gelmesini beklemektir” cümlesiyle kapatın."
      ],
    },
    sign: { title: "Sıra Sende", text: "Bugün bir şeyi paylaşırken karşınızdakine uzatıp “Sıra sende!” deyin. Sıra size geçince çocuğunuz da aynısını söylesin." },
  },
  {
    day: 37, week: 6,
    title: "Yavaş Yol Arkadaşı",
    summary: "Fındık patikada zıplayarak hızlı hızlı yürüyor. Salyangoz ise çok geride kalıyor. Fındık ne yapmalı?",
    observe: "Başkasıyla aynı tempoda ilerlemeye çalıştı.",
    story: { a: { scene: "Fındık patikada zıp zıp yürüyordu. Salyangoz ise çok yavaş geliyordu. Fındık birkaç kez dönüp baktı. “Hadi ama, çok yavaşsın” diyecekti ama demedi. Bu kez kendi adımlarını küçülttü. Salyangoz'un yanına geçti. Birlikte yavaş yavaş yürüdüler. Yol uzamadı. Sadece biraz sakinleşti. O gün Fındık, herkesin aynı hızda gitmediğini öğrendi." } },
    prep: {
      goal: "Çocuğunuz başkasının hızına uymayı dener.",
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
        "Yere bant, ip ya da minderlerle kısa bir yol hazırlayın.",
        "Önce bu yolu normal hızda birlikte yürüyün.",
        "Sonra “Şimdi hızlı Fındık gibi gidelim” deyip biraz daha hızlı yürüyün.",
        "Ardından “Şimdi Salyangoz'la gidiyoruz” diyerek çok küçük ve yavaş adımlarla aynı yolu tekrar yürüyün.",
        "Yolun bazı yerlerinde 2–3 saniye durup sonra devam edin.",
        "Bir turda sessiz yürüyün ve sadece ayak seslerinizi dinleyin.",
        "Sonraki turda çocuktan sizin hızınıza değil, yavaş tempoya uyum sağlamasını isteyin.",
        "İsterseniz yolun ortasına küçük bir durak noktası ekleyin ve orada kısa bir süre bekleyin.",
        "En sonda “Hızlı gitmek nasıldı, yavaş gitmek nasıldı?” diye sorun.",
        "Etkinliği “Bazen sabır, başkasının hızına uyum sağlamaktır” cümlesiyle kapatın."
      ],
    },
    sign: { title: "Senin Hızında", text: "Bugün dışarıda yürürken bir süre ailenin en yavaş yürüyeninin hızında yürüyün." },
  },
  {
    day: 38, week: 6,
    title: "Bir Daha Deneyelim Kulesi",
    summary: "Fındık taşları hızlıca üst üste koyuyor ve kule devriliyor. Fındık kaşlarını çatıyor: “Olmadı!” Şimdi ne yapmalı?",
    observe: "Olmayınca bir kez daha denedi.",
    story: { a: { scene: "Fındık ile Salyangoz küçük taşlardan bir kule yapıyordu. Fındık taşı hızlıca üst üste koydu. Kule eğildi ve düştü. Fındık kaşlarını çattı. “Olmadı” dedi. Salyangoz hemen konuşmadı. Sessizce bir taşı yanına çekti. Fındık ona baktı. Sonra bir taş daha aldı ve bu kez dikkatle koydu. Kule yine küçüktü ama ayakta kaldı. O gün Fındık, hemen olmadığında yeniden denemenin de sabır olduğunu gördü." } },
    prep: {
      goal: "Çocuğunuz bir şey olmayınca yeniden denemeyi dener.",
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
        "Plastik bardak, blok ya da küçük kutularla bir kule kurun.",
        "Önce 3 parçalık küçük bir kule deneyin.",
        "Kule düşerse hemen siz düzeltmeyin.",
        "Kısa bir durak verip “Bir daha deneyelim mi?” deyin.",
        "İkinci denemede parçaları daha yavaş yerleştirmesini isteyin.",
        "Gerekirse sadece ilk parçayı sabit tutmasına yardım edin.",
        "Her denemede küçük ilerlemeleri görünür hale getirin. “Bu kez ilk parça kaldı”, “Şimdi iki parça oldu” gibi.",
        "Kule tamamlanınca hemen bırakmayın. Kısa bir bakma ve bekleme anı ekleyin.",
        "Sonra isterseniz bir kule daha kurun ve her parçadan önce bir nefes alın.",
        "Etkinliği “Bazen sabır, hemen olmayınca yeniden denemektir” cümlesiyle kapatın."
      ],
    },
    sign: { title: "Bir Daha", text: "Bugün bir şey olmadığında yumruğunuzu kaldırıp birlikte “Bir daha!” deyin ve yeniden deneyin." },
  },
  {
    day: 39, week: 6,
    title: "Ağır Ağır Yerleştir",
    summary: "Fındık mandalları ipe çok hızlı takıyor. Mandallar yere düşüyor, ip sallanıyor. Böyle olur mu?",
    observe: "Acele etmeden, dikkatle yaptı.",
    story: { a: { scene: "Fındık küçük renkli mandalları bir ipin üstüne takıyordu. Çok hızlı davranınca iki mandal yere düştü. Fındık elini hızla uzatınca bu kez ip de sallandı. Salyangoz başını eğip sessizce bekledi. Fındık derin bir nefes aldı. Sonra bir mandalı yavaşça tuttu, dikkatle taktı. Bu kez mandal düşmedi. O gün Fındık, yavaş olmanın bazen işi daha güzel yaptığını fark etti." } },
    prep: {
      goal: "Çocuğunuz acele etmeden dikkatle yapmayı dener.",
      needs: "Mandal, düğme ya da küçük kâğıt parçaları ve iki kap.",
      say: "“Sence Fındık nasıl yaparsa mandallar düşmez?”",
      avoid: "Hız için süre tutmak. Yavaş kaldığında sabırsızlık göstermek.",
    },
    questions: [
      { q: "Mandallar neden düştü?" },
      { q: "Yavaş yapınca ne değişir?" },
    ],
    play: {
      title: "Ağır Ağır Yerleştir", minutes: 10,
      steps: [
        "Mandal, küçük kağıt parçaları, düğme ya da benzeri nesneler hazırlayın.",
        "Bunları bir kaptan alıp başka bir alana tek tek taşıma oyunu kurun.",
        "İlk turda biraz hızlı yapmasına izin verin.",
        "Sonra birlikte bakın. Düşen ya da karışan oldu mu?",
        "İkinci turda “Şimdi ağır ağır yapıyoruz” deyin.",
        "Her nesneyi almadan önce kısa bir durak verin.",
        "Nesneyi al, yavaşça taşı, yerine bırak akışını tekrar edin.",
        "Her yerleştirmeden sonra 1 saniye kadar bekleyin.",
        "Sonunda bütün nesneleri tekrar toplayıp aynı yavaş düzenle bir tur daha yapın.",
        "Etkinliği “Bazen sabır, acele etmeden dikkatli yapmaktır” cümlesiyle kapatın."
      ],
    },
    sign: { title: "Ağır Ağır", text: "Bugün su dökerken ya da bir şey taşırken birlikte “Ağır ağır…” diye fısıldayın." },
  },
  {
    day: 40, week: 6,
    title: "Küçük Adım Yolu",
    summary: "Fındık yerdeki kocaman yapboza bakıyor ve “Bu çok büyük, ben bunu yapamam.” diyor. Gerçekten yapamaz mı?",
    observe: "Bir görevi küçük adımlarla tamamlanana kadar sürdürdü.",
    story: { a: { scene: "Fındık yerde duran uzun bir yapboza baktı. “Bu çok büyük, ben bunu yapamam” dedi. Salyangoz yapbozun yanına geldi. Bir parçaya dokundu. Sonra bir tane daha. Fındık önce tüm resmi görmek istedi ama sonra sadece bir köşeden başladı. Bir parça, sonra bir parça daha derken küçük bölüm tamamlandı. O gün Fındık, büyük görünen işlerin küçük adımlarla bitebildiğini öğrendi." } },
    prep: {
      goal: "Çocuğunuz büyük bir işi küçük adımlarla sürdürmeyi dener.",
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
        "Küçük bir görev seçin. Oyuncak toplama, minder düzeltme, kitapları dizme ya da yapboz tamamlama gibi bir şey olabilir.",
        "Bu görevi tek parça halinde vermeyin. 4 ya da 5 küçük adıma bölün.",
        "İlk adımı söyleyin ve tamamlanınca “Bir adım bitti” deyin.",
        "Sonra ikinci adıma geçin.",
        "Her adım arasında kısa bir nefes arası verin.",
        "Çocuk işi büyük görürse bütün görevi değil, sadece sıradaki adımı hatırlatın.",
        "Üçüncü adımdan sonra geriye kalanları birlikte sayın.",
        "Son adım tamamlanınca baştan sona nasıl ilerlediğinize birlikte bakın.",
        "İsterseniz aynı yöntemle ikinci bir mini görev daha yapın.",
        "Etkinliği “Bazen sabır, büyük işi küçük adımlarla sürdürmektir” cümlesiyle kapatın."
      ],
    },
    sign: { title: "Küçük Adım", text: "Bugün büyük görünen bir işi birlikte küçük adımlara bölün ve her adımı bitirince parmağınızı kaldırın." },
  },
  {
    day: 41, week: 6,
    title: "Beklerken Nefes İzi",
    summary: "Fırından mis gibi kokular geliyor ama kurabiyeler henüz hazır değil. Fındık yerinde duramıyor. Beklerken ne yapabilir?",
    observe: "Beklerken kendini sakinleştirmeyi denedi.",
    story: { a: { scene: "Fındık, fırından çıkacak kurabiyeleri bekliyordu. Mis gibi kokular geliyordu ama kurabiyeler daha hazır değildi. Fındık yerinde kıpırdanmaya başladı. “Ne zaman olacak?” diye sordu. Salyangoz pencerenin önünde sessizce duruyordu. Fındık onun kıvrımlı izine baktı. Sonra nefesini yavaşça alıp verdi. Bir nefes, bir nefes daha... Beklemek yine kolay değildi ama artık biraz daha sakindi." } },
    prep: {
      goal: "Çocuğunuz beklerken kendini sakinleştirmeyi dener.",
      needs: "Bir kâğıt ve kalem. Kâğıda kıvrımlı bir salyangoz izi çizeceksiniz.",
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
        "Kağıda büyük bir salyangoz izi ya da kıvrımlı bir yol çizin.",
        "Çocuk parmağını yolun başına koysun.",
        "Parmağını ilerletirken burnundan nefes alsın, kıvrımın sonunda ağzından nefes versin.",
        "İlk turu birlikte örnek olarak yapın.",
        "İkinci turda tek başına denesin.",
        "Sonra oyuna küçük bekleme anları ekleyin. Parmağı dursun, 2 saniye beklesin, sonra devam etsin.",
        "Üçüncü turda “Beklerken elimiz ne yapıyor, nefesimiz ne yapıyor?” diye fark ettirin.",
        "Ardından sevdiği küçük bir nesneyi hemen vermeden önce bu nefes yolunu bir tur daha tamamlayın.",
        "İsterseniz ikinci bir salyangoz yolu çizip bir tur daha yapın.",
        "Etkinliği “Bazen sabır, beklerken kendimizi sakinleştirmektir” cümlesiyle kapatın."
      ],
    },
    sign: { title: "Salyangoz Nefesi", text: "Bugün bir şeyi beklerken parmağınızla havaya kıvrımlı bir iz çizin ve birlikte yavaşça nefes alıp verin." },
  },
  {
    day: 42, week: 6,
    title: "Hazır Olunca Açılır",
    summary: "Masada kapalı bir kutu var. Üstünde “Önce üç işi bitir, sonra aç.” yazıyor. Fındık kutuyu hemen açmak istiyor. Ne yapmalı?",
    observe: "Zamanı gelince yapılan şeyi bekleyebildi.",
    story: { a: { scene: "Fındık masanın üstünde kapalı küçük bir kutu gördü. Kutunun içinde ne olduğunu çok merak etti. Hemen açmak istedi. Salyangoz kutunun yanında durdu. Kutunun üstünde küçük bir işaret vardı: “Önce üç şeyi tamamla, sonra aç.” Fındık önce su bardağını yerine koydu, sonra minderini düzeltti, sonra kitabını kapattı. Son işi de bitirince kutuyu açtı. İçinden küçük bir çıkartma çıktı. O gün Fındık, bazı şeylerin kendi zamanı gelince açıldığını öğrendi." } },
    prep: {
      goal: "Çocuğunuz zamanı gelince yapılacak bir şeyi beklemeyi dener.",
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
        "Küçük bir kutunun içine minik bir sürpriz koyun.",
        "Kutuyu görünür bir yere koyun ama hemen açmayın.",
        "Önce 3 küçük görev belirleyin. Örneğin kitabı yerine koymak, kalemi toplamak, oyuncağı sepete atmak gibi.",
        "Görevleri tek tek söyleyin.",
        "İlk görev bitince kutuya sadece bakın ama açmayın.",
        "İkinci görev bitince kutuyu elinize alın ama yine açmayın.",
        "Üçüncü görevden önce “Bir tane kaldı” deyin.",
        "Son görev de bitince kısa bir bekleme daha ekleyin ve “Şimdi hazır oldu” deyin.",
        "Kutuyu birlikte yavaşça açın.",
        "Etkinliği “Bazen sabır, zamanı gelince açılacak şeyi beklemektir” cümlesiyle kapatın."
      ],
    },
    sign: { title: "Zamanı Gelince", text: "Bugün bir şeyi beklerken “Zamanı gelince!” deyin; zamanı gelince de birlikte sevinin." },
  },

  /* ================= 7. HAFTA · DOSTLUK ================= */
  {
    day: 43, week: 7,
    title: "Yan Yana Başlama Köşesi",
    summary: "Fındık, Köpek'i yaprakların yanında görüyor ve ona koşmak istiyor. Ama Köpek sessizce yapraklara bakıyor. Fındık nasıl yaklaşmalı?",
    observe: "Birine yavaşça ve yan yana yaklaşabildi.",
    story: { a: { scene: "Fındık sabah köpeği biraz ileride gördü. Köpek yerde duran yapraklara bakıyordu. Fındık onu görünce hemen üstüne koşmadı. Önce yavaşladı. Sonra köpeğin yanına küçük adımlarla yaklaştı. Tam dibine girmedi. Yanında durabileceği küçük bir yer buldu. Bir süre ikisi de sessizce yapraklara baktı. Sonra köpek kuyruğunu salladı. Fındık da gülümsedi. O gün ikisi, dostluğun bazen yan yana durarak başlamayı bilmek olduğunu fark etti." } },
    prep: {
      goal: "Çocuğunuz birine yavaşça ve yan yana yaklaşmayı dener.",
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
        "Evde yan yana oturulabilecek küçük bir alan seçin. Bir köşeye iki yastık ya da minder koyun.",
        "Yastıklardan birini “Fındık'ın yeri”, diğerini “Köpek'in yeri” olarak söyleyin.",
        "Önce siz köpek olun. Seçtiğiniz yerde sessizce oturun ve bir nesneye bakın.",
        "Çocuğunuzdan hemen koşmadan size nasıl yaklaşacağını göstermesini isteyin.",
        "Çocuk yaklaşınca “Yanımda duracak küçük bir yer bulabilir misin?” deyin.",
        "Çocuk kendine bir yer seçip oturduktan sonra 15–20 saniye birlikte aynı nesneye sessizce bakın.",
        "Sonra rolleri değiştirin. Bu kez çocuk otursun, siz yavaşça yaklaşın.",
        "En sonda birlikte bu köşeye bir isim verin. Örneğin “Yan Yana Köşesi” ya da “Dost Köşesi” gibi."
      ],
    },
    sign: { title: "Yan Yana", text: "Bugün birlikte bir şey izlerken ya da yemek yerken bir süre yan yana, omuz omuza oturun." },
  },
  {
    day: 44, week: 7,
    title: "Birlikte Ritim Yolu",
    summary: "Fındık ile Köpek masaya vurarak ses çıkarıyor. Ama sesler karmakarışık. Birlikte bir ritim tutturabilecekler mi?",
    observe: "Birlikte vakit geçirmeye istek gösterdi.",
    story: { a: { scene: "Fındık ile köpek mutfak masasının yanında duruyordu. Masada iki tahta kaşık vardı. Fındık kaşıklardan birini aldı. Köpek de patisiyle masaya hafifçe dokundu. Fındık bir tık yaptı. Köpek de bir tık yaptı. Sonra ikisi biraz yavaş, biraz hızlı denedi. Sesler bazen aynı anda çıktı, bazen sırayla geldi. Ama ikisi de birbirini dinleyince küçük bir ritim oluştu. O gün Fındık, dostluğun bazen birlikte aynı tempoda kalmak olduğunu düşündü." } },
    prep: {
      goal: "Çocuğunuz biriyle birlikte vakit geçirmeyi ve ona uymayı dener.",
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
        "Masaya ya da yere ses çıkarabilecek iki güvenli nesne koyun. İki kaşık, iki kutu ya da iki karton rulo olabilir.",
        "Birini siz alın, birini çocuğunuza verin.",
        "Önce tek tek deneyin. Hangi ses çıkıyor, birlikte dinleyin.",
        "Sonra siz bir kez vurun, çocuk da bir kez vursun. Bir süre sırayla devam edin.",
        "Ardından “Şimdi aynı anda yapalım” deyin ve 3–4 kez birlikte ritim çıkarın.",
        "Biraz yavaş, biraz hızlı deneyin. Tempo değişince ne olduğunu fark edin.",
        "İsterseniz küçük bir yürüyüş ekleyin. İki adım atıp bir ses çıkarın.",
        "En sonda “Bizim dostluk ritmimiz buydu” diyerek kısa bir son ritim yapın."
      ],
    },
    sign: { title: "Dostluk Ritmi", text: "Bugün birbirinizi görünce aileye özel kısa bir ritim çalın: iki el çırpma, bir dize vurma." },
  },
  {
    day: 45, week: 7,
    title: "Sıra Taşı Oyunu",
    summary: "Fındık da Köpek de kırmızı topla oynamak istiyor. Top bir tane. Oyun nasıl sürecek?",
    observe: "Sıra alarak ya da paylaşarak oyunu sürdürdü.",
    story: { a: { scene: "Fındık ile köpek yerde duran kırmızı topu gördü. Fındık topu almak istedi. Köpek de topa bakıyordu. Fındık topu hemen kucağına alıp saklamadı. Yerde duran küçük taşı eline aldı ve düşündü. Önce top birinde durdu, sonra küçük taş öbürüne geçti. Taş kimin elindeyse sıra ondaysa top da onda kaldı. Biraz sonra top yeniden el değiştirdi. Oyun böyle uzayıp gitti. O gün Fındık, dostlukta bazen sıranın dolaşmasının oyunu güzelleştirdiğini anladı." } },
    prep: {
      goal: "Çocuğunuz sıra alarak ve paylaşarak oyunu sürdürmeyi dener.",
      needs: "Tek bir oyuncak ve “sıra taşı” olacak bir düğme ya da kapak.",
      say: "“Top bir tane. Sence ikisi de nasıl oynar?”",
      avoid: "Kimin önce başlayacağını siz belirlemek. Sırayı adaletsiz uzatmak.",
    },
    questions: [
      { q: "Top bir taneyken ne oluyor?" },
      { q: "Sıra nasıl belli olabilir?" },
    ],
    play: {
      title: "Sıra Taşı Oyunu", minutes: 10,
      steps: [
        "Tek bir oyuncak seçin. Top, araba, pelüş ya da sevilen bir nesne olabilir.",
        "Küçük bir taş, düğme ya da kapak bulun. Buna “Sıra Taşı” deyin.",
        "Çocuğunuza oyuncak ile sıra taşının farklı görevleri olduğunu anlatın. Oyuncakla oynanır, taş sırayı gösterir.",
        "İlk turda oyuncak çocukta olsun, sıra taşı sizde dursun. Kısa bir süre çocuk oyuncakla oynasın.",
        "Sonra sıra taşını çocuğa verin, oyuncağı siz alın. “Şimdi sıra bende, sonra yine sana gelecek” deyin.",
        "Bu değişimi birkaç kez sakin biçimde tekrarlayın. Her tur biraz zaman verin, hemen el değiştirmeyin.",
        "İkinci turda çocuktan taş kimin elindeyse sıranın onda olduğunu söylemesini isteyin.",
        "En sonda sıra taşını ortaya koyup “Bugün sıra dolaştı ve oyun sürdü” diyerek oyunu kapatın."
      ],
    },
    sign: { title: "Sıra Taşı", text: "Bugün akşam bir oyunda küçük bir taşı sıra işareti olarak kullanın; taş kimdeyse sıra ondadır." },
  },
  {
    day: 46, week: 7,
    title: "İz Peşinde Dostluk",
    summary: "Fındık, Köpek'i arıyor ama bulamıyor. Odada kaymış bir minder, bir ip parçası ve bir top var. Bunlar ipucu olabilir mi?",
    observe: "Bir arkadaşının duygusunu ya da halini fark etti.",
    story: { a: { scene: "Fındık odanın içinde köpeği arıyordu. Köpek bir şey söylemedi ama yerde küçük izler vardı. Bir minder biraz kaymıştı. Kapının yanında bir ip parçası duruyordu. Masanın altına yakın bir yerde küçük top görünüyordu. Fındık durup etrafına dikkatle baktı. Köpeğin nereye gittiğini anlamaya başladı. İzleri izleyince köpeği pencerenin yanında buldu. İkisi orada birlikte dışarı baktı. O gün Fındık, dostluğun bazen konuşmadan da fark etmek olduğunu hissetti." } },
    prep: {
      goal: "Çocuğunuz bir arkadaşının izini ve durumunu fark etmeyi dener.",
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
        "Evde bir köşeye küçük bir hedef belirleyin. Bu bir pelüş, top ya da sevilen bir nesne olabilir.",
        "O nesneye giden yolda 3–4 küçük ipucu yerleştirin. Kaymış bir minder, bir kurdele, bir kapak ya da bir kâğıt gibi.",
        "Çocuğunuza “Bugün izlere bakacağız” deyin. İpuçlarını hemen göstermeyin.",
        "İlk ipucunu fark etmesi için birlikte etrafa yavaşça bakın.",
        "Her bulduğu ipucunda “Bu bize nereye bakmamızı söylüyor olabilir?” diye sorun.",
        "İpuçlarını takip ederek hedef nesneye doğru ilerleyin.",
        "Nesneyi bulduğunuzda hemen bitirmeyin. Orada 20–30 saniye durup birlikte bakın ya da dokunun.",
        "Sonunda çocuğunuzdan en çok hangi izi fark ettiğini seçmesini isteyin."
      ],
    },
    sign: { title: "Seni Fark Ettim", text: "Bugün bir aile üyesinin yüzüne bakıp “Bugün mutlu/yorgun görünüyorsun.” gibi fark ettiğinizi söyleyin." },
  },
  {
    day: 47, week: 7,
    title: "Bozulsa da Yeniden",
    summary: "Fındık ile Köpek kutulardan bir yol kuruyor. Tam oyun güzelleşirken Fındık'ın kolu çarpıyor ve yol bozuluyor. Ne olacak?",
    observe: "Birlikte yapılan bir işi tamamlamaya katıldı.",
    story: { a: { scene: "Fındık ile köpek kutulardan küçük bir yol yapıyordu. Bir kutu köprü olacaktı, biri tünel olacaktı. Tam oyun güzelleşirken Fındık'ın kolu bir kutuya değdi. Yolun bir kısmı bozuldu. Fındık önce durdu. Köpek de yola baktı. Sonra Fındık kutuları dağıtıp bırakmadı. Eğildi, parçaları yeniden topladı. Bu kez köprü başka yere geldi, tünel biraz yana kaydı. Oyun yine kuruldu. Köpek de yanına oturdu. O gün Fındık, dostlukta bazen bozulunca yeniden kurmanın önemli olduğunu gördü." } },
    prep: {
      goal: "Çocuğunuz bozulan bir oyunu arkadaşıyla yeniden kurmayı dener.",
      needs: "Kutular, bardaklar, bloklar ya da yastıklar.",
      say: "“Sence oyun bozulunca bitti mi?”",
      avoid: "Bozan kişiyi suçlamak. Yolu onun yerine kurmak.",
    },
    questions: [
      { q: "Yol neden bozuldu?" },
      { q: "Oyun bozulunca arkadaşınla ne yaparsınız?" },
    ],
    play: {
      title: "Bozulsa da Yeniden", minutes: 10,
      steps: [
        "Kutular, bardaklar, bloklar ya da yastıklarla yere küçük bir yol kurun.",
        "Bu yolda bir köprü, bir tünel ya da geçilecek bir durak olsun.",
        "Kurulum bittikten sonra çocuktan kısa bir süre yola bakmasını ve neyin nerede olduğunu söylemesini isteyin.",
        "Sonra çok küçük bir aksama oluşturun. Bir parçayı hafifçe yana kaydırın ya da düşürün.",
        "Çocuğunuza hemen düzeltmesini söylemeyin. Önce neyin değiştiğini fark etmesini bekleyin.",
        "Ardından “Bunu yeniden nasıl kurabiliriz?” diye sorun.",
        "Çocuk yeniden kurarken aynı şekilde yapmak zorunda olmadığını söyleyin. Yeni bir yol da olabilir.",
        "En sonda kurulan yeni yolu birlikte deneyin ve “Bozuldu ama yine oldu” cümlesiyle bitirin."
      ],
    },
    sign: { title: "Yeniden Kurarız", text: "Bugün bir oyun ya da iş bozulursa birlikte “Bozuldu ama yeniden kurarız!” deyin." },
  },
  {
    day: 48, week: 7,
    title: "Küçük Onarma Seçimi",
    summary: "Fındık bir kâğıdı hızlıca çekiyor ve Köpek'in önündeki düzen kayıyor. Köpek durup bakıyor. Fındık ne yapabilir?",
    observe: "Arkadaşını üzen küçük bir şeyi düzeltti.",
    story: { a: { scene: "Fındık ile köpek yerde kâğıtların üzerinde oyun oynuyordu. Fındık kâğıtlardan birini hızlıca çekince köpeğin önündeki düzen kaydı. Köpek bir an durdu. Fındık da elindeki kâğıda baktı. Sonra “Bunu düzeltebilirim” der gibi yeniden yaklaştı. Kâğıdı yerine koydu, birini düzeltti, birini yeniden yan yana getirdi. Köpek de sessizce bekledi. Az sonra oyun yeniden başladı. O gün Fındık, dostlukta bazen uzun sözlerden çok küçük bir düzeltmenin işe yaradığını öğrendi." } },
    prep: {
      goal: "Çocuğunuz arkadaşını üzen küçük bir şeyi düzeltmeyi dener.",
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
        "Kâğıt, kapak, blok ya da küçük ev eşyalarıyla basit bir düzen kurun. Örneğin iki sıra kapak, küçük bir yol ya da eşleme alanı olabilir.",
        "Çocukla bu düzene kısa süre birlikte bakın ve neyin nerede olduğunu fark edin.",
        "Sonra siz çok küçük bir değişiklik yapın. Bir parçayı kaydırın ya da yerini değiştirin.",
        "Çocuğunuza “Burada bir şey değişti mi?” diye sorun.",
        "Eğer fark ederse “Bunu nasıl onarabiliriz?” diye sorun.",
        "Çocuğunuza birkaç seçenek sunun. Yerine koymak, yanına eklemek, yeniden dizmek ya da birlikte düzeltmek gibi.",
        "Çocuk bir seçim yaptıktan sonra onarımı tamamlaması için zaman verin.",
        "Sonunda “Bazen küçük bir düzeltme oyunu geri getirir” diyerek düzeni birlikte inceleyin."
      ],
    },
    sign: { title: "Küçük Onarım", text: "Bugün birinin canı sıkılırsa birlikte küçük bir şey düzeltin; bir eşyayı yerine koymak bile yeter." },
  },
  {
    day: 49, week: 7,
    title: "Dostluk İzi Panosu",
    summary: "Hafta bitiyor. Fındık ile Köpek birlikte neler yaptıklarını hatırlamaya çalışıyor. Hepsini nasıl saklayabilirler?",
    observe: "Hafta içindeki ortak anları hatırladı.",
    story: { a: { scene: "Hafta boyunca Fındık ile köpek birlikte pek çok şey yaptı. Bazen yan yana durdular, bazen sırayla oynadılar, bazen bir izi takip ettiler. Bir gün bozulan yolu yeniden kurdular. Bir gün de küçük bir şeyi düzelttiler. Haftanın sonunda Fındık yerde duran küçük parçaları topladı. Bir yaprak, bir kâğıt, bir çizgi, bir işaret... Köpek de yanına uzandı. Fındık bunları yan yana koyduğunda haftadan küçük bir iz kaldı. O gün ikisi, dostluğun birlikte kalan küçük şeyler de olduğunu gördü." } },
    prep: {
      goal: "Çocuğunuz arkadaşıyla yaşadığı ortak anları hatırlamayı dener.",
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
        "Büyükçe bir kâğıt, karton ya da düz bir zemin hazırlayın.",
        "Hafta içindeki etkinlikleri hatırlatacak küçük şeyler seçin. Bir yaprak, bir kapak, bir çizim ya da küçük bir kâğıt parçası gibi.",
        "Çocuktan bu parçaları tek tek seçmesini isteyin. Hepsini sizin seçmeniz gerekmesin.",
        "Her parçayı koymadan önce “Bu bize neyi hatırlatıyor?” diye kısa kısa sorun.",
        "Parçaları yan yana mı, daire gibi mi, yol gibi mi dizmek istediğine çocuk karar versin.",
        "İsterse bazı yerlere çizgi, nokta ya da küçük işaretler eklesin.",
        "Pano tamamlanınca birlikte biraz geriye çekilip bakın. Hemen kaldırmayın.",
        "En sonda panoya bir isim verin. Örneğin “Dostluk İzi”, “Birlikte Yaptıklarımız” ya da “Fındık ve Köpek Haftası” gibi."
      ],
    },
    sign: { title: "Dostluk Panosu", text: "Panoyu evde görünür bir yere asın. Akşam ona bakıp bugünün güzel bir anını birbirinize anlatın." },
  },

  /* ================= 8. HAFTA · MERHAMET ================= */
  {
    day: 50, week: 8,
    title: "Durup Bakma Yaprağı",
    summary: "Fındık ile Geyik patikada yürürken yaprakları eğilmiş küçük bir bitki görüyor. Fındık hızla geçip gidecekti. Durmalı mı?",
    observe: "Birinin ya da bir şeyin zorlandığını fark etti.",
    story: { a: { scene: "Fındık ile geyik patikada yürüyordu. Bir taşın yanında yaprakları biraz aşağı eğilmiş küçük bir bitki gördüler. Fındık önce yürümeye devam edecekti. Sonra durdu. Eğildi ve dikkatlice baktı. “Bu bitki biraz zorlanıyor gibi” dedi. Geyik hemen koparmadı, çekmedi. Sadece Fındık'ın yanında durdu. İkisi bir süre sessizce baktı. Yaprağın biri kuruydu. Toprağı da biraz sert görünüyordu. Fındık o gün, bir şeyi sevmek için önce onu fark etmek gerektiğini düşündü." } },
    prep: {
      goal: "Çocuğunuz zorlanan bir canlıyı fark edip durup bakmayı dener.",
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
        "Evin içinde ya da balkonda bir bitki, yaprak, çiçek ya da kuru dal bulun. Gerçek bitki yoksa bir yaprak ya da küçük dal da olur.",
        "Çocuğunuza hemen konuşmadan önce sadece bakmayı önerin. “Bir bakalım, burada ne görüyorsun?” deyin.",
        "Bitkinin ya da yaprağın yanına çömelin. 10 saniye kadar sessizce birlikte bakın.",
        "Sonra sırayla küçük şeyler söyleyin. “Yaprağı aşağı bakıyor”, “Toprağı kuru”, “Bir kenarı kıvrılmış” gibi.",
        "Çocuğunuzdan gördüğü 3 şeyi seçmesini isteyin. İster söylesin ister parmağıyla göstersin.",
        "Bir tabağın ya da kâğıdın üstünde “Fark Ettiklerimiz” köşesi yapın. Çocuk isterse küçük bir yaprak, taş ya da dal koysun.",
        "Bir süre sonra aynı şeye tekrar bakın. “İlk bakınca ne gördün, şimdi ne görüyorsun?” diye sorun.",
        "Günün sonunda “Bugün önce ne yaptık?” diye sorun ve “Önce durup baktık” cümlesini birlikte söyleyin."
      ],
    },
    sign: { title: "Dur ve Bak", text: "Bugün dışarıda ya da evde bir bitkiye, böceğe ya da hayvana birlikte durup sessizce bakın." },
  },
  {
    day: 51, week: 8,
    title: "Yavaş Adım Yolu",
    summary: "Kestane çimenlerin üstünde kıvrılmış uyuyor. Fındık ona koşarak gitmek istiyor. Böyle giderse ne olur?",
    observe: "Durup dikkatlice bakabildi ve yavaşça yaklaştı.",
    story: { a: { scene: "Fındık bir gün çimenlerin yanında kıvrılıp duran küçük bir kirpi gördü. Ona hemen koşmak istedi. Geyik başını hafifçe salladı. Fındık durdu. Sonra ayaklarını küçücük adımlarla atmaya başladı. Yaklaştıkça sesi de yavaşladı. Kirpi yerinden kıpırdamadı. Fındık onun yanına gelince çömeldi ama dokunmadı. Sadece sessizce baktı. O gün Fındık, bazen iyi bir şey yapmanın koşmak değil, yavaşlamak olduğunu öğrendi." } },
    prep: {
      goal: "Çocuğunuz dinlenen ya da ürken birine yavaşça yaklaşmayı dener.",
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
        "Yere bant, ip ya da yastıklarla kısa bir yol hazırlayın. Yol düz olabilir, küçük dönüşler de ekleyebilirsiniz.",
        "Yolun sonuna uyuyan bir oyuncak, pelüş ya da minder koyun. “Dinleniyor” diyebilirsiniz.",
        "Önce normal yürüyün. Sonra “Şimdi hızlı gidelim mi, yavaş mı?” diye sorun.",
        "Çocuktan ikinci denemede minicik adımlarla yürümesini isteyin. Ayak sesini de azaltmaya çalışsın.",
        "Yolun ortasında kısa bir durma noktası koyun. Orada 5'e kadar birlikte sessizce sayın.",
        "Yolun sonuna gelince çömelmesini isteyin. Oyuncağa hemen dokunmasın, önce sadece baksın.",
        "İkinci turda farklı deneyin. Bir tur biraz hızlı, bir tur çok yavaş gidin. Hangisinde daha sakin olduğunu konuşun.",
        "Günün sonunda “Bugün merhamet için bedenimiz ne yaptı?” diye sorun ve “Yavaşladık” cevabını birlikte bulun."
      ],
    },
    sign: { title: "Pati Adımı", text: "Bugün evde uyuyan ya da dinlenen biri olursa parmak uçlarınızda “pati adımlarıyla” yürüyün." },
  },
  {
    day: 52, week: 8,
    title: "Nazik Dokunuş Sepeti",
    summary: "Fındık yerdeki tüyü hızlıca almaya çalışıyor ama tüy uçup gidiyor. Bir yaprağı düzeltirken de çok sert dokunuyor. Nasıl dokunmalı?",
    observe: "Nazikçe yaklaşmayı ve dokunmayı denedi.",
    story: { a: { scene: "Fındık yerde duran küçük tüyü almak istedi. Ama elini hızlıca uzatınca tüy uçtu. Sonra bir yaprağı düzeltmek istedi. Bu kez parmakları çok sert geldi. Geyik, Fındık'ın yanına pamuk gibi yumuşak bir yosun bıraktı. Fındık önce ona dokundu. Sonra elini daha hafif kullandı. Bazı şeylere sert dokununca rahatsız olabileceğini fark etti. Bazı şeylere ise hiç dokunmamak daha doğruydu. O gün Fındık, merhametin elinde de yaşadığını düşündü." } },
    prep: {
      goal: "Çocuğunuz canlılara ve eşyalara nazikçe dokunmayı dener.",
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
        "Bir sepete farklı dokular koyun. Örneğin pamuk, sünger, küçük fırça, bez, kaşık, tahta blok ve yumuşak oyuncak gibi.",
        "Masaya ayrıca hafif şeyler koyun. Yaprak, kâğıt parçası, tüy yerine hafif mendil parçası ve minik oyuncak gibi şeyler olabilir.",
        "Çocuğunuza önce her nesneye tek tek dokunmasını söyleyin. “Bu sert mi, yumuşak mı?” diye sorun.",
        "Sonra hafif bir nesneyi seçin. “Buna nasıl dokunursak rahat eder?” diye birlikte düşünün.",
        "Pamukla, parmakla, kaşıkla ve bezle sırayla deneyin. Hangisi daha uygun geliyor bakın.",
        "Sonra “Hiç dokunmamak gereken bir şey var mı?” diye sorun. Çocuk seçim yapsın.",
        "İki küçük alan oluşturun: “Nazik Dokunuş” ve “Dokunmadan Bak”. Çocuk nesneleri uygun alana yerleştirsin.",
        "Sonunda elini kalbinin üstüne koyup şu cümleyi söyleyin: “Ellerim bazen hafif olur, bazen bekler.”"
      ],
    },
    sign: { title: "Nazik Eller", text: "Bugün bir eşyaya, bitkiye ya da birine dokunurken birlikte “Nazik eller.” deyin." },
  },
  {
    day: 53, week: 8,
    title: "Ne İyi Gelir Masası",
    summary: "Fındık ile Geyik bir köşede boş bir kap, buruşmuş bir örtü ve devrilmiş bir sepet görüyor. Önce hangisine bakmalı?",
    observe: "Bir ihtiyaca yumuşak bir şekilde karşılık verdi.",
    story: { a: { scene: "Bir sabah Fındık ile geyik küçük açıklıkta dolaşırken bir köşede dağılmış şeyler gördüler. Bir kap boştu, yanındaki örtü buruşmuştu, küçük sepet de devrilmişti. Fındık hepsini aynı anda toplamaya koşmadı. Önce baktı. Sonra düşündü: “Burada önce ne iyi gelir?” Geyik hiçbir şey söylemedi. Fındık boş kaba su koymayı seçti. Sonra örtüyü düzeltti. En son sepeti yerine koydu. O gün Fındık, merhametin sadece istemek değil, neye ihtiyaç olduğunu anlamaya çalışmak olduğunu fark etti." } },
    prep: {
      goal: "Çocuğunuz neye ihtiyaç olduğunu düşünüp ona göre yardım etmeyi dener.",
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
        "Masaya ya da yere küçük bir bakım köşesi hazırlayın. Boş bardak, küçük örtü, devrilmiş kutu, kuru görünen oyuncak saksı ve dağınık mendil gibi şeyler kullanabilirsiniz.",
        "Çocuğunuza “Burada birkaç şey var. Sence önce neye bakalım?” diye sorun.",
        "Birlikte 15-20 saniye hiçbir şeyi düzeltmeden sadece bakın.",
        "Sonra 3 seçenek sunun: su koymak, örtüyü düzeltmek, kutuyu kaldırmak. Çocuk ilk seçimini yapsın.",
        "Seçtiği işi yapsın. Sonra tekrar bakın. “Şimdi sırada ne olabilir?” deyin.",
        "İkinci ve üçüncü adımı da tamamlayın ama sırayı çocuk belirlesin.",
        "İşler bitince önceki haliyle son halini karşılaştırın. “Ne değişti?” diye sorun.",
        "Günün sonunda “Bugün iyi olmak için ne yaptık?” yerine “Neye önce baktık, neyi sonra seçtik?” diye sorun."
      ],
    },
    sign: { title: "Ne İyi Gelir?", text: "Bugün yorgun ya da üzgün görünen birine “Sana ne iyi gelir?” diye sorun." },
  },
  {
    day: 54, week: 8,
    title: "Küçük Bakım Sırası",
    summary: "Fındık saksıya bir kez su veriyor ve işinin bittiğini düşünüyor. Ama ertesi gün toprak yine kurumuş. Ne yapmalı?",
    observe: "Canlılara ya da eşyalara özenli davrandı.",
    story: { a: { scene: "Fındık, köşedeki saksının yaprağına bir kez su verince her şeyin hemen düzeleceğini düşündü. Ama geyik ertesi gün yine aynı saksının yanına geldi. Toprak biraz daha dikkat istiyordu. Fındık bu kez acele etmedi. Önce toprağa baktı, sonra azıcık su verdi, sonra pencerenin yanına koydu. Bir süre sonra tekrar dönüp kontrol etti. O gün Fındık, merhametin bazen tek bir hareket değil, küçük küçük ilgilenmek olduğunu öğrendi." } },
    prep: {
      goal: "Çocuğunuz bir canlıya ya da eşyaya düzenli olarak bakmayı dener.",
      needs: "Bir bitki ya da bakım yapılabilecek bir oyuncak bebek veya pelüş.",
      say: "“Sence bir bitkiye bir kez bakmak yeter mi?”",
      avoid: "Bakımı tamamen sizin yapmanız. Unuttuğunda kızmak.",
    },
    questions: [
      { q: "Toprak neden yine kurudu?" },
      { q: "Bakım isteyen neler biliyorsun?" },
    ],
    play: {
      title: "Küçük Bakım Sırası", minutes: 10,
      steps: [
        "Bir bitki, oyuncak bebek, pelüş ya da bakım yapılabilecek bir eşya seçin.",
        "Çocuğunuza “Buna küçük bir bakım sırası yapacağız” deyin.",
        "Birinci adımı birlikte belirleyin: bakmak. Çocuk nesneye dikkatlice baksın.",
        "İkinci adımı seçin. Örneğin az su vermek, tozunu silmek, örtüsünü düzeltmek ya da uygun yere koymak gibi.",
        "Üçüncü adımı ekleyin: biraz beklemek. 1-2 dakika birlikte başka bir şey yapıp sonra geri dönün.",
        "Tekrar yanına gelince “Şimdi yine bakalım” deyin. Çocuk bir şey fark ederse söylesin ya da göstersin.",
        "İsterse kağıda 3 küçük işaret koysun: baktım, ilgilendim, tekrar baktım.",
        "Günün sonunda bakım sırasını yeniden söyleyin: “Önce baktık, sonra ilgilendik, sonra tekrar baktık.”"
      ],
    },
    sign: { title: "Bakım Saati", text: "Bugün sabah ve akşam aynı bitkiye ya da oyuncağa birlikte küçük bir bakım yapın." },
  },
  {
    day: 55, week: 8,
    title: "Toparlama Yuva Oyunu",
    summary: "Rüzgâr esiyor ve küçük bir yuvanın dalları, yaprakları dağılıyor. Fındık “Bunu kim yaptı?” diye bakınıyor. Ama önemli olan bu mu?",
    observe: "Zorlanan birine yardımcı olmaya istek gösterdi.",
    story: { a: { scene: "Rüzgâr geçince küçük dallar ve yapraklar bir köşede karışmıştı. Fındık önce “Bunu kim yaptı?” diye bakındı. Sonra durdu. Geyik de sessizce yanına geldi. İkisi dalları ayırdı, yaprakları topladı, küçük yuva gibi duran köşeyi yeniden düzenledi. Fındık o sırada suçlu aramayı bıraktı. Çünkü bazen önemli olan önce düzeltmeye başlamaktı. O gün Fındık, merhametin bozulan şeyi birlikte toparlamak olduğunu düşündü." } },
    prep: {
      goal: "Çocuğunuz suçlu aramadan zorlanan birine yardım etmeyi dener.",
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
        "Yastık, blok, mandal, kâğıt parçası ve küçük kutu gibi malzemelerle minik bir köşe hazırlayın.",
        "Sonra o köşeyi hafifçe dağıtın. Çok büyük bir dağınıklık yapmayın. Çocuğun toparlayabileceği kadar olsun.",
        "Çocuğunuza “Burayı yeniden nasıl rahat hale getirebiliriz?” diye sorun.",
        "Önce malzemeleri ayırsın. Yastıklar bir yana, küçük parçalar bir yana, kâğıtlar bir yana gitsin.",
        "Sonra seçtiği sıraya göre yerleştirsin. İster yuva, ister dinlenme köşesi, ister küçük ev gibi kursun.",
        "Yerleştirirken acele etmemesi için arada kısa durup bakmasını söyleyin. “Sence şimdi nasıl görünüyor?” diye sorun.",
        "İş bitince oyuncak bir hayvanı ya da pelüşü o alana yerleştirin. “Şimdi burada daha rahat mı?” diye sorun.",
        "Günün sonunda çocuktan bir cümle alın: “Bugün bozulan bir yeri yeniden düzenledim.”"
      ],
    },
    sign: { title: "Yuva Kuralım", text: "Bugün dağılan bir şey olursa “Kim yaptı?” yerine “Hadi birlikte düzeltelim.” deyin." },
  },
  {
    day: 56, week: 8,
    title: "Özen İzleri Kutusu",
    summary: "Hafta boyunca Fındık birçok küçük iyilik yaptı. Ama hiçbirini göremiyor. İyiliklerin izi kalır mı?",
    observe: "Gün içinde gösterdiği küçük özenleri fark etti.",
    story: { a: { scene: "Fındık o hafta birçok küçük şey fark etmişti. Kimi zaman yavaş yürümüş, kimi zaman nazik dokunmuş, kimi zaman bir köşeyi düzeltmişti. Geyik yerde küçük izlere baktı ve gülümsedi. Fındık da düşündü: “Merhamet bazen tek bir anda olmaz. Gün içinde küçük küçük izler bırakır.” O gün Fındık, sadece bir kez değil, gün boyunca nereye özen gösterdiğini fark etmeye başladı. Bir yaprağı yerine koydu, su kabına baktı, dağılmış örtüyü düzeltti. Akşam olunca o küçük özenlerin hepsi sanki görünmeyen izler gibi arkasında kalmıştı." } },
    prep: {
      goal: "Çocuğunuz gün içinde gösterdiği küçük özenleri fark etmeyi dener.",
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
        "Küçük bir kutu, kavanoz ya da kase hazırlayın. Adını “Özen İzleri Kutusu” koyun.",
        "Yanına küçük kâğıtlar, nohut, düğme, taş ya da çıkartmalar koyun.",
        "Çocuğunuza gün içinde bir şeye özen gösterdiğinde kutuya bir tane iz bırakabileceğini söyleyin.",
        "Örnek verin ama yönlendirmeyi az tutun. Bir örtüyü düzeltmek, bitkiye bakmak, oyuncağı nazikçe yerine koymak ya da su kabını kontrol etmek gibi şeyler olabilir.",
        "Gün içinde 2-3 kez kutunun yanına dönün. “Bugün bir özen izi var mı?” diye sorun.",
        "Her iz bırakıldığında kısa bir cümle kurun. “Bunu fark ettin”, “Nazik davrandın”, “Bakıp düzelttin” gibi.",
        "Akşam kutuyu birlikte açın ya da içindekilere bakın. Her bir iz için ne olduğunu kısaca hatırlayın.",
        "Günün sonunda haftayı bağlayın: “Merhamet bazen küçük küçük görünür. Ama izleri çoğalır.”"
      ],
    },
    sign: { title: "Özen İzleri", text: "Bugün yaptığınız her küçük özen için kutuya bir düğme atın. Akşam birlikte sayın." },
  },

  /* ================= 9. HAFTA · ÖZGÜRLÜK ================= */
  {
    day: 57, week: 9,
    title: "Kendi Yolunu Seç",
    summary: "Fındık'ın önünde üç yol var: taşlı yol, çiçekli yol ve gölgeli yol. Kartal hangisini seçeceğini merak ediyor. Fındık nasıl karar verecek?",
    observe: "Kendi seçimini yaptı.",
    story: { a: { scene: "Fındık sabah yürüyüşe çıktığında önünde üç küçük yol gördü. Biri taşların yanından gidiyordu, biri çiçeklerin yanından gidiyordu, biri de gölgeli ağacın altından uzanıyordu. Kartal yukarıdan bakıp “Ben hepsini görüyorum ama bugün hangi yolu sen seçmek istersin?” dedi. Fındık biraz durdu. Yollara tek tek baktı. Taşlı yola baktı, çiçekli yola baktı, gölgeli yola baktı. Sonra gülümseyip çiçeklerin yanındaki yolu seçti. Yolda yürürken sarı bir yaprak buldu, yere düşen yumuşak bir tüy gördü ve küçük bir uğur böceğini fark etti. Kartal yanına inip “Bugün bu yolu sen seçtin” dedi. Fındık da mutlu mutlu başını salladı." } },
    prep: {
      goal: "Çocuğunuz kendi seçimini yapmayı dener.",
      needs: "Yerde üç yol için bant, ip ya da yastık.",
      say: "“Sen hangi yolu seçerdin?”",
      avoid: "Seçimini yönlendirmek. Seçtiği yolu eleştirmek.",
    },
    questions: [
      { q: "Yollar birbirinden nasıl farklı?" },
      { q: "Sen bugün neyi kendin seçtin?" },
    ],
    play: {
      title: "Kendi Yolunu Seç", minutes: 10,
      steps: [
        "Evde yere bant, ip, yastık ya da örtü kullanarak üç küçük yol hazırlayın.",
        "Yollara küçük farklar ekleyin. Birine kâğıt parçaları, birine yastık, birine oyuncak ya da kitap koyun.",
        "Çocuğunuzu yolun başına çağırın ve hemen yönlendirmeden önce üç yolu birlikte inceleyin.",
        "“İstersen önce bakabiliriz, sonra birini seçebilirsin” diyerek acele ettirmeden bekleyin.",
        "Çocuk bir yolu seçince o yolda yavaşça ilerlesin. Yürürken gördüğü şeyleri tek tek fark etmesine alan açın.",
        "Yolun sonunda küçük bir nesne saklayın. Çocuk seçtiği yolun sonunda onu bulsun ve eline alsın.",
        "İkinci turda isterse farklı bir yol daha seçmesine izin verin. Böylece seçimin değişebileceğini de yaşasın.",
        "Günün sonunda “Bugün hangi yolu sen seçtin?” diye sorun ve seçtiği yolu birkaç kelimeyle anlatmasını isteyin."
      ],
    },
    sign: { title: "Ben Seçtim", text: "Bugün giyeceği tişört ya da okuyacağınız kitap gibi küçük bir şeyi çocuğunuz seçsin ve “Ben seçtim.” desin." },
  },
  {
    day: 58, week: 9,
    title: "İsterim, İstemem",
    summary: "Kartal, Fındık'a yaprak şapka, uzun dal, küçük çanta ve yumuşak bir tüy getiriyor. Fındık hepsini istemiyor. Bunu söyleyebilir mi?",
    observe: "İstemediği bir şeyi ifade etti.",
    story: { a: { scene: "Kartal bir gün Fındık için birkaç şey getirdi. Kocaman bir yaprak şapka, uzun bir dal, küçük bir çanta ve yumuşacık bir tüy. “Bunlardan hangilerini denemek istersin?” diye sordu. Fındık önce yaprak şapkayı başına koydu ama biraz sonra çıkardı. “Bunu istemedim” dedi. Sonra küçük çantayı omzuna taktı ve onu sevdi. Uzun dala baktı ama eline almak istemedi. Yumuşak tüyü ise yanağına değdirip gülümsedi. Kartal, Fındık'ın seçtiklerine de seçmediklerine de karışmadı. Fındık o gün, bazı şeylere “İsterim”, bazı şeylere “İstemem” diyebildiğini fark etti." } },
    prep: {
      goal: "Çocuğunuz istemediği bir şeyi rahatça söylemeyi dener.",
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
        "Masaya ya da yere 4-5 farklı eşya koyun. Şapka, atkı, küçük çanta, yumuşak bez, oyuncak gibi şeyler olabilir.",
        "Çocuğunuza “Bunlara bakabiliriz, istersen bazılarını deneyebilirsin” deyin.",
        "Önce bir eşyayı eline alıp kısaca incelemesine izin verin. Nasıl hissettirdiğini hemen sormayın, önce denesin.",
        "Bir şeyi denedikten sonra “Bunu ister misin, istemez misin?” diye sade bir soru sorun.",
        "İsterseniz bir köşe “İsterim”, bir köşe “İstemem” alanı yapın ve eşyaları buna göre ayırsın.",
        "İkinci turda çocuk daha önce istemediği bir şeye yeniden bakmak isterse izin verin. İstemiyorsa zorlamayın.",
        "Etkinliği biraz uzatmak için eşyaları bir kez daha karıştırın ve yeniden seçmesini isteyin.",
        "Günün sonunda seçtiği iki şeyi ve istemediği iki şeyi gösterip “Bunları sen seçtin” diyerek kararını görünür kılın."
      ],
    },
    sign: { title: "İsterim, İstemem", text: "Bugün çocuğunuza bir şey sunarken “İster misin?” diye sorun ve cevabına saygı gösterin." },
  },
  {
    day: 59, week: 9,
    title: "Başka Türlü Yapabilirim",
    summary: "Kozalaklar sepete taşınacak. Kartal “Tek tek taşı.” diyor. Ama Fındık'ın aklına başka bir yol geliyor. Denemeli mi?",
    observe: "Kendi yöntemini denedi.",
    story: { a: { scene: "Fındık ile Kartal yerde duran birkaç hafif kozalak buldu. Bunları küçük sepete götürmeleri gerekiyordu. Kartal, “İstersen tek tek taşı” dedi. Fındık önce eline bir kozalak aldı ama sonra durdu. Bir yaprak buldu, kozalakları onun üstüne koydu ve yavaşça çekmeye başladı. Biraz sonra bunun da zor olduğunu fark etti. Bu kez iki kozalak aldı, sonra bıraktı, sonra küçük bir kutu bulup içine koydu. Kartal gülümseyip onu izledi. Fındık sonunda kendi denediği yolun daha iyi geldiğini gördü. O gün, bir işi yapmak için tek bir yol olmadığını öğrendi." } },
    prep: {
      goal: "Çocuğunuz bir işi kendi yöntemiyle yapmayı dener.",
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
        "Bir köşeye hafif nesneler koyun. Mandal, top, çorap, kâğıt topu, küçük oyuncak gibi şeyler olabilir.",
        "Başka bir köşeye bir kutu ya da sepet yerleştirin.",
        "Çocuğunuza nesneleri diğer köşeye götüreceğinizi söyleyin ama nasıl götüreceğini siz söylemeyin.",
        "Yakınına birkaç yardımcı malzeme bırakın. Kaşık, tabak, küçük kutu, bez parçası, poşet gibi şeyler olabilir.",
        "Çocuk önce bir yöntem denesin. Zor gelirse hemen düzeltmeyin, başka ne deneyebileceğini düşünmesine fırsat verin.",
        "Taşıma sırasında isterse durup kullandığı yöntemi değiştirsin. Bu değişikliği doğal kabul edin.",
        "Tüm nesneler bitince aynı oyunu ikinci kez kurun ve bu kez önceki yöntemden farklı bir yol denemek ister mi diye sorun.",
        "Günün sonunda “Bugün bunu hangi yolla taşıdın?” diyerek kendi yöntemini göstermesini isteyin."
      ],
    },
    sign: { title: "Benim Yolum", text: "Bugün bir işi (sofra kurmak, oyuncak toplamak) çocuğunuz kendi bulduğu yolla yapsın." },
  },
  {
    day: 60, week: 9,
    title: "Hazır Olunca Başlarım",
    summary: "Kartal hemen uçmak istiyor. Fındık ise önce etrafa bakmak, dinlenmek istiyor. Fındık hazır olmadan başlamalı mı?",
    observe: "Bir işe hazır olduğunda başladı ve bunu söyledi.",
    story: { a: { scene: "Kartal sabah kanatlarını açıp hemen uçmak istedi. Fındık ise önce etrafa bakmak istedi. Ağaçların sesini dinledi, yere oturdu, ayakkabısının ucuyla toprağa küçük bir çizgi yaptı. Kartal bir süre yukarıda döndü, sonra aşağı inip bekledi. Fındık biraz sonra ayağa kalktı ve “Şimdi hazırım” dedi. Birlikte yürümeye başladılar. Yolda bazen yavaşladılar, bazen hızlandılar, bazen de kısa bir an durup dinlediler. Kartal o gün Fındık'ın hemen değil, hazır olunca başladığını gördü. Fındık da kendi zamanını hissedebildi." } },
    prep: {
      goal: "Çocuğunuz bir işe hazır olduğunda başlamayı ve bunu söylemeyi dener.",
      needs: "Malzeme gerekmez. Yürüyebileceğiniz bir alan ve el çırparak tutacağınız bir ritim.",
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
        "Evde küçük bir yürüme alanı belirleyin ve el çırparak ya da masaya hafif vurarak ritim oluşturun.",
        "İlk turda çocuk ritim varken yürüsün, ritim durunca o da dursun.",
        "Sonra ritmi çok yavaş verin. Çocuğun da yavaşlamasına izin verin.",
        "Bir sonraki turda ritmi biraz hızlandırın ama çocuğu zorlamayın. Sadece fark etmesini sağlayın.",
        "Araya “Bekleme anı” ekleyin ve birkaç saniye birlikte sessizce durun.",
        "İkinci bölümde çocuğa ritmi sizin değil onun başlatmasına izin verin. Ne zaman başlayacağını kendisi seçsin.",
        "İsterse oyuna küçük görevler ekleyin. Durunca çömelmek, başlayınca iki adım atmak, beklerken nefes almak gibi.",
        "Günün sonunda “En rahat hangi hızda yürüdün?” diye sorun ve kendi zamanını fark etmesini destekleyin."
      ],
    },
    sign: { title: "Hazırım!", text: "Bugün bir işe geçmeden önce çocuğunuza “Hazır mısın?” diye sorun; hazır olunca “Hazırım!” desin." },
  },
  {
    day: 61, week: 9,
    title: "Benim Küçük Alanım",
    summary: "Fındık yerde kendine küçük bir yer hazırlıyor. Kartal gittikçe yaklaşıyor. Fındık biraz alan istiyor. Ne yapmalı?",
    observe: "Kendi alanını fark etti.",
    story: { a: { scene: "Fındık yerde kendine küçük bir yer hazırladı. İnce bir ipi yuvarlak yaptı, ortasına da yumuşak bir minder koydu. Kartal önce biraz uzaktan baktı. Sonra bir adım yaklaştı. Fındık rahatça oturmaya devam etti. Kartal biraz daha yaklaşınca Fındık elini kaldırıp “Biraz burada kal” dedi. Kartal durdu. Sonra Fındık yeniden gülümsedi ve “Şimdi biraz yaklaşabilirsin” dedi. Kartal da onun söylediği yerde durdu. Fındık o gün, bazen yakınlığın güzel olduğunu ama kendi alanını hissetmenin de önemli olduğunu fark etti." } },
    prep: {
      goal: "Çocuğunuz kendine ait alanı fark etmeyi ve bunu söylemeyi dener.",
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
        "Yere ip, bant ya da bir örtü ile küçük bir çember yapın.",
        "Çemberin içine minder, yastık ya da sevdiği küçük bir oyuncak koyun.",
        "Çocuğunuza “Burası senin küçük alanın olsun” deyin ve içine yerleşmesine izin verin.",
        "Siz önce biraz uzakta durun, sonra yavaşça bir adım yaklaşın ve “Burada rahat mısın?” diye sorun.",
        "Çocuk isterse el işaretiyle ya da sözle sizi durdursun. Söylediği yerde kalın.",
        "Bir süre sonra siz geri çekilin. Sonra çocuk isterse yeniden yaklaşmanıza izin versin.",
        "İkinci turda roller değişsin. Bu kez siz bir alan kurun ve çocuk size yaklaşsın, böylece farkı görsün.",
        "Günün sonunda “Yakın olunca mı rahat ettin, biraz uzakta olunca mı?” diye sorup beden alanını fark etmesine yardım edin."
      ],
    },
    sign: { title: "Benim Çemberim", text: "Bugün çocuğunuz biraz yalnız kalmak isterse kollarıyla bir çember yapsın; siz de alanına saygı gösterin." },
  },
  {
    day: 62, week: 9,
    title: "Bugün Buna Karar Verdim",
    summary: "Fındık'ın önünde birçok seçenek var: taş dizmek, yaprak toplamak, resim yapmak. Kartal “Bugün buna sen karar ver.” diyor. Fındık ne seçecek?",
    observe: "Birden fazla seçenek arasından karar verdi.",
    story: { a: { scene: "Fındık o sabah ne yapacağına bakmak için durdu. Önünde birkaç şey vardı. Küçük taşları dizmek, yaprakları toplamak, resim yapmak ya da oyuncakları sıralamak. Kartal yukarıdan bakıp “Hepsini görebiliyorum ama bugün hangisini seçeceğini ben söylemeyeceğim” dedi. Fındık önce birine baktı, sonra öbürüne geçti. Elini taşlara uzattı, sonra geri çekti. Biraz düşündü. Sonra yaprakları toplamak istediğine karar verdi. Seçimini yapınca işe daha kolay başladı. Kartal da “Bugün buna sen karar verdin” dedi." } },
    prep: {
      goal: "Çocuğunuz birkaç seçenek arasından karar vermeyi dener.",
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
        "Evde yapılabilecek 3 ya da 4 küçük seçenek hazırlayın. Kitap bakma, oyuncak dizme, resim yapma, çorap eşleme gibi şeyler olabilir.",
        "Her seçenek için küçük bir nesne ya da kart koyun ve hepsini yan yana yerleştirin.",
        "Çocuğunuzla birlikte seçeneklere bakın ama hangisini seçmesi gerektiğini söylemeyin.",
        "“İstersen önce hepsine bak, sonra birini seç” diyerek zaman tanıyın.",
        "Çocuk seçimini yaptıktan sonra o etkinliği sakin biçimde başlatın ve bir süre onunla kalın.",
        "İşi bitince isterse ikinci bir seçim daha yapmasına izin verin. İstemezse zorlamayın.",
        "Karar verme süresini biraz uzatmak için ortada duran seçenekleri yer değiştirin ve yeniden bakmasını sağlayın.",
        "Günün sonunda seçtiği etkinlik kartını ya da nesnesini eline alıp “Bugün buna karar verdim” demesini destekleyin."
      ],
    },
    sign: { title: "Bugünün Kararı", text: "Bugün akşam ne oynanacağına çocuğunuz karar versin; herkes onun seçimine katılsın." },
  },
  {
    day: 63, week: 9,
    title: "Benim Yerim, Senin Yerin, Ortak Yer",
    summary: "Fındık koşmak, Kartal kanatlarını açmak istiyor. İkisi de aynı yere yöneliyor. Açıklık ikisine yetecek mi?",
    observe: "Ortak alan ile kendi alanını ayırt etti.",
    story: { a: { scene: "Fındık geniş bir açıklığa geldiğinde koşmak istedi. Kartal da yere inip kanatlarını açmak istedi. Bir süre ikisi de aynı yere yöneldi. Sonra durdular. Fındık yerde küçük taşlarla bir yer çizdi. “Burası benim koşma yerim olsun” dedi. Kartal da kanatlarını açabileceği başka bir yeri gösterdi. Ortada da birlikte durabilecekleri küçük bir alan bıraktılar. Biraz sonra Fındık kendi yerinde hareket etti, Kartal kendi yerinde kanatlarını açtı. Sonra ortak yerde yan yana geldiler. O gün ikisi de hem kendi alanlarını korudu, hem birlikte olabildi." } },
    prep: {
      goal: "Çocuğunuz kendi alanı ile ortak alanı ayırt etmeyi dener.",
      needs: "Üç alan belirlemek için ip, bant, yastık ya da küçük oyuncaklar.",
      say: "“Sence burası kimin yeri olabilir?”",
      avoid: "Ortak alanı “hepsi senin” diye vermek. Alanları siz belirleyip bitirmek.",
    },
    questions: [
      { q: "İkisi aynı yere gidince ne oldu?" },
      { q: "Evde senin yerin neresi, ortak yerimiz neresi?" },
    ],
    play: {
      title: "Benim Yerim, Senin Yerin, Ortak Yer", minutes: 10,
      steps: [
        "Yerde üç bölüm hazırlayın. Bir alan çocuğun, bir alan sizin, bir alan ortak kullanım için olsun.",
        "Bu alanları ip, bant, yastık ya da küçük oyuncaklarla görünür hale getirin.",
        "Önce çocuğa kendi alanında ne yapmak istediğini sorun. Zıplamak, oturmak, oyuncak dizmek gibi bir şey seçsin.",
        "Siz de kendi alanınız için küçük bir hareket seçin. Böylece iki ayrı alanın varlığını görünür kılın.",
        "Sonra ortak alana bir nesne koyun ve birlikte orada kısa bir şey yapın. Top yuvarlama, kitap bakma ya da oyuncak yerleştirme gibi.",
        "Bir süre sonra yeniden herkes kendi alanına dönsün. Çocuk farkı yaşasın.",
        "İkinci turda alanların yerini birlikte yeniden düzenleyin. İsterse ortak alanı büyütsün ya da küçültsün.",
        "Günün sonunda “Burası benim yerim, burası senin yerin, burası ortak yer” diyerek kurduğu düzeni göstermesini isteyin."
      ],
    },
    sign: { title: "Benim, Senin, Bizim", text: "Bugün evde “benim yerim”, “senin yerin” ve “bizim yerimiz” olan yerleri birlikte gösterin." },
  },

  /* ================= 10. HAFTA · MAHREMIYET ================= */
  {
    day: 64, week: 10,
    title: "Benim Sessiz Köşem",
    summary: "Fındık evde kendine sessiz bir köşe yapıyor ve biraz tek başına oturmak istiyor. Tam o sırada Bilgi Dede geliyor. Ne olacak?",
    observe: "Kendine ait bir alan istedi.",
    story: { a: { scene: "Fındık bir gün evde kendine küçük, sakin bir köşe yapmak istedi. Bir örtü aldı, iki minder koydu ve sevdiği oyuncağını yanına yerleştirdi. Tam köşesine oturmuşken Bilgi Dede geldi. İçeri girmek için acele etmedi. Dışarıda durup baktı ve “Bu senin köşen mi?” diye sordu. Fındık başını salladı. Sonra “Biraz burada tek başıma oturacağım” dedi. Bilgi Dede da “Tamam, ben burada beklerim” dedi. Bir süre sonra Fındık gülümsedi ve “Şimdi gelebilirsin” dedi. Bilgi Dede içeri girdi. O gün Fındık, bazen insanın kendine ait küçük bir alan isteyebileceğini fark etti." } },
    prep: {
      goal: "Çocuğunuz kendine ait bir alan istemeyi ve bunu söylemeyi dener.",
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
        "Bir örtü, bir minder ya da yastık ve sevdiği küçük bir oyuncağı hazırlayın.",
        "Evde sakin bir yer seçin. Çocuğunuza “İstersen burada kendine küçük bir köşe yapabilirsin” deyin.",
        "Örtüyü serin ya da sandalyeye örtüp küçük bir alan oluşturun. Minderi içine koyun.",
        "Çocuğun sevdiği bir oyuncağı ya da kitabı bu köşeye birlikte yerleştirin.",
        "Alan hazır olunca dışarıda durun ve hemen içeri girmeyin. “Burası senin köşen mi?” diye sorun.",
        "Çocuk isterse bir süre bu köşede tek başına otursun, oyuncağına baksın ya da sessizce dursun. Bu süre kısa da olabilir, biraz uzun da olabilir.",
        "Bir süre sonra kapı çalar gibi yapın ve “Yanına gelebilir miyim?” diye sorun. Çocuk evet derse girin, hayır derse bekleyin.",
        "Etkinliğin sonunda “Bazen insanın kendine ait küçük bir köşesi olabilir” cümlesini söyleyin ve köşenin adını birlikte belirleyin."
      ],
    },
    sign: { title: "Sessiz Köşe", text: "Bugün evde çocuğunuzun sessiz köşesi olsun. Oraya girmeden önce kapıyı tıklatır gibi iki kez vurun." },
  },
  {
    day: 65, week: 10,
    title: "Önce Sor, Sonra Yaklaş",
    summary: "Bilgi Dede yerde taşlarla ve kutularla kendine bir düzen kurmuş. Fındık çok merak ediyor ve elini uzatacak gibi oluyor. Ne yapmalı?",
    observe: "Birinin alanına girmeden önce durdu ya da sordu.",
    story: { a: { scene: "Bilgi Dede yerde küçük taşlar, yapraklar ve kutularla kendine bir düzen kurmuştu. Fındık uzaktan bunu gördü ve çok merak etti. Hemen elini uzatacak gibi oldu ama sonra durdu. Biraz eğildi, baktı ve “Yanına gelebilir miyim?” diye sordu. Bilgi Dede gülümsedi. “Evet, ama yaprakları dağıtmayalım” dedi. Fındık yavaşça yaklaştı. Sonra küçük kutuya da bakmak istedi. Bu kez yine sordu: “Buna dokunabilir miyim?” Bilgi Dede “Bu kutu bana özel, sadece bakabilirsin” dedi. Fındık da kutuya dokunmadan baktı. O gün Fındık, merak etse bile önce sormanın iyi hissettirdiğini öğrendi." } },
    prep: {
      goal: "Çocuğunuz birinin alanına girmeden önce sormayı dener.",
      needs: "Blok, kutu, yaprak ya da oyuncaklarla kurulacak küçük bir düzen.",
      say: "“Başkasının eşyasına dokunmadan önce ne deriz?”",
      avoid: "İzin almadan çocuğunuzun eşyalarına dokunmak. “Hayır” cevabını yok saymak.",
    },
    questions: [
      { q: "Fındık neyi merak ediyor?" },
      { q: "Biri sormadan eşyana dokunsa ne hissedersin?" },
    ],
    play: {
      title: "Önce Sor, Sonra Yaklaş", minutes: 10,
      steps: [
        "Evde bir masa, minder üstü ya da halının bir köşesinde küçük bir düzen kurun. Bunun için blok, kutu, yaprak, kalem ya da oyuncak kullanabilirsiniz.",
        "Bu düzeni önce siz kurabilir ya da çocuğun kurmasını isteyebilirsiniz. Kurulan alanın bir kişiye ait olduğunu söyleyin.",
        "Çocuğu birkaç adım geride durdurun. “Bakabilirsin ama hemen dokunma” deyin.",
        "Şimdi birlikte üç adımı çalışın: dur, bak, sor. Her adımı yavaşça yapın.",
        "Çocuk “Yanına gelebilir miyim?” diye sorsun. Uygunsa yaklaşmasına izin verin.",
        "Sonra içindeki bir nesne için ayrıca sormasını isteyin: “Buna dokunabilir miyim?”",
        "Bazı şeylere “evet”, bazı şeylere “sadece bakabiliriz”, bazı şeylere “şimdi değil” cevabı verin. Böylece her şeyin aynı olmadığını görsün.",
        "Etkinliğin sonunda kısa bir tekrar yapın: “Bir şey merak ettiğimizde önce dururuz, bakarız, sonra sorarız.”"
      ],
    },
    sign: { title: "Önce Sorarım", text: "Bugün kimsenin eşyasına ya da odasına sormadan dokunmayın, girmeyin. Önce “Bakabilir miyim?” deyin." },
  },
  {
    day: 66, week: 10,
    title: "Yakın mı Uzak mı?",
    summary: "Fındık ile Bilgi Dede oyun oynuyor. Bilgi Dede bazen çok yaklaşıyor. Fındık geri çekiliyor. Fındık bunu nasıl söyleyebilir?",
    observe: "Rahatsız olduğu bir durumda bunu söyledi.",
    story: { a: { scene: "Fındık ile Bilgi Dede salonda oyun oynuyordu. Bilgi Dede bazen Fındık'a çok yaklaşıyor, bazen biraz uzakta duruyordu. Fındık bir an geri çekildi. Bilgi Dede hemen durdu ve “Çok mu yaklaştım?” diye sordu. Fındık “Biraz” dedi. Sonra yerde bir çizgi yaptılar. Fındık hangi uzaklığın iyi geldiğini gösterdi. Bazen yan yana durmak hoşuna gidiyordu, bazen biraz boşluk istiyordu. Bilgi Dede da buna dikkat etti. O gün Fındık, bedenine neyin iyi geldiğini fark edip söyleyebileceğini anladı." } },
    prep: {
      goal: "Çocuğunuz kendisine iyi gelen uzaklığı fark edip söylemeyi dener.",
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
        "Yere bir ip, bant ya da hayali bir çizgi belirleyin. Bu çizgi oyunun ortası olsun.",
        "Çocuğunuz bir tarafta dursun, siz ya da bir oyuncak diğer tarafta dursun.",
        "Yavaşça bir adım yaklaşın ve “Burası iyi mi?” diye sorun.",
        "Çocuk isterse “Tamam”, “Biraz uzak”, “Dur” gibi kısa cevaplar versin. Konuşmak istemezse eliyle işaret etsin.",
        "Bu oyunu birkaç kez tekrarlayın. Her seferinde farklı uzaklıklarda durun.",
        "Sonra rolleri değiştirin. Bu kez çocuk yaklaşsın, siz “Burası iyi”, “Biraz uzak olalım” gibi örnek cümleler kullanın.",
        "İsterseniz sevdiği bir oyuncakla da deneyin. Oyuncağı çok yakına, ortaya ve uzağa koyup hangisinin iyi geldiğini seçsin.",
        "Etkinliğin sonunda “Bedenimize iyi gelen uzaklığı seçebiliriz” cümlesini söyleyin."
      ],
    },
    sign: { title: "Kolum Kadar", text: "Bugün birine sarılmadan ya da yaklaşmadan önce sorun. Çocuğunuz isterse kolunu uzatıp “Bu kadar yeter.” diyebilsin." },
  },
  {
    day: 67, week: 10,
    title: "Bu Bana Ait mi Ortak mı?",
    summary: "Fındık'ın içinde tokası, taşı ve kalemi olan bir kutusu var. Bilgi Dede kutuyu çok merak ediyor. Her şey ortak mı?",
    observe: "Bir başkasının özel eşyasına saygı gösterdi.",
    story: { a: { scene: "Fındık küçük eşyalarını bir kutuya koymayı seviyordu. Toka, küçük taş, sevdiği kalem ve minik resmi o kutudaydı. Bilgi Dede kutuyu gördü ve çok merak etti. Ama kapağını hemen açmadı. Fındık kutuyu yanına aldı. Sonra yerde başka şeyler de vardı: ortak kullanılan kalemler, birlikte oynadıkları bloklar ve su şişesi. Fındık bir süre baktı. Bazı şeylerin herkesin kullanabildiği şeyler olduğunu, bazı şeylerin ise kendine ait olduğunu fark etti. Bilgi Dede da “Demek her şey aynı değil” dedi. Fındık gülümsedi. “Evet, bazı şeyleri sormadan almıyoruz” dedi." } },
    prep: {
      goal: "Çocuğunuz kendine ait eşyalarla ortak eşyaları ayırt etmeyi dener.",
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
        "Bir kutu ya da çanta hazırlayın. İçine çocuğa ait birkaç küçük eşya koyun.",
        "Ayrıca ortaya herkesin kullanabildiği birkaç eşya koyun. Örneğin ortak kalem, blok, top ya da kitap.",
        "Yere iki alan yapın. Birine “Bana Ait”, diğerine “Ortak” deyin.",
        "Eşyaları tek tek elinize alın ve çocuğa sorun: “Bu nereye gider?”",
        "Çocuk eşyaları uygun alana yerleştirsin. Kararsız kalırsa birlikte düşünün.",
        "Sonra birkaç örnek verin: “Bu bana aitse ne yaparız?”, “Bu ortaksa nasıl kullanırız?”",
        "Bir kutuya ait olan eşyalar için “Sormadan almayız” cümlesini örnek olarak söyleyin. Ortak eşyalar için “Birlikte kullanabiliriz” deyin.",
        "Etkinliğin sonunda küçük bir toplama yapın ve çocuğun kendi kutusunu kapatmasına izin verin."
      ],
    },
    sign: { title: "Özel Kutum", text: "Bugün çocuğunuzla bir “özel kutu” belirleyin. Kutuya sadece onun izniyle bakın." },
  },
  {
    day: 68, week: 10,
    title: "Şimdi Göstermem, Sonra Belki",
    summary: "Fındık bir resim yapıyor ama resmi hemen göstermek istemiyor. Bilgi Dede çok merak ediyor. Fındık göstermek zorunda mı?",
    observe: "Tek başına kalma ya da paylaşmama isteğini ifade etti.",
    story: { a: { scene: "Fındık bir resim yaptı. Resminde sadece kendisinin bildiği küçük ayrıntılar vardı. Resmi bitirince hemen göstermek istemedi. Önce biraz kendi baktı. Sonra resmi katlayıp yanına koydu. Bilgi Dede resmi merak etti ama çekip almadı. “İstersen bana sonra gösterirsin” dedi. Bir süre sonra Fındık resmi yeniden açtı. Bir kısmını gösterdi, bir kısmını göstermedi. Bilgi Dede buna saygı duydu. O gün Fındık, bazı şeyleri hemen paylaşmak istememenin normal olduğunu fark etti." } },
    prep: {
      goal: "Çocuğunuz bir şeyi paylaşıp paylaşmamaya kendisinin karar verebileceğini fark eder.",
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
        "Çocuğa bir resim kâğıdı ve boya kalemleri verin.",
        "Ona “İstersen sadece senin için bir resim yapabilirsin” deyin.",
        "Resim yaparken başında bekleyip bakmayın. Biraz alan tanıyın.",
        "Resim bittikten sonra üç seçenek sunun: “Şimdi gösterebilirsin”, “Sonra gösterebilirsin”, “Bugün göstermeyebilirsin.”",
        "Bu seçenekleri sözle ya da küçük kartlarla görünür yapın.",
        "Çocuk bir seçim yapsın. Seçimi ne olursa olsun saygıyla karşılayın.",
        "Eğer isterse resmi bir zarfa, dosyaya ya da kitabın arasına koysun. Sonra isterse yeniden çıkarıp bakabilir.",
        "Etkinliğin sonunda “Bazı şeyleri hemen paylaşmak zorunda değiliz” cümlesini sakince söyleyin."
      ],
    },
    sign: { title: "Belki Sonra", text: "Bugün çocuğunuz bir şeyi göstermek istemezse “Belki sonra.” desin; siz de bu cevaba saygı gösterin." },
  },
  {
    day: 69, week: 10,
    title: "Dur, Uzaklaş, Söyle",
    summary: "Fındık oyun oynarken hoşuna gitmeyen bir şey oluyor. Olduğu yerde donup kalıyor. Fındık ne yapmalı?",
    observe: "Bir sınırı fark edip gösterdi.",
    story: { a: { scene: "Fındık oyun oynarken hoşuna gitmeyen bir şey fark etti. Önce olduğu yerde kaldı. Sonra yüzü biraz değişti. Bilgi Dede bunu gördü ve oyunu durdurdu. Fındık bir adım geri gitti. Sonra annesine doğru yürüdü ve ne olduğunu anlattı. Annesi onu dinledi. Bilgi Dede da “Fındık kendini korudu” dedi. O gün Fındık, rahatsız olduğunda susup kalmak zorunda olmadığını öğrendi." } },
    prep: {
      goal: "Çocuğunuz rahatsız olduğunda durmayı, uzaklaşmayı ve güvendiği bir büyüğe söylemeyi dener.",
      needs: "“Dur”, “Uzaklaş” ve “Söyle” için üç kâğıt ya da durak.",
      say: "“Hoşuna gitmeyen bir şey olursa ne yapabilirsin?”",
      avoid: "Konuyu korkutucu anlatmak. Anlattığında onu suçlamak ya da sorguya çekmek.",
    },
    questions: [
      { q: "Fındık'ın yüzü neden değişti?" },
      { q: "Hoşuna gitmeyen bir şey olursa kime söylersin?" },
    ],
    play: {
      title: "Dur, Uzaklaş, Söyle", minutes: 10,
      steps: [
        "Yerde üç küçük durak hazırlayın. Birine “Dur”, birine “Uzaklaş”, birine “Söyle” deyin. İsterseniz kâğıda yazıp yere koyun.",
        "Çocuğa bu üç durağı sırayla gösterin ve ne anlama geldiklerini çok kısa anlatın.",
        "Şimdi küçük bir canlandırma yapın. Örneğin bir oyuncak çok yakına gelsin ya da istemeden oyunu bozsun.",
        "Canlandırma olur olmaz çocuk ilk durağa geçsin ve dursun.",
        "Sonra ikinci durağa geçip bir adım geri çekilsin ya da başka bir köşeye yürüsün.",
        "Son olarak üçüncü durağa geçsin ve size kısa bir cümle kursun: “İstemiyorum”, “Rahatsız oldum” ya da “Sana söylemek istiyorum.”",
        "Bu sırayı birkaç kez kısa kısa tekrar edin. Uzun tutmayın ama hareketlerin yerleşmesine izin verin.",
        "Etkinliğin sonunda üç adımı birlikte tekrar söyleyin: “Dur. Uzaklaş. Güvenli bir büyüğe söyle.”"
      ],
    },
    sign: { title: "Dur, Uzaklaş, Söyle", text: "Bugün üç adımı el işaretleriyle birlikte tekrar edin: Avuç ileri “Dur”, geri adım “Uzaklaş”, eller ağza “Söyle”." },
  },
  {
    day: 70, week: 10,
    title: "Kime Söylerim?",
    summary: "Bilgi Dede, Fındık'a üç kart getiriyor: herkese, tanıdıklara ve güvenli büyüğe söylenenler. Fındık neyi kime söyleyeceğini nasıl bilecek?",
    observe: "Kime ne söyleyeceğini ayırt etmeye başladı.",
    story: { a: { scene: "Bilgi Dede o gün Fındık'a üç küçük kart getirdi. Bir kartta herkesle paylaşılabilecek şeyler vardı. Bir kartta tanıdığı kişilerle paylaşılabilecek şeyler vardı. Bir kartta ise sadece annesi, babası ya da güvendiği bir büyükle paylaşacağı şeyler vardı. Fındık kartlara baktı. Yeni öğrendiği bir şarkıyı herkesle paylaşabileceğini düşündü. Sevdiği oyuncağını bazen arkadaşına gösterebilirdi. Ama onu rahatsız eden bir şeyi mutlaka güvenli bir büyüğe söylemesi gerektiğini anladı. Bilgi Dede başını salladı. Fındık da “Her şeyi herkesle söylemem gerekmiyor” dedi." } },
    prep: {
      goal: "Çocuğunuz neyi kime söyleyeceğini ayırt etmeye başlar.",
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
        "Üç küçük alan hazırlayın. Bunlar kutu, tabak, kâğıt ya da zarf olabilir.",
        "Birine “Herkese”, birine “Tanıdığıma”, birine “Güvenli Büyüğe” deyin.",
        "Şimdi basit örnekler söyleyin ya da küçük kartlara çizin. Örneğin: yeni şarkı, yaptığı resim, canını sıkan bir durum, düşen diş, sevdiği oyuncak, korktuğu bir şey.",
        "Her örneği söyledikten sonra çocuğa sorun: “Bunu kime söyleriz?”",
        "Çocuk kartı uygun alana koysun. Kararsız kaldığı yerlerde birlikte düşünün.",
        "Özellikle rahatsız eden, korkutan ya da kafasını karıştıran örneklerde “Bunu güvenli bir büyüğe söyleriz” cümlesini net kurun.",
        "Sonra çocuğa kendi örneklerinden bir iki tane söyleme hakkı verin. İsterse yeni kart ekleyin.",
        "Etkinliğin sonunda üç alanı yeniden gözden geçirin ve “Her şeyi herkese söylemek zorunda değiliz; bazen doğru kişiyi seçeriz” deyin."
      ],
    },
    sign: { title: "Güvendiğim Büyük", text: "Bugün çocuğunuzla birlikte güvendiği üç büyüğü sayın ve “Bunlara her şeyi söyleyebilirim.” deyin." },
  },

  /* ================= 11. HAFTA · SAĞLIKLI YAŞAM ================= */
  {
    day: 71, week: 11,
    title: "Bedenim Ne Söylüyor?",
    summary: "Fındık oyunun ortasında duruyor. Elini karnına koyuyor, sonra ağzına dokunuyor. Bedeni ona bir şey söylüyor. Ne olabilir?",
    observe: "Bedenine iyi gelen bir şeyi fark etti.",
    story: { a: { scene: "Fındık ile maymun evde minderlerle küçük bir oyun kurmuştu. Bir oraya gidiyorlar, bir buraya zıplıyorlardı. Bir süre sonra Fındık oyunu durdurdu. Elini karnına koydu, sonra ağzına dokundu, sonra da yere oturdu. Maymun ona baktı ve “Bir şey mi oldu?” dedi. Fındık hemen cevap vermedi. Biraz bekledi. Sonra “Galiba bedenim bana bir şey söylüyor” dedi. Önce acıktığını sandı. Sonra biraz daha düşündü. Ağzı kurumuştu. Su içmek istediğini fark etti. Bir bardak su içince yüzü ferahladı. Sonra bu kez biraz uzanmak istediğini de fark etti. Fındık o gün bedenini dinleyince neye ihtiyacı olduğunu daha iyi anladı." } },
    prep: {
      goal: "Çocuğunuz bedeninin ihtiyacını fark etmeyi dener.",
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
        "Bir bardak su, küçük bir minder, boş bir tabak ve ince bir battaniye hazırlayın.",
        "Bu eşyaları odanın farklı yerlerine koyun. Su içme, dinlenme, yemek ve oturma gibi küçük ihtiyaç köşeleri oluşsun.",
        "Çocuğunuza “Şimdi bedenimiz ne söylüyor oyunu oynayacağız” deyin.",
        "Birlikte odada yavaşça yürüyün, sonra durun ve “Ağzın nasıl, karnın nasıl, bedenin hızlı mı yavaş mı?” diye sorun.",
        "Çocuk isterse su bardağına gitsin, isterse mindere otursun, isterse battaniyeyi seçsin. Seçimini hemen düzeltmeyin.",
        "Seçim yaptıktan sonra kısa bir süre bekleyin ve “Şimdi bedenin nasıl hissediyor?” diye sorun.",
        "Sonra yerleri değiştirin ve oyunu bir kez daha tekrarlayın. Bu kez siz bir beden sinyali söyleyin, çocuk uygun köşeyi seçsin.",
        "Etkinliğin sonunda çocuğunuzla birlikte en çok hangi köşeye gitmek istediğini konuşun ve o köşeyi gün içinde bir süre daha hazır bırakın."
      ],
    },
    sign: { title: "Bedenim Ne Diyor?", text: "Bugün gün içinde birkaç kez durup birlikte sorun: “Bedenim şimdi ne istiyor?”" },
  },
  {
    day: 72, week: 11,
    title: "Su Durağı",
    summary: "Fındık parkurda hızlı hızlı koşuyor. Sonra yavaşlıyor, dudaklarını birbirine bastırıyor. Ağzı kurumuş. Ne yapmalı?",
    observe: "Su içmeyi kendiliğinden hatırladı.",
    story: { a: { scene: "Fındık ile maymun evin içinde mavi kurdelelerden küçük bir yol yapmıştı. Yolun sonunda yastık ada, sandalyeden köprü ve kutudan tünel vardı. Fındık önce çok hızlı yürüdü. Sonra dudaklarını birbirine bastırdı. Biraz yavaşladı. Maymun da onun peşinden gidiyordu ama Fındık eskisi kadar hızlı değildi. Tam köprünün önünde durdu ve ağzını açıp kapattı. “Ağzım biraz kurudu galiba” dedi. Maymun etrafa bakındı. Masanın üstünde bir sürahi ve bardak vardı. Fındık oraya gidip su doldurdu. Küçük yudumlarla içti. Sonra omuzlarını gevşetti. “Şimdi kendimi daha iyi hissediyorum” dedi. İkisi yolu yeniden geçti ama bu kez Fındık su içmeyi oyunun ortasında da hatırladı." } },
    prep: {
      goal: "Çocuğunuz susadığını fark edip su içmeyi hatırlamayı dener.",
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
        "Bir sürahi ya da şişe su, bir bardak ve yere yapıştırmak için birkaç parça bant hazırlayın.",
        "Yerde kısa bir yol yapın. Bantlarla başlangıç, durak ve bitiş noktaları belirleyin.",
        "Yolun ortasına bir “Su Durağı” kurun. Bardağı ve suyu çocuğun ulaşabileceği yere koyun.",
        "Çocuğunuzla birlikte yolda yürüyün. Bazen yavaş, bazen parmak ucunda, bazen kollar açık ilerleyin.",
        "Orta noktaya gelince durup “Bedenin şimdi ne istiyor olabilir?” diye sorun.",
        "Çocuk isterse kendi bardağına su doldursun. Küçük yudumlarla içmesi için acele etmeden bekleyin.",
        "Su içtikten sonra yolu bir kez daha tamamlayın. Bu kez çocuğunuz su durağına ne zaman uğramak istediğine kendi karar versin.",
        "Etkinliğin sonunda evde kolay ulaşılacak küçük bir su köşesi hazırlayın ve gün içinde ara ara oraya birlikte uğrayın."
      ],
    },
    sign: { title: "Su Molası", text: "Bugün gün içinde üç kez “Su molası!” deyip birlikte birer bardak su için." },
  },
  {
    day: 73, week: 11,
    title: "Kıpır Kıpır Yol",
    summary: "Fındık uzun süre oturup bloklarına baktı. Şimdi içinde zıplamak isteyen bir şey var. Bedeni hareket istiyor. Ne yapabilir?",
    observe: "Gün içinde hareket etmeye katıldı.",
    story: { a: { scene: "Fındık sabah uzun süre aynı yerde oturup bloklarına bakmıştı. Maymun ise kanepe kenarında kollarını sallayıp duruyordu. Bir süre sonra Fındık da omuzlarını çevirdi, ayaklarını oynattı. “İçimde zıplamak isteyen bir şey var gibi” dedi. Maymun hemen gülüp yere iki yastık koydu. Sonra bir ipin üstünden atladı, mindere bastı, sandalyenin yanından döndü. Fındık da onun peşinden geçti. İlk turda yavaş yürüdü. İkinci turda kollarını açtı. Üçüncü turda küçük bir zıplama da ekledi. Birkaç tur sonra Fındık derin bir nefes aldı. “Bedenim şimdi açıldı” dedi. Maymun da yere uzanıp güldü. İkisi o gün, beden bazen hareket isteyince bunu yapmanın ne kadar iyi geldiğini fark etti." } },
    prep: {
      goal: "Çocuğunuz bedeninin hareket ihtiyacını fark edip hareket etmeyi dener.",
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
        "İki yastık, bir minder, bir ip ya da şerit ve bir sandalye hazırlayın.",
        "Ev içinde kısa ve güvenli bir hareket yolu kurun. Yastığa basma, ipin üstünden geçme, sandalyenin etrafından dönme gibi 3-4 durak yeterlidir.",
        "Çocuğunuza “Şimdi bedenimize küçük bir hareket yolu açıyoruz” deyin.",
        "Önce siz yavaşça parkuru gösterin. Koşmadan, güvenli biçimde ilerleyin.",
        "Sonra çocuğunuz parkuru bir kez denesin. İlk turda sadece yürüsün.",
        "İkinci turda bir değişiklik ekleyin. Kollarını açmak, zıplamak, eğilmek ya da esnemek gibi.",
        "Üçüncü turun sonunda birlikte durun, ellerinizi kalbinize ya da karnınıza koyun ve “Şimdi bedenimiz nasıl?” diye sorun.",
        "Etkinliğin sonunda parkuru hemen kaldırmayın. Bir süre daha odada kalsın ve gün içinde çocuk isterse tekrar kullanabilsin."
      ],
    },
    sign: { title: "Kıpır Kıpır Dakika", text: "Bugün uzun süre oturduktan sonra birlikte bir dakika kıpır kıpır dans edin." },
  },
  {
    day: 74, week: 11,
    title: "Bakım Sırası",
    summary: "Fındık ile Maymun boya yaptıktan sonra elleri ve burunları boyaya bulanmış. Sabun, havlu, tarak ve diş fırçası karışık duruyor. Önce hangisi?",
    observe: "Gün içindeki küçük bakım rutinlerine katıldı.",
    story: { a: { scene: "Fındık ile maymun boya yapıyordu. İşleri bitince Fındık ellerine baktı. Parmaklarında boya izleri vardı. Maymun bir aynaya baktı. Burnunun ucunda da küçük bir leke kalmıştı. İkisi önce gülüştü. Sonra Fındık “Şimdi bedenimize bakım zamanı” dedi. Lavaboya gitmeden önce ne yapacaklarını düşündüler. Maymun havluyu getirdi. Fındık sabunu aldı. Sonra ellerini yıkadılar, yüzlerini sildiler, saçlarını düzelttiler. Fındık en son diş fırçasına da baktı ve “Bazı şeylerin de bir sırası var” dedi. Maymun başını salladı. O gün ikisi bakım yapmanın yalnızca kiri çıkarmak değil, bedene özen göstermek olduğunu fark etti." } },
    prep: {
      goal: "Çocuğunuz beden bakımını bir sıra içinde yapmayı dener.",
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
        "Bir havlu, sabun, tarak, diş fırçası ve küçük bir sepet hazırlayın.",
        "Bu eşyaları bir masaya ya da sandalyeye karışık şekilde yerleştirin.",
        "Çocuğunuza “Bakım sıramızı kuracağız” deyin.",
        "Birlikte eşyaları inceleyin ve “Sence hangisi önce olabilir?” diye sorun.",
        "Çocuk seçtikçe eşyaları sıraya dizin. El yıkama, yüz silme, saç tarama, diş fırçalama gibi bir akış oluşturun.",
        "Sonra bu sırayı gerçekten uygulayın. Her adım arasında acele etmeden kısa geçişler yapın.",
        "İşiniz bitince eşyaları birlikte sepete yerleştirin ve bakım köşesi oluşturun.",
        "Etkinliğin sonunda çocuğunuzdan bakım sırasını size göstermesini isteyin. İster sözle, ister işaretle, ister eşyaları yeniden dizerek anlatsın."
      ],
    },
    sign: { title: "Bakım Sırası", text: "Bugün akşam el yıkama, diş fırçalama ve tarakla bakım sırasını çocuğunuz size göstersin." },
  },
  {
    day: 75, week: 11,
    title: "Dinlenme Adası",
    summary: "Fındık ile Maymun bir oyundan ötekine koşuyor. Fındık yavaşça yere oturuyor. Maymun hemen yeni oyuna geçmek istiyor. Fındık ne yapmalı?",
    observe: "Dinlenme ile hareket arasındaki farkı yaşadı.",
    story: { a: { scene: "Fındık ile maymun sabah evin içinde bir oyundan öbürüne gidiyordu. Bir blok yaptılar, sonra top yuvarladılar, sonra da minderleri taşıdılar. Bir süre sonra Fındık konuşmayı bıraktı. Yavaşça oturdu. Ellerini dizlerine koydu. Maymun önce “Yeni oyuna geçelim mi?” dedi ama Fındık başını hafifçe salladı. “Biraz durmak istiyorum” dedi. Maymun bu kez sessizleşti. Bir battaniye getirdi. Küçük bir köşe yaptılar. Fındık battaniyenin altına girip derin bir nefes aldı. Bir süre sadece oturdular. Sonra Fındık başını kaldırdı. “Şimdi yeniden hazırım” dedi. Maymun gülümsedi. O gün ikisi, yorulunca durmanın da oyunun bir parçası olabileceğini öğrendi." } },
    prep: {
      goal: "Çocuğunuz yorulduğunda dinlenmenin de gerekli olduğunu fark eder.",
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
        "Bir battaniye, iki yastık ve sevdiği küçük bir oyuncak hazırlayın.",
        "Evde sakin bir köşe seçin. Yastıkları yerleştirip battaniyeyle küçük bir dinlenme alanı kurun.",
        "Çocuğunuza “Burası bizim dinlenme adamız” deyin.",
        "Önce birlikte odada kısa bir hareket yapın. 1-2 dakika yürüyün, esneyin ya da hafifçe zıplayın.",
        "Sonra dinlenme adasına geçin. Oturun ya da uzanın. Hemen konuşmaya başlamayın.",
        "Birlikte üç yavaş nefes alın. Nefes alırken karnın yükselmesini, verirken yavaşlamasını fark edin.",
        "Çocuğunuza “Biraz daha kalmak ister misin, yoksa hazır mısın?” diye sorun ve seçimine saygı gösterin.",
        "Etkinliğin sonunda dinlenme adasını hemen kaldırmayın. Gün içinde çocuk isterse oraya yeniden gidip kısa mola verebilsin."
      ],
    },
    sign: { title: "Dinlenme Adası", text: "Bugün yorulduğunuzda dinlenme adasına gidin ve birlikte beş yavaş nefes alın." },
  },
  {
    day: 76, week: 11,
    title: "Bedene İyi Gelen Seçim",
    summary: "Masada su ve boş bir fincan, yerde top ve battaniye var. Maymun hep hızlı seçiyor. Fındık durup düşünüyor: “Şimdi bedenime ne iyi gelir?”",
    observe: "Sağlıklı bir alışkanlığı sözle ya da işaretle gösterdi.",
    story: { a: { scene: "Fındık ile maymun bugün küçük seçimler oyunu oynuyordu. Masada iki şey vardı: bir bardak su ve boş bir fincan; yerde ise bir top ve battaniye. Maymun bazen çok hızlı karar veriyordu. Fındık ise biraz durup bakıyordu. “Şimdi bedenime ne iyi gelir?” diye düşündü. Önce suyu seçti. Sonra biraz top yuvarladı. Bir süre geçince yeniden durdu. Bu kez battaniyenin yanına oturdu. Maymun onu izledi. “Hep aynı şeyi seçmiyorsun” dedi. Fındık gülümseyip “Çünkü bedenim bazen başka şey ister” dedi. O gün ikisi, sağlıklı seçimlerin her zaman aynı olmadığını, zamana göre değişebildiğini fark etti." } },
    prep: {
      goal: "Çocuğunuz o an bedenine iyi gelecek seçimi yapmayı dener.",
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
        "İkişerli birkaç seçenek hazırlayın. Su bardağı-boş fincan, top-kitap, minder-battaniye gibi.",
        "Bu çiftleri odanın farklı yerlerine yerleştirin.",
        "Çocuğunuza “Şimdi seçim oyunu oynayacağız. Her seferinde bedenine iyi geleni seçeceksin” deyin.",
        "İlk çiftin yanına gidin ve “Şimdi hangisi bedenine daha iyi gelir gibi?” diye sorun.",
        "Çocuk bir seçim yaptıktan sonra onu kısa süre gerçekten kullansın. Suyu içsin, mindere otursun, topu yuvarlasın gibi.",
        "Sonra başka bir çifte geçin. Her seçimden önce kısa bir durma anı ekleyin.",
        "Bir turdan sonra rolleri değiştirin. Bu kez siz seçim yapın, çocuk sizin neden onu seçtiğinizi tahmin etsin.",
        "Etkinliğin sonunda o gün en iyi gelen iki seçimi birlikte hatırlayın ve bunları gün içinde tekrar ulaşılabilir halde bırakın."
      ],
    },
    sign: { title: "İyi Gelen Seçim", text: "Bugün ara öğünde iki seçenek sunun; çocuğunuz bedenine iyi geleni seçip nedenini söylesin." },
  },
  {
    day: 77, week: 11,
    title: "Sağlıklı Gün Şeridi",
    summary: "Akşam oldu. Fındık ile Maymun gün boyu bedenlerine iyi gelen neler yaptıklarını hatırlamaya çalışıyor. Bir şerit hazırlıyorlar. Neler olacak?",
    observe: "Gün akışında bedenine iyi gelen bir şeyi hatırladı.",
    story: { a: { scene: "Fındık ile maymun akşam olunca gün boyunca neler yaptıklarını konuşmaya başladı. Fındık “Sabah su içtim, sonra hareket ettim, sonra ellerimi yıkadım” dedi. Maymun da “Bir ara dinlenme adasına gitmiştik” diye ekledi. İkisi yere uzun bir kâğıt serdi. Günün başına güneş, ortasına oyun, yanına bardak, altına havlu, biraz ilerisine battaniye çizdiler. Sonra sıraya baktılar. Fındık “Sağlıklı yaşam bir tane şey değilmiş” dedi. “Gün içinde küçük küçük geliyormuş.” Maymun da kâğıdın sonuna bir ay çizdi. İkisi o gün, bedene iyi gelen şeylerin gün içine yayıldığını gördü." } },
    prep: {
      goal: "Çocuğunuz gün içinde bedenine iyi gelen şeyleri hatırlamayı dener.",
      needs: "Uzun bir kâğıt şerit, kalem ve isterseniz çıkartmalar.",
      say: "“Bugün bedenine iyi gelen neler yaptın?”",
      avoid: "Eksik kalanları hatırlatıp sitem etmek. Şeridi siz doldurmak.",
    },
    questions: [
      { q: "Fındık sabahtan beri neler yaptı?" },
      { q: "Yarın bedenin için neler yapmak istersin?" },
    ],
    play: {
      title: "Sağlıklı Gün Şeridi", minutes: 10,
      steps: [
        "Uzun bir kâğıt ya da birkaç sayfayı birleştirerek bir şerit hazırlayın. Kalem ve isterseniz küçük çıkartmalar alın.",
        "Kâğıdın en başına sabahı, ortasına günü, sonuna akşamı gösterecek basit işaretler çizin.",
        "Çocuğunuza “Bugün bedenimize iyi gelen şeyleri sıraya koyacağız” deyin.",
        "Birlikte düşünün. Su içme, hareket etme, el yıkama, dinlenme, bakım yapma gibi şeylerden hangileri bugün oldu?",
        "Her birini resimle, küçük simgeyle ya da sizin çiziminizle şeride ekleyin. Çocuğun parmağıyla göstermesi de yeterlidir.",
        "Her eklemeden sonra kısa bir cümle kurun. “Bu ne zaman olmuştu?”, “Bundan sonra ne gelmişti?” gibi.",
        "Şerit tamamlanınca baştan sona birlikte yavaşça bakın ve günün akışını yeniden anlatın.",
        "Etkinliğin sonunda şeridi görünür bir yere asın. Gün içinde çocuk isterse gelip sırayı yeniden gösterebilsin."
      ],
    },
    sign: { title: "Sağlıklı Gün Şeridi", text: "Şeridi görünür bir yere asın. Bugün su içtikçe, hareket ettikçe ya da dinlendikçe şeride bir işaret koyun." },
  },

  /* ================= 12. HAFTA · ÇALIŞKANLIK ================= */
  {
    day: 78, week: 12,
    title: "İlk Taşı Koymak",
    summary: "Fındık ile Kunduz'un önünde kutular, kâğıtlar ve küçük parçalar var. Yapılacak çok iş var ama henüz kimse başlamadı. Nereden başlanır?",
    observe: "Bir işe başlamaya istek gösterdi.",
    story: { a: { scene: "Fındık ile kunduz yerde duran kutuya, kâğıtlara ve küçük parçalara bakıyordu. Yapacakları şey daha başlamamıştı. Fındık bir süre sadece baktı. Sonra içlerinden bir kâğıdı seçti, kutunun yanına koydu ve “Ben buradan başlıyorum” dedi. Kunduz da yanına oturdu. Ortada kocaman bir iş yoktu artık. Sadece başlamış küçük bir iş vardı." } },
    prep: {
      goal: "Çocuğunuz bir işe başlamaya istek göstermeyi ve ilk adımı atmayı dener.",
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
        "Bir kutu ya da tepsi, 3-4 kâğıt, 2-3 küçük ev eşyası ve bir kalem hazırlayın.",
        "Malzemeleri çocuğun önüne karışık ama görülebilecek şekilde yerleştirin.",
        "Çocuğunuza “Bugün küçük bir işe başlayacağız. Önce sadece bakalım” deyin ve kısa bir süre birlikte malzemelere bakın.",
        "Ardından “Sence ilk hangisini seçmek istersin?” diye sorun. Çocuğun bir parça seçmesini bekleyin.",
        "Seçtiği parçayı kutunun ya da tepsinin yanına koymasını isteyin. Bu, başlangıç noktası olsun.",
        "Sonra ikinci ve üçüncü parçayı da yavaş yavaş seçip aynı alana yerleştirmesine alan açın.",
        "İsterse seçtiği parçaların yanına küçük çizgiler, noktalar ya da basit işaretler eklesin. Böylece “Başlanan İş Köşesi” oluşsun.",
        "En sonda yapılan köşeye birlikte bakın ve “Bugün ilk adımı attın, işin başladı” diyerek çalışmayı görünür kılın."
      ],
    },
    sign: { title: "İlk Adım", text: "Bugün bir işe başlarken birlikte “Buradan başlıyorum!” deyin." },
  },
  {
    day: 79, week: 12,
    title: "Adım Adım Yol",
    summary: "Fındık her şeyi aynı anda yerleştirmeye çalışıyor ve parçalar birbirine karışıyor. Nasıl yaparsa daha kolay olur?",
    observe: "Küçük bir adımı tamamladı.",
    story: { a: { scene: "Fındık ile kunduz küçük bir düzen kurmak istiyordu. Fındık önce her şeyi aynı anda koymaya çalıştı. Parçalar karıştı. Sonra durdu. Yerdeki parçaları tek tek önüne aldı. Önce birini, sonra ikincisini, sonra üçüncüsünü yerleştirdi. Kunduz sessizce sıraya baktı. Fındık işi bitirince gülümsedi: “Hepsini bir anda değil, sıra sıra yaptım.”" } },
    prep: {
      goal: "Çocuğunuz bir işi adım adım tamamlamayı dener.",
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
        "3-5 küçük oyuncak, kâğıt şerit ya da kart ve birkaç mandal hazırlayın.",
        "Yere ya da masaya soldan sağa küçük bir yol alanı belirleyin.",
        "Çocuğunuza “Bugün her şeyi sırayla yapacağız” deyin ve parçaları karışık halde önüne koyun.",
        "İlk olarak bir parçayı seçip yolun başına koymasını isteyin.",
        "Sonra ikinci parçayı bulup ilkinin yanına yerleştirsin. Her yerleştirmeden sonra kısa bir durup bakın.",
        "İsterseniz her adım için küçük kâğıtlara nokta, çizgi ya da rakam benzeri işaretler koyup sırayı görünür hale getirin.",
        "Parçaların hepsi dizildikten sonra yolu baştan sona parmağıyla takip etmesini isteyin ve “Önce bu, sonra bu” diye anlatmasına alan açın.",
        "En sonda kurduğu sıraya birlikte bakın ve “Sen adım adım ilerledin” diyerek günü kapatın."
      ],
    },
    sign: { title: "Adım Adım", text: "Bugün bir işi yaparken her adımı bitirince bir parmağınızı açın: “Bir adım, iki adım…”" },
  },
  {
    day: 80, week: 12,
    title: "Gözüm İşimde",
    summary: "Fındık parçaları ayırmaya başlıyor ama odada dikkatini çeken bir sürü şey var. Gözü sürekli işinden kayıyor. İşi yarım mı kalacak?",
    observe: "Yarım kalan işe geri döndü.",
    story: { a: { scene: "Fındık küçük parçaları ayırmak için masaya oturdu. Tam o sırada odada başka şeyler de vardı: bir yastık, bir oyuncak, açık duran bir kapı. Fındık önce etrafa baktı. Sonra küçük kasenin yanına geldi ve parçaları tek tek içine koymaya başladı. Bazen başını kaldırdı ama sonra yine elindeki işe döndü. Kunduz da yanına küçük bir tepsi getirdi. İş bitince Fındık, “Gözüm yine işime döndü” dedi." } },
    prep: {
      goal: "Çocuğunuz dikkati dağıldığında yeniden işine dönmeyi dener.",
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
        "Bir tepsi, iki küçük kap ve ayırabileceğiniz küçük materyaller hazırlayın. Örneğin düğme, büyük makarna, ponpon ya da kâğıt parçaları kullanabilirsiniz.",
        "Materyalleri tepsinin ortasına dökün ve kapları iki yana yerleştirin.",
        "Çocuğunuza “Bugün gözümüzü işimize getireceğiz” deyin.",
        "Önce parçaları birlikte inceleyin. Sonra bir özelliğe göre ayırma seçin. Örneğin büyük-küçük ya da renkli-düz gibi.",
        "Çocuk parçaları tek tek kaplara koyarken acele ettirmeyin. Arada durup tepsiye bakmasına izin verin.",
        "Bir an dikkati başka yere giderse “Hazırsan yine buradan devam edebilirsin” diyerek işe dönmesini kolaylaştırın.",
        "Kaplar dolmaya başladığında birlikte kısa kısa kontrol edin. Yanlış koyduğu bir parça varsa hemen düzeltmeyin, fark etmesine alan açın.",
        "En sonda tepsiye ve dolan kaplara birlikte bakın, “Bugün elin ve gözün işte kaldı” diyerek çalışmayı tamamlayın."
      ],
    },
    sign: { title: "Gözüm İşimde", text: "Bugün bir işe dönmesi gerektiğinde iki parmağınızı gözlerinizden işe doğru uzatın: “Gözüm işimde.”" },
  },
  {
    day: 81, week: 12,
    title: "Bir Daha Deneyelim",
    summary: "Fındık ile Kunduz kutulardan kule yapıyor. Üçüncü kutuyu koyunca kule devriliyor. Fındık bırakacak mı?",
    observe: "Denemeyi sürdürdü.",
    story: { a: { scene: "Fındık ile kunduz küçük kutulardan bir kule yapıyordu. Fındık iki kutuyu üst üste koydu. Üçüncüyü koyunca kule yana kaydı ve düştü. Fındık bir süre kuleye baktı. Kutuları hemen kenara itmedi. Birini yeniden aldı, altına daha düzgün koydu. Sonra bir daha denedi. Bu kez kule biraz daha uzun durdu. Fındık gülümseyip “Olmadı diye bırakmadım” dedi." } },
    prep: {
      goal: "Çocuğunuz olmadığında bırakmadan denemeyi sürdürmeyi dener.",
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
        "Üst üste konabilecek kutular, plastik bardaklar, bloklar ya da yumuşak küçük kaplar hazırlayın.",
        "Yere ya da masaya sakin bir alan açın ve malzemeleri çocuğun önüne koyun.",
        "Çocuğunuza “Bugün bir şey kuracağız; düşerse yeniden bakacağız” deyin.",
        "Önce 2-3 parçalık küçük bir kule ya da dizilim yapmasını isteyin.",
        "Eğer yapı düşerse hemen müdahale etmeyin. Birkaç saniye sadece bakmasına izin verin.",
        "Sonra “Sence yeniden denerken neyi değiştirmek istersin?” diye sorun. Alt parçayı büyütmek, yavaş koymak ya da sırayı değiştirmek gibi seçimler yapabilir.",
        "İlk deneme ve ikinci deneme arasında fark oluşursa bunu görünür kılın. Örneğin “Bu kez alttaki parça daha sağlam oldu” gibi sade cümleler kullanın.",
        "En sonda kurduğu yapıya birlikte bakın ve “Bugün bırakmadan bir daha denedin” diyerek günü bitirin."
      ],
    },
    sign: { title: "Bırakmadım", text: "Bugün zorlandığı bir işi yeniden denediğinde ona “Bırakmadın!” deyin." },
  },
  {
    day: 82, week: 12,
    title: "Parça Parça Tamam",
    summary: "Yerde çoraplar, kâğıtlar ve küçük parçalar dağınık duruyor. Fındık hepsine birden uzanmak istiyor. Bu iş nasıl biter?",
    observe: "Bir işi küçük parçalara bölerek tamamladı.",
    story: { a: { scene: "Fındık yerde duran dağınık şeylere baktı. Bir çorap burada, bir kâğıt orada, birkaç küçük parça da başka yerdeydi. Hepsine aynı anda uzanmak istedi ama sonra durdu. Önce çorapları eşleştirdi. Sonra kâğıtları bir araya getirdi. En son küçük parçaları topladı. Kunduz yanına oturup biten her küçük işe baktı. Fındık sonunda “Kocaman iş değilmiş, küçük küçükmüş” dedi." } },
    prep: {
      goal: "Çocuğunuz bir işi parça parça bölerek tamamlamayı dener.",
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
        "Evden üç küçük görev seçin. Örneğin çorap eşleme, kâğıt toplama ve oyuncak ayırma gibi.",
        "Bu görevleri aynı anda değil, yan yana üç küçük alan olarak hazırlayın.",
        "Çocuğunuza “Bugün büyük görünen işi küçük parçalara ayıracağız” deyin.",
        "İlk alanı seçmesini isteyin. Örneğin önce çorapları eşleştirsin.",
        "İlk küçük görev bitince kısa bir durup yapılan işe birlikte bakın. Sonra ikinci alana geçin.",
        "İkinci görevde kâğıtları bir deste yapmak, renklerine göre ayırmak ya da tek yere toplamak gibi basit bir hedef verin.",
        "Üçüncü görevde küçük oyuncakları ya da materyalleri bir kaba toplasın, isterse benzer olanları yan yana koysun.",
        "En sonda üç küçük göreve birlikte bakın ve “Sen işi parça parça tamamladın” diyerek günü kapatın."
      ],
    },
    sign: { title: "Parça Parça", text: "Bugün bir işi üçe bölün. Her parça bitince “Bir parça tamam!” deyin." },
  },
  {
    day: 83, week: 12,
    title: "Emeğimi Yerine Koyuyorum",
    summary: "Fındık ile Kunduz bir çalışma yaptılar ama ortalık kâğıt ve parçalarla dolu. Fındık işini bitirdi mi?",
    observe: "İşini bitirince malzemeleri yerine koydu.",
    story: { a: { scene: "Fındık ile kunduz küçük bir çalışma yaptıktan sonra yerde kâğıtlar, parçalar ve kaplar kaldı. Fındık önce yapılan şeye baktı. Sonra malzemeleri tek tek toplamaya başladı. Kalem bir kaba girdi, kâğıtlar üst üste kondu, küçük parçalar kutuya yerleşti. Kunduz da boş kutuyu yanında tuttu. Ortalık değişince Fındık gülümsedi: “Yaptığım şeyi şimdi daha iyi görebiliyorum.”" } },
    prep: {
      goal: "Çocuğunuz emeğinin sonunda malzemeleri yerine koyup yaptığını sahiplenmeyi dener.",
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
        "Bir kutu, bir sepet ya da küçük saklama kapları hazırlayın.",
        "Masaya ya da yere birkaç çalışma malzemesini kontrollü şekilde çıkarın. Kâğıt, kalem, küçük oyuncak, blok ya da düğme gibi şeyler olabilir.",
        "Çocuğunuza önce bu malzemelerle kısa bir mini düzen ya da küçük bir çalışma yaptırın. Örneğin kâğıtları dizsin, blokları yan yana koysun.",
        "Çalışma bittikten sonra “Şimdi emeğimize yer açalım” deyin.",
        "Malzemeleri türüne göre ayırmasını isteyin. Kalemler bir yere, kâğıtlar bir yere, küçük parçalar bir yere gitsin.",
        "İsterseniz kutulara küçük işaretler koyun. Nokta, çizgi ya da basit resimle hangi şeyin nereye gideceğini görünür hale getirin.",
        "Yerleştirme bitince çalışma alanına yeniden bakın ve önceki haliyle şimdiki halini karşılaştırın.",
        "En sonda “Bugün yaptığını korudun ve yerine koydun” diyerek çalışmayı tamamlayın."
      ],
    },
    sign: { title: "İşim Tamam", text: "Bugün bir işi bitirip malzemeleri yerine koyunca çocuğunuz başparmağını kaldırıp “İşim tamam!” desin." },
  },
  {
    day: 84, week: 12,
    title: "Emek Yolu",
    summary: "Hafta bitiyor. Fındık yaptığı işlere bakmak istiyor ama hepsi farklı yerlerde. Emeğini nasıl görebilir?",
    observe: "Emeğine dönüp baktı ve yaptıklarını anlattı.",
    story: { a: { scene: "Hafta boyunca Fındık bazen başladı, bazen sıraya koydu, bazen yeniden denedi, bazen de topladı. O gün kunduz ipi iki sandalye arasına gerdi. Fındık hafta içinde yaptığı küçük şeylere baktı. Bir kâğıt, bir düzen, bir eşleştirme, küçük bir iz... Hepsini yan yana görünce durdu. “Ben bunların hepsini yaptım” dedi. Kunduz başını salladı. O an Fındık yaptığı işi yeniden gördü." } },
    prep: {
      goal: "Çocuğunuz emeğine dönüp bakmayı ve bir süreci tamamlamayı dener.",
      needs: "Hafta içinde yapılan ürünler, bir ip ya da sergi için ayrılmış bir alan.",
      say: "“Bu hafta neler yaptın?”",
      avoid: "Ürünleri güzel-çirkin diye ayırmak. Sergiyi siz düzenleyip bitirmek.",
    },
    questions: [
      { q: "Fındık bu hafta neler yaptı?" },
      { q: "En çok hangi işinle gurur duyuyorsun?" },
    ],
    play: {
      title: "Emek Yolu", minutes: 10,
      steps: [
        "Hafta içinde yapılan küçük ürünleri, kâğıtları, eşleştirmeleri ya da o gün yeniden hazırlanabilecek benzer küçük parçaları toplayın.",
        "Odaya küçük bir sergi alanı kurun. Bir ip, sandalye arkası, duvar kenarı ya da yere ayrılmış bir alan kullanabilirsiniz.",
        "Çocuğunuza “Bugün emek yolumuza bakacağız” deyin.",
        "Toplanan parçaları tek tek önüne koyun ve her biri için kısa bir bakma zamanı verin.",
        "İsterse parçaları sıraya dizsin, isterse mandalla assın, isterse yere yol gibi yerleştirsin.",
        "Her parçayı koyarken “Burada ne yapmıştın?” diye sade sorular sorun. Uzun açıklama istemeyin.",
        "Yerleştirme bitince baştan sona birlikte gezin. Çocuk parmağıyla ya da yürüyerek kendi emek yolunu takip edebilir.",
        "En sonda “Bu hafta başladın, denedin, tamamladın ve baktın” diyerek sergiyi sakin bir kapanışla bitirin."
      ],
    },
    sign: { title: "Emek Sergisi", text: "Akşam ailece sergiyi gezin. Çocuğunuz her işini gösterip nasıl yaptığını anlatsın." },
  },

  /* ================= 13. HAFTA · DUYARLILIK ================= */
  {
    day: 85, week: 13,
    title: "Küçük Fark Dedektifi",
    summary: "Fındık oyun köşesine geliyor ve bir şeylerin değiştiğini hissediyor. Ama ne değişti? Kelebek bir minderden ötekine konuyor.",
    observe: "Çevredeki küçük değişiklikleri fark etti.",
    story: { a: { scene: "Fındık sabah oyun köşesine geldiğinde bir şeyin biraz değiştiğini fark etti. Minderlerden biri ters dönmüştü. Küçük tahta kaşık da kutunun yanında kalmıştı. Kelebek bir minderin üstüne kondu, sonra başka bir yere uçtu. Fındık etrafına yeniden baktı. “Burada küçük küçük değişiklikler var” dedi. Önce minderi düzeltti. Sonra kaşığı kutusuna koydu. Köşe yine tanıdık görünmeye başladı. Fındık o gün, bazen küçücük şeyleri fark etmenin de önemli olduğunu düşündü." } },
    prep: {
      goal: "Çocuğunuz çevresindeki küçük değişiklikleri fark etmeyi dener.",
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
        "Evde bir köşe seçin. Bir minder, bir oyuncak, bir kaşık, bir kitap ve bir kutu gibi 4–5 eşya kullanın.",
        "Çocuğunuz bakarken eşyaları kısa süre birlikte inceleyin. “Burada neler var?” diye sorun.",
        "Sonra çocuğunuz başka tarafa bakarken iki küçük değişiklik yapın. Örneğin minderi ters çevirin ve kaşığı kutunun dışına bırakın.",
        "Çocuğunuzu tekrar köşeye çağırın ve “Burada küçük bir fark var mı?” deyin.",
        "Bulduğu her farktan sonra hemen yenisine geçmeyin. Önce fark ettiği şeyi göstermesini isteyin.",
        "Bulduğu eşyayı yerine koymasına ya da düzeltmesine izin verin.",
        "İsterseniz aynı oyunu bu kez çocuk düzenlesin, siz farkları bulmaya çalışın.",
        "Etkinliğin sonunda “Bugün en zor fark ettiğin şey neydi?” diye sorup kısa bir değerlendirme yapın."
      ],
    },
    sign: { title: "Fark Dedektifi", text: "Bugün akşam bir odada küçük bir şeyin yerini değiştirin. Çocuğunuz fark edince birlikte gülün." },
  },
  {
    day: 86, week: 13,
    title: "Bugün Neye Gerek Var?",
    summary: "Pencerenin yanındaki saksının toprağı kurumuş, örtü yere sarkmış. Kimse bir şey söylemiyor. Fındık neye gerek olduğunu anlayabilir mi?",
    observe: "Bir şeyin neye ihtiyacı olduğunu fark etti.",
    story: { a: { scene: "Fındık öğleden sonra pencerenin yanına gitti. Bir saksının toprağı kuru görünüyordu. Yanındaki örtü de yere biraz sarkmıştı. Kelebek önce saksının kenarına kondu, sonra örtünün ucuna geçti. Fındık etrafına baktı. “Burada neye ihtiyaç var acaba?” diye düşündü. Önce parmağıyla toprağa dokundu. Sonra biraz su getirdi. Daha sonra yere sarkan örtüyü de düzeltti. O gün Fındık, bazı şeylerin konuşmadan da neye ihtiyaç duyduğunu anlayabildiğini fark etti." } },
    prep: {
      goal: "Çocuğunuz konuşmadan da bir şeyin neye ihtiyacı olduğunu anlamayı dener.",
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
        "Bir tepsi ya da masa üstüne 3 küçük durum hazırlayın. Örneğin kuru görünen bir saksı, açık kalmış bir kutu, yere düşmüş küçük bir bez.",
        "Yanına birkaç çözüm materyali koyun. Küçük su bardağı, bez, kapak, kaşık gibi.",
        "Çocuğunuzla birlikte hazırladığınız alana bakın ve “Burada sence bugün neye gerek var?” diye sorun.",
        "Önce sadece göstermesini isteyin. Hemen yapmasına geçmeyin.",
        "Seçimini yaptıktan sonra neden onu seçtiğini kısa bir cümleyle anlatmasına fırsat verin.",
        "Sonra seçtiği şeyi uygulamasına izin verin. Örneğin bezi alıp silsin ya da suyu dikkatlice döksün.",
        "Her durum için ayrı ayrı zaman tanıyın. Hepsini bir anda bitirmeyin.",
        "Etkinliğin sonunda “Bir şey konuşmadan da sana ne lazım dedi mi?” gibi sade bir soruyla günü kapatın."
      ],
    },
    sign: { title: "Neye Gerek Var?", text: "Bugün evde bir köşeye bakıp birlikte sorun: “Burada neye gerek var?”" },
  },
  {
    day: 87, week: 13,
    title: "Yavaş Yer, Hızlı Yer",
    summary: "Fındık halıda hoplayarak ilerliyor. Ama kitap köşesine gelince de hoplamaya devam ederse ne olur?",
    observe: "Bulunduğu yere göre hareketlerini ayarladı.",
    story: { a: { scene: "Fındık bir odadan öbür odaya giderken her yerde aynı şekilde hareket etmiyordu. Halının üstünde hoplayarak ilerledi, ama kitap köşesine gelince adımlarını yavaşlattı. Kelebek kitapların yanına gelince daha sakin uçtu. Fındık bunu fark etti. Sonra mutfak kapısının yanında da dikkatli yürüdü. “Her yerde aynı şekilde davranmıyorum” dedi. O gün Fındık, bulunduğu yere göre bazen yavaş, bazen sessiz, bazen de daha neşeli olunabileceğini gördü." } },
    prep: {
      goal: "Çocuğunuz bulunduğu yere göre davranışını ayarlamayı dener.",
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
        "Evde üç küçük alan seçin. Örneğin halı üstü, kitap köşesi ve masa yanı.",
        "Her alan için küçük bir isim koyun. “Zıp zıp yer”, “Sessiz yer”, “Dikkatli yer” gibi.",
        "Çocuğunuzla birlikte önce alanları gezin ve her yerin nasıl bir hareket istediğini birlikte deneyin.",
        "Sonra başlangıç noktasına dönün ve alanlar arasında sırayla ilerleyin.",
        "Bir alana gelince hareketini değiştirmesini isteyin. Örneğin kitap köşesinde küçük adım, halıda rahat adım gibi.",
        "İkinci turda bu kez siz bir alan adı söyleyin, çocuğunuz uygun hareketi seçsin.",
        "Üçüncü turda çocuk size yön versin; siz onun seçtiği harekete uyun.",
        "Etkinliğin sonunda “En çok hangi yerde nasıl yürümek iyi geldi?” diye sorarak farkındalığı pekiştirin."
      ],
    },
    sign: { title: "Yere Göre Adım", text: "Bugün evin farklı yerlerine girerken “Burası zıp zıp yer mi, sessiz yer mi?” diye birlikte karar verin." },
  },
  {
    day: 88, week: 13,
    title: "Nazik Eller Günü",
    summary: "Fındık ayısını sepetten hızlıca çekiyor. Ayının kulağı sepete takılıyor. Fındık durup bakıyor. Nasıl tutmalıydı?",
    observe: "Eşyalara nazik ellerle davrandı.",
    story: { a: { scene: "Fındık oyuncak sepetinden ayısını aldı. Önce hızlıca çekince ayının kulağı sepete takıldı. Fındık durdu. Kelebek ayının koluna kondu, sonra yavaşça havalandı. Fındık bu kez iki eliyle dikkatlice tuttu. Sonra kitabı da yavaşça açtı, battaniyeyi de düzce serdi. “Nazik olunca her şey daha rahat oluyor” dedi. O gün Fındık, eşyaları kullanırken elinin nasıl davrandığının da önemli olduğunu fark etti." } },
    prep: {
      goal: "Çocuğunuz eşyaları kullanırken nazik davranmayı dener.",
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
        "Bir oyuncak, bir kitap, bir battaniye ya da örtü ve bir yastık hazırlayın.",
        "Çocuğunuzla birlikte bu eşyaların yanına oturun ve “Bugün nazik eller deneyeceğiz” deyin.",
        "Önce bir eşyayı hızlıca değil, yavaşça alma denemesi yapın. Kitabı çekmeden, iki elle almayı gösterin.",
        "Sonra çocuğunuzdan oyuncağı nazikçe kaldırmasını, yerine bırakmasını isteyin.",
        "Battaniyeyi buruşturmadan açıp düzeltmesini birlikte deneyin.",
        "Kitabın sayfalarını tek tek ve yavaş çevirmesine zaman verin.",
        "İsterseniz ikinci turda “Şimdi bu eşyaya en yumuşak nasıl dokunuruz?” oyunu oynayın.",
        "Etkinliğin sonunda “Bugün elin en çok hangi eşyada nazik oldu?” diye sorup günü kapatın."
      ],
    },
    sign: { title: "Nazik Eller Günü", text: "Bugün her eşyayı yerine koyarken “Nazik eller…” diye fısıldayın." },
  },
  {
    day: 89, week: 13,
    title: "Sıra Nerede Akıyor?",
    summary: "Fındık ile Kelebek masayı hazırlayacak. Fındık peçeteyi, kaşığı ve bardağı aynı anda almak istiyor. Bir sırası olmalı mı?",
    observe: "Bir işi sırasıyla ve özenle yaptı.",
    story: { a: { scene: "Fındık ve Kelebek küçük bir hazırlık yapıyordu. Masaya peçete, kaşık ve bardak koyacaklardı. Fındık önce hepsini bir anda almak istedi. Sonra durdu. Masada bazı şeylerin bir sırayla yerleşmesinin daha kolay olduğunu fark etti. Önce peçeteyi koydu, sonra kaşığı, en son bardağı dikkatlice yerleştirdi. Araya girmeden, acele etmeden iş daha düzenli oldu. Fındık o gün, bazen akışı izleyip sırasını beklemenin işi kolaylaştırdığını gördü." } },
    prep: {
      goal: "Çocuğunuz bir işin akışını izleyip sırasıyla yapmayı dener.",
      needs: "Peçete, kaşık, bardak ve küçük bir tabak.",
      say: "“Bunları nasıl bir sırayla koysak?”",
      avoid: "Sırayı siz belirlemek. Karıştırdığında düzeltmek.",
    },
    questions: [
      { q: "Fındık hepsini aynı anda alınca ne olur?" },
      { q: "Sofrayı kurarken neyi önce koyarız?" },
    ],
    play: {
      title: "Sıra Nerede Akıyor?", minutes: 10,
      steps: [
        "Masaya yerleştirilecek 3–4 şey hazırlayın. Peçete, kaşık, bardak, küçük tabak gibi.",
        "Çocuğunuzla birlikte bunlara bakın ve “Bunları nasıl bir sırayla koysak?” diye sorun.",
        "Önce seçtiği sırayı söylemesine ya da göstermesine fırsat verin.",
        "Sonra her nesneyi tek tek taşımasını isteyin. Hepsini aynı anda almasına gerek olmadığını hatırlatın.",
        "Her nesneden sonra kısa bir durup bakma anı yapın. “Şimdi sıra hangisinde?” deyin.",
        "İkinci turda siz küçük bir görev akışı kurun. Örneğin önce peçete, sonra kaşık, sonra bardak.",
        "Üçüncü turda akışı çocuğun belirlemesine izin verin ve siz onu takip edin.",
        "Etkinliğin sonunda “Sıra olunca iş nasıl oldu?” diye sorup düzen duygusunu görünür kılın."
      ],
    },
    sign: { title: "Sıra Akışı", text: "Bugün sofrayı kurarken çocuğunuz sırayı belirlesin; herkes o sırayla yerleştirsin." },
  },
  {
    day: 90, week: 13,
    title: "Bozulanı Toparlama Yolu",
    summary: "Fındık oynarken kutudaki parçalar yere saçılıyor. Biri mindere, biri masanın altına gidiyor. Fındık ne yapmalı?",
    observe: "Dağılan bir şeyi nazikçe toparladı.",
    story: { a: { scene: "Fındık oyun oynarken kutudan birkaç parça yere saçıldı. Bir tanesi mindere, biri masanın altına gitti. Kelebek yere inip tekrar havalandı. Fındık önce etrafa baktı. “Bir şey bozulmuş gibi oldu” dedi. Sonra parçaları tek tek toplamaya başladı. Kutuyu dik tuttu, parçaları içeri yerleştirdi, minderi de düzeltti. O gün Fındık, bir şey bozulduğunda bakıp küçük küçük toparlamanın iyi geldiğini anladı." } },
    prep: {
      goal: "Çocuğunuz bozulan bir şeyi nazikçe toparlamayı dener.",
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
        "Yere kontrollü şekilde birkaç şey yerleştirin. 3 blok, 1 bez, 1 kutu kapağı gibi.",
        "Çocuğunuzla alana bakın ve “Burada düzeltilmesi gereken bir şey var mı?” diye sorun.",
        "Önce sadece göstermesini isteyin. Hemen toplamaya başlamasın.",
        "Sonra bir plan yapın. Önce hangisi, sonra hangisi gelecek birlikte belirleyin.",
        "Parçaları tek tek toplamasına izin verin. Acele etmeden, her birini yerine koysun.",
        "Kutunun kapağı açıksa kapatmasını, bez yamulduysa düzeltmesini isteyin.",
        "İsterseniz ikinci turda siz küçük bir dağınıklık hazırlayın, çocuk toparlasın; üçüncü turda çocuk hazırlasın, siz toparlayın.",
        "Etkinliğin sonunda “Toparlayınca burada ne değişti?” diye sorarak gözlem yapmasını sağlayın."
      ],
    },
    sign: { title: "Toparla, Rahatla", text: "Bugün bir şey saçılırsa birlikte toplayın ve bitince derin bir nefes alıp “Oh, rahatladık!” deyin." },
  },
  {
    day: 91, week: 13,
    title: "Sessiz İşaret Avı",
    summary: "Kelebek kimseye bir şey söylemeden uçuyor ve gittiği yerlerde küçük izler bırakıyor. Fındık bu sessiz işaretleri izleyebilir mi?",
    observe: "Sessiz bir işareti fark edip izledi.",
    story: { a: { scene: "Fındık bugün kimsenin ona bir şey söylemediği bir oyun kurdu. Kelebek bir minderin çevresinde dolandı, sonra masanın altına doğru uçtu, sonra pencerenin yanına kondu. Fındık, kelebeğin dolaştığı yerlere dikkatle baktı. Bir yerde küçük bir top, bir yerde katlanmış kâğıt, bir yerde de unutulmuş bir oyuncak vardı. Fındık hiçbir sesli ipucu duymadan hepsini tek tek buldu. “Bazen sessiz işaretler de yol gösteriyor” dedi." } },
    prep: {
      goal: "Çocuğunuz sessiz işaretleri fark edip izlemeyi dener.",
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
        "Evde 3 küçük ipucu noktası hazırlayın. Örneğin bir minderin yanına renkli kâğıt, bir masanın altına küçük ok işareti, bir örtünün ucuna mandal koyun.",
        "Bu ipuçlarının yakınına bulunacak küçük nesneler yerleştirin.",
        "Çocuğunuza “Bugün sessiz işaretleri izleyeceğiz” deyin.",
        "İlk ipucunu birlikte bulun ve sadece “Buraya bir daha bakalım mı?” gibi küçük yönlendirme yapın.",
        "Bulduğu nesneden sonra hemen diğerine geçmeyin. Nereden anladığını göstermesini isteyin.",
        "İkinci ve üçüncü ipuçlarında daha az yardım edin; kendi başına bakmasına fırsat tanıyın.",
        "Etkinliğin sonunda isterse kendi sessiz işaret oyununu kursun ve bu kez size uygulatın.",
        "Bugünü “En çok hangi işaret sana yol gösterdi?” sorusuyla bitirin."
      ],
    },
    sign: { title: "Sessiz İşaret", text: "Bugün bir kez sözsüz bir işaretle (göz kırpma, el işareti) çocuğunuza bir şey söyleyin; o da anlamaya çalışsın." },
  },
];

// Bilgi ekranı (ebeveyne yönelik)
export const INFO_INTRO = {
  bubble: "Merhaba! Ben Fındık. Değerleri keşfetmeye çıktım. Bana yardım eder misin?",
  title: "Değer Kâşifleri",
  text: "Değer Kâşifleri, Türkiye Yüzyılı Maarif Modeli temel alınarak hazırlanmış dijital bir değer uygulamasıdır. Uygulamanın kahramanı Fındık, ormandaki arkadaşlarıyla birlikte sevgi, saygı ve daha birçok değeri keşfetmeye çıkan meraklı bir sincaptır. Fındık her gün yeni bir sorunla karşılaşır ve çözümü bulmak için çocuğunuzdan yardım ister. Siz de çocuğunuzla birlikte Fındık'ın hikâyelerini izler, evde oynadığınız oyunlarla ona yardım eder ve her gün bir değeri yaşayarak keşfedersiniz.",
};

export const INFO = [
  {
    id: "kullanim",
    title: "Nasıl Kullanılır?",
    list: [
      "Günü başlatmadan önce ebeveyn ekranını tek başınıza okuyun. Günün amacını ve hazırlamanız gerekenleri orada bulacaksınız.",
      "Fındık'ın kısa hikâyesini çocuğunuzla birlikte izleyin. Hikâye bir sorunla yarım kalır ve Fındık çocuğunuzdan yardım ister.",
      "Video bitince ekrandaki soruları çocuğunuza sorun ve cevaplarını dinleyin.",
      "Telefonu bir kenara bırakıp günün oyununu birlikte oynayın. Oyunla çocuğunuz hikâyeyi kendisi tamamlar.",
      "Oyundan sonra hikâyenin sonunu izleyin, ardından günün kâşif işaretini ve evde yapılacak görevi birlikte dinleyin. Bu işareti gün boyunca birlikte kullanın.",
      "Günde bir etkinlik yapmanız önerilir. Bir günün tamamı yaklaşık 15 dakika sürer.",
      "Akşam, Rozetler ekranındaki gözlem defterinde çocuğunuzda gördüğünüz davranışı işaretleyin.",
    ],
  },
  {
    id: "yolculuk",
    title: "Yolculuk Yapısı",
    list: [
      "Değer Kâşifleri 13 hafta, toplam 91 günlük bir değer yolculuğudur.",
      "Her hafta bir değere ayrılmıştır ve 7 günlük içerikten oluşur.",
      "Her gün bir açılış videosu, evde oynanan bir oyun, kısa bir kapanış videosu ve günün kâşif işaretinden oluşur.",
      "Günler kilitli değildir; dilediğiniz günü haritadan istediğiniz zaman açabilirsiniz.",
      "Bir haftanın bütün günleri tamamlandığında o haftanın rozeti kazanılır. 13 haftanın tamamı bittiğinde çocuğunuz Değer Kâşifi rozetini kazanır.",
    ],
  },
  {
    id: "amac",
    title: "Amaç",
    body: [
      "Değer Kâşifleri'nin amacı, Türkiye Yüzyılı Maarif Modeli'nde yer alan değerleri çocukların hikâyeler ve oyunlar aracılığıyla tanımalarını, hissetmelerini ve günlük yaşamda deneyimlemelerini desteklemektir.",
      "Asıl öğrenme ekran başında değil, sizinle birlikte oynanan oyunda ve gün içindeki küçük anlarda gerçekleşir. Çocuğunuzdan doğru cevaplar beklemeniz gerekmez. Onu dinlemeniz, fikirlerine değer vermeniz ve davranışlarınızla ona örnek olmanız yeterlidir.",
    ],
  },
];

export const COPYRIGHT = ["2026 ©", "Türkiye Cumhuriyeti Millî Eğitim Bakanlığı", "Tüm Hakları Saklıdır."];
