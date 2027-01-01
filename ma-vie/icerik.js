/* MA VIE içerik dosyası.
   Yazı değiştirmek, not eklemek ya da bir notu başka yere taşımak için yalnızca bu dosya değişir.
   Boş bırakılan alan sayfada hiç görünmez. */
window.MAVIE = {
  // en, boy: gerçek ölçü. not: çerçevenin altındaki satır. arka: fotoğrafın arkasındaki gizli not (gizliNotlar içindeki sıra).
  fotolar: [
    { id: "01", en: 1086, boy: 1448, not: "Benim Zehra’m." },
    { id: "02", en: 900,  boy: 1600, not: "En sevdiğim manzara: sen.", arka: 7 },
    { id: "03", en: 1200, boy: 1600, not: "mon amour" },
    { id: "04", en: 1200, boy: 1600, not: "" },
    { id: "05", en: 1200, boy: 1600, not: "Seninle her yol güzel." },
    { id: "06", en: 900,  boy: 1600, not: "" },
    { id: "07", en: 945,  boy: 1477, not: "Omzun, en huzurlu yerim." },
    { id: "09", en: 1200, boy: 1600, not: "Elin, elimde." },
    { id: "10", en: 1200, boy: 1600, not: "Gökyüzü bile sana bakıyor." },
    { id: "11", en: 1600, boy: 1200, not: "Karanlıkta bile ışığım sensin." },
    { id: "12", en: 1200, boy: 1600, not: "ma chérie" },
    { id: "13", en: 1600, boy: 900,  not: "Bir tanem. Hep böyle kal.", arka: 5 },
    { id: "14", en: 1600, boy: 900,  not: "" },
    { id: "15", en: 1200, boy: 1599, not: "" },
    { id: "16", en: 1200, boy: 1600, not: "" },
    { id: "17", en: 1200, boy: 1600, not: "" }
  ],

  // bitince: film bitince açılan gizli notun sırası
  filmler: [
    { id: 1, en: 576, boy: 1024, ad: "", not: "" },
    { id: 3, en: 464, boy: 832,  ad: "", not: "" },
    { id: 4, en: 576, boy: 1024, ad: "", not: "" },
    { id: 5, en: 576, boy: 1024, ad: "", not: "" },
    { id: 6, en: 576, boy: 1024, ad: "", not: "" },
    { id: 7, en: 576, boy: 1024, ad: "", not: "Gökyüzü bile sana bakıyor.", bitince: 6 },
    { id: 8, en: 576, boy: 768,  ad: "", not: "" },
    { id: 9, en: 576, boy: 1024, ad: "", not: "" }
  ],

  // cerceve: ceviz, fildisi ya da sampanya. gizli: çerçevenin kenarına sıkıştırılan gizli not.
  hikaye: [
    { foto: "02", cerceve: "ceviz",    ad: "Bir düğünde karşılaştık.", yazi: "O masmavi gözlerin, olgunluğun ve tatlı bebek hallerin bir aradaydı.", gizli: 1 },
    { foto: "03", cerceve: "sampanya", ad: "İlk “seni seviyorum”", yazi: "Söylemeden önce içimden kaç kez tekrar ettim, bilemezsin. Söyledikten sonra ise hiç susmak istemedim." },
    { foto: "11", cerceve: "ceviz",    ad: "Gece yarısı konuşmaları", yazi: "“Hadi artık uyuyalım” deyip bir saat daha konuştuğumuz geceler. En sevdiğim saatler onlar.", gizli: 2 },
    { foto: "17", cerceve: "fildisi",  ad: "Bizim şakalarımız", yazi: "Kimsenin anlamadığı, sadece ikimizin güldüğü o şeyler. Bizim gizli dilimiz." },
    { foto: "16", cerceve: "ceviz",    ad: "İlk karşılaşmadan son ana kadar", yazi: "Hiçbir buluşmayı unutamıyorum.", zarf: "gulumse" }
  ],

  // Dört mektup. yazi: büyük mektup; notlar: zarftan çıkan küçük katlanmış notlar (Emir'in sözleri, harfi harfine).
  mektuplar: [
    { id: "ozlem", ad: "Seni özlediğimde", baslik: "keşke şu an yanımda olsan…", yazi: [
      "Bir tanem,",
      "Ayda yalnızca birkaç gün izne çıkıyorsun. Gidince seni çok özlüyorum. Yanımdayken bile, iki dakika sessiz kalsan bile.",
      "Özlemenin güzel bir şey olabileceğini senden öğrendim; çünkü özlediğim şey hep geri geliyor.",
      "Gece uyumadan önce aklımdan geçen son şey sensin. Ay’a bakınca bile “şu an o da görüyor mu acaba” diye düşünüyorum.",
      "Tu me manques." ],
      notlar: [
      "bazen sana anlatacak o kadar çok şeyim oluyor ki ama anlatırken bile yanımda olmanı istiyorum",
      "sesini duymak güzel ama keşke telefonu kapattıktan sonra da yanımda kalabilsen",
      "bazen hiçbir şey yapmadan sadece yanında oturmayı bile o kadar çok istiyorum ki",
      "sana sarılmayı özledim zehra’m hem de öyle böyle değil",
      "keşke mesafeler biraz daha insaflı olsa da istediğim an yanına gelebilsem",
      "seninle konuştuğum günün en güzel kısmı oluyor ama kapattıktan sonra özlemin yine başlıyor",
      "bazen tek istediğim başımı sana yaslayıp hiçbir şey düşünmeden biraz seninle kalmak" ] },
    { id: "sevgi", ad: "Sende sevdiğim şeyler", baslik: "sana neden bu kadar aşığım biliyor musun?", yazi: [
      "Bir tanem,",
      "Seni seviyorum, ama bu kelime bazen bana küçük geliyor. Çünkü sevmek sadece güzel günlerde yan yana olmak değil; yorulduğunda sabretmek, sustuğunda anlamak, güldüğünde o kahkahaya ortak olmak demek.",
      "Telefonumda adını görünce hâlâ heyecanlanıyorum. Zamanla alışırım sandım, alışmadım. Umarım hiç alışmam.",
      "Je t’aime, Zehra." ],
      notlar: [
      "senin sadece güzel olduğunu söylemek yetmiyor çünkü ben sende güzelliğinden çok daha fazlasını seviyorum",
      "bazen bir konuşma şeklin, bazen söylediğin küçücük bir şey bütün gün aklımda kalıyor",
      "sen farkında olmasan da benim için çok özel olan o kadar çok huyun var ki",
      "seninle konuşurken kendimi başka hiçbir yerde hissetmediğim kadar yakın hissediyorum",
      "en sevdiğim şeylerden biri de senin benim Zehra’m olman",
      "bazen sana bakıp gerçekten bu kız benim hayatımda diye düşünüyorum",
      "her halini seviyorum güzelim, sadece mutlu olduğun zamanlarını değil" ] },
    { id: "kavusma", ad: "Kavuştuğumuzda", baslik: "bir gün bu mesafeler bitecek…", yazi: [
      "Bir tanem,",
      "Sarılıp gözlerinin içine bakıp seni çok seviyorum diyorum.",
      "Müzik çalmasa da seninle mutfakta dans edebilirim. Ayağına basarsam affet ama elimi bırakma.",
      "Karşılıklı oturup hiçbir şey konuşmadan bile saatlerce kalabildiğimiz o rahatlığı seninle seviyorum." ],
      notlar: [
      "o gün geldiğinde ilk ne yapacağımı bazen düşünüyorum ve sanırım sana uzun uzun sarılacağım",
      "artık telefonu kapatınca özlemek zorunda kalmayacağım",
      "sesini telefondan değil hemen yanımdan duyacağım",
      "birlikte geçireceğimiz sıradan bir gün bile benim için dünyanın en güzel günü olacak",
      "seninle yürümek, bir yerde oturmak, yemek yemek, hatta hiçbir şey yapmadan durmak istiyorum",
      "artık sana iyi geceler dedikten sonra ayrı ayrı uyumak istemiyorum",
      "bir gün bu kadar özlediğimiz günleri hatırlayıp birbirimize güleceğiz" ] },
    { id: "gelecek", ad: "Geleceğimize", baslik: "benim hayalimde sen varsın…", yazi: [
      "Bir tanem,",
      "Evlenmeyi ikimiz de çok ciddi şekilde istiyoruz. Genciz ama o yüzüğü almak istemiştim, evliliğimiz için ilk adımdı.",
      "Henüz yaşamadığımız anılar var: birlikte göreceğimiz şehirler, pişireceğimiz yemekler, gülüp geçeceğimiz dertler.",
      "Seni sadece bu dünyada değil, diğer dünyada da çok seveceğim." ],
      notlar: [
      "ben seninle sadece güzel günler geçirmek değil hayatın bütün hallerini paylaşmak istiyorum",
      "birlikte uyanacağımız sabahları, plansız çıkacağımız yürüyüşleri, saçma sapan şeylere güleceğimiz akşamları düşünüyorum",
      "bazen geleceği hayal ediyorum ve o hayallerin içinde sen hep varsın",
      "seninle küçük şeyleri büyütmek, sıradan günleri bile güzel hatıralara çevirmek istiyorum",
      "bir gün mesafe kelimesinin bizim için hiçbir anlamı kalmamasını istiyorum",
      "birlikte kuracağımız hayatın en güzel tarafının birbirimizin yanında olmak olmasını istiyorum" ] }
  ],

  // On gizli not. Sıra numarası yukarıda ve "yerler" içinde kullanılır.
  gizliNotlar: {
    1: "iyi ki benim hayatıma denk geldin güzelim",
    2: "seninle konuşmak hiçbir zaman sıradan gelmiyor bana",
    3: "bazen sadece adını görmek bile yüzümü güldürüyor",
    4: "dünyanın neresinde olursan ol benim en güzel yerim sensin",
    5: "sen benim en sevdiğim tesadüfüm değil, en güzel iyi ki’msin",
    6: "bir gün sana bugünleri anlatırken yan yana olacağız",
    7: "güzelim, kendini benim gözümden bir görebilsen keşke",
    8: "benim küçük dünyamın en güzel yeri sensin",
    9: "sana anlatacaklarım hiç bitmesin, sen de hiç eksilme hayatımdan",
    10: "ne olursa olsun dönüp yanında olmak istediğim kişi sensin"
  },
  // Bir olaya bağlı notlar: olay → not sırası. Taşımak için yalnızca sayıyı değiştir.
  yerler: { ad: 3, creil: 4, kalp: 8, dortMektup: 9, zambakTur: 10 },

  // Beş sürpriz zarf. yer: sayfada durduğu köşe (zarfYeri adı). renk: "" fildişi, "-gul" gül kurusu.
  zarflar: {
    gulumse:  { ad: "açınca gülümse", renk: "-gul", yazi: ["yakaladım, gülümsüyorsun", "ekrana bakarken bile çok tatlısın bir tanem", "hadi bir daha gülümse, bu seferki benim için"] },
    sakla:    { ad: "bunu kendine sakla", renk: "", yazi: ["bu aramızda kalsın bir tanem", "o rüyadan beri, bir gül bahçesinde ikimiz varken, kalbim hep aynı yerde", "sende"] },
    ozleyince:{ ad: "beni özlediğinde aç", renk: "-gul", yazi: ["özledin mi beni bir tanem", "ben de seni çok özledim", "sarılıp gözlerinin içine bakıp söylemek istediğim şey hep aynı: seni çok seviyorum"], ses: true },
    birgun:   { ad: "bir gün birlikte", renk: "", yazi: ["birlikte dünyayı gezmek", "seninle Paris’te yürümek, Seine kıyısında, elinde sıcak bir şeyle, yanında ben varken", "mum ışığında bir akşam yemeği, ben hazırlıyorum, sen sadece gel", "bütün bir gün, telefon yok, plan yok, sadece biz", "film seçimi tamamen senin"] },
    unuttum:  { ad: "sana söylemeyi unuttuğum bir şey", renk: "-gul", yazi: ["seni çok seviyorum", "aslında hiç unutmadım, bir daha söylemek istedim bir tanem"] }
  },

  yuzuk: { foto: "09", ad: "Bu yüzük evliliğimiz için ilk adım.", yazi: "Genciz ama almak istemiştim." },

  // Yapay zekâ ile yapılmış fotoğraf: gerçek anıların arasında değil, ayrı bir hayal olarak durur.
  hayal: ["Keşke seni çocukken de tanısaydım, bir tanem.", "Bu fotoğraf hiç çekilmedi. Ben sadece hayal ettim."],

  kedi: "Şşş, rüyasında seni görüyor bir tanem.",
  kalp: "Bir tanem, güzelim, canımın içi… Hangi isimle seslenirsem sesleneyim, hepsi aynı yere çıkıyor: sana.",

  son: {
    cumle: "bu sayfanın sonu olabilir zehra’m ama seninle yaşamak istediğim hiçbir şeyin sonu yok.",
    kapanis: "bir tanem",
    imza: "Emir"
  },

  // Yıldız mektubu: sayfanın en sonundaki yıldıza dokununca açılır. Emir'in kendi yazısı, harfi harfine; yalnızca paragraflara bölündü.
  yildiz: {
    hitap: "bitanem,",
    yazi: [
      "bazen kendi kendime düşünüyorum da bundan üç yıl önce bir düğünde karşılaştığımız o günü yeniden yaşayabilsem keşke diyorum. o gün seni ilk gördüğüm anı, gözlerimin o masmavi gözlerine takılışını, içimde tarif edemediğim o güzel hissi hâlâ hatırlıyorum. sanki etrafımdaki herkes, her şey bir anlığına durmuştu da ben sadece seni görüyordum. o gözlerin vardı ya hayatım, insan bazen bir bakışı unutamazmış, ben de seninkini hiç unutamadım.",
      "o gün karşıma çıkan güzel kızın bir gün hayatımın bu kadar büyük bir parçası olacağını, üç yıl sonra hâlâ aynı gözleri düşünerek özlem duyacağımı, sesini duymak için telefonuma bakacağımı, bir mesajınla yüzümün güleceğini bilmiyordum. ama bugün iyi ki diyorum, iyi ki o düğünde karşılaşmışız, iyi ki seni görmüşüm, iyi ki hayatımın yolu senin yoluna çıkmış.",
      "bir de o ilk gece gördüğüm rüyam var, gül bahçesinde seninle baş başa olduğumuz o an… belki sadece bir rüyaydı ama bende bıraktığı his hiç de sıradan değildi. seni o güzel bahçede yanımda gördüğümde hissettiğim huzuru hâlâ hatırlıyorum. bazen düşünüyorum, belki bir gün o rüyayı gerçeğe dönüştürürüz. gerçekten bir gül bahçesinde yan yana otururuz, ben sana o gece gördüğüm rüyayı anlatırım, sen de bana gülümseyerek bakarsın. belki o an hiçbir şey söylememize bile gerek kalmaz. çünkü bazen insanın bütün anlatmak istedikleri bir sarılmanın içine sığarmış, ben de sana sarıldığımda içimde biriken bütün özlemi anlatabilmek istiyorum.",
      "hayatım, seni ne kadar özlediğimi bazen kelimelerle anlatamıyorum. gün içinde bir şey yaşadığımda ilk sana anlatmak istiyorum, güzel bir şey gördüğümde keşke sen de yanımda olsan diyorum, bazen hiçbir sebep yokken aklıma geliyorsun ve sadece sesini duymak istiyorum. seninle konuştuğumuz zaman bile özlüyorum seni, çünkü benim istediğim yalnızca sesini duymak değil, konuşmamız bittikten sonra da yanımda kalman. telefonu kapattığımızda keşke biraz daha konuşsaydık diye düşünüyorum, bazen senden bir mesaj beklerken zamanın geçmesini bile istemiyorum.",
      "biliyor musun bitanem, ben artık seni bir telefonun ucunda sevmekle yetinmek istemiyorum. yanında olmak, yüzüne bakmak, saçlarını sevmek, sana sarılmak, günün nasıl geçti diye sormak ve cevabını gözlerinin içine bakarak dinlemek istiyorum. seni özlediğimde yapabileceğim tek şeyin fotoğraflarına bakmak ya da sesini yeniden dinlemek olmasını istemiyorum. bir gün gerçekten yanımda olmanı, istediğim zaman elini tutabilmeyi, sarıldığımda tekrar ne zaman ayrılacağız diye düşünmemeyi istiyorum.",
      "güzel kızım, sana bir şey söylemek istiyorum; ben seni hayatımda sadece güzel zamanları paylaşacağım biri olarak görmüyorum. ben seninle hayatın her halini yaşamak istiyorum. yorulduğunda yanında dinlenebileceğin, üzüldüğünde sana destek olacak, mutlu olduğunda sevincine ortak olacak, bazen hiçbir şey söylemeden elini tutacak insan olmak istiyorum. senin için elimden geleni yapmaya, birlikte kuracağımız hayat için çabalamaya, seni mutlu etmek için öğrenmeye ve kendimi geliştirmeye hazırım.",
      "çünkü sen benim için sadece sevdiğim kadın değilsin, ben seni geleceğimde görüyorum. bir gün karım olarak yanımda görmeyi, aynı evin içinde hayatı paylaşmayı, sabah uyandığımda seni görmeyi, birlikte kahvaltı yapmayı, günün sonunda yine sana dönmeyi hayal ediyorum. hatta bazen daha da ileri gidiyorum, bir gün çocuklarımızın annesi olduğunu düşünüyorum. o çocukların senin masmavi gözlerine sahip olduğunu, senin gülüşünü taşıdığını hayal ediyorum. onlara senden bahsetmeyi, bir gün nasıl tanıştığımızı, seni ilk gördüğümde gözlerine nasıl takılıp kaldığımı anlatmayı düşünüyorum. belki bir gün çocuklarımız da o düğün hikâyesini dinler ve ben her anlattığımda aynı heyecanı yeniden yaşarım.",
      "bunları yazarken bile içimde tarif edemediğim bir duygu oluyor çünkü ben geleceğimi düşündüğümde orada seni görüyorum hayatım. benim hayalim kusursuz bir hayat değil, seninle yaşayacağım gerçek bir hayat. bazen güleceğimiz, bazen yorulacağımız, bazen birbirimize sarılıp her şeyin geçeceğini hissedeceğimiz bir hayat. ben seninle sadece özel günleri değil, sıradan günleri de biriktirmek istiyorum. çünkü sen yanımda olduğunda sıradan dediğim şeylerin bile benim için ne kadar kıymetli olacağını biliyorum.",
      "belki bazen sana sevgimi istediğim gibi anlatamıyorum, belki bazen özlemimden dolayı biraz fazla belli ediyorum, belki de sana söylemek istediğim çok şey varken kelimeleri bir araya getiremiyorum. ama hiçbir zaman sevgimin az olduğunu düşünmeni istemiyorum. sen benim her şeyimsin. günümün içinde aklıma düşen, bir şey olduğunda merak ettiğim, geleceği hayal ederken yanımda görmek istediğim, varlığına şükrettiğim insansın.",
      "keşke kendini bir de benim gözümden görebilsen güzel kızım. o zaman neden o masmavi gözlerini hâlâ ilk günkü gibi hatırladığımı, neden sesini duyunca içimin ısındığını, neden bazen sadece sana sarılabilmek için bütün yolları aşmak istediğimi anlardın.",
      "bu sayfayı senin için hazırlarken de aslında sana bir sürü şey anlatmak istedim. her fotoğrafta, her videoda, her küçük notta biraz biz olalım istedim. sen bunları gezerken bir yerde gülümsersen, bir yerde duygulanırsan, bir yerde beni özlersen bil ki ben bunları hazırlarken seni düşündüm. her ayrıntısında sen vardın. belki bu mektubu bir gün defalarca okursun, belki bazı cümlelerde durup yeniden başa dönersin.",
      "ama ne zaman okursan oku şunu bilmeni istiyorum: üç yıl önce o düğünde gördüğüm kız, bugün hâlâ kalbimi ilk günkü gibi heyecanlandırıyor. ben o günkü ilk bakışımıza da, birlikte geçirdiğimiz zamana da, bugün birbirimizi özleyerek beklediğimiz günlere de çok kıymet veriyorum. hayatımın anlamı, iyi ki karşıma çıkmışsın, iyi ki seni tanımışım, iyi ki benim bitanem olmuşsun. ben seni yalnızca bugün sevmiyorum, seninle yaşayacağımız yarınları da seviyorum.",
      "bir gün bu mesafeler bitecek, bir gün seni özlediğimde sadece telefonuma bakmak zorunda kalmayacağım, bir gün sana sarılıp uzun uzun kalacağım. ve ben o gün geldiğinde, bugün içimde biriktirdiğim bütün özlemi sana sarılarak anlatacağım. seni çok seviyorum her şeyim. iyi ki sen, iyi ki biz, iyi ki hayatımın en güzel yerinde sen varsın."
    ],
    imza: "her zaman senin, Emir’in"
  },

  // Rüyadaki gül bahçesi: bankta okunan cümleler yıldız mektubundan, harfi harfine.
  bahce: { ad: "Bir gül bahçesinde ikimiz vardık.", yazi: "Seninle alakalı gördüğüm rüya. Direkt kalbime dokunmuştu.", ruya: [
    "bir de o ilk gece gördüğüm rüyam var, gül bahçesinde seninle baş başa olduğumuz o an…",
    "bazen düşünüyorum, belki bir gün o rüyayı gerçeğe dönüştürürüz.",
    "gerçekten bir gül bahçesinde yan yana otururuz, ben sana o gece gördüğüm rüyayı anlatırım, sen de bana gülümseyerek bakarsın."] },

  // Emir'in kendi kaydı, olduğu gibi. "Sesim" bölümünde ve "beni özlediğinde aç" zarfında çalar, kendiliğinden başlamaz.
  sesKaydi: "medya/ses/emir-muzikli.m4a"
};

