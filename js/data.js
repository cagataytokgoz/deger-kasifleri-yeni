// Değer Kâşifleri – 14 günlük Sevgi ve Saygı programı
// Ekranda gösterilen tüm metinler bu dosyadadır. `code` alanı yalnızca iç kayıt içindir, ekranda gösterilmez.
// Bir günü açmak için: videoları assets/video/ altına koyun, günün `ready` değerini true yapın,
// `media` alanını doldurun ve sw.js içindeki DAY_ASSETS listesine dosyaları ekleyip VERSION değerini artırın.

export const WEEKS = [
  { id: 1, value: "Sevgi", friend: "Lokum" },
  { id: 2, value: "Saygı", friend: "Kestane" },
];

export const FINAL_BADGE = {
  title: "Değer Kâşifi",
  img: "assets/img/rozet/final.png",
  imgOff: "assets/img/rozet/final-gri.png",
  text: "Sevgi ve saygı yolculuğunu tamamladın.",
};

// Gün n'nin rozeti (1–13). 14. gün Değer Kâşifi rozetini verir.
export const dayBadge = (d) =>
  d.day === 14
    ? FINAL_BADGE
    : { title: d.title, img: `assets/img/rozet/g${d.day}.png`, imgOff: `assets/img/rozet/g${d.day}-gri.png`, text: d.badgeText };

