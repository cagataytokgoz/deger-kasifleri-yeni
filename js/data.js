// Değer Kâşifleri – 14 günlük Sevgi ve Saygı programı
// Ekranda gösterilen tüm metinler bu dosyadadır. `code` alanı yalnızca iç kayıt içindir, ekranda gösterilmez.
//
// VİDEOLAR kendiliğinden açılır: assets/video/ klasörüne şu adlarla koymanız yeterli.
//   1. hafta (Sevgi): sevgi-1.mp4 (açılış) ve sevgi-1.2.mp4 (kapanış) … sevgi-7.mp4 ve sevgi-7.2.mp4
//   2. hafta (Saygı): saygi-1.mp4 ve saygi-1.2.mp4 (8. gün) … saygi-7.mp4 ve saygi-7.2.mp4 (14. gün)
// ROZETLER kendiliğinden görünür: assets/img/rozet/ klasörüne rozetN.png (renkli) ve rozetNg.png (gri), N = hafta (1–13).
// Değer Kâşifi rozeti: rozetf.png ve rozetfg.png.
// KÂŞİF İŞARETİ SESLERİ kendiliğinden çalar: assets/ses/ klasörüne sevgi-1-isaret.mp3 … sevgi-7-isaret.mp3,
//   saygi-1-isaret.mp3 … saygi-7-isaret.mp3 adlarıyla koymanız yeterli.

export const WEEKS = [
  { id: 1, value: "Sevgi", slug: "sevgi", badge: { title: "Sevgi Kâşifi", text: "Sevgini farklı yollarla göstermeyi keşfettin." } },
  { id: 2, value: "Saygı", slug: "saygi", badge: { title: "Saygı Kâşifi", text: "Başkalarına ve kendine saygı göstermeyi keşfettin." } },
];
export const TOTAL_WEEKS = 13;

export const FINAL_BADGE = {
  title: "Değer Kâşifi",
  img: "assets/img/rozet/rozetf.png",
  imgOff: "assets/img/rozet/rozetfg.png",
  text: "Sevgi ve saygı yolculuğunu tamamladın.",
};

export const weekBadgeImg = (n) => ({ img: `assets/img/rozet/rozet${n}.png`, imgOff: `assets/img/rozet/rozet${n}g.png` });

// Günün videoları: haftanın kaçıncı günü olduğuna göre adlandırılır (sevgi-3.mp4, saygi-3.2.mp4 gibi).
export function signAudio(d) {
  const w = WEEKS.find((x) => x.id === d.week);
  return `assets/ses/${w.slug}-${d.day - (d.week - 1) * 7}-isaret.mp3`;
}

export function dayVideos(d) {
  const w = WEEKS.find((x) => x.id === d.week);
  const n = d.day - (d.week - 1) * 7;
  return { story: `assets/video/${w.slug}-${n}.mp4`, closing: `assets/video/${w.slug}-${n}.2.mp4` };
}