/* fotoğraf inene kadar görünen minik renkler */
window.MAVIE.onizleme = {
  "01": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADwAwCdASoPABQAPt1apkyopSOiMAgBEBuJYwCdACHhvqB8FpdXWiVEAP7vJCeLhJjJniVn2rn+SMmzy6JAstK+zSdoiFO0gf7Vx+7/Yn7ax56zGK0TVipdagf5n+7I2VTotvvALKbBgf9Y+tFoAA==",
  "02": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAQBACdASoLABQAPt1apkyopSOiMAgBEBuJQBOgZYAsBeZThbsL21zIAAD+PlE5idPp3n4mveMuCPzmEVWGfV3ypnLf2mFoA5U0tGXYUel5pYdhCejfZDDfejqS6DuXXGUKyfu8wJyvldM9rWi5znP3hCdBuus6xGLSyom4OC0fAjDmw3Aw7gbzrthAAA==",
  "03": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAQBACdASoPABQAPt1apkyopSOiMAgBEBuJagCsGaAAPA2SAV8+lwqrgADc4HX0Kb2rurfPH3oQmzVWIepi+DJK911TT/LsChTrcovHBdDLdwGswLNGGUKPCEGIptJyzTlUrf1aDjKC/qBveWU4aDVbnrrhN1A/N/LJWzy8AAA=",
  "04": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAAAQBACdASoPABQAPt1apkyopSOiMAgBEBuJbACsAB9avxNe1Ud8QDcw/AD33FR5rOHoXIhHJq3Biw6Ly67Mu48evdU9twk69CwRSKgfPC2jsulapoQPq9gK6uYMbf8Bwbk013YL74ZS53hZMnN/ElJCsFl+oe92zkYlcIYqMhWfoDDkrcCxZrJ/yfcYEaj9MkwtlIdooCWyet0JltaAAA==",
  "05": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAAAQBACdASoPABQAPt1apkyopSOiMAgBEBuJbAC7IIjB8rtHtveK0jWGwADiNURK6j1nLlVvRa4jThV/padUOiXa4xhy6f2uFtRFMo2uyAhtBAazldaZ8j/nLIfd6M0ysxZ1JrMp5gEEAP5fEEmO61KAT6RTubEGUcruOIHULKBXvymD5j04fUvGVjVETuGFCY8I6cd/3JVbrhNS26IAAA==",
  "06": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAACwAwCdASoLABQAPt1cpkyopSOiMAgBEBuJZQC7ABrIQKr673hhGAD7FRRf0lu+BbYb5EX75NiqrTQsn6js4iJkLtBhpv+1Xhlz6Albubae0OLfDYm0I/ZVTt0ZfdhDYLq5GIq0Zwkb9stO1PFC0V8QAAA=",
  "07": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAADQAwCdASoNABQAPt1apkyopSOiMAgBEBuJQBYdg3ICAuM8zD8jUQAA/tYrBuHScH4S0qFV6dk8IETf3uPvBaijeDJ5vPG7LeOTlVdwAHu5AJteOALqXSXLTc6L0Nda7geasdFOXv51dVtxiDBrf6siFsst/adEzWiWVKOAAAA=",
  "09": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAABwBACdASoPABQAPt1apkyopSOiMAgBEBuJQBWGUGQ6hQt4+4ejvtTtsYzUAADJJvnFiEkLeTG3iz/Sggkb09YYgcjnuHzQizhr5KEHU2dmQS2t2KywoRLONNOZbH9rKo+KxVW2w2mrJ1LMDSAOVXYLf864j2ivr/mIxTsHRAw8YNqutnss4X8sjd8dMfxeA4T8q/ayDHImfp86OvRwAA==",
  "10": "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADwAwCdASoPABQAPt1apkyopSOiMAgBEBuJQBOgBDrtamyrccW0uC8AAP7fpi36Hm7BL28QDVD9sTiBZjLI9hSfwqp/1057z4918K5kKv/XqqwanYq7vbd1cL7iphL7huUQi9evNVvZjfSgJfyOq2+Sb8zzX0cLCVth2z8jsGh/A/33dCfh9Ge1/qLhqxUAAAA=",
  "11": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAQBACdASoUAA8APt1apkyopSOiMAgBEBuJZQC06BmfxmoWB40Bl/euAAD+8rKb7WvDVvClI5yvRGhXvEXbKGgrDVXzKz3UxWm0r+0hKS95Oh8Zo6mlik+nrC1CMJJwcN2/5zhm4/AIh6MlNwLek8qQP+g3XBlgR/AMr3ScpiVPVqrHsU2KAAAA",
  "12": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAAAQBACdASoPABQAPt1cpkyopSOiMAgBEBuJYwCdACG6J+3+Bs5u8PM/sAD+5yrekoSDOUd2iuUYYygvNGEkN7LuQlJf7Dq6q+l2I+04jbSZZ7qEnsKR9NhjmhkZag7o4a5Jag5p2eaE+UiILXu3dqECY28cRotx4AA=",
  "13": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADQAwCdASoUAAsAPt1cpkyopSOiMAgBEBuJZgCdAB0cXK8iFASmEJYA4jSzjxW5FhYx644IVscJ2KGhGQVZLBwFBCoaVTXHZJDdbymkaJ3YCn2h8a0kBCu+VZQgvD3CBBq+QcgtqyI90tYe9sKLdnLKPLkwozRzXnmLXMcrbOAmaELEqcs7EwQAAAA=",
  "14": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAAAwBACdASoUAAsAPt1apkyopSOiMAgBEBuJQBOgMXrZ4szVmll/ROhhnAAA/OXOy4ydiEMRHO56Z7XNeWtwIRKocW3YpdG8aDhT3toeAfzX5bz02+H1Bn9n10m8cLyTqiCYBLjbdsqnNcqdgSXGcUyjUGig5rr315foqBwmsGDuJEMoAAA=",
  "15": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAABQBACdASoPABQAPt1cpkyopSOiMAgBEBuJZgCdMoADT244W7ikjUMF+ojAANz5m3AtJJIuKeU2aukX3ggispo6a18rrC07gtJwDcVttehB7CGFGORoEg3RnM/Acq3+CM/VemZl3Xzu5/75UCuZ6dFcKkZ0eqp4hKpt9BlcF2+IJQAA",
  "16": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoPABQAPt1apkyopSOiMAgBEBuJQBOkF/hgUjRCVR3xpWKwAP3hsR/cHEp39dW3rpEZnTxHrqxOu+yXLYxNZyYg/EUoFQnPX1zSmr6j16PA1oyit8BzIHbbnGmlzKN9sWXi9ZJnzev82TMshj2CqjZNU3VgwT2IJv36906GOIcAAA==",
  "17": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAABQBACdASoPABQAPt1apkyopSOiMAgBEBuJQBOgO4FwCG8bZ5ExsLJBv7/YAP2l2UiUxwgamfXub3FwamJuFyqPcgom4qnF2WzmaZJEBgn8nJl89ukwgt1EVThE12rKozEomR0ck6e6BBIgBpK/Jd5pi6wbrNWMXxT+qLwtnvHUt/jEEj0gPTQfBinmgsatQSHdy65YwAA=",
};