export const DAYS = [
  /* ================= 1. HAFTA · SEVGİ ================= */
  {
    day: 1, week: 1, code: "D15.2.1", ready: true,
    title: "Sevgi Nasıl Görünür?",
    summary: "Fındık, ninesini sevdiğini göstermek istiyor ama nasıl göstereceğini bilmiyor.",
    observe: "Sevgisini sözsüz bir yolla gösterdi.",
    badgeText: "Sevgini farklı yollarla göstermeyi keşfettin.",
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
    media: {
      storyVideo: "assets/video/sevgi-1.mp4", storyPoster: "assets/video/sevgi-1-poster.jpg",
      closingVideo: "assets/video/sevgi-1.2.mp4", closingPoster: "assets/video/sevgi-1.2-poster.jpg",
    },
  },
  {
    day: 2, week: 1, code: "D15.2.1", ready: false,
    title: "Seni Fark Ettim",
    summary: "Lokum kulağına yeni bir papatya takmış ama kimse fark etmemiş.",
    observe: "Bir yakınında değişen ya da güzel olan bir şeyi fark edip söyledi.",
    badgeText: "Sevdiklerine dikkatle bakmayı ve fark ettiğini söylemeyi keşfettin.",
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
        "Çocuğunuz gözlerini kapatsın. Siz üzerinizde küçük bir şeyi değiştirin: tokayı çıkarın, kolunuzu kıvırın, bir çorabı ters giyin.",
        "Gözlerini açınca neyin değiştiğini bulsun. Sonra sıra ona geçsin; o değiştirsin, siz bulun.",
        "Oyunu bitirirken ona sarılıp “Bugün senin … fark ettim.” diyerek güzel bir özelliğini söyleyin.",
      ],
    },
    sign: { title: "Fark Ettim Cümlesi", text: "Akşama kadar her aile üyesi bir başkasına “Bugün senin … fark ettim.” desin." },
  },
  {
    day: 3, week: 1, code: "D15.1.2", ready: false,
    title: "Kocaman Kulaklar",
    summary: "Lokum üzgün bir şey anlatıyor ama Fındık oyununa devam ediyor.",
    observe: "Biri konuşurken elindekini bırakıp onu dinledi.",
    badgeText: "Sevdiklerini kocaman kulaklarla dinlemeyi keşfettin.",
    story: {
      a: { scene: "Ağaç evin içi. Fındık yerde bloklardan kule yapıyor. Lokum elinde kırık bir oyuncakla yaklaşıp bir şey anlatmaya başlıyor.",
        vo: ["Anlatıcı", "Lokum'un en sevdiği oyuncağı kırılmış. Bunu Fındık'a anlatmak istiyor."] },
      b: { scene: "Fındık başını kaldırmadan kuleye blok eklemeye devam ediyor. Lokum susup başını öne eğiyor. Fındık fark edip kameraya bakıyor.",
        vo: ["Fındık", "Lokum sustu. Galiba onu dinlemedim. Birini nasıl dinleriz? Bana evde gösterir misin?"] },
    },
    closing: { scene: "Fındık blokları bırakıp Lokum'a dönüyor, gözlerine bakarak dinliyor. Lokum anlatırken rahatlıyor, sonunda gülümsüyor.",
      vo: ["Fındık", "Blokları bıraktım, gözlerine baktım, kocaman kulaklarla dinledim. Lokum'un içi rahatladı."] },
    prep: {
      goal: "Çocuğunuz birini dinlemenin, ona sevgi göstermenin bir yolu olduğunu fark eder.",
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
    day: 4, week: 1, code: "D15.3.1", ready: false,
    title: "Hoş Geldin Misafir",
    summary: "Fırıncı Hurma Dede kapıyı çalıyor; Fındık misafiri nasıl karşılayacağını bilmiyor.",
    observe: "Eve gelen birini güler yüzle karşıladı ya da ona bir şey ikram etti.",
    badgeText: "Misafirini sevgiyle karşılamayı keşfettin.",
    story: {
      a: { scene: "Ağaç evin kapısı. Kapı çalınıyor. Fındık kapıyı açıyor; karşısında elinde bir sepet çörekle Hurma Dede duruyor.",
        vo: ["Anlatıcı", "Tak, tak, tak! Kapıda fırıncı Hurma Dede var. Fındık'ı ziyarete gelmiş."] },
      b: { scene: "Fındık kapıda kıpırdamadan duruyor, Hurma Dede bekliyor. Fındık kameraya dönüp kollarını açıyor.",
        vo: ["Fındık", "Bir misafir gelince ne deriz, ne yaparız? Evinden bir tabak bul ve bana göster!"] },
    },
    closing: { scene: "Fındık, Hurma Dede'yi içeri buyur ediyor, minderi gösteriyor, bir tabak fındık ikram ediyor. İkisi gülümseyerek oturuyor.",
      vo: ["Fındık", "“Hoş geldin Hurma Dede!” dedim, içeri buyur ettim, fındık ikram ettim. Misafirim çok mutlu oldu!"] },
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
    day: 5, week: 1, code: "D15.1.1", ready: false,
    title: "Barış Köprüsü",
    summary: "Fındık ile Lokum aynı salıncağa binmek isteyip küsüşüyor.",
    observe: "Bir anlaşmazlıktan sonra barışmak için adım attı.",
    badgeText: "Küsünce barışmanın yolunu bulmayı keşfettin.",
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
    day: 6, week: 1, code: "D15.2.2", ready: false,
    title: "Sevdiğime Bakarım",
    summary: "Fındık çok sevdiği çiçeği sulamayı unutmuş, çiçek solmuş.",
    observe: "Sevdiği bir şeye kendiliğinden özen gösterdi.",
    badgeText: "Sevdiğin şeylere özenle bakmayı keşfettin.",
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
      needs: "Evdeki bir bitki, evcil hayvanınız ya da çocuğunuzun sevdiği bir oyuncakla küçük bir su kabı hazırlayın.",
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
    day: 7, week: 1, code: "D15.2.1", ready: false,
    title: "Sevgi Zinciri",
    summary: "Lokum bir süreliğine uzağa gidiyor; Fındık ona bir veda hediyesi hazırlamak istiyor.",
    observe: "Sevdiklerinin adını sayıp onlara sevgisini söyledi.",
    badgeText: "Sevgini bir hediyeyle paylaşmayı keşfettin.",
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
    day: 8, week: 2, code: "D14.1.1", ready: false,
    title: "Selamın Sihri",
    summary: "Ormana yeni bir komşu geliyor: Kirpi Kestane. Fındık ona selam vermeden geçiyor.",
    observe: "Biriyle karşılaşınca kendiliğinden selam verdi.",
    badgeText: "Selam vermenin sihrini keşfettin.",
    story: {
      a: { scene: "Hurma Dede'nin fırınının önü. Kestane kutularını yeni evine taşıyor. Fındık koşarak gelip Kestane'nin önünden selam vermeden geçiyor ve fırına giriyor.",
        vo: ["Anlatıcı", "Ormana yeni bir komşu geldi: Kirpi Kestane! Fındık ise koşa koşa fırına gidiyor."] },
      b: { scene: "Kestane başını öne eğip kutusuna sarılıyor. Fındık fırının kapısında durup geri dönüyor, kameraya bakıyor.",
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
      { q: "Kestane neden üzüldü?", note: "Fındık'ın onu görmeden geçtiğini kendisi fark etsin." },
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
    day: 9, week: 2, code: "D14.2.1", ready: false,
    title: "Benim Bedenim",
    summary: "Kestane, Fındık'a sormadan çok sıkı sarılıyor; Fındık bundan hoşlanmıyor.",
    observe: "Birine dokunmadan önce izin istedi ya da kendisi için “Dur.” diyebildi.",
    badgeText: "Kendi bedenine ve başkalarının sınırlarına saygı göstermeyi keşfettin.",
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
    day: 10, week: 2, code: "D14.1.3", ready: false,
    title: "Bakabilir miyim?",
    summary: "Fındık, Kestane'nin boya kalemlerini sormadan alıyor.",
    observe: "Başkasının eşyasını almadan önce izin istedi.",
    badgeText: "Başkalarının eşyalarına izin alarak dokunmayı keşfettin.",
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
    day: 11, week: 2, code: "D14.1.2", ready: false,
    title: "Konuşma Taşı",
    summary: "Akşam sofrasında herkes aynı anda konuşuyor, kimse kimseyi duymuyor.",
    observe: "Konuşmak için sırasını bekledi, sözü kesmeden dinledi.",
    badgeText: "Sıranı bekleyerek konuşmayı ve dinlemeyi keşfettin.",
    story: {
      a: { scene: "Ağaç evde akşam sofrası. Ceviz Nine, Fındık, Kestane ve Hurma Dede masada. Hepsi aynı anda heyecanla konuşup el kol hareketi yapıyor.",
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
    day: 12, week: 2, code: "D14.2.2", ready: false,
    title: "Kendime İyi Bakarım",
    summary: "Fındık oyundan sonra çamurlu elleriyle kurabiye yemek istiyor.",
    observe: "Hatırlatma olmadan ellerini yıkadı ya da kendi bakımını üstlendi.",
    badgeText: "Kendine iyi bakmayı keşfettin.",
    story: {
      a: { scene: "Hurma Dede'nin fırını. Fındık ve Kestane çamurlu ellerle içeri giriyor. Hurma Dede tezgâha sıcak kurabiyeler koyuyor.",
        vo: ["Anlatıcı", "Fındık ile Kestane bütün gün su birikintilerinde oynadı. Şimdi karınları çok aç!"] },
      b: { scene: "Fındık kurabiyeye uzanırken ellerindeki çamuru fark ediyor, ellerine bakıp kameraya dönüyor.",
        vo: ["Fındık", "Ellerim çamur içinde! Yemekten önce ne yapmalıyım? Bana evde göster!"] },
    },
    closing: { scene: "Fındık ve Kestane lavaboda köpüklü sabunla ellerini yıkıyor, sonra temiz elleriyle kurabiyelerini alıp afiyetle yiyor.",
      vo: ["Fındık", "Ellerimizi sabunla yıkadık, yirmiye kadar saydık. Kendime iyi bakmak da bir saygı!"] },
    prep: {
      goal: "Çocuğunuz kendi bedenine bakmanın, kendine saygı göstermek olduğunu fark eder.",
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
    day: 13, week: 2, code: "D14.3.1", ready: false,
    title: "Farklıyız, Birlikteyiz",
    summary: "Uzaklardan gelen Kivi başka bir dil konuşuyor; Fındık ile Kestane onunla nasıl oynayacaklarını bilmiyor.",
    observe: "Kendisinden farklı biriyle oynadı ya da farklılıklara saygıyla yaklaştı.",
    badgeText: "Farklılıklarımıza saygı duymayı keşfettin.",
    story: {
      a: { scene: "Orman açıklığı. Elinde bir topla yeni bir kuş, Kivi geliyor ve Fındık ile Kestane'ye kendi dilinde neşeyle bir şey söylüyor.",
        vo: ["Anlatıcı", "Ormana uzaklardan yeni bir arkadaş geldi: Kivi! Kivi bambaşka bir dil konuşuyor."] },
      b: { scene: "Fındık ve Kestane birbirine şaşkınca bakıp bir adım geri çekiliyor. Kivi topuna sarılıp bekliyor. Fındık kameraya dönüyor.",
        vo: ["Fındık", "Kivi'nin dilini bilmiyoruz ama onunla oynamak istiyoruz! Aynı dili konuşmadan nasıl anlaşırız? Bana evde göster!"] },
    },
    closing: { scene: "Fındık gülümseyip topu işaret ediyor. Üçü el kol hareketleriyle anlaşıp topu birbirine atıyor, kahkahalarla gülüyor.",
      vo: ["Fındık", "Gülümsedik, el kol hareketleriyle anlaştık. Farklıyız ama birlikte oynamak çok güzel!"] },
    prep: {
      goal: "Çocuğunuz insanların farklı olabileceğini ve farklılıklara saygı duymanın birlikte olmayı kolaylaştırdığını fark eder.",
      needs: "Bir top ya da yumuşak bir oyuncak hazırlayın.",
      say: "“Kivi seninle aynı dili konuşmuyor. Onunla nasıl oynayabilirsin?”",
      avoid: "Farklılıkları gülünç bulmak. “Bizim gibi değil.” gibi ayıran sözler kullanmak.",
    },
    questions: [
      { q: "Fındık ile Kestane neden geri çekildi?", note: "Bilmediğimiz şeylerin bizi şaşırtabileceğini konuşun." },
      { q: "Aynı dili konuşmayan biriyle nasıl anlaşabiliriz?", note: "Gülümseme, işaret etme, birlikte oynama gibi fikirleri dinleyin." },
    ],
    play: {
      title: "Benzerim, Farklıyım", minutes: 10,
      steps: [
        "Ellerinizi yan yana koyun. Birlikte bir benzerlik ve bir farklılık bulun: Parmak sayısı aynı, büyüklüğü farklı.",
        "Saç rengi, en sevdiği yemek ve en sevdiği renk için de aynısını yapın. Her farklılıkta “Ne güzel!” deyin.",
        "Şimdi hiç konuşmadan, yalnızca işaretlerle ve gülümseyerek topu birbirinize atın.",
        "Başka bir dilde selam vermeyi birlikte öğrenin ve oyunun sonunda o selamla vedalaşın.",
      ],
    },
    sign: { title: "Benzerim, Farklıyım", text: "Bugün aile üyeleriniz arasında bir benzerlik ve bir farklılık bulup söyleyin." },
  },
  {
    day: 14, week: 2, code: "D2.1.2", ready: false,
    title: "Kâşif Şenliği",
    summary: "Fındık ve arkadaşları büyük bir şenlik hazırlıyor. Şenliğe sürpriz bir konuk geliyor.",
    observe: "Sevdiklerine teşekkür etti ya da sevgisini sözle söyledi.",
    badgeText: "Sevgi ve saygı yolculuğunu tamamladın.",
    story: {
      a: { scene: "Süslenmiş orman açıklığı. Fındık, Kestane ve Kivi bayrak asıyor; Hurma Dede kurabiye tepsisi getiriyor, Ceviz Nine masayı hazırlıyor.",
        vo: ["Anlatıcı", "Ormanda şenlik var! Herkes hazırlık yapıyor. Hurma Dede kurabiye bile pişirdi."] },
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
export const INFO = [
  {
    id: "hakkinda",
    title: "Değer Kâşifleri Hakkında",
    body: [
      "Değer Kâşifleri, okul öncesi dönemdeki çocuğunuzla birlikte sevgi ve saygıyı keşfetmeniz için hazırlandı. Uygulama sizin telefonunuzda çalışır; çocuğunuzla yan yana oturup birlikte kullanırsınız.",
      "Her gün, Fındık ve arkadaşlarının kısa bir hikâyesiyle başlar. Hikâye bir sorunla yarıda kalır ve Fındık, çocuğunuzdan yardım ister. Çocuğunuz sizinle oynadığı oyunla hikâyeyi tamamlar. Ardından kısa bir video, hikâyenin nasıl bittiğini gösterir.",
      "Bir gün yaklaşık 15 dakika sürer. Ekran başında geçen süre bunun küçük bir bölümüdür. Asıl öğrenme, sizinle birlikte oynanan oyunda ve gün içindeki küçük anlarda gerçekleşir.",
      "Çocuğunuzu değerlendirmeniz ya da ondan doğru cevaplar beklemeniz gerekmez. Onu dinlemeniz, fikirlerine değer vermeniz ve gün içinde davranışlarınızla ona örnek olmanız yeterlidir.",
    ],
  },
  {
    id: "kullanim",
    title: "Nasıl Kullanılır?",
    list: [
      "Günü başlatmadan önce ebeveyn ekranını tek başınıza okuyun. Günün amacını ve hazırlamanız gerekenleri orada bulacaksınız.",
      "Hikâyeyi çocuğunuzla birlikte izleyin. Video bitince ekrandaki soruları ona sorun ve cevaplarını dinleyin.",
      "Oyunun adımlarını okuyun, ardından telefonu bir kenara bırakıp oyunu birlikte oynayın.",
      "Oyun bitince hikâyenin sonunu izleyin ve günün kâşif işaretini öğrenin. Bu işareti gün boyunca birlikte kullanın.",
      "Akşam, Rozetler ekranındaki gözlem defterinde çocuğunuzda gördüğünüz davranışı işaretleyin.",
      "Günler kilitli değildir. İstediğiniz günü haritadan dilediğiniz zaman açabilir, sevdiğiniz günü tekrarlayabilirsiniz.",
    ],
  },
];

export const COPYRIGHT = "Türkiye Cumhuriyeti Millî Eğitim Bakanlığı. Tüm Hakları Saklıdır.";