export const DAYS = [
  /* ================= 1. HAFTA · SEVGİ ================= */
  {
    day: 1, week: 1, code: "D15.2.1",
    title: "Sevgi Nasıl Görünür?",
    summary: "Fındık ninesini çok seviyor. Peki, hiç konuşmadan ona sevgisini nasıl gösterebilir?",
    observe: "Sevgisini sözsüz bir yolla gösterdi.",
    story: {
      a: { scene: "Ağaç evin içi. Ceviz Nine koltuğunda örgü örüyor. Fındık kapıdan girip ninesine sevgiyle bakıyor.",
        vo: ["Anlatıcı", "Fındık ninesini çok seviyor. Bugün bunu ona göstermek istiyor."] },
      b: { scene: "Fındık ninesine doğru bir adım atıyor, duraksıyor, sonra kameraya dönüp omuz silkiyor.",
        vo: ["Fındık", "Ama nasıl? Hiç konuşmadan sevgini nasıl gösterirsin? Bana evde göster!"] },
    },
    closing: { scene: "Fındık ninesinin yanına oturuyor, elini tutup üç kez sıkıyor. Ceviz Nine gülümseyip ona sarılıyor.",
      vo: ["Fındık", "Senin gösterdiğin gibi yaptım! Ninemin elini üç kez sıktım. Ninem hemen anladı: Seni seviyorum!"] },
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
      a: { scene: "Orman açıklığı. Lokum kulağına taktığı papatyayla sevinçle zıplayarak Fındık'ın yanına geliyor. Fındık topuyla oynuyor, başını kaldırmıyor.",
        vo: ["Anlatıcı", "Lokum bugün çok heyecanlı. Kulağında küçük bir sürpriz var."] },
      b: { scene: "Lokum'un kulakları düşüyor, üzgün bir şekilde kenara oturuyor. Fındık durup Lokum'a bakıyor, sonra kameraya dönüyor.",
        vo: ["Fındık", "Lokum neden üzgün? Bugün onda bir şey değişmiş. Sen de evde dikkatle bakıp bulabilir misin?"] },
    },
    closing: { scene: "Fındık papatyayı gösterip gülümsüyor. Lokum'un kulakları havaya kalkıyor, ikisi el ele zıplıyor.",
      vo: ["Fındık", "Buldum! Kulağında bir papatya var! Fark edilmek Lokum'u çok sevindirdi."] },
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
    summary: "Lokum'un oyuncağı kırılmış ve bunu Fındık'a anlatmak istiyor. Ama Fındık onu dinlemiyor.",
    observe: "Biri konuşurken elindekini bırakıp onu dinledi.",
    story: {
      a: { scene: "Ağaç evin içi. Fındık yerde bloklardan kule yapıyor. Lokum elinde kırık bir oyuncakla yaklaşıp bir şey anlatmaya başlıyor.",
        vo: ["Anlatıcı", "Lokum'un en sevdiği oyuncağı kırılmış. Bunu Fındık'a anlatmak istiyor."] },
      b: { scene: "Fındık başını kaldırmadan kuleye blok eklemeye devam ediyor. Lokum susup başını öne eğiyor. Fındık fark edip kameraya bakıyor.",
        vo: ["Fındık", "Lokum sustu. Galiba onu dinlemedim. Birini nasıl dinleriz? Bana evde gösterir misin?"] },
    },
    closing: { scene: "Fındık blokları bırakıp Lokum'a dönüyor, gözlerine bakarak dinliyor. Lokum anlatırken rahatlıyor, sonunda gülümsüyor.",
      vo: ["Fındık", "Blokları bıraktım, gözlerine baktım, kocaman kulaklarla dinledim. Lokum'un içi rahatladı."] },
    prep: {
      goal: "Çocuğunuz birini dikkatle dinlemenin de sevgi göstermenin bir yolu olduğunu fark eder.",
      needs: "Malzeme gerekmez. Telefonunuzu ve oyuncakları bir kenara bırakın.",
      say: "“Biri seni dinlediğinde nasıl anlarsın?”",
      avoid: "Çocuğunuz anlatırken telefona bakmak. Sözünü bitirmesini beklemeden cevap vermek.",
    },
    questions: [
      { q: "Lokum neden sustu?", note: "Fındık'ın onu dinlemediğini kendisi fark etsin." },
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
    summary: "Kapıda Bilgi Dede var. Fındık misafirini nasıl karşılayacağını bilmiyor.",
    observe: "Eve gelen birini güler yüzle karşıladı ya da ona bir şey ikram etti.",
    story: {
      a: { scene: "Ağaç evin kapısı. Kapı çalınıyor. Fındık kapıyı açıyor; karşısında elinde bir sepet çörekle kaplumbağa Bilgi Dede duruyor.",
        vo: ["Anlatıcı", "Tak, tak, tak! Kapıda Bilgi Dede var. Fındık'ı ziyarete gelmiş."] },
      b: { scene: "Fındık kapıda kıpırdamadan duruyor, Bilgi Dede bekliyor. Fındık kameraya dönüp kollarını açıyor.",
        vo: ["Fındık", "Bir misafir gelince ne deriz, ne yaparız? Evinden bir tabak bul ve bana göster!"] },
    },
    closing: { scene: "Fındık, Bilgi Dede'yi içeri buyur ediyor, minderi gösteriyor, bir tabak fındık ikram ediyor. İkisi gülümseyerek oturuyor.",
      vo: ["Fındık", "“Hoş geldin Bilgi Dede!” dedim, içeri buyur ettim, fındık ikram ettim. Misafirim çok mutlu oldu!"] },
    prep: {
      goal: "Çocuğunuz evine gelen birini sevgiyle karşılamanın yollarını dener.",
      needs: "Bir tepsi ya da tabak, ikramlık birkaç meyve ve misafir olacak bir oyuncak hazırlayın.",
      say: "“Bize misafir geldiğinde onu nasıl mutlu edebiliriz?”",
      avoid: "Ne söyleyeceğini ezberletmek. Utandığında onu zorlamak.",
    },
    questions: [
      { q: "Fındık kapıda neden öyle duruyor?", note: "Ne yapacağını bilmediğini kendisi söylesin." },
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
    summary: "İki arkadaş, bir salıncak! İkisi de binmek isteyince Fındık ile Lokum birbirlerine küsüyor.",
    observe: "Bir anlaşmazlıktan sonra barışmak için adım attı.",
    story: {
      a: { scene: "Orman açıklığı. Ağaç dalına asılı tek bir salıncak var. Fındık ve Lokum aynı anda koşup salıncağın iki ipini birden tutuyor.",
        vo: ["Anlatıcı", "Salıncak bir tane, arkadaşlar iki tane. İkisi de hemen binmek istiyor."] },
      b: { scene: "İkisi kollarını kavuşturup sırt sırta dönüyor. Fındık bir süre sonra omzunun üzerinden kameraya bakıyor.",
        vo: ["Fındık", "Küsüştük ama hiç hoşuma gitmedi. İki yastık bul, aramıza bir barış köprüsü kuralım!"] },
    },
    closing: { scene: "Fındık Lokum'u salıncakta sallıyor, sonra yer değiştiriyorlar. İkisi kahkahalarla gülüyor.",
      vo: ["Fındık", "Senin bulduğun yolu denedik: Sırayla bindik, birbirimizi salladık. Barışınca salıncak daha eğlenceli!"] },
    prep: {
      goal: "Çocuğunuz küsmenin ardından barışmanın yollarını arar.",
      needs: "İki yastık ya da minder hazırlayın.",
      say: "“Sence Fındık ile Lokum nasıl barışabilir?”",
      avoid: "Kimin haklı olduğunu söylemek. Barışmayı “Özür dile!” diye emirle istemek.",
    },
    questions: [
      { q: "Fındık ile Lokum neden küstü?", note: "Olanı kendi sözleriyle anlatmasına izin verin." },
      { q: "Sence nasıl barışabilirler?", note: "Önerdiği çözümü oyunda birlikte deneyin." },
    ],
    play: {
      title: "Barış Köprüsü", minutes: 10,
      steps: [
        "İki yastığı yere yan yana koyun. Bu sizin barış köprünüz olsun. Siz bir ucunda, çocuğunuz öbür ucunda durun.",
        "Biriniz Fındık, biriniz Lokum olsun. Sırayla “Ben … olunca üzüldüm.” diyerek duygunuzu söyleyin.",
        "Her duygu söylendiğinde bir adım öne çıkın. Ortada salıncak sorununa birlikte bir çözüm bulun.",
        "Köprünün ortasında buluşunca serçe parmaklarınızı birleştirip “Barıştık!” deyin.",
      ],
    },
    sign: { title: "Barış Parmakları", text: "Bugün küçük bir kırgınlık olursa serçe parmaklarınızı birleştirip “Barıştık!” deyin." },
  },
  {
    day: 6, week: 1, code: "D15.2.2",
    title: "Sevdiğime Bakarım",
    summary: "Fındık bütün gün oyun oynadı ve çiçeğini sulamayı unuttu. Çiçeğin yaprakları soldu.",
    observe: "Sevdiği bir şeye kendiliğinden özen gösterdi.",
    story: {
      a: { scene: "Ağaç evin içi, pencere önünde boynu bükük bir çiçek. Fındık içeri neşeyle girip oyuncaklarını bırakıyor.",
        vo: ["Anlatıcı", "Fındık bütün gün oynadı. Penceredeki çiçek ise onu bekledi."] },
      b: { scene: "Fındık solmuş çiçeği görüp yanına gidiyor, yaprağına dokunuyor. Üzgün yüzle kameraya dönüyor.",
        vo: ["Fındık", "Çiçeğimi çok seviyorum ama ona bakmayı unuttum. Sen evde sevdiğin bir şeye nasıl bakarsın?"] },
    },
    closing: { scene: "Fındık küçük bir kovayla çiçeği suluyor, çiçek yavaşça doğruluyor. Fındık sevinçle ellerini çırpıyor.",
      vo: ["Fındık", "Sen de sevdiğin bir şeye baktın, değil mi? Ben de her sabah çiçeğimi sulayacağım. Sevmek, bakmak demek!"] },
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
      a: { scene: "Orman açıklığı. Lokum küçük bir bavulun yanında duruyor. Fındık ve Ceviz Nine onu izliyor; Fındık'ın elinde renkli kâğıt şeritler var.",
        vo: ["Anlatıcı", "Lokum bir süreliğine büyükannesinin yanına gidiyor. Fındık ona bir veda hediyesi vermek istiyor."] },
      b: { scene: "Fındık kâğıt şeritleri evirip çeviriyor, ne yapacağını bilemiyor. Kameraya dönüp şeritleri gösteriyor.",
        vo: ["Fındık", "Her şeride bir sevgi koyup bir zincir yapsak? Evde kâğıt bul, bana yardım et!"] },
    },
    closing: { scene: "Fındık uzun bir kâğıt zinciri Lokum'un boynuna takıyor. Lokum bavulunu alıp el sallayarak uzaklaşıyor; Fındık ve Ceviz Nine el sallıyor.",
      vo: ["Fındık", "Her halka bir sevgi! Lokum zinciri yanına aldı. Hoşça kal Lokum, yine görüşeceğiz!"] },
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
    closing: { scene: "Ağaçların arasından boynunda sevgi zinciriyle Lokum çıkıyor. Herkes sevinçle onu karşılıyor; Fındık önce soruyor, sonra Lokum'a sarılıyor.",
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
];

// Bilgi ekranı (ebeveyne yönelik)
export const INFO_INTRO = {
  bubble: "Merhaba! Ben Fındık. Değerleri keşfetmeye çıktım. Bana yardım eder misin?",
  title: "Değer Kâşifleri",
  text: "Fındık, ormandaki arkadaşlarıyla birlikte sevgi, saygı ve daha birçok değeri keşfetmeye çıkan meraklı bir sincap. Her gün yeni bir sorunla karşılaşıyor ve çözümü bulmak için çocuğunuzdan yardım istiyor. Siz de çocuğunuzla birlikte Fındık'ın hikâyelerini izliyor, evde oynadığınız oyunlarla ona yardım ediyor ve her gün bir değeri yaşayarak keşfediyorsunuz.",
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
      "Oyundan sonra hikâyenin sonunu izleyin, ardından günün kâşif işaretini birlikte dinleyin. Bu işareti gün boyunca birlikte kullanın.",
      "Günde bir etkinlik yapmanız önerilir. Bir günün tamamı yaklaşık 15 dakika sürer.",
      "Akşam, Rozetler ekranındaki gözlem defterinde çocuğunuzda gördüğünüz davranışı işaretleyin.",
    ],
  },
  {
    id: "yolculuk",
    title: "Yolculuk Yapısı",
    list: [
      "Değer Kâşifleri 13 hafta, toplam 91 günlük bir değer yolculuğudur. Şu anda ilk iki haftanın içerikleri hazır; diğer haftalar yakında eklenecek.",
      "Her hafta bir değere ayrılır ve 7 günlük içerikten oluşur.",
      "Her gün bir açılış videosu, evde oynanan bir oyun ve kısa bir kapanış videosundan oluşur.",
      "Günler kilitli değildir; dilediğiniz günü haritadan istediğiniz zaman açabilirsiniz.",
      "Bir haftanın bütün günleri tamamlanınca o haftanın rozeti kazanılır.",
    ],
  },
  {
    id: "amac",
    title: "Amaç",
    body: [
      "Çocukların değerleri hikâyeler ve oyunlar aracılığıyla tanımalarını, hissetmelerini ve günlük yaşamda deneyimlemelerini desteklemek.",
      "Asıl öğrenme ekran başında değil, sizinle birlikte oynanan oyunda ve gün içindeki küçük anlarda gerçekleşir. Çocuğunuzdan doğru cevaplar beklemeniz gerekmez. Onu dinlemeniz, fikirlerine değer vermeniz ve davranışlarınızla ona örnek olmanız yeterlidir.",
    ],
  },
];

export const COPYRIGHT = ["2026 ©", "Türkiye Cumhuriyeti Millî Eğitim Bakanlığı", "Tüm Hakları Saklıdır."];
