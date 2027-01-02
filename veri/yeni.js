/* Gece görevinin eklediği sayfalar. Yazım kuralı veri/temel.js başındakiyle aynıdır;
   başlık satırının 7. alanı eklenme tarihidir (YYYY-AA-GG), ana sayfada 14 gün "yeni" görünür.
   Örnek başlık: # kimlik | Ad | takma, adlar | 2 | olcek:60-80 | arama sözcükleri | 2026-12-22
   Her kategori için ayrı V('kategori', String.raw`...`) bloğu açılır. Bu dosyadaki kısa yollar
   KOLAYLAR(String.raw`...`) ile, sorular SORU(String.raw`...`) ile eklenir. */

V('isi', String.raw`
# kabuklular | Kabuklu deniz ürünleri | kabuklu deniz ürünü, karides, midye, istiridye, ıstakoz, yengeç, deniz tarağı | 2 | olcek:63-77 | how to cook shrimp mussels scallops chef technique | 2026-12-22
> Karides, ıstakoz ve yengeç gibi eklembacaklılarla midye, istiridye ve tarak gibi çift kabukluların seçimi, saklanması ve kısa süreli pişirilmesi.
İki aileyi ayrı düşün. Karides ve ıstakoz yağsız, ince lifli kastır; birkaç dakikada pişer, birkaç dakikada da lastikleşir. Midye ve istiridye ise bütün hâlde yenir ve çoğunlukla canlı satılır; burada ilk iş pişirmek değil, canlı olanı ayırmaktır.
Deniz tarağı ikisinin arasında durur: çift kabukludur ama tabağa çoğu zaman yalnızca kapama kası gelir. Kuru yüzey ve kızgın tava ister. Fosfatlı suda bekletilmiş tarak tavaya su salar ve kızarmak yerine haşlanır; etikette sodyum tripolifosfat yazmayanı seç.
Midye, istiridye ve benzerleri suyu süzerek beslenir, sudaki mikrobu ve yosun zehirlerini biriktirebilir. Bu yüzden kaynağı belli, denetimli ürün al; kendi topladığın midyeye güvenme.
~ Karideste az miktar karbonat etin pH değerini yükseltir. Protein lifleri birbirinden hafifçe uzak durur, ısıda daha az sıkışır ve suyunu tutar. Tuz da aynı yönde çalışır; sonuç dolgun ve diri bir ısırıktır.
~ Isı Vibrio bakterisini öldürür ama yosun zehirlerini yok etmez. Limon, acı sos ve alkol ise Vibrio bakterisini de öldürmez.
= Güvenli iç sıcaklık :: en az 63 °C, 15 saniye
= Kabuklu midye ve istiridye, haşlama :: kabuk açıldıktan sonra 3-5 dakika daha
= Kabuklu midye ve istiridye, buhar :: önceden buharı çıkan tencerede 4-9 dakika
= Karides için kuru salamura :: 1 kg ayıklanmış karidese yaklaşık 10 g tuz ve 2-3 g karbonat, dolapta 15-60 dakika
= Karidesi yumuşak poşeleme :: soğuk suda başlat, su 77 °C olunca ısıtmayı kes; merkezi yine 63 °C olmalı
= Canlı midyeyi saklama :: üstü nemli bezle örtülü açık kapta, dolapta en çok 3-4 gün; en iyisi 2 gün içinde kullanmak
+ Karides, tarak ve ıstakoz eti sıkı, inci parlaklığında ve opaktır; ortada camsı bölge kalmamıştır.
+ Canlı midye tıklatınca kapanır, pişince kendiliğinden açılır. Taze ürün deniz kokar, amonyak kokmaz.
- Midyeyi musluk suyunda ya da kapalı poşette bekletmek :: tatlı su ve havasızlık onu öldürür. Açık kapta, nemli bez altında tut.
- Ölü ya da kırık kabukluyu tencereye atmak :: çiğken tıklatınca kapanmayanı ve kabuğu kırık olanı at; pişince açılmayanı da zorlama, çöpe at.
- Karidesi rengi pembeleştikten sonra uzun süre ateşte tutmak :: lifler sıkışır, et kurur ve lastikleşir. Tek kat diz, merkez opak olunca hemen al.
* Donmuş karides al :: Dolapta bir gece çözdür, tezgâhta bekletme. İstediğin kadarını çıkarırsın. Bedeli: fazla buzlu ya da katkılı ürün tavaya su salar; içindekiler listesini oku.
* Ayıklanmış, kuyruklu karides :: Kabuk soyma ve damar çıkarma işi biter. Bedeli: sos ve fond için kabuk kalmaz, ızgarada da eti koruyan kılıf yoktur.
* Midyeyi kendi suyunda pişir :: Geniş, kapaklı tencere ve az miktar şarap ya da su yeter. Midye suyunu salar, sosun hazır olur. Tuzu ancak suyu tattıktan sonra ekle.
! Karışık deniz ürünü tenceresinde her şeyi birlikte atma. Her türü kendi süresine göre sırayla ekle, hazır olanı al, sonda birleştir. Çiğ istiridye pişmiş sayılmaz; hamileye, yaşlıya, karaciğer hastasına ve bağışıklığı zayıf olana sunma.
? Aynı boy karidesi üçe ayır: biri sade, biri tuzlu, biri tuz ve karbonatlı. 30 dakika dolapta beklet, aynı tavada merkezi 63 °C olana dek pişir. Isırığı, salınan suyu ve rengi yan yana not et.

# izgara-balik | Izgarada balık | ızgara balık, balık ızgarası, bütün balık ızgara | 2 | olcek:60-63 | how to grill fish without sticking | 2026-12-23
> Balığı ızgarada dağıtmadan ve kurutmadan pişirmek, temiz ve kızgın bir tel, kuru bir yüzey ve doğru anda çevirme işidir.
Balığın bağ dokusu azdır ve çabuk çözülür. Bu yüzden et kadar oynanmayı kaldırmaz. Derili fileto, bütün balık ve kılıç ya da ton gibi sıkı etli dilimler başlangıç için en rahat olanlardır. İnce ve yumuşak filetolar telde kolay parçalanır.
Balığı kâğıt havluyla iyice kurula, ince bir kat yağ sür ve tele koy. Derili tarafla başla. Süreyi balığın en kalın yerine göre hesapla, ama son kararı termometreye ya da etin görünüşüne bırak.
~ Çiğ protein kızgın metale tutunur. Yüzey piştikçe ve kızardıkça kendiliğinden gevşer. Bu yüzden erken zorlanan balık yırtılır, beklenen balık kalkar.
~ Islak yüzeyde ısı önce suyu buharlaştırmaya gider. Kuru balık daha çabuk renk alır ve daha az yapışır.
= Pişme sıcaklığı (resmî güvenli değer) :: en kalın yerde 63 °C
= Süre için başlangıç kuralı :: 2,5 cm kalınlığa toplam yaklaşık 8-10 dakika
= Çevirme :: sürenin yarısı dolaylarında, bir kez
= Termometresiz işaret :: et saydamlığını yitirir, çatalla kolayca ayrılır
+ Balık spatulayla hafifçe itince telden direnmeden ayrılıyor.
- Balığı erken çevirmek :: deri tele yapışır ve yırtılır. Kendini bırakana kadar bekle.
- Kirli ya da ılık tele koymak :: kalıntı ve düşük ısı yapışmayı artırır. Teli ısıt, fırçala, yağlı bir bezi maşayla sür.
- Yalnızca süreye güvenmek :: ateşin gücü ve balığın şekli değişir, balık kurur ya da içi çiğ kalır. Kalın yerden ölç.
* Limon dilimi yatağı :: Balığı tele dizdiğin limon dilimlerinin üstüne koy. Yapışma derdi kalmaz. Bedeli: altta ızgara rengi ve çıtır deri olmaz.
* Balık ızgara teli :: Balığı iki kapaklı tel arasında tut ve bütün hâlde çevir. Bedeli: deri tele yine yapışabilir, bu yüzden teli de yağla.
! Bütün balıkta kalın sırta iki üç sığ çizik at. Isı daha eşit girer ve kılçığa yakın yerin pişip pişmediğini görürsün.
? Aynı balıktan iki fileto al. Birini yıkandığı gibi ıslak, birini iyice kurulayıp yağlayarak aynı ateşe koy. Yapışmayı ve deriyi karşılaştır.

# papillote | Kâğıtta pişirme (en papillote) | papillote, en papillote, kâğıtta balık, pişirme kâğıdı paketi | 2 | olcek:200-220 | fish en papillote technique | 2026-12-26
> Besini pişirme kâğıdından kapalı bir paketin içinde, kendi suyunun buharıyla fırında pişirmektir.
Paket küçük bir buhar odasıdır. Balık, ince doğranmış sebze, ot ve az sıvı birlikte pişer; suyu ve kokusu dışarı kaçmaz, dipte kendi sosunu yapar.
Hızlı pişen, yumuşak besinlere uyar: balık filetosu, kabuklu, körpe sebze. Kızarma ve çıtırlık beklenmez. İri sebze balıkla aynı sürede pişmez; ya çok ince doğra ya da önden yarı pişir.
~ Kâğıt buharı hapseder. Buhar besinin yüzeyine çarpıp yoğuşurken ısısını bırakır, bu yüzden pişme hızlıdır ve yüzey kurumaz.
= Fırın :: ince fileto için 200-220 °C, yaklaşık 10-15 dakika; kalın parça daha uzun ister
= Balığın iç sıcaklığı :: ABD gıda dairesi FDA 63 °C, Health Canada 70 °C önerir
= Önden hazırlama :: paketi buzdolabında en çok birkaç saat beklet
+ Paket şişmiş ve kâğıdın rengi hafifçe dönmüş.
+ Balığın eti saydamlığını yitirmiş, çatalla kolayca katmanlarına ayrılıyor.
- Gevşek katlamak :: buhar kaçar, balık kurur. Kenarı üst üste binen küçük kıvrımlarla kapat.
- İri sebze koymak :: balık piştiğinde sebze diri kalır. İnce dilimle ya da önden pişir.
- Fırını kâğıdın sınırının üstüne çıkarmak :: kâğıt kavrulup kararır. Kutudaki en yüksek sıcaklığa bak.
* Ortadan katla :: Kâğıdı ikiye katla, malzemeyi bir yarıya koy, açık kenarı küçük kıvrımlarla bir uçtan ötekine kapat. İp ve zımba gerekmez; bedeli ilk denemelerde sızdırabilmesidir.
* Tabakta aç :: Paketi kapalı olarak tabağa koy, masada aç. Sos ve koku yerinde kalır, tepsi temiz çıkar; bedeli pişme durumunu önceden görememendir.
! Paketleri aynı kalınlıkta parçalarla kur. İlk paketi açıp kontrol et, sürede düzeltmeyi ona göre yap.
? Aynı filetodan iki parça al. Birini pakette, birini açık tepside aynı sürede pişir. Nemi, kokuyu ve dipte kalan suyu karşılaştır.

# mikrodalga | Mikrodalgada pişirme | mikrodalga, mikrodalga fırın, mikrodalgada pişirme | 1 | cubuk:Balık 63;Kıyma 71;Tavuk 74 | microwave cooking technique even heating standing time | 2026-12-28
> Mikrodalga, besindeki su gibi molekülleri titreştirerek ısı üretir; hızlıdır ama ısıyı eşit dağıtmaz.
Dalgalar besinin yalnızca dış katmanına işler, kalın parçanın ortası ısının içeri iletilmesiyle pişer. Bu yüzden aynı tabakta kaynayan bir köşe ile soğuk bir merkez yan yana durabilir.
Sulu sebze, balık ve yeniden ısıtma için güçlü bir araçtır. Kabuk ve koyu renk bekliyorsan tava ya da fırın kullan.
~ Soğuk noktalarda bakteri canlı kalabilir. Karıştırmak, çevirmek, üstünü örtmek ve beklemek ısıyı bu noktalara taşır: örtü buharı tutar, bekleme sırasında ısı içeri yayılmayı sürdürür.
= Artık ve sulu fırın yemeği :: 74 °C
= Tavuk ve hindi :: her parçası 74 °C
= Kıyma (dana, kuzu) :: 71 °C
= Bütün parça kırmızı et :: 63 °C, ardından en az 3 dakika dinlenme
= Balık :: 63 °C
= Kap denemesi :: kabın yanında bir bardak suyla en yüksek güçte 1 dakika; kap ısınırsa mikrodalgada kullanma
+ Termometre birkaç ayrı noktada, özellikle merkezde ve kalın yerde hedef sıcaklığı gösteriyor.
- Tabağı tepeleme doldurup tek seferde çalıştırmak :: kenar kurur, orta soğuk kalır. Eşit yay, yarıda karıştır ya da çevir.
- Eti mikrodalgada yarı pişirip sonraya bırakmak :: bakteri için uygun bir ara durum yaratır. Ön pişirme ya da çözdürmeden hemen sonra pişirmeyi tamamla.
- Metal kap ya da folyo koymak :: dalgayı yansıtır, eşit pişmeyi bozar ve cihaza zarar verebilir.
* Gevşek kapak :: Tabağı hafif aralık bir kapakla ya da ters bir tabakla ört; buhar ısıyı yayar, sıçrama azalır. Bedeli yüzeyin yumuşak kalmasıdır.
* Halka diz :: Parçaları tabağın kenarına halka gibi yerleştir, ortayı boş bırak; daha eşit ısınır. Bedeli daha geniş bir tabaktır.
* Büyük parçada gücü düşür :: Orta güçte daha uzun çalıştır; dış kısım kurumadan merkez yetişir. Bedeli süredir.
! Süreyi kısa tut, karıştır, bekle, ölç, gerekirse ekle. Fazla pişen geri dönmez.
? Aynı yemekten iki eş tabak hazırla. Birini açık ve karıştırmadan, ötekini örtülü ve yarıda karıştırarak aynı sürede ısıt; beş ayrı noktayı ölç.
# hava-fritozu | Sıcak hava fritözü | air fryer, airfryer, hava fritözü | 1 | cubuk:Tavuk °C 74;Kıyma °C 71 | air fryer technique crispy batch cooking | 2026-12-29
> Sıcak hava fritözü, küçük bir hazneye fanla kızgın hava üfleyen, az yağla çıtır kabuk veren tezgâh üstü bir konveksiyon fırınıdır.
Yağa daldırma yoktur; ısıyı hava taşır. Hazne küçük, hava hareketi güçlü olduğu için yüzey büyük fırına göre hızlı kurur ve renk alır. Fırın tarifini aynen uygularsan dışı erken koyulaşabilir.
Sonucu en çok yük belirler. Parçalar tek sıra ve aralıklı durmalı, küçük parçalar yolda bir kez sallanmalı ya da çevrilmelidir. Çok miktarı partiler hâlinde pişir.
~ Kabuk ancak yüzeydeki su uzaklaşınca oluşur. Üst üste yığılan parçalar arasında hava dolaşamaz, buhar sıkışır ve yiyecek kızaracağına buğulanır.
= Fırın tarifinden çevirme, ısı :: yaklaşık 15 °C düşür
= Fırın tarifinden çevirme, süre :: yaklaşık %20 kısalt, erken kontrol et
= Kanatlı, merkez sıcaklığı :: en az 74 °C
= Kıyma, merkez sıcaklığı :: en az 71 °C
+ Yüzey kuru ve altın sarısı; sepeti salladığında parçalar tıkırdıyor.
+ Et ve tavukta en kalın yerden, kemiğe değmeden ölçtüğün sıcaklık hedefe ulaşmış.
- Sepeti tıka basa doldurmak :: ortası soluk ve yumuşak kalır, eşit pişmez. Partilere böl.
- Dış renge bakıp eti hazır saymak :: merkez çiğ kalabilir. Termometreyle ölç.
- Yapışmaz sepete aerosol yağ sıkmak :: kaplamaya zarar verebilir. Yağı yiyeceğe fırça ya da elle sür.
* Azıcık yağ yeter :: Parçaları kapta bir iki tatlı kaşığı yağla harmanla; spreyle uğraşmazsın. Bedeli kirlenen bir kaptır.
* Panayı elinle bastır :: Güçlü hava gevşek kırıntıyı uçurur; kaplamayı avuçla iyice yapıştır. Bedeli kalın bir kat verirsen içte unlu yerler kalabilmesidir.
* Uçan dilimi sabitle :: Hafif ekmek ya da peynir dilimini kürdanla tuttur. Bedeli servisten önce kürdanı çıkarmayı unutmamaktır.
! Tarifteki süreyi başlangıç say. Her cihazın gücü ve haznesi farklıdır; ilk denemede erken bak ve kendi süreni not et. Patateste koyu kahveyi değil altın sarısını hedefle, fazla kızarma akrilamidi artırır.
? Aynı miktar patatesi bir kez tek partide yığarak, bir kez iki partide tek sıra pişir. Renk, çıtırlık ve toplam süreyi karşılaştır.
# tuz-kabugu | Tuz kabuğunda pişirme | tuz kabuğu, tuz kabuğunda, tuzda balık, salt crust | 3 | firin:rosto | salt crust baked whole fish technique | 2026-12-30
> Bütün balığı ya da başka bir parçayı nemli tuzdan bir kabuğun içine kapatıp fırında pişirmektir.
İri tuz, yumurta akı ya da suyla karıştırılır ve yiyeceğin her yanını örter. Fırında kabuk sertleşir, nemi içeride tutar ve ısıyı yiyeceğe yumuşak biçimde iletir.
Balığın içi temizlenir, derisi üstünde bırakılır. Karın boşluğuna limon ve ot koyabilirsin ama tuz kaçırma. Kabuk masada kırılır, deri sıyrılır ve et kılçıktan alınır.
~ Deri, tuzla et arasında bir perde kurar; kabuk da buharın kaçmasını yavaşlatır. Bu yüzden et nemli kalır ve doğru yapılırsa aşırı tuzlanmaz.
= Tuz miktarı :: 1 kg bütün balık için yaklaşık 1,5 kg iri tuz
= Fırın :: 200 °C iyi bir başlangıçtır
= Süre :: 1 kg'a kadar balıkta yaklaşık 20-30 dakika; kararı termometre verir
= Güvenli iç sıcaklık :: balığın en kalın yerinde 63 °C (resmi öneri)
= Dinlenme :: kabuğu kırmadan önce yaklaşık 5 dakika
+ Karışım avucunda sıkınca dağılmadan şekil tutuyor.
+ Et mat görünüyor ve çatalla kolayca ayrılıyor.
- Deriyi yırtmak ya da karın açıklığına tuz kaçırmak :: et tuzlanır. Açıklığı kapat, servis ederken kırıntıları fırçayla temizle.
- Yalnızca süreye güvenmek :: kabuğun altını göremezsin. Termometreyi kabuktan en kalın yere batır.
- Kabuğu ince ya da delikli bırakmak :: buhar kaçar, pişme eşitsiz olur. Boşlukları elinle kapat.
* Akın yerine su :: Yumurta harcamak istemiyorsan tuzu az suyla nemlendir. Bedeli kabuğun daha kolay dağılabilmesidir.
* Kırma çizgisi aç :: Fırından önce kabuğa balığın çevresi boyunca sığ bir çizgi çek; kapak daha düzgün kalkar. Bedeli fazla derin çizersen buharın kaçmasıdır.
! Bazı tarifler balığı 57 °C civarında çıkarır; doku daha sulu olur ama bu resmi güvenli sınırın altındadır. Hassas kişilere pişiriyorsan 63 °C'den şaşma.
? Eş iki küçük balıktan birini tuz kabuğunda, birini açık tepside aynı iç sıcaklığa kadar pişir. Nemi ve tuzu yan yana tat.

# flambe | Flambé (alevlendirme) | flambé, flambe, flambeleme, alevlendirme | 2 | cubuk:Alevlenen yemekte kalan alkol 75;2,5 saat kaynayan yemekte kalan 5 | how to flambe safely technique | 2027-01-01
> Tavaya eklenen sert içkinin buharını tutuşturup kısa süre yakmaktır.
Alev alan şey sıvının üstündeki alkol buharıdır. Konyak, rom ve viski gibi damıtık içkiler bu işe uygundur; şarap ve bira tutuşmaz.
Ocakta sıra önemlidir: tava ateşten alınır, önceden ölçülmüş içki eklenir, uzun kibrit ya da uzun çakmakla tutuşturulur. Alev kendi sönene kadar tava sabit tutulur. Davlumbaz kapalı, tavaya uyan kapak elinin altında olur.
~ Alkol oranı düşükse yüzeyde alevi besleyecek kadar buhar oluşmaz. Oran çok yükselince de alev denetlenemeyecek kadar güçlenir.
= İçkinin gücü :: yaklaşık yüzde 40 alkol (80 proof)
= Üst sınır :: yüzde 60 (120 proof) ve üstünü kullanma
= Alevden sonra kalan alkol :: yaklaşık yüzde 75
= 2,5 saat kaynayan yemekte kalan alkol :: yaklaşık yüzde 5
+ Alev tavanın içinde kalıyor ve kendiliğinden sönüyor.
- Şişeden doğrudan dökmek :: alev akan içkiyi izleyip şişeye ulaşabilir. Önce küçük bir kaba ölç, şişeyi ocaktan uzaklaştır.
- Alevin alkolü tümüyle uçurduğunu sanmak :: büyük bölümü yemekte kalır. Alkolden kaçınan birine bunu söyle ya da içkisiz pişir.
- Açık ocağın üstünde dökmek :: buhar sen hazır olmadan tutuşur. Önce ateşi kapat, tavayı kenara al.
* Kapakla söndür :: Alev fazla büyürse kapağı yandan kaydırıp tavayı ört. Bedeli yeniden başlamadan önce içkinin soğumasını beklemendir.
* Alevsiz yol :: İçkiyle dibi çözüp birkaç dakika kaynat; aromayı alırsın, alev riski azalır. Bedeli gösterinin kaybolması ve alkolün yine bir kısmının kalmasıdır.
! Alevi lezzetin garantisi sayma. Önce sosun dengesini kur; alevlendirme küçük bir dokunuştur.
? Aynı tava sosunu iki kez yap: birinde içkiyi alevlendir, ötekinde yalnızca kaynat. Kimin hangisi olduğunu bilmeden tattır.

# fanli-firin | Fanlı mı fansız mı? | fanlı fırın, fansız pişirme, turbo fan, konveksiyonlu fırın | 2 | cubuk:Fansız tarif °F 350;Fanlı ayar °F 325 | convection vs conventional oven baking | 2027-01-02
> Fanlı ayarda bir vantilatör sıcak havayı fırının içinde dolaştırır; yiyecek daha hızlı ısınır ve daha çabuk renk alır.
Tariflerin çoğu fansız fırına göre yazılır. Fanlıya geçince ısıyı düşür ve pişmeye tariften önce bakmaya başla. Bazı fırınlar dereceyi kendisi düşürür; ikinci kez düşürmemek için ekranı ve kullanma kılavuzunu kontrol et.
Fan kızartmalık ete ve sebzeye, renk istediğin böreğe ve pizzaya, kurutma ve kavurma işlerine yarar. Birkaç tepsiyi birlikte pişirirken ısıyı daha eşit dağıtır.
Kabarırken kırılgan olan kek ve sufle, renk almasını istemediğin cheesecake ve flan için fansız ayarı seç. Ekmek kırıntısı gibi çok hafif şeyler fanda uçuşur.
~ Durgun fırında yiyeceğin çevresinde daha serin ve nemli bir hava katmanı kalır. Fan bu katmanı sürekli dağıtır, yüzeye daha çok ısı taşır ve nemi uzaklaştırır; kızarma bu yüzden hızlanır.
= Isı ayarı :: fansız tarife göre 25 °F (yaklaşık 14 °C) düşük
= Süre :: sabit bir kural yok, tariften önce kontrole başla
= Kendiliğinden düşüren fırın :: tarifteki dereceyi gir, ayrıca düşürme
+ Tepsinin ön ve arka köşeleri birbirine yakın renkte.
+ Yüzey renk alırken iç de aynı anda pişmiş oluyor.
- Fansız dereceyi fanda aynen kullanmak :: dış erken kızarır, iç geride kalır. Dereceyi düşür.
- Süreyi tariften okumak :: fan pişmeyi hızlandırır. Erken bak, iç sıcaklığı ya da dokuyu ölç.
- Tepsiyi tıka basa doldurmak :: hava dolaşamaz, yiyecek buğulanır. Parçaların arasında boşluk bırak.
* Alçak kenarlı tepsi :: Kızartırken alçak kenarlı tepsi kullan; hava yüzeye daha rahat ulaşır. Bedeli akan suyun ve yağın taşma riskidir.
* Kendi fırınının notu :: Sık yaptığın üç yemeğin fanlı derece ve süresini bir kâğıda yaz, fırının yanına as. İlk seferde daha sık bakman gerekir.
! Fanı her tarifte açık bırakma. Önce neyi istediğine karar ver: hızlı renk mi, sakin ve yumuşak pişme mi?
? Aynı kurabiye hamurundan iki tepsi pişir: biri fansız, biri fanlı ve düşük derecede. Rengi, yayılmayı ve ortadaki dokuyu yan yana karşılaştır.
`);

V('hamur', String.raw`
# serbetli-tatlilar | Şerbetli tatlılar | şerbetli tatlı, şekerpare, revani, kadayıf, tulumba, lokma tatlısı, şöbiyet | 2 | oran:Şeker 1;Su 1 | turkish syrup desserts serbet technique baklava tulumba | 2026-12-22
> Fırınlanan ya da kızartılan hamurun şeker şurubunu içine çekerek tamamlandığı tatlı ailesi.
Sonucu iki şey belirler: şerbetin koyuluğu ve döküldüğü andaki sıcaklık farkı. Genel kural sıcak tatlıya soğumuş şerbettir. Baklava, kadayıf ve şekerpare böyle çalışır. Bazı tariflerde tersi yapılır ve soğumuş baklavaya ılık şerbet verilir. Önemli olan, ikisini birden kaynar halde buluşturmamaktır.
Kemalpaşa gibi bazı tatlılar ise sıcak ya da ılık şerbet ister. Kızartılan tulumba ve lokmada hamur sıcak, şerbet soğuktur. Parçalar şerbette gereğinden uzun kalırsa yumuşar.
Tek bir doğru kaynatma süresi yoktur. Tencerenin genişliği ve ateş suyun uçma hızını değiştirir. Süreye değil kıvama bak.
~ Sıcak şeker çözeltisinde limonun asidi sakarozun bir kısmını glikoz ve fruktoza ayırır. Bu karışım daha zor kristalleşir, şerbet bu yüzden daha geç şekerlenir.
= Temel oran :: 1 ölçü şeker, 1 ölçü su
= Limon :: birkaç damla, kaynamanın sonuna doğru
= Sıcaklık farkı :: çoğu tatlıda tatlı sıcak, şerbet soğuk
= Tulumba yağı :: hamur soğuk ya da ılık yağa sıkılır, ısı sonra yükselir
+ Sıcak tatlıya şerbet değince cızırtı duyuyorsun.
+ Şerbet akışkan ama kaşıkta ince bir tabaka bırakıyor.
- Kaynayan şerbeti karıştırmak :: kristalleşmeyi başlatabilir. Şekeri kaynamadan önce erit, sonra dokunma.
- Şerbeti fazla kaynatmak :: koyulaşır, hamur çekemez. Az sıcak su ekleyip kısık ateşte aç.
- Tulumbayı kızgın yağa sıkmak :: dışı hemen sertleşir, içi kabaramadan hamur kalır.
* Şerbeti önce yap :: Hamura başlamadan kaynat ve bırak soğusun. Tatlı fırından çıktığında beklemen gerekmez.
* Bir kepçe ile dene :: Önce kenardaki bir dilime şerbet ver ve birkaç dakika bekle. Çekişi görürsün; bedeli, o dilimin diğerlerinden önce ıslanmasıdır.
! Şerbeti her seferinde aynı tencerede, aynı ateşte yap ve süreyi not et. Kendi mutfağının kıvam süresini böyle bulursun.
? Aynı şerbeti ikiye ayır. Sıcak iki dilim tatlıdan birine soğuk, birine sıcak şerbet dök. Yarım saat sonra dokuyu karşılaştır.

# sutlu-tatlilar | Sütlü tatlılar | sütlü tatlı, sütlaç, muhallebi, kazandibi, keşkül | 2 | oran:Süt 1000;Şeker 180;Pirinç 40 | turkish milk pudding sutlac muhallebi kazandibi | 2026-12-24
> Sütlü tatlılar, sütün pirinç, pirinç unu ya da nişastayla kıvam aldığı, kaşıkla yenen ya da dilimlenen tatlılardır.
Kıvamı kuran nişastadır. Sütlaçta tane pirinç önce suda yumuşar, nişastasının bir kısmını sıvıya bırakır; sonra süt girer. Muhallebide tane yoktur, bütün gövdeyi pirinç unu ya da nişasta taşır. Kazandibinde koyu bir muhallebinin altı, şeker serpilmiş tepside kontrollü biçimde yakılır.
Sıcakken akıcı görünen karışım soğudukça belirgin biçimde sıkılaşır. Kıvama tencerede değil, soğuk bir tabakta karar ver.
~ Nişasta taneleri ısıyla su çekip şişer ve sütü koyulaştırır. Soğurken nişasta zincirleri yeniden dizilir, doku sertleşir ve bekledikçe su salabilir.
= Sütlaç başlangıç oranı :: 1 litre süte yaklaşık 40 g pirinç, 180 g şeker
= Sütlaçta bağlayıcı :: 1 litre süte 2 tepeleme yemek kaşığı buğday nişastası ya da 3 tepeleme yemek kaşığı pirinç unu
= Dolaba kaldırma :: pişince en geç 2 saat içinde, 5 °C ve altında
= Saklama :: dolapta, kapalı, en çok 2 gün
+ Soğuk tabağa damlattığın örnek yayılmadan duruyor ve kaşığın arkasını ince bir tabaka kaplıyor.
- Nişastayı sıcak süte doğrudan dökmek :: topaklanır. Önce soğuk sıvıda ez, sonra karıştırarak ekle.
- Karıştırmayı bırakmak :: nişasta dibe çöker, tutar ve yanık kokusu bütün tencereye geçer. Dibi sıyırarak karıştır.
- Tencerede koyu kıvam aramak :: soğuyunca taş gibi olur. Biraz akıcıyken al.
* Unu soğuk sütle aç :: Sütün bir kısmını baştan ayır, pirinç unu ya da nişastayı onda çırp. Topak süzmekle uğraşmazsın; bedeli bir kap daha yıkamaktır.
* Sığ kaplara böl :: Büyük tencerede bekletme, sıcakken küçük kâselere paylaştır. Daha hızlı soğur ve servise hazır olur; bedeli dolapta daha çok yerdir.
! Sütü, pirinci ve şekeri her seferinde tart, soğuduktan sonraki kıvamı not et. Bir sonraki sefer yalnızca tek bir ölçüyü değiştir.
? Aynı muhallebiyi ikiye böl; birini kaynar kaynamaz al, diğerini birkaç dakika daha karıştırarak pişir. Soğuyunca kıvamlarını karşılaştır.

# brioche | Brioche ve zengin hamur | brioche, briyoş, zengin hamur | 3 | oran:Un 100;Tereyağı 50 | brioche dough butter incorporation | 2026-12-26
> Brioche, bol tereyağı ve yumurtayla yoğrulan, yumuşak içli mayalı bir hamurdur.
Önce tereyağı dışındaki malzemeyle gluten ağı kurulur, tereyağı sonra parça parça yedirilir. Yağ baştan girerse ağın kurulması zorlaşır.
Hamur yoğrulurken ısınmamalıdır: yumurta ve sıvı soğuk, tereyağı serin oda sıcaklığında ve bükülebilir olmalı. Soğukta dinlenen hamur sertleşir ve çok daha kolay şekillenir.
~ Yağ, yumurta ve suyla birlikte emülsiyon gibi hamurun içine dağılır. Hamur fazla ısınırsa tereyağı erir, ayrılır ve hamur yağlı, çizgili bir görünüm alır.
= Klasik tereyağı oranı :: un ağırlığının yaklaşık yüzde 50'si
= Soğukta dinlendirme :: birkaç saat ya da bir gece
= Son mayalanma :: 27-30 °C'de yaklaşık 1-1,5 saat; buzdolabından çıkan hamurda daha uzun
= Somun için fırın :: yaklaşık 175 °C
= Piştiğinde merkez :: en az 88 °C
+ Yoğurma sonunda hamur pürüzsüzdür ve kopmadan ince bir zar gibi açılır.
+ Mayalanmış hamura parmağınla hafifçe bastığında iz yavaşça geri döner.
- Tereyağını eritip ya da çok yumuşak katmak :: hamur yağlanır ve gevşer. Bükülebilir ama hâlâ serin yağ kullan.
- Tüm tereyağını birden atmak :: hamur parçalanır. Her parça kaybolunca yenisini ekle.
- Yalnızca kabuk rengine bakmak :: zengin hamur erken kızarır, içi çiğ kalabilir. Termometreyle ölç, üstü fazla koyulaşıyorsa gevşekçe folyo ört.
* Bir gün önceden yoğur :: Hamuru akşam hazırlayıp buzdolabında beklet, ertesi gün soğukken şekillendir. Yapışma azalır; bedeli son mayalanmanın uzamasıdır.
* Makineye bırak :: Yoğurmayı hamur kancasıyla yap, arada kenarları sıyır. Elin yağlanmaz; bedeli makinenin ve hamurun ısınmasını izlemektir.
! Yoğurmayı saate göre değil hamura göre bitir. Tereyağını, hamur esnemeye başladıktan sonra ver.
? Aynı hamuru ikiye böl; birini hemen şekillendir, diğerini bir gece soğukta beklet. Şekil verme kolaylığını ve tadı karşılaştır.

# pizza-hamuru | Napoli usulü pizza hamuru | pizza, pizza hamuru, napoli pizzası, cornicione | 3 | olcek:55-62 | neapolitan pizza dough hand stretching | 2026-12-28
> Un, su, tuz ve mayadan oluşan, uzun mayalanıp elle açılan ve çok sıcak tabanda hızla pişen ince hamurdur.
Napoli geleneğinde hamura yağ ve şeker girmez. Un orta kuvvettedir: uzun mayalanmaya dayanır ama açarken inatla geri toplanmaz. Yoğrulan hamur önce kütle halinde dinlenir, sonra toplara bölünür ve ikinci kez bekler.
Açarken parmak uçlarıyla ortadan kenara bastırılır, sonra hamur elde çevrilerek genişletilir. Amaç içteki gazı kenara itmektir; kabarık kenar (cornicione) buradan doğar. Merdane gazı ezip çıkarır.
Ev fırını odun fırınının sıcaklığına ulaşmaz. Pizza daha uzun pişer ve daha kuru olur. Taban için önceden iyice ısıtılmış taş ya da çelik, üst için ızgara ısısı kullanılır.
~ Uzun bekleme sırasında enzimler nişasta ve proteinleri parçalar. Hamur daha az geri çeker, daha kolay açılır ve tat kazanır. Çok sıcak taban ise kenardaki gazı ve suyu aniden genleştirip hamuru kabartır.
= Su oranı :: un ağırlığının yaklaşık %55-62'si
= Toplam mayalanma :: oda sıcaklığında 12-24 saat
= Top ağırlığı :: bir pizza için yaklaşık 200 g
= Orta kalınlığı :: yaklaşık 0,25 cm
= Odun fırınında süre :: 60-90 saniye
= Odun fırınında kubbe :: yaklaşık 485 °C
+ Top yumuşak ve esnek; açarken geri toplanmadan uzuyor, yırtılmıyor.
+ Kenar kabarmış ve altın kahverengi, orta ince; dilim yırtılmadan katlanıyor.
- Merdane kullanmak :: gaz ezilir, kenar kabarmaz. Parmakla ortadan kenara doğru aç.
- Tezgâha bol un serpmek :: alta yapışan fazla un yanar ve acılık verir. Az kullan, fazlasını silkele.
- Sosu ve peyniri yığmak :: su salar, orta ıslak kalır. İnce yay, sulu mozzarellayı önceden süzdür.
* Geceden yoğur :: Az mayayla akşam yoğur, ertesi gün pişir. İş iki kısa parçaya bölünür; bedeli sıcak mutfakta hamurun fazla kabarabilmesidir.
* Sosu pişirme :: Konserve bütün domatesi elle ez, tuzunu kat, çiğ sür; fırında pişer. Bedeli, sulu domatesi süzmen gerekebilmesidir.
* Taş yoksa ters tepsi :: Tepsiyi ters çevirip fırınla birlikte iyice ısıt, pizzayı üstüne kaydır. Bedeli, taban taştaki kadar çabuk renk almaz.
! Hamuru saate göre değil eline göre kullan: geri çekiliyorsa üstünü örtüp biraz daha dinlendir.
? Aynı hamurdan iki top yap. Birini elle, birini merdaneyle aç, aynı koşulda pişir ve kenarları kesip gözenekleri karşılaştır.

# krep-hamuru | Krep hamuru | krep hamuru, krepler, crêpe, akıtma hamuru | 2 | oran:Un 2;Sıvı 3 | crepe batter technique resting | 2026-12-30
> Krep hamuru un, yumurta, süt ve az yağla yapılan, tavaya ince bir tabaka hâlinde yayılan akışkan hamurdur.
Ekmek hamurunun tersine burada güçlü gluten istemezsin. Un sıvıyla birleşecek kadar karıştırılır, pürüz kalmayınca bırakılır. Fazlası lastik gibi bir krep verir.
Kalınlığı iki şey belirler: hamurun akışkanlığı ve tavayı çevirme hızın. Hamuru dök, tavayı hemen eğip döndür ve tabanı ince bir katla kapla. Orta ateşle başla, rengine göre ayarla. İlk krep çoğunlukla ayar krebidir.
~ Dinlenen hamurda un sıvıyı emer ve gluten gevşer. Krep daha yumuşak olur, hamurun kıvamı da her kepçede daha tutarlı kalır.
= Un ve sıvı :: hacimce 1 ölçü una yaklaşık 1,5 ölçü süt ya da süt ve su
= Yumurta :: 1 su bardağı una 2-3 yumurta
= Dinlendirme :: buzdolabında en az 30 dakika
= Çiğ hamuru bekletme :: buzdolabında en çok 24 saat tut
= İkinci yüz :: 15-30 saniye
= Pişmiş krep :: buzdolabında en çok 3 gün
+ Üst yüz matlaştı, kenarlar kurudu ve alt yüz altın benekli: çevirme zamanı.
+ Hamur kaşığın sırtını ince bir perde gibi kaplıyor, krema gibi ağır akmıyor.
- Hamuru uzun uzun çırpmak :: gluten gelişir, krep sertleşir. Un kaybolunca dur.
- Soğuk tavaya dökmek :: hamur yapışır ve soluk kalır. Yağ değince hafif cızırdayana kadar bekle.
- Erken çevirmek :: ıslak orta yırtılır. Kenarlar kuruyup tavadan ayrılmadan dokunma.
* El blenderıyla karıştır :: Sıvıları ve unu kısa süre blenderdan geçir, topak süzmekle uğraşma. Bedeli köpüktür, dinlendirince söner.
* Akşamdan hazırla :: Hamuru gece kapalı kapta dolaba koy, sabah dibini karıştırıp dök. Bedeli dolapta yer ve önceden düşünmektir.
! Her seferinde aynı kepçeyi kullan ve ilk krepten sonra hamuru ayarla: kalın yayılıyorsa bir kaşık süt ekle.
? Hamurun yarısını hemen, yarısını bir gece dinlendirip pişir. Yumuşaklığı ve rengi yan yana karşılaştır.

# sufle | Sufle (soufflé) | sufle, soufflé, peynirli sufle, çikolatalı sufle | 3 | oran:Sarı 4;Ak 5 | souffle technique egg whites folding | 2027-01-01
> Sufle, lezzetli bir tabanın çırpılmış yumurta akıyla hafifletilip fırında kabartıldığı yemektir.
İki parçadan oluşur. Taban tadı ve gövdeyi verir: tuzluda çoğunlukla sarı eklenmiş beşamel, tatlıda pastacı kreması ya da çikolata karışımı. Ak köpüğü ise hacmi verir. Tabanı yoğun tatlandır ve tuzla, çünkü aklar tadı seyreltir.
Akları tepeleri dik durana kadar çırp. Önce küçük bir bölümünü tabana yedirip onu gevşet, kalanını alttan üste katla. Düz kenarlı kap eşit yükselmeye yardım eder. Kabı yağlayıp rendelenmiş sert peynir, ince galeta ya da tatlıda şekerle kaplarsan karışım kenara daha az yapışır.
~ Akın içindeki hava kabarcıkları fırında genişler, ısı yumurta proteinlerini pişirip yapıyı tutar. Fırından çıkınca gaz soğuyup büzülür ve sufle iner. Bu kusur değil, doğasıdır.
= Yumurta (4 kişilik) :: sarıdan bir fazla ak, örneğin 4 sarıya 5 ak
= 2 litrelik kapta pişirme :: 175 °C'de yaklaşık 30-35 dakika
= Kapta üst boşluk :: en az 2,5 cm
= Yumurtalı yemekte güvenli iç sıcaklık :: 71 °C
= Artan pişmiş sufle :: buzdolabında en çok 3-4 gün
+ Kabın ağzını aşmış, üstü koyu altın; hafif sallayınca ortası titriyor ama çorba gibi akmıyor.
+ Katlanan karışım hacimli ve akıcı değil; içinde büyük beyaz ak topakları kalmamış.
- Akları gevşek bırakmak ya da kuru ve pütürlü olana kadar çırpmak :: ilki hacim tutmaz, ikincisi tabana zor karışır ve söner. Dik ama parlak tepede dur.
- Tabanı çok koyu bırakmak :: karışım ağır kalır, az yükselir. Katlamadan önce bir bölüm akla gevşet.
- Pişerken kapağı erken açmak :: sıcaklık düşer, sufle çökebilir. Işığı yakıp camdan bak.
* Tabanı önceden yap :: Beşameli önceden pişirip kapalı kapta dolaba koy, akları pişirmeye yakın çırp. Bedeli tabanı yumuşayana kadar karıştırmaktır.
* Küçük kaplar kullan :: Kişilik kaplar daha çabuk pişer ve servis kolaylaşır. Bedeli fazladan bulaşık ve süreyi yeniden ayarlamaktır.
! Önce konuğu sofraya oturt, sonra sufleyi çıkar. Ortası yumuşak servis 71 °C'nin altında kalabilir; hamile, yaşlı, küçük çocuk ya da bağışıklığı zayıf biri için termometreyle 71 °C'yi gör.
? Aynı karışımı iki kaba böl; birini ortası titrerken, diğerini birkaç dakika sonra çıkar. Dokuyu ve inme hızını karşılaştır.

# tangzhong | Tangzhong ve yudane (pişmiş un hamuru) | tangzhong, yudane, su meyanesi, haşlanmış un | 2 | oran:Un 1;Sıvı 5 | tangzhong yudane milk bread technique | 2027-01-02
> Tangzhong ve yudane, unun küçük bir bölümünü sıcakla jelleştirip hamura katarak daha yumuşak ekmek yapma yöntemleridir.
Tangzhong Çin kökenli adıyla bilinen yoldur: un, su ya da sütle karıştırılır ve ocakta çırpılarak koyu, opak bir macuna dönüşene kadar pişirilir. Japon yudane yönteminde ise ocak yoktur; unun üstüne kaynar su dökülür, karıştırılır ve soğumaya bırakılır.
Macunun unu ve sıvısı tarife ek değildir. İkisini de tarifteki miktardan ayır, yoksa hamurun oranı değişir. Bu un sıvıyı tuttuğu için hamur alıştığından sert gelebilir; tarifin sıvısını biraz artırman gerekebilir.
Sütlü ekmek, tarçınlı çörek ve yumuşak sandviç ekmeği bu yöntemden en çok yararlananlardır. Çıtır kabuklu, açık gözenekli ekmek arıyorsan gerek yoktur.
~ Nişasta ısınınca jelleşir ve soğuk sudakinden çok daha fazla sıvı tutar. Tutulan su ekmek içini yumuşak ve nemli bırakır, bayatlamayı geciktirir.
= Tangzhong oranı :: ağırlıkça 1 ölçü una 5 ölçü sıvı
= Yudane oranı :: ağırlıkça 1 ölçü una 1 ölçü kaynar su
= Tangzhong sıcaklığı :: yaklaşık 65 °C
= Önceden pişen un :: tarifteki toplam unun yaklaşık yüzde 5-8'i
+ Karışım koyulaşmış, matlaşmış ve macun kıvamına gelmiş; çırpıcı iz bırakıyor.
- Macunun ununu ve sıvısını tarife fazladan eklemek :: oranlar kayar. Tarifteki un ve sıvıdan düş.
- Ocağı açıp başından ayrılmak :: dibi tutar. Orta ateşte sürekli karıştır.
* Mikrodalgada pişir :: Un ve sıvıyı büyük bir kapta çırp, kısa aralıklarla ısıtıp her arada yeniden çırp. Bedeli taşma ve topaklanmayı gözlemen gerekmesidir.
* Akşamdan hazırla :: Soğuyan macunu kapatıp dolaba koy, ertesi gün hamura kat. Bedeli hamur sıcaklığını hesaplarken soğukluğunu da düşünmendir.
! Termometreye bağlı kalma: macunun opaklaşıp koyulaştığı an gözle kolayca görülür.
? Aynı tariften bir düz, bir tangzhonglu iki küçük ekmek yap. Ertesi gün ve iki gün sonra içlerini parmağınla bastırıp karşılaştır.
`);

V('mutfak', String.raw`
# gurcu | Gürcü mutfağı | gürcü mutfağı, khinkali, hinkali, khachapuri, haçapuri, satsivi, pkhali, khmeli suneli, adjika | 2 | kase:Ceviz#a9825a;Taze ot#5f8a45;Peynir#f1e3b0;Adjika#b23a2a | georgian cuisine khinkali khachapuri pkhali satsivi technique | 2026-12-22
> Cevizi, taze otu, peyniri ve hamuru merkeze alan Kafkas mutfağı.
Sofrada üç aile öne çıkar. Khachapuri peynirli ekmektir ve her bölgenin kendi biçimi vardır. Imeruli en yaygın olanıdır, Acaruli kayık biçimindedir ve ortasına yumurta girer. Khinkali ağzı büzülerek kapatılan iri bir mantıdır; iç et, mantar ya da peynir olabilir.
Üçüncü aile cevizli yemeklerdir. Pkhali pişmiş sebzeyi ceviz, sarımsak ve otla ezilmiş bir meze yapar. Satsivi tavuk ya da hindiyi baharatlı ceviz sosuyla buluşturur.
Lezzeti khmeli suneli ve adjika taşır. Khmeli suneli kurutulmuş ot ve tohum karışımıdır, bileşimi evden eve değişir. Adjika biber, sarımsak, tuz ve baharattan yapılan keskin bir ezmedir.
~ Ezilmiş ceviz yağını ve gövdesini sosa verir. Bu yüzden satsivi un ya da krema olmadan koyulaşır, pkhali de dağılmadan şekil alır.
= Khinkali hamuru :: un, ılık su ve tuzdan sıkı hamur, en az 30 dakika dinlenir
= Khinkali haşlama :: tuzlu suda, yüzeye çıkıp hamur yumuşayana dek; et içini termometreyle denetle
= Acaruli yumurtası :: ekmek pişince eklenir, birkaç dakika daha fırınlanır, sarısı akışkan kalır
= Khmeli suneli :: kişniş, çemen, maydanoz, dereotu, nane gibi kurutulmuş ot ve tohumlar
+ Khinkali sudan bütün çıkıyor ve ısırınca içinde sıcak et suyu var.
+ Pkhali elde top oluyor, kenarından su sızdırmıyor.
- Pkhali sebzesini sıkmadan karıştırmak :: meze sulanır, tat seyrelir. Haşlanan otu avucunda iyice sık.
- Khinkaliyi ince ya da yumuşak hamurla açmak :: kaynarken yırtılır, et suyu suya gider. Hamuru sıkı tut ve dinlendir.
- Khinkaliyi tencereye üst üste doldurmak :: birbirine ve dibe yapışır. Parti parti haşla.
* Cevizi önceden ez :: Ceviz, sarımsak, tuz ve baharatı robotta macun yap, kapalı kapta buzdolabında tut ve aynı gün kullan. Bedeli, sarımsağın keskinliğinin beklerken değişmesidir.
* Mantıyla alıştır :: Büzme elin yatkın değilse önce küçük bohça kapat. Tadı aynı yola götürür; bedeli, klasik kulp ve pilelerin olmamasıdır.
! Cevizli sosu tatmadan cevizi tat. Acımış ceviz bütün yemeği bozar ve baharat bunu örtmez.
? Aynı ceviz ezmesiyle iki pkhali yap: biri ıspanaktan, biri pancardan. Tuz ve ekşiyi ayrı ayrı ayarla, sebzenin dengeyi nasıl değiştirdiğini not et.
@ Dilbilgisi :: Ceviz gövdeyi, taze ot ferahlığı, sarımsak ve adjika keskinliği, sirke ya da nar ekşiliği verir.
@ Ana teknikler :: Cevizi macun olana dek ezmek, haşlanmış sebzeyi sıkmak, peynirli hamur fırınlamak, büzerek kapatmak.
% Temel :: Bir pkhali yaparsın; sulanmaz, tuzu ve ekşisi dengelidir.
% Orta :: Imeruli khachapuriyi eşit kalınlıkta açar, peyniri sızdırmadan pişirirsin.
% İleri :: Khinkaliyi yırtmadan kapatır, suyunu içinde tutarsın.
% Usta :: Kendi khmeli suneli karışımını kurar, satsivi kıvamını ceviz ve et suyuyla göz kararı ayarlarsın.

# etiyopya | Etiyopya mutfağı | etiyopya mutfağı, injera, teff, berbere, niter kibbeh, doro wat, shiro, kitfo, mitmita | 2 | kase:Berbere#a8341f;Niter kibbeh#d9a520;Shiro#c9822e;Injera#b59a7a | ethiopian cooking injera niter kibbeh doro wat | 2026-12-24
> Mayalı yassı ekmek injera, baharatlı sade yağ niter kibbeh ve acı karışım berbere üzerine kurulu mutfak.
Injera hem ekmek hem tabaktır: yahniler üstüne konur, koparılan parçayla yenir. En sevilen unu teff adlı küçük taneli, glutensiz tahıldır. Hamur, önceki mayalanmanın üstünde biriken sarımsı sıvıyla (ersho) başlatılır.
Pişirmeden önce hamurun küçük bir kısmı suyla pişirilip bulamaç yapılır (absit), sonra ana hamura katılır ve hamur yeniden kabarır. Kızgın, yağlanmış geniş saca (mitad) dökülür, çevrilmeden tek yüzü pişer.
Yahnilerde (wat) tat soğanı sabırla pişirmekle başlar; berbere ve niter kibbeh üstüne kurulur. Shiro nohut ya da bakla türü unuyla yapılan yahnidir. Kitfo ince kıyılmış sığırın niter kibbeh ve mitmita ile harmanlanmasıdır.
~ Mayalanma hamura ekşilik ve gaz verir; gaz sacda yüzeye çıkıp gözleri açar. Pişmiş bulamaç nişastası su tutar ve ekmeğin yumuşak, bükülebilir kalmasına yardım eder.
= İlk mayalanma :: oda sıcaklığında yaklaşık 1-3 gün, sıcaklığa göre değişir
= Absit sonrası ikinci mayalanma :: yaklaşık 2-4 saat
= Injera pişirme :: tek yüz, yaklaşık 2-3 dakika
= Kıymalı ette güvenli merkez sıcaklığı :: 71 °C
+ Injeranın üstü sık gözlü, altı düz; katlayınca kırılmıyor.
- Injerayı krep gibi çevirmek :: gözlü yüz ezilir ve sosu tutmaz. Kenarlar kalkınca tek yüz pişmiş olarak al.
- Berbereyi kızgın kuru tencerede unutmak :: kırmızı biber yanıp acılaşır. Soğanın nemine ekle, ateşi kıs.
- Niter kibbehi süzmeden ve sıcakta saklamak :: içindeki tortu ve aromatik parçaları bozulmayı hızlandırır. İyice süz, temiz kavanozda buzdolabında tut.
* Sade yağdan başla :: Hazır sade yağı sarımsak, zencefil ve baharatla kısık ateşte demleyip süz. Tereyağı arıtmakla uğraşmazsın; bedeli pişen süt tortusunun verdiği tadın eksik kalmasıdır.
* Karışık unla injera :: Teffi buğday ya da başka unla karıştırabilirsin. Daha kolay ve ucuzdur; bedeli tadın değişmesi ve buğdayla glutensiz olmaktan çıkmasıdır.
! Kitfo geleneksel olarak çiğ ya da az pişmiş de yenir, ama resmî güvenlik önerisi kıymayı tamamen pişirmektir. Risk altındaki konuklara lebleb (hafif pişmiş) hâlini de çiğ hâlini de verme.
? Aynı hamurdan bir injerayı absitsiz, birini absitli pişir. Gözleri, yumuşaklığı ve ertesi günkü bükülmeyi karşılaştır.
@ Dilbilgisi :: Injeranın ekşisi, berberenin acı sıcaklığı ve niter kibbehin kokulu yağı dengeyi kurar.
@ Ana teknikler :: Hamur mayalamak, absit pişirmek, sacda tek yüz pişirmek, soğanı ağır ağır pişirmek, yağı baharatla demlemek.
% Temel :: Niter kibbeh yapıp süzer, yakmadan bir shiro pişirirsin.
% Orta :: Berbereli wat tabanını acılaştırmadan kurar, sosu koyu kıvama getirirsin.
% İleri :: Mayalı hamurdan sık gözlü, bükülen injera çıkarırsın.
% Usta :: Ershoyu yaşatır, mayalanmayı mevsime göre ayarlar, sofrayı ekşi, acı ve sade tabaklarla dengelersin.

# endonezya | Endonezya mutfağı | endonezya mutfağı, bumbu, rendang, sambal, nasi goreng, kecap manis, tempeh | 2 | kase:Arpacık soğanı#c9838f;Acı biber#b23a2a;Zerdeçal#d99a1f;Hindistan cevizi#efe6d2 | indonesian cuisine bumbu rendang sambal nasi goreng technique | 2026-12-26
> Takımadalara yayılan bu mutfağın omurgası, yağda kokusu açılan taze baharat ezmesi bumbu ile acı biberli sambaldır.
Bumbu hem baharat karışımının hem de ezmenin adıdır. Geleneksel olarak taş havanda nemli bir macun olana kadar dövülür; blender da iş görür. Beyaz, sarı, kırmızı gibi temel renkleri vardır ve her biri farklı yemeklerin tabanını kurar.
Rendang, etin baharatlı hindistan cevizi sütünde açık kapta uzun süre pişmesidir. Süt çektikçe yağı ayrılır, pişirme haşlamadan kavurmaya döner ve et koyulaşan sosunda kızarır. Sulu kalan gulai bir köridir, rendang ise kuru biter.
Sofrada sambalın pek çok çeşidi döner. Kecap manis koyu ve tatlı bir soya sosudur. Tempeh, Cava kökenli mayalanmış soya fasulyesidir. Nasi goreng ise bir gün beklemiş pirinçle yapılan kızarmış pilavdır.
~ Ezme çiğ halde su doludur. Yağda sabırla pişince su uçar, yağda çözünen kokular açılır ve çiğ soğan sarımsak tadı kaybolur. Yağın ezmeden ayrılması bunun işaretidir.
= Tavuk parçaları (satay, ayam goreng) :: merkez en az 74 °C
= Pişmiş pirinci dolaba kaldırma :: en geç 2 saat içinde, ne kadar erken o kadar iyi
= Rendang bitişi :: sıvı çekilmiş, yağ ayrılmış, et koyu renkli
+ Bumbu koyulaşmış, güzel kokuyor ve kenarından yağ salıyor.
+ Nasi goreng pirincinin taneleri tavada ayrı ayrı duruyor.
- Ezmeyi kısa kavurup sıvıyı hemen eklemek :: çiğ ve keskin tat kalır. Yağ ayrılana kadar karıştırarak pişir.
- Rendangın kapağını kapatmak :: sıvı çekmez, yemek sulu kalır. Açık kapta pişir ve sona doğru sık karıştır.
- Kızarmış pilavı sıcak, taze pirinçle yapmak :: taneler ezilip lapa olur. Hızla soğutulmuş, bir gün beklemiş pirinç kullan.
* Ezmeyi toplu yap :: Bumbuyu bir kerede kavurup kapalı kapta buzdolabında tut, fazlasını dondur. Akşam yemeği kısalır; bedeli tazeliğin bir miktar azalmasıdır.
* Havan yerine blender :: Malzemeyi blenderda az yağla çek. Kolun yorulmaz; bedeli dokunun daha sulu olması ve kavurmanın biraz uzamasıdır.
! Rendangda sona yaklaşınca tencerenin başından ayrılma. Sıvı bitince dip hızla tutar.
? Aynı ezmeyi ikiye böl; birini iki dakika, diğerini yağ ayrılana kadar kavur. İkisine de hindistan cevizi sütü ekleyip tat.
@ Dilbilgisi :: Acı, tatlı, tuzlu ve ekşi aynı sofrada dengelenir. Derinlik taze ezmeden, tatlılık kecap manis ve hindistan cevizi şekerinden, ateş sambaldan gelir.
@ Ana teknikler :: Bumbu dövme, ezmeyi yağda açma (tumis), hindistan cevizi sütünde ağır pişirme, yüksek ateşte kızarmış pilav, derin kızartma, köz üstünde şiş.
% Temel :: Taze bir sambal ve taneli bir nasi goreng yaparsın.
% Orta :: Bumbuyu yağ ayrılana kadar kavurur, rengine ve kokusuna bakıp yönetirsin.
% İleri :: Rendangı dibini tutturmadan kuru kıvama getirirsin.
% Usta :: Yemeğe göre ezmeyi kurar, sofradaki tatları birbirine göre ayarlarsın.

# arjantin | Arjantin mutfağı | arjantin mutfağı, asado, parrilla, parrillero, empanada, salmuera, locro, provoleta | 2 | kase:İri tuz#e8e4da;Köz#c4512d;Maydanoz#4f7d32;Kırmızı biber#a8321f | argentine asado parrilla empanada chimichurri technique | 2026-12-27
> Odun közünde ağır ağır pişen eti, elde katlanan empanadayı ve uzun kaynayan mısır yemeklerini bir araya getiren bir sofra mutfağıdır.
Asado hem pişirme biçimi hem de buluşmadır. Parrilla, yüksekliği ayarlanabilen açık bir ızgaradır; ateş yanda bir sepette yanar, oluşan köz ızgaranın altına çekilir. Sofraya önce sakatat ve sosisler, sonra büyük parçalar gelir.
Et çoğunlukla yalnızca iri tuzla pişirilir. Uzun pişen parçalara salmuera denen ılık ya da soğuk otlu tuzlu su sürülebilir. Chimichurri marine olarak değil, sofrada sos olarak sunulur.
Izgara dışında empanada ve locro da temel duraklardır. Empanadanın iç harcı bölgeden bölgeye değişir. Locro ise beyaz mısır, fasulye, balkabağı ve etle saatlerce tıkırdayan koyu bir yemektir.
~ Alevsiz köz düzenli ve ayarlanabilir ısı verir. Yanda yanan ateşten azar azar köz çekersen ısıyı saatlerce korursun; yağın alevlenip eti islemesi de azalır.
= Kişi başı et :: yaklaşık 450-500 g, bol etli bir asado için
= Bütün dana parçası, güvenli en düşük :: merkez 63 °C ve kesmeden önce 3 dakika dinlenme
= Kıyma ve taze sosis :: merkez en az 71 °C
= Locro mısırını ıslatma :: en az 12 saat
+ Közün üstü külle grileşmiş, ızgaranın altında alev yok.
+ Locro koyulaşmış, mısır yumuşamış ve balkabağı sosa karışmış.
- Alev üstünde pişirmek :: dışı yanar, içi geride kalır. Közün oluşmasını bekle, ısıyı köz miktarı ve ızgara yüksekliğiyle ayarla.
- Empanada kenarını gevşek kapatmak :: iç harç pişerken dışarı akar. Kenarı sıkıca bastırıp kıvırarak kapat.
- Bütün közü baştan ızgaranın altına yığmak :: ısı önce fazla olur, sonra söner. Yedek ateşi yanda besle.
* Kapaklı mangalda iki bölge :: Közü bir yana topla, öbür yanı serin bırak; parrilla olmadan ağır pişirirsin. Bedeli ısıyı ızgara yüksekliği kadar ince ayarlayamamaktır.
* Empanada harcını bir gün önce yap :: Soğuk harç daha kolay doldurulur ve kapatılır. Bedeli işi iki güne bölmektir; harcı hemen soğutup dolapta tut.
! Izgarayı sırayla doldur: uzun pişecek parçalar önce, ince parçalar sonra. Misafir beklerken sakatat ve sosis çıkar, büyük parçayı aceleye getirmezsin.
? Aynı etten iki parça al. Birini yalnızca iri tuzla pişir, diğerine pişerken otlu tuzlu su da sür. Kabuk, nem ve tuz farkını tat.
@ Dilbilgisi :: Ana tat et, tuz ve odun dumanıdır. Ekşilik ve ot chimichurriden gelir; baharat empanada ve locroda öne çıkar.
@ Ana teknikler :: Köz yönetimi, ağır ızgara, haça gerip ateş karşısında pişirme, elde empanada kapatma, uzun tıkırdatma.
% Temel :: Közü hazırlar, bir parçayı iri tuzla pişirip termometreyle denetlersin.
% Orta :: Isıyı köz ve yükseklikle ayarlar, empanadayı akıtmadan kapatırsın.
% İleri :: Farklı kalınlıkta parçaları aynı ızgarada sırayla yetiştirirsin.
% Usta :: Bütün bir asadoyu ateşten sofraya tek ritimle yönetirsin.

# ozbek | Özbek mutfağı | özbek mutfağı, özbek pilavı, zirvak, somsa, samsa, lagman, devzira | 2 | kase:Havuç#d9822b;Pirinç#ece3cc;Kuzu eti#8c3b2a;Kimyon#8a6a3b | uzbek plov kazan zirvak technique | 2026-12-30
> Kazanda katman katman kurulan pilavı, tandır ekmeğini, elde açılan erişteyi ve buharda mantıyı merkeze alan bir Orta Asya mutfağıdır.
Sofranın simgesi plovdur. Önce et yağda kızartılır, soğan ve elde uzun şeritler halinde doğranmış havuç eklenir; su ve baharatla pişen bu tabana zirvak denir. Yıkanmış pirinç en üste yayılır ve karıştırılmadan, kapalı kazanda buharla tamamlanır. Kimyon temel baharattır; bütün sarımsak başı, nohut, kuru üzüm ya da kadın tuzluğu eklenebilir.
Plovun yanında geniş bir hamur geleneği vardır. Lagman, erişteli ve etli-sebzeli bir yemektir; çorba kıvamında ya da ana yemek olarak gelir. Mantı çok katlı buhar tenceresinde pişer, samsa ise geleneksel olarak tandırda pişen dolgulu bir hamurdur. Non denen yassı ekmeğin ortası ince ve desenli, kenarı kalındır.
Şurpa iri et parçaları ve taze sebzeyle yapılan çorbadır. Sofrada en çok yeşil çay içilir, Taşkent'te siyah çay yeğlenir; ikisi de sütsüz ve şekersizdir.
~ Zirvak etin, soğanın ve havucun tadını yağa ve suya geçirir. Üstte duran pirinç bu sıvıyı alttan çeker, sonra buharda pişer; karıştırmadığın için taneler ezilmez.
= Pirinç üstündeki su :: yaklaşık 1-2 cm
= Kapalı buharda pişirme :: kısık ateşte 25-30 dakika
= Havuç kesimi :: rende değil, elde doğranmış şerit
+ Kapağı açtığında pirinç taneleri ayrı, dipte göllenen su yok.
+ Et yumuşak, havuç şeklini koruyor ama kolayca eziliyor.
- Pirinci zirvakla karıştırmak :: taneler kırılır, dip tutar. Pirinci üste yay ve servise kadar katmanı bozma.
- Pirinci yıkamadan eklemek :: yüzeydeki nişasta taneleri yapıştırır. Suyu berraklaşana kadar yıka.
- Havucu rendelemek :: pişerken dağılır ve pilavın içinde kaybolur. Bıçakla şerit kes.
* Kazan yerine ağır döküm tencere :: Kalın taban ve sıkı kapak işi görür. Bedeli daha küçük parti ve açık ateşin vermediği is kokusudur.
* Zirvakı önceden pişir :: Tabanı bir gün önce hazırlayıp hemen soğut, dolapta tut; ertesi gün kaynatıp pirinci ekle. Bedeli işi iki güne bölmektir.
! Suyun tuzunu pirinçten önce ayarla. Sıvı ağzında biraz fazla tuzlu gelmeli, çünkü pirinç tuzun bir kısmını çeker.
? Aynı zirvakla iki küçük pilav yap; birinde havucu rendele, diğerinde şerit kes. Doku ve tat farkını karşılaştır.
@ Dilbilgisi :: Ana tat et, yağ, tatlı havuç ve kimyondur. Kuyruk yağı derinlik verir; ekşiliği kadın tuzluğu, ferahlığı yeşil çay sağlar.
@ Ana teknikler :: Kazanda kızartma, zirvak kurma, pirinci buharda tamamlama, erişte açma, hamur doldurma, tandırda ve buharda pişirme.
% Temel :: Havucu eşit şeritler keser, zirvakı dibini yakmadan kurarsın.
% Orta :: Su payını ve ateşi ayarlayıp taneleri ayrı bir plov çıkarırsın.
% İleri :: Pirincin cinsine göre ıslatmayı ve suyu değiştirirsin, mantı ve samsa hamurunu rahat açarsın.
% Usta :: Büyük kazanda kalabalığa dibi tutmadan, eşit pişmiş plov yaparsın.

# brezilya | Brezilya mutfağı | brezilya mutfağı, feijoada, farofa, moqueca, pão de queijo, polvilho, mandioca, acarajé | 2 | kase:Siyah fasulye#2e2430;Farofa#d9b56a;Pirinç#ece3cc;Portakal#e8891c | brazilian feijoada farofa moqueca technique | 2027-01-01
> Manyok, fasulye ve pirinci temel alan; yerli, Portekiz ve Afrika etkilerinin bölge bölge farklı karıştığı bir mutfaktır.
Ulusal yemek sayılan feijoada, siyah fasulyenin tuzlanmış, tütsülenmiş etler ve sosislerle ağır ağır pişmesidir. Yanında pirinç, sote karalahana, portakal dilimleri ve farofa gelir. Farofa, manyok ununun yağda kavrulmuş hâlidir; soğan, pastırma benzeri yağlı et ya da sosisle zenginleştirilir. Fasulyenin rengi de bölgeye göre değişir: güneydoğuda siyah, Bahia çevresinde kahverengi ya da kırmızı fasulye kullanılır.
Bahia mutfağında Afrika etkisi belirgindir: dendê denen palmiye yağı, hindistancevizi sütü, kurutulmuş karides ve acı biber. Buranın moqueca'sı toprak kapta pişen bir deniz ürünü yahnisidir. Espírito Santo yorumu dendê yerine zeytinyağı ve annatto kullanır. Güneyde şişte köz üstünde pişen churrasco öne çıkar.
Minas Gerais'in simgesi pão de queijo'dur: manyok nişastası, yumurta, yağ ve peynirle yapılan, mayasız, küçük ekmek topları.
~ Manyok nişastası gluten içermez. Sıcak sıvıyla haşlanınca nişasta kısmen jelleşir ve hamur toparlanır; fırında buhar topu kabartır, içi sakızımsı kalır.
= Pão de queijo fırını :: yaklaşık 175-200 °C
= Kuru fasulyeyi ıslatma :: bir gece, buzdolabında
= Feijoada'yı tıkırdatma :: yaklaşık 2 saat, taneler yumuşayana kadar
+ Feijoada'nın suyu koyu ve kaşığı kaplayacak kıvamda; fasulye yumuşak, et çatalla ayrılıyor.
+ Pão de queijo kabarmış, dışı hafif altın renkli, içi süngerimsi ve sakızımsı.
- Tuzlu etleri doğrudan tencereye atmak :: yemek aşırı tuzlu olur. Önce suda beklet, suyu değiştir; tuzu en sonda ayarla.
- Farofa'yı yüksek ateşte bırakmak :: un bir anda yanar. Orta ateşte karıştır, altın rengini alınca tavadan al.
- Manyok unu ile nişastasını karıştırmak :: pão de queijo için nişasta (tapyoka unu diye de satılır) gerekir; kök unu aynı sonucu vermez.
* Fasulyenin bir kısmını ez :: Bir kepçe taneyi soğanlı tabanda ezip tencereye geri kat; uzun süre beklemeden koyulaşır. Bedeli tanelerin bir kısmının kaybolmasıdır.
* Topları dondur :: Pão de queijo hamurunu yuvarlayıp dondur, çözdürmeden pişir. Bedeli birkaç dakika daha uzun pişirme ve dolapta yer.
! Feijoada ağır bir yemektir. Yanındaki portakalı ve yeşilliği süs sayma; yağı onlar dengeler.
? Aynı farofa'yı biri tereyağıyla, biri dendê ya da başka bir yağla kavur. Renk ve koku farkını karşılaştır.
@ Dilbilgisi :: Soğan ve sarımsakla kurulan taban, tütsülü et, manyok ve fasulye ortak dildir. Bahia'da dendê ve hindistancevizi sütü, güneyde köz ve kaya tuzu öne geçer.
@ Ana teknikler :: Ağır tıkırdatma, manyok unu kavurma, nişasta hamurunu haşlama, toprak kapta yahni, köz üstünde şişte pişirme, derin kızartma.
% Temel :: Fasulyeyi dağıtmadan yumuşatır, farofa'yı yakmadan kavurursun.
% Orta :: Feijoada'da etleri sırasıyla katar, tuzu ve kıvamı dengelersin.
% İleri :: Moqueca'da balığı dağıtmadan pişirir, pão de queijo hamurunun kıvamını elinle okursun.
% Usta :: Bölge yorumlarını ayırır, tam bir sofrayı aynı anda servise çıkarırsın.
`);

V('bicak', String.raw`
# kuzu-parcalari | Kuzu parçalarını okumak | kuzu parçaları, kuzu but, kuzu pirzola, kuzu kol, kuzu incik, kuzu gerdan | 2 | olcek:63-71 | lamb cuts butchery guide leg rack shoulder shank | 2026-12-22
> Kuzunun her parçasını, hayvanın o bölgesinde ne kadar çalıştığına ve ne kadar bağ dokusu taşıdığına göre pişirme yöntemiyle eşleştirmektir.
Sırt tarafı yumuşaktır: pirzolalık kafes ve bel (loin) tavaya, ızgaraya ve kısa fırına gider. Gerdan ve incik bağ dokusu boldur; braise ve güveç ister. Döş yağlıdır, ağır ateşte uzun pişince güzelleşir; kemiği alınıp doldurulabilir.
But ve kol arada durur. But bütün olarak fırınlanır, açılıp yassıltılarak ızgara edilir ya da braise edilir. Kol daha yağlı ve bağ dokuludur; ağır fırın ve braise onda daha affedicidir.
~ Bağ dokusundaki kolajen uzun ve nemli pişirmede jelatine döner. Yumuşak parçada çözülecek kolajen azdır, uzun pişirme ona yalnızca su kaybettirir.
= Kuzu :: genellikle 12 aydan küçük hayvan; tanım ülkeye göre değişir
= Daha yaşlı hayvan :: hogget ve koyun eti (mutton); tadı daha güçlü, dokusu daha sıkıdır
= Bütün parça ve pirzola, güvenli iç sıcaklık :: en az 63 °C, ardından en az 3 dakika dinlenme
= Kuzu kıyması :: en az 71 °C
+ Braise ettiğin incikte et kemikten kolayca ayrılıyor.
+ Pirzolanın dışı koyu renk almış, ortası sulu ve termometrede güvenli sıcaklıkta.
- İnciği ya da gerdanı pirzola gibi hızlı pişirmek :: bağ dokusu çözülmez, et sert kalır. Nemli ve uzun pişir.
- Butu yalnızca süreye bakarak fırından almak :: kalınlık her parçada farklıdır. En kalın yerden, kemiğe değmeden ölç.
- Kıymayı bütün parça gibi az pişirmek :: yüzeydeki bakteri kıyarken içeri karışır. Kıymada 71 °C'ye çık.
* Açılmış but :: Kasaptan kemiği alınmış, kelebek açılmış but iste. Daha hızlı pişer ve kolay dilimlenir; bedeli, kemikli sunumdan vazgeçmendir.
* Kemiği kasaba bıraktır :: Pirzola kafesinde omurga kemiğini kasap ayırsın. Evde dilimlemek tek bıçak hareketine iner; kemikleri de fond için al.
! Kasapta parçanın adını değil, yapacağın yemeği de söyle. Adlar ülkeden ülkeye, dükkândan dükkâna değişir.
? Aynı gün bir pirzola ile bir parça gerdanı tavada eşit süre pişir ve tat. Sonra gerdanın kalanını braise et; bağ dokusunun farkını ağzında anlarsın.

# sakatat | Sakatat hazırlığı | sakatat, uykuluk, kuzu ciğeri, dana ciğeri, ciğer temizleme | 3 | kase:Ciğer#6e2b28;Yürek#8c3a34;Böbrek#8a4636;Dil#c4867c;Uykuluk#e8cfc0 | how to clean and prepare offal liver kidney heart sweetbreads | 2026-12-24
> Sakatat, hayvanın iç organları ile dil gibi karkas dışı yenen parçalarıdır; her birinin temizliği ve pişirme mantığı ayrıdır.
İki öbekte düşün. Ciğer ve uykuluk yumuşaktır, kısa ve kuru ısıyı kaldırır. Dil uzun süre ıslak ısı ister. Böbrekte hayvana bak: sığır böbreği serttir ve uzun, sulu pişirilir. Yürek ise kaslı ve yağsız olduğu için dilimlenip tavada çevrilebilir ya da doldurulup fırınlanabilir.
İşin yarısı bıçaktadır. Ciğerin dış zarını soy, iri damarlarını kes. Böbreğin zarını ve yağını al, ortadaki beyaz bölümü ayıkla. Yüreğin içindeki sinirleri ve damar ağızlarını temizle. Dili önce haşla, derisini sonra soy. Uykuluğu soğuk suda beklet, haşla, sonra zarını ayır.
~ Zar ve damar ısıda yumuşak dokudan farklı davranır: zar büzülüp dilimi kıvırır, damar ağızda sert kalır. Uzun haşlama ise dilin derisinin altındaki bağı gevşetir, deri elle ayrılır.
= Kümes ciğeri, yürek ve taşlık :: merkez en az 74 °C
= Soğukta bekletme :: 4 °C ya da altında
= Ciğer dilimi :: yaklaşık 1 cm, eşit kalınlık
= Uykuluk sırası :: soğuk suda beklet, haşla, zarını al
+ Temizlenen parçada sarkan zar, sert damar ve yeşil safra lekesi kalmıyor.
+ Dilin derisi sıcakken parça parça değil, geniş şeritler halinde sıyrılıyor.
- Ciğeri uzun pişirmek :: kurur ve kumlanır. İnce ve eşit dilimle, iyice ısınmış tavada kısa pişir; kümes ciğerinde merkez sıcaklığını ölç.
- Kümes ciğerini pembe bırakıp ezme yapmak :: dışını mühürlemek içini güvenli yapmaz. Ezmeye girecek ciğeri merkeze kadar 74 °C'ye getir.
- Sakatatı bekletmek :: çabuk bozulur. Aldığın gün temizle ve pişir, ya da hemen dondur.
* Kasaba temizlet :: Ciğerin zarını soydur, böbreği ikiye açtır. Evde yalnızca son ayıklama kalır; bedeli, kesilmiş yüzeyin daha çabuk bozulacağı için aynı gün pişirmendir.
* Hafif dondurup dilimle :: Ciğeri kısa süre dondurucuda sertleştir. Eşit dilim kolaylaşır; unutursan taş gibi donar ve kesmek zorlaşır.
* Dili önceden haşla :: Bir gün önce haşlayıp soy, suyunda soğut ve dolaba kaldır. Servis günü yalnızca dilimleyip ısıtırsın; bedeli dolapta yer ayırmaktır.
! Sakatatta tazelik tekniğin önündedir. Parlak, nemli ve temiz kokulu olanı al; ekşi ya da keskin kokanı hiçbir marine kurtarmaz.
? Aynı ciğerden iki dilim kes. Birinin zarını soy, ötekinde bırak; ikisini aynı tavada pişirip kıvrılmayı ve ağızdaki farkı karşılaştır.

# kafadan-bacakli | Kalamar, sübye ve ahtapot | kalamar, ahtapot, sübye, mürekkep balığı, kafadan bacaklı | 2 | tava:braise | how to clean squid cuttlefish octopus | 2026-12-26
> Kafadan bacaklılar, ya çok kısa ve sıcak ya da uzun ve kısık pişirildiğinde yumuşak kalan deniz ürünleridir.
Kalamarda önce kolları çekip iç organları gövdeden çıkar. Kolları gözlerin altından kes, ortadaki gagayı sıkıp at. Gövdeden kanatları ayır, zarı parmağınla sıyır, içteki şeffaf kemiği çek ve içini temizle. Mürekkebi kullanacaksan keseyi patlatmadan, bütün olarak al.
Küçük kalamar hızlı pişirmeye, büyük ve sert olan ağır pişirmeye yakışır. Gövdeyi açıp yarı derinliğe kadar çapraz çizersen ince bir ızgara ya da tava parçası elde edersin.
Ahtapot uzun tıkırdatma ister. Bıçağın ucu en kalın yerine kolayca giriyorsa hazırdır; bundan sonra yüksek ateşte renk verebilirsin.
~ Kısa pişirmede kaslar sıkışıp su bırakmaya fırsat bulmaz. Orta sürede sıkışır ve lastikleşir. Uzun pişirmede bağ dokusundaki kolajen jelatine döner ve et yeniden yumuşar.
= Çiğ, temizlenmiş ürün buzdolabında :: 4 °C ve altında, en geç 2 gün
= Dondurucuda :: -18 °C, en iyi kalite için yaklaşık 3 ay
= Orta boy ahtapotu tıkırdatma :: yaklaşık 45-60 dakika, büyüdükçe uzar
= Çözdürme :: buzdolabında, bir gece
+ Hızlı pişen kalamar mat, parlak beyaza döndüğü anda hazırdır.
+ Ahtapota batırdığın bıçak haşlanmış patatese girer gibi ilerliyor.
- Kalamarı tavada oyalamak :: lastikleşir. Tavayı iyice ısıt, az parça koy ve rengi döner dönmez al.
- Sertleşen parçayı hemen atmak :: orta aşamada kalmıştır. Sıvı ekleyip kısık ateşte yumuşayana kadar sürdür.
- Ahtapotu süreye bakarak sudan almak :: boyu süreyi değiştirir. En kalın yerden bıçakla yokla.
* Temizlenmiş al :: Balıkçıya temizletirsen yalnızca yıkayıp doğrarsın; bedeli mürekkebi ve parça seçimini kaçırmaktır.
* Ahtapotu önceden pişir :: Bir gün önce yumuşat, soğutup dolaba koy; servis anında yalnızca renk ver. Bedeli iki aşamalı plan yapmaktır.
! Kalamar ile ahtapotta saat yerine dokuya bak. Aynı tencereden çıkan iki hayvan farklı anda hazır olabilir.
? Bir kalamarı halka kes. Yarısını çok sıcak tavada rengi döner dönmez al, yarısını birkaç dakika daha tut; çiğneyerek karşılaştır.

# kesme-tahtasi | Kesme tahtası: seçim ve bakım | kesme tahtası, doğrama tahtası, kesme tahtaları | 1 | kase:Sebze ve meyve#6a8f4e;Çiğ et ve balık#a5443a | cutting board care cleaning sanitizing wood plastic | 2026-12-28
> Kesme tahtası bıçağın çalıştığı zemindir; malzemesi ve bakımı hem ağzın ömrünü hem mutfağın temizliğini belirler.
Ahşap tahta bıçağa yumuşak davranır ama suyu emebilir; bulaşık makinesinde ya da uzun süre suda kalınca eğilip çatlayabilir. Plastik tahta iyice temizlenip dezenfekte edilmesi kolay olduğu için çiğ ete uygundur, çoğu makinede yıkanır. Bambu makinede zarar görebilir ve ağzı zamanla köreltebilir. Cam, mermer ve taş kolay silinir ama bıçağı çabuk köreltir; bunların üstünde doğrama.
Bakım sırası sabittir: her işten sonra sıcak sabunlu suyla yıka, gerekiyorsa dezenfekte et, hemen kurula ve iki yüzü de hava alacak biçimde dik bırak. Dezenfektan olarak kokusuz çamaşır suyu kullanacaksan şişedeki gıda yüzeyi talimatına uy; ürünlerin gücü aynı değildir.
~ Bıçak her kesişte yüzeyde iz açar. İzler derinleştikçe içlerine yerleşen bakteriye fırça ulaşamaz. Kör bıçak daha çok bastırmanı ister; keskin bıçak hem işi hem tahtayı kollar.
= Tahta sayısı :: en az 2; biri taze sebze ve meyve, öteki çiğ et, tavuk ve deniz ürünü için
= Yenileme zamanı :: derin oluk ya da çatlak artık temizlenemiyorsa
= Kurutma :: hemen kurula, dik ya da rafta hava aldır
+ Tahta tezgâhta kaymadan duruyor, yüzeyi kuru ve kokusuz.
- Çiğ tavuktan sonra aynı tahtada salata doğramak :: bakteri pişmeyecek yiyeceğe geçer. Tahtayı değiştir; bıçağı ve tezgâhı da yıka.
- Ahşap tahtayı suda bekletmek ya da makineye atmak :: eğilir ve çatlar. Elde yıka, hemen kurula.
- Yıkanan tahtayı yatık ve ıslak bırakmak :: alt yüz nemli kalır. Dik koy.
* Altına nemli bez ser :: Tahta kaymaz, bıçağa güvenle yüklenirsin. Bedeli sonunda yıkanacak bir bez daha olmasıdır.
* Sırayı temizden kirliye kur :: Önce sebzeyi, en son çiğ eti doğra; arada yıkama sayısı azalır. Bedeli hazırlığı baştan planlamaktır.
! Ahşabı yağlayacaksan gıdaya uygun mineral yağ ya da balmumu kullan; zeytinyağı gibi mutfak yağları yapışır ve zamanla acır.
? Bir soğanın yarısını ahşap, yarısını plastik tahtada doğra; bıçağın sesini ve eline gelen sertliği karşılaştır.

# enginar | Enginar ayıklama | enginar, enginar ayıklama, enginar çanağı, enginar dibi | 2 | olcek:Dış yaprak-Çanak | how to trim artichoke hearts | 2026-12-29
> Enginar ayıklamak, sert yaprakları, lifli sap kabuğunu ve ortadaki tüyü ayırıp yenen kısmı ortaya çıkarmaktır.
Enginar bir çiçek tomurcuğudur. Yenen yerler çanak, sapın içi ve iç yaprakların etli dipleridir. Dıştaki koyu yeşil yapraklar serttir; soluk sarı, yumuşak yapraklara ulaşana kadar koparıp atarsın.
Sapın lifli dış katını soyunca altındaki yumuşak öz yenir. Ortadaki tüylü bölüm büyük enginarda yenmez, küçük bir kaşıkla çanağı oymadan kazınır. Çok küçük körpe enginarda tüy henüz gelişmediği için dış yapraklar alınınca bütünü yenebilir.
~ Kesilen yüzey havayla buluşunca enzimatik kararma başlar. Limonlu ya da sirkeli su bu tepkimeyi yavaşlatır.
= Dış yapraklar :: soluk sarı, yumuşak yapraklar görünene kadar
= Sap :: koyu, lifli dış kat gidene kadar soy
= Tüy :: çanak pürüzsüz kalana kadar küçük kaşıkla kazı
= Bekletme suyu :: soğuk su ve limon suyu ya da sirke
+ Parmağını çanakta gezdirdiğinde tek bir tüy teli kalmamış.
+ Soyduğun sapta iplik gibi sert lif görünmüyor.
- Sapı baştan kesip atmak :: yenen özü de atarsın. Ucunu tazele, lifli kabuğu soy.
- Tüyü bıçakla derinden oymak :: çanağın etli kısmı gider. Kaşığın kenarıyla sıyır.
- Ayıklananları tezgâhta biriktirmek :: kararırlar. Her birini bitince asitli suya bırak.
* Bütün pişirip sonra temizle :: Yaprakları uçlarından kırpıp bütün pişir, tüyü yumuşayınca kaşıkla al. Bedeli tabakta temiz bir çanak yerine dağılabilen bir enginar olmasıdır.
* Körpe enginar seç :: Küçüklerde tüy ayıklama işi çoğunlukla kalkar. Bedeli tane başına az et çıkmasıdır.
! Eldiven tak: enginar ellerini karartır ve tırnak diplerinden zor çıkar.
? İki çanak ayıkla; birini havada, birini limonlu suda beklet ve bir süre sonra renklerini karşılaştır.

# narenciye | Narenciye: rende, su ve dilim çıkarma | narenciye, suprême, suprem, narenciye dilimleme, limon kabuğu rendesi | 2 | olcek:1-3 | how to supreme citrus segment zest | 2026-12-30
> Narenciyeden üç ayrı malzeme çıkar: kokulu renkli kabuk, ekşi su ve zarından ayrılmış temiz dilim (suprême).
Kabuğun renkli dış katmanı kokuyu taşır, altındaki beyaz katman acıdır. Rende alırken rengi al, beyaz görününce meyveyi çevir. Kabuğu soyulmuş meyveden rende alamazsın; bu yüzden sıra önce rende, sonra kesim, en son sıkmadır.
Suprême için iki ucu kesip meyveyi düz oturt. Kabuğu ve beyaz katmanı meyvenin kavisini izleyerek şeritler hâlinde indir. Sonra meyveyi bir kâsenin üstünde tutup her dilimin iki yanından, zara yapışık biçimde merkeze doğru kes. Portakal ve greyfurt öğrenmek için limon ve mandalinadan daha rahattır.
~ Dilimleri birbirinden ayıran zar ağızda lifli kalır. Bıçağı zarın iki yanından indirdiğinde yalnızca sulu etli kısım çıkar.
= Bir orta limonun rendesi :: yaklaşık 1 yemek kaşığına kadar
= Bir orta limonun suyu :: yaklaşık 2-3 yemek kaşığı, meyveye göre değişir
+ Soyulmuş meyvede beyaz leke kalmamış, etli kısım da kalın kalın gitmemiş.
+ Dilimler bütün çıkıyor, elinde yalnızca ince zarlardan bir yelpaze kalıyor.
- Beyaz katmana kadar rendelemek :: rende acılaşır. Aynı yerden bir kez geç, meyveyi çevir.
- Kör bıçakla kesmek :: dilim ezilir, suyu akar. İnce ve keskin bir bıçak kullan.
- Önce sıkıp sonra rende istemek :: ezilmiş meyve rendeye direnç göstermez. Rendeyi en başta al.
* Sıkmadan önce yuvarla :: Oda sıcaklığındaki limonu tezgâhta hafifçe bastırarak yuvarla; zarlar ezilir, su daha kolay çıkar. Bu meyveyi suprême için yumuşatır, dilimleyeceğin meyveye yapma.
* Zarı boşa atma :: Kesim bitince kalan zar yelpazesini kâsenin üstünde sık; suyu sosa gider.
! Rendeyi kullanacağın anda al; kokusu en güçlü hâlindedir.
? Bir portakalı dilim dilim elle ayır, birini suprême çıkar; ikisini yan yana tadıp zarın dokuya etkisine bak.

# lif-yonu | Lifine karşı dilimleme | lifine karşı, lifine dik, lif yönü, dilimleme yönü | 2 | olcek:0-90 | how to slice meat against the grain | 2026-12-31
> Pişmiş eti kas liflerinin uzandığı yöne dik keserek her lokmadaki lifleri kısaltmaktır.
Lifler etin yüzeyinde yan yana giden ince çizgiler olarak görünür. Bıçağı bu çizgilere paralel değil, onları enine kesecek şekilde tut. Flank ve etek gibi iri lifli parçalarda yön sonucu belirgin biçimde değiştirir; bonfile gibi zaten yumuşak parçalarda o kadar önemli değildir.
Uzun bir etek parçasını önce kısa bölümlere ayır, sonra her bölümü çevirip life dik dilimle. Döşte (brisket) yağsız düz kısım ile yağlı uç kısmın lifleri farklı yöne gider. İkisini ayır ve her birinin yönüne ayrı bak.
~ Kas lifi demetleri çiğnerken kopmaya direnir. Enine kesim bu demetleri kısa parçalara böler, dişine daha az iş kalır.
= Bıçağın life açısı :: 90°, yani dik
= Döş (brisket) dilimi :: yaklaşık bir kurşun kalem kalınlığı
+ Dilimin kesik yüzünde uzun çizgiler yerine kısa lif uçları görüyorsun.
+ Dilim dişle kolay ayrılıyor, ağızda ip gibi uzamıyor.
- Parçayı hiç çevirmeden baştan sona kesmek :: lif yönü değişebilir. Birkaç dilimde bir kesik yüze bak ve eti döndür.
- Yumuşak olsun diye yalnızca ince kesmek :: life paralel dilim ince de olsa sakız gibi kalabilir. Önce yönü bul, sonra kalınlığı ayarla.
* Yönü pişirmeden işaretle :: Kabuk lifleri gizlemeden fotoğrafını çek ya da bir köşeye lif yönünde küçük bir çentik at. Bedeli, çentikten biraz su kaybıdır.
* Uzun parçayı önce böl :: Liflerin uzun gittiği parçayı kısa bloklara ayır; her bloğu çevirip rahatça dilimle. Bedeli dilimlerin daha kısa çıkmasıdır.
! Konuk masasında kesilecek eti önce mutfakta incele; yönü bilmeden ilk dilimi atma.
? Pişmiş bir flank parçasından aynı kalınlıkta iki dilim kes: biri life paralel, biri dik. Gözün kapalı tadıp çiğneme farkını karşılaştır.

# bicak-celigi | Bıçak çeliği ve sertlik | bıçak çeliği, çelik sertliği, Rockwell, karbon çeliği | 2 | cubuk:Alman tipi (HRC) 57;Japon tipi (HRC) 61 | knife steel hardness HRC japanese vs german | 2027-01-01
> Bıçağın keskinliği ne kadar koruyacağını ve ne kadar hırpalanmaya dayanacağını büyük ölçüde çeliğinin sertliği ve türü belirler.
Sertlik Rockwell C ölçeğiyle (HRC) yazılır. Alman tipi bıçaklar genellikle daha yumuşak, Japon tipi bıçaklar daha sert çelikten yapılır. Bu bir eğilimdir, kural değildir; alaşımlar geliştikçe aradaki fark daralabiliyor.
Karbon çeliği ile paslanmaz çelik ayrı bir seçimdir. Karbon çeliği leke tutar ve paslanabilir; zamanla üstünde koyu bir patina oluşur. Paslanmaz çelik korozyona çok daha iyi dayanır ve ihmali daha kolay affeder.
~ Sert çelik ince ağzını daha uzun süre korur ama daha kırılgandır; zorlanınca bükülmek yerine küçük parçalar koparabilir. Yumuşak çelik daha çabuk körelir, buna karşılık darbeye daha dayanıklıdır.
= Alman tipi sertlik :: yaklaşık 56-58 HRC
= Japon tipi sertlik :: yaklaşık 60 HRC ve üstü
= Japon tipi ağız açısı :: her yüzde yaklaşık 15°
= Batı tipi ağız açısı :: her yüzde yaklaşık 20°, bazı modeller daha dar
+ Bıçağı işine göre seçiyorsun: ince dilim için sert ve ince ağız, kabuklu ve kemikli iş için dayanıklı ağız.
- Sert ve ince ağızla kemik ya da sert kabuklu kış kabağı zorlamak :: ağız kırılabilir. Bu işi daha kalın ve dayanıklı bir bıçağa ver.
- Karbon bıçağı asitli malzemeden sonra ıslak bırakmak :: kararır ve paslanır. Hemen sil ve kurula.
* Tek bıçak alacaksan bakımına göre seç :: Bıçağı hemen kurulama alışkanlığın yoksa paslanmaz al. Bedeli karbon çeliğinin sevilen keskinliğinden vazgeçebilmendir.
* İki bıçakla iş böl :: Sert işleri dayanıklı bir bıçağa, ince dilimi sert çelikli bıçağa bırak. İnce ağız daha az yıpranır; bedeli ikinci bir bıçak ve çekmecede yer.
! Kutudaki HRC sayısı tek başına kalite göstermez. Sapın eline oturmasına, ağzın inceliğine ve bileyebileceğin bir çelik olmasına da bak.
? Mutfağındaki bıçakların çelik türünü ve HRC değerini üreticiden öğren. Bir hafta aynı işlerde kullanıp hangisinin keskinliği daha uzun koruduğunu not et.
`);

V('temel', String.raw`
# tahillar | Tahılları tanımak | tahıllar, bulgur, firik, karabuğday, greçka, kinoa | 2 | olcek:2-3 | how to cook whole grains bulgur freekeh buckwheat | 2026-12-22
> Tahıl pişirmek, tanenin işlenme biçimine göre su, ısı ve süreyi ayarlamaktır.
Bulgur önceden pişirilip kurutulmuş ve kırılmış buğdaydır, bu yüzden çabuk hazır olur. Firik genç ve yeşilken toplanıp ateşten geçirilmiş buğdaydır, dumanlı bir tadı vardır. Karabuğday ve kinoa gerçek tahıl değildir ama mutfakta tahıl gibi pişirilir. Arpa ise dişe gelen dokusunu uzun pişmede bile korur.
Ana yöntem basittir: suyu kaynat, taneyi ekle, yeniden kaynayınca ateşi kıs ve kapağı kapat. Su çekilince ocaktan al, kabart ve kapağı kapalı dinlendir. Aşağıdaki oranlar hacimledir ve başlangıç noktasıdır; markaya ve kırım boyuna göre süre değişir, tadarak karar ver.
~ Kırılmış ya da önceden pişirilmiş tanede suyun ve ısının merkeze gideceği yol kısalır. Kabuğu ve kepeği duran bütün tane suyu yavaş alır, daha uzun pişer ve daha diri kalır.
= Bulgur :: 1 ölçü taneye 2 ölçü su; ince bulgur yalnızca ıslatmayla hazır olur
= Karabuğday :: 1 ölçüye 2 ölçü su, yaklaşık 20 dakika
= Kinoa :: 1 ölçüye 2 ölçü su, pişirmeden önce iyice yıka
= Firik :: 1 ölçüye 2,5 ölçü su; bütün tane kırılmıştan uzun pişer
= Arpa :: 1 ölçüye 3 ölçü su, 45-60 dakika
+ Taneler ayrı duruyor, ortası sert değil ama dişe hafif direniyor.
- Her tahıla aynı suyu koymak :: biri lapa olur, öbürü çiğ kalır. Tahılın kendi oranıyla başla.
- Kinoayı yıkamadan pişirmek :: dışındaki saponin acı tat bırakır. Süzgeçte akan suyla yıka.
- Pişer pişmez karıştırıp servis etmek :: tane ezilir, nem dengesiz kalır. Kapağı kapalı dinlendir, sonra çatalla kabart.
* Tuzlu sıcak suyla ıslat :: İnce bulguru kaynar suyla ıslatıp kapat, ocakta beklemen gerekmez. Bedeli, iri bulgurda ortanın sert kalabilmesidir.
* Tepsiye yay :: Salata için pişirdiğin tahılı tepsiye ince yay; çabuk soğur ve lapalaşmaz. Bedeli fazladan bir tepsi yıkamaktır.
! Salatada kullanacağın tahılı biraz erken al. Sosu emerken yumuşamaya devam eder.
? Aynı miktar karabuğdayın yarısını kuru tavada kokusu çıkana kadar kavur, yarısını kavurma. İkisini eşit suyla pişirip yan yana tat.

# mantar | Mantar türleri ve pişirme | mantar, kültür mantarı, istiridye mantarı, shiitake, kuzugöbeği, porçini, cantharellus | 2 | kase:Kültür#e8dcc8;Shiitake#8a5a3b;İstiridye#b9b2a8;Kuzugöbeği#6b4a2b | types of mushrooms how to cook mushrooms | 2026-12-23
> Mantar pişirmek, türün dokusunu tanıyıp suyunu uçurmak ve ardından renk almasını sağlamaktır.
Kültür mantarı yumuşak ve çok yönlüdür; kahverengi olanı daha belirgin tat verir. İstiridye mantarı elle lif lif ayrılır ve kenarları çabuk kızarır. Shiitake'nin şapkası etlidir, sapı ise serttir; sapı et suyuna ayır. Porçini ve cantharellus yoğun kokulu yabani türlerdir. Kuzugöbeğinin petekli şapkasında toprak saklanır ve çiğ yenmez.
Tavada önce su çıkar, sonra bu su uçar, en son renk gelir. Geniş tava, yüksek ateş ve az parti bu sırayı kısaltır. Kurutulmuş mantarı ılık suda yumuşat; süzdüğün suyun dibindeki kumu bırakıp kalanını sosa ya da pilava kat.
Yabani mantarı yalnızca türü uzman tarafından tanınmışsa ye. Zehirli türler yenebilenlere çok benzeyebilir ve pişirmek onları güvenli yapmaz.
~ Mantarın büyük kısmı sudur. Yüzeyde su varken sıcaklık kaynama noktası dolayında kalır; kahverengileşme ancak su uçunca hızlanır.
= Saklama :: kâğıt torbada, buzdolabı rafında, yaklaşık 4-7 gün
= Kültür mantarı :: dilimle ya da dörde böl, geniş tavada yüksek ateş
= Shiitake :: iyice pişir; çiğ ya da az pişmişi döküntü yapabilir
= Kuzugöbeği :: her zaman iyice pişir, çiğ servis etme
+ Tavadaki su çekildi, cızırtı yeniden yükseldi ve kenarlar koyu altın rengi.
- Tavayı tıka basa doldurmak :: mantar kendi suyunda haşlanır. Geniş tava kullan, parti parti pişir.
- Suda bekletmek :: su çeker ve renk alması gecikir. Nemli bezle sil; çok topraklıysa hızlıca yıkayıp hemen kurula.
- Kapalı plastik kapta tutmak :: nem birikir, mantar yapışkanlaşır. Kâğıt torbaya al.
* Elle parçala :: İstiridye mantarını bıçaksız, liflerinden ayır; girintili kenarlar iyi kızarır. Bedeli parçaların eşit olmamasıdır.
* Fırın tepsisine yay :: Çok miktarda mantarı yağlayıp tek sıra yay ve sıcak fırında kavur; başında beklemezsin. Bedeli, tavadaki kadar dip lezzeti oluşmamasıdır.
! Tuzu ne zaman atacağını amacına göre seç. Erken tuz suyu çabuk çıkarır; diri kalsın ve az küçülsün istiyorsan renk aldıktan sonra tuzla.
? Aynı miktar mantarın yarısını küçük, yarısını geniş tavada aynı ateşte pişir. Rengi, suyu ve tadı karşılaştır.
`);

V('temel', String.raw`
# enzimatik-kararma | Enzimatik kararma | enzimatik kararma, polifenol oksidaz, elma kararması, askorbik asit | 2 | olcek:Taze kesik-Kararmış | enzymatic browning prevent cut apples ascorbic acid | 2026-12-26
> Kesilen ya da ezilen meyve ve sebzenin, kendi enzimleri hava ile buluşunca kahverengiye dönmesidir.
Elma, armut, muz, avokado, patates ve enginar bunun tanıdık örnekleridir. Bıçak hücreleri parçalar; ayrı duran enzim ve renksiz bileşikler karışır, havadaki oksijenle koyu pigmentlere dönüşür. Ezilme de aynı kapıyı açar.
Bu tepkime Maillard ya da karamelizasyon gibi ısı istemez, tezgâhta kendiliğinden yürür. Onu üç yerden durdurursun: havayı kesersin, askorbik asit gibi bir koruyucu kullanırsın ya da enzimi ısıyla bozarsın.
~ Askorbik asit, yani C vitamini, oluşan ara maddeleri pigmente dönmeden geri çevirir. Bu sırada kendisi tükenir, bu yüzden koruma süresiz değildir. Limon suyu da yavaşlatır ama saf askorbik asit çözeltisi kadar güçlü değildir.
~ Kaynar su ya da buhar enzimi bozar. Haşlanan parça artık kolay kararmaz, ama dokusu ve tadı da pişmiş olana yaklaşır.
= C vitamini tableti :: 500 mg'lık 6 ezilmiş tablet yaklaşık 1 çay kaşığı askorbik asit eder
= Kesilmiş meyve dışarıda :: en çok 2 saat, sonra buzdolabı; çok sıcak havada süre daha kısadır
+ Kesik yüzey ilk rengini koruyor ve dokusu hâlâ diri.
- Hepsini soyup açıkta bekletmek :: ilk dilimler sona kalmadan kararır. Parça parça kes ve hemen koruyucu suya al.
- Yalnızca sitrik aside güvenmek :: askorbik asidin yerini tam tutmaz. Limon suyu ya da C vitamini kullan.
- Kararmayı bozulma sanmak :: taze kesikte oluşan renk zararsızdır. Kötü koku, küf ya da yapışkanlık varsa at.
* Suya al :: Dilimleri limonlu ya da C vitaminli suya daldırıp süz. Hızlıdır; bedeli limonun tada geçebilmesidir.
* En son kes :: Kararan malzemeyi hazırlık listesinin sonuna koy. Hiçbir şey eklemen gerekmez.
* Yüzeyi kapat :: Ezmelerde streç filmi yüzeye değecek biçimde bastır. Hava azalır, renk daha yavaş döner.
! Koruyucuyu yemeğe göre seç. Limon tadı yakışmıyorsa saf askorbik asit kullan, çünkü belirgin bir tat eklemez.
? Bir elmayı dörde böl. Birini açıkta bırak, birini suya, birini limonlu suya, birini C vitaminli suya daldır. Yarım saat arayla renklerine bak.
# sebze-rengi | Pişirmede sebze rengi | sebze rengi, klorofil, antosiyanin, karotenoid, antoksantin, feofitin | 2 | kase:Klorofil#4f8a3c;Antosiyanin#7b2d6b;Karotenoid#e5862a;Antoksantin#efe8cf | vegetable color pigments cooking chlorophyll anthocyanin | 2026-12-27
> Sebzenin rengi birkaç pigment ailesinden gelir ve her biri ısıya, aside, baza ve suya farklı tepki verir.
Yeşili klorofil verir. Kırmızı lahananın mor-kırmızısı antosiyanindir, havuç ve balkabağının turuncusu karotenoid, karnabahar ve soğanın beyazı antoksantindir. Rengi korumak için önce tencerede hangisinin olduğunu bil.
Yeşil sebze kaynar suda önce parlar, sonra zeytin yeşiline, griye döner. Antosiyanin asitte kırmızıya, bazda maviye kayar ve suya kolay geçer. Karotenoid en dayanıklısıdır; asit ve baz onu belirgin biçimde değiştirmez. Beyaz sebze fazla pişince ya da sert suda sararır veya grileşir.
~ Klorofilin ortasında bir magnezyum atomu vardır. Isı ve asit onun yerine hidrojen geçirir; oluşan feofitin donuk renklidir. Başta görülen parlaklık ise hücreler arasındaki havanın çıkmasındandır.
= Yeşil ve beyaz sebze :: kapaksız pişir
= Sarı, turuncu ve kırmızı sebze :: kapaklı, az suda pişir
= Asit ne zaman :: yeşil sebzeye serviste; kırmızı lahanaya pişerken
+ Yeşil sebze parlak yeşil ve dişe hafif diri. Renk donmaya başlamadan sudan al.
+ Kırmızı lahana mora ya da maviye kaçmıyor, kırmızısı canlı.
- Yeşil sebzeye pişerken limon ya da sirke koymak :: renk zeytin yeşiline döner. Asidi servis anında ekle.
- Rengi korusun diye karbonat atmak :: yeşil parlar ama doku yumuşayıp lapalaşır. Karbonatı bırak, süreyi kısalt.
- Kırmızı lahanayı bol suda haşlamak :: pigment suya geçer, sebze solar. Az suda, kısa pişir ve biraz sirke ekle.
* Buhara al :: Sebzeyi suya batırmak yerine buharda pişir; suya daha az renk ve tat geçer. Bedeli, tek kat dizmezsen eşit pişmemesidir.
* Asidi ikiye böl :: Limonlu ya da domatesli yemekte asidin azını başta, kalanını sebze yumuşayınca ekle. Asit yumuşamayı geciktirdiği için süre uzamaz; bedeli ocak başında ikinci kez tatmaktır.
! Keskin kokulu sebzede (lahana, brokoli, karnabahar, Brüksel lahanası) bol su ve açık tencere kokunun bir kısmını uzaklaştırır. Karşılığında suya tat ve besin de geçer; amacına göre seç.
? Kırmızı lahanayı ince doğra, üç küçük tencereye az suyla böl. Birine sirke, birine bir tutam karbonat koy, birini sade bırak. Renkleri ve dokuyu karşılaştır.

# termometre-kalibrasyonu | Termometre doğrulama ve ölçüm yeri | termometre kalibrasyonu, termometre ayarı, prob termometre, buz testi | 1 | olcek:0-100 | how to calibrate a food thermometer ice water method | 2026-12-29
> Termometrenin doğru gösterdiğini bilinen bir sıcaklıkta sınama ve ucu yemeğin doğru yerine sokma işidir.
En kolay sınama buzlu sudur. Bardağı ince kırılmış buzla doldur, soğuk su ekle, karıştır ve ucu ortasına daldır. Kaynar su yöntemi üst aralığı sınar, ama kaynama noktası yükseklikle düştüğü için bulunduğun rakımı hesaba kat.
Kadranlı modellerin çoğunda kadranın altında ayar somunu bulunur. Dijitallerin bir kısmı ayarlanır, bir kısmı ayarlanmaz; kullanım kılavuzuna bak. Ayarlanmayanda ya sapmayı her ölçümde hesaba kat ya da sapma büyükse cihazı yenile.
Yemekte ucu en kalın yere sok; kemiğe, yağa ve kıkırdağa değdirme. İnce parçaya yandan gir. Rosto ve güveç gibi büyük işlerde birkaç yerden ölç.
~ Buz ile su bir arada durdukça karışımın sıcaklığı sabit kalır, bu yüzden elinde her zaman bilinen bir nokta olur. Termometre ucundan değil sensör bölümünden okur; o bölüm yemeğin içine girmezse gördüğün sayı yüzeyle merkezin karışımıdır.
= Buzlu suda okuma :: 0 °C
= Daldırma derinliği :: en az 5 cm, ucu bardağın dibine ve kenarına değmeden
= Okumadan önce bekleme :: en az 30 saniye
+ Buzlu suda değer durulmuş ve 0 °C gösteriyor.
- Ucu bardağın dibine ya da kenarına dayamak :: suyu değil camı ölçersin. Ucu karışımın ortasında tut.
- Kemiğin yanından ölçmek :: okuma etin merkezini göstermez. Kemikten uzak, en kalın yerden gir.
- Kadranlı termometreyi ince köfteye tepeden batırmak :: sensör dışarıda kalır. Yandan, boylamasına gir.
* Bardağı ölçümden önce hazırla :: Buzlu su bardağı tezgâhta dururken termometreyi işe başlamadan yokla. Bedeli bir avuç buz ve kısa bir beklemedir.
* Sapmayı üstüne yaz :: Ayarlanmayan cihazın farkını bir etikete yazıp kılıfına yapıştır. Bedeli her okumada toplama çıkarma yapmak ve farkı arada yeniden sınamaktır.
! Termometre yere düştüyse ya da okuma sana tuhaf geliyorsa yemeği suçlamadan önce buz testini yap.
? Aynı tavuk butunu önce kemiğin dibinden, sonra en kalın etten ölç. Sayıların farkını not et.

# rakim | Yüksek rakımda pişirme | yüksek rakım, rakım ayarı, yüksek irtifa | 2 | cubuk:Deniz seviyesi 100;1500 m 95 | high altitude cooking baking adjustments | 2026-12-30
> Rakım yükseldikçe hava basıncı düşer; su daha düşük sıcaklıkta kaynar, daha hızlı buharlaşır ve hamurdaki gaz daha çok genleşir.
Ayar gereği kabaca 900-1000 metreden sonra başlar. Suda pişen her şey uzar: haşlama, makarna, yumurta, ağır ateşte et. Fırındaki sıcaklık ise rakımdan etkilenmez, bu yüzden fırında kavrulan et için deniz seviyesi bilgisi geçerlidir.
Kek ve ekmek başka davranır. Gaz hızlı genleşir; hamur erken kabarıp yapısı tutmadan çökebilir. Çare kabartıcıyı ve şekeri biraz kısmak, sıvıyı artırmak ve fırını biraz yükseltmektir. Mayalı hamuru saate göre değil hacmine göre izle.
Konserve yapıyorsan deniz seviyesi süresi ve basıncı yetmez; rakımına göre hazırlanmış resmi bir konserve tablosu kullan.
~ Basınç düşünce su molekülleri sıvıdan daha kolay ayrılır. Kaynama erken başlar ama su daha soğuktur; fokurdaması seni aldatmasın. Düdüklü tencere basıncı yükselterek bu kaybı geri alır.
= Suyun kaynaması, yaklaşık 1500 m :: 95 °C
= Kek fırını, 900-1000 m üstü :: deniz seviyesinden yaklaşık 8-14 °C yüksek
= Kızartma yağı :: her 300 m için yaklaşık 1,5-2 °C düşük
= Ağır ateşte et, 1500 m :: süre yaklaşık dörtte bir kadar uzayabilir
+ Kekin ortası çökmeden pişiyor, kürdan temiz çıkıyor.
+ Şurup, soğuk suya damlatınca istediğin kıvamı veriyor.
- Şurubu deniz seviyesi derecesine kadar kaynatmak :: fazla koyulaşır. Kendi suyunun kaynama noktasını ölç, 100 °C'den farkını tarifteki dereceden düş.
- Mayalı hamuru tarifteki süre kadar bekletmek :: fazla mayalanır. İki katına çıkınca ilerle.
- Kızartmayı aynı yağ sıcaklığında yapmak :: içi pişmeden dışı fazla kızarır. Yağı biraz düşür, süreyi uzat.
* Ağır yemeği düdüklüde pişir :: Et ve bakliyatta uzayan süreyi büyük ölçüde geri alırsın. Bedeli kapağı açmadan yoklayamamandır.
* Kek ayarını kalıbın yanına yaz :: Her denemede tek şeyi değiştir ve sonucu not et. Bedeli ilk birkaç kekin deneme olmasıdır.
! Rakımını bir kez öğren ve suyunun kaç derecede kaynadığını ölç. Sonraki bütün ayarların dayanağı bu iki sayıdır.
? Bir tencere suyu fokur fokur kaynat ve termometreyle ölç. 100 °C ile arasındaki farkı mutfak defterine yaz.

# sebze-yumusamasi | Sebze neden yumuşar, neden diri kalır? | sebze dokusu, sebze yumuşaması, hücre duvarı | 2 | tava:hasla | why vegetables soften when cooked pectin | 2026-12-31
> Sebzenin yumuşaması, hücreleri birbirine yapıştıran pektinin ısıyla çözülmesidir; ortamın asidi, bazı ve mineralleri bunu hızlandırır ya da yavaşlatır.
Çiğ sebzenin çıtırlığı sağlam hücre duvarlarından ve hücreleri bir arada tutan pektinden gelir. Pişirdikçe pektin parçalanıp suya geçer, hücreler birbirinden ayrılır ve doku gevşer.
İki yardımcın var: ortam ve sıcaklık. Asit pektini korur, sebze geç yumuşar. Karbonat gibi bazlar parçalanmayı hızlandırır. Tuzun sodyumu yumuşamayı kolaylaştırır, kalsiyum ise pektin zincirlerini birbirine bağlayıp dokuyu tutar.
Ilık bir ön ısıtma ters yönde çalışır: sebze sonradan kaynasa bile daha diri kalır.
~ Sebzenin içindeki pektin metilesteraz enzimi ılık ısıda çalışır ve pektini kalsiyumla bağlanmaya hazırlar. Bağlanan pektin sonraki pişirmede daha zor parçalanır.
= Sertleştiren ön ısıtma :: yaklaşık 60 °C; en uygun sıcaklık sebzeye göre biraz değişir
= Diri kalsın istiyorsan :: domates, sirke ya da limonu baştan kat
= Çabuk dağılsın istiyorsan :: asidi sona bırak; püre ve çorbada bir tutam karbonat
+ Bıçağın ucu hafif bir dirençle giriyorsa sebze pişmiş ama dağılmamıştır.
+ Kenarlar yuvarlanıp suyu bulandırmaya başladıysa pektin çözülüyor demektir.
- Sebzeyi domatesli sosa çiğ atıp yumuşamasını beklemek :: asit yumuşamayı yavaşlatır. Önce sade suda ya da yağda yumuşat, asidi sonra ekle.
- Karbonatı ölçüsüz katmak :: doku lapaya döner, tat sabunsu olur. Bir tutamla başla.
- Haşlama suyuna sirkeyi düşünmeden eklemek :: sebze geç pişer ve yeşil renk solar.
* Patatesi şeklini koruyacaksa sirkeli suda haşla :: Suya az sirke kat; salatalık patates kolay dağılmaz. Bedeli pişmenin uzaması ve hafif ekşiliktir.
* Çorbada karbonatla süreyi kısalt :: Sert sebzeye bir tutam karbonat kat, daha çabuk ezilir. Bedeli fazlasında bozulan tattır.
! Asidi ne zaman kattığın bir doku kararıdır. Tadı sonda ayarlayabilirsin ama dağılmış sebzeyi toplayamazsın.
? Eş büyüklükte havuç dilimlerini üç küçük tencerede pişir: sade su, sirkeli su, bir tutam karbonatlı su. Aynı anda çıkar ve çatalla karşılaştır.

# et-rengi | Et rengi: miyoglobin | miyoglobin, myoglobin, et rengi, metmiyoglobin, duman halkası | 2 | olcek:63-74 | meat color myoglobin doneness | 2027-01-01
> Etin rengini büyük ölçüde kasta duran miyoglobin pigmenti belirler; bu renk tek başına ne tazeliği ne de pişmişliği kanıtlar.
Miyoglobin kendi halinde morumsudur. Oksijenle buluşunca parlak kırmızıya döner. Işık ve uzun süreli temasla metmiyoglobine dönüşür ve kahverengimsi kırmızı olur. Vakum paketteki etin mor görünmesi bu yüzden olağandır.
Pişerken renk her ette aynı anda dönmez. Kıyma güvenli sıcaklığa gelmeden kahverengileşebilir, yağsız kıyma ise bu sıcaklığın epey üstünde pembe kalabilir. Nitritli kür ürünleri pişince de pembe kalır. Izgara ve tütsüde yüzeyin altında oluşan pembe halka da çiğlik işareti değildir.
~ Rengi, miyoglobinin ortasındaki demirin durumu ve ona neyin bağlandığı belirler. Isı pigmenti bozar ve et kahverengiye döner; nitrit ya da yanma gazları bağlandığında pembe ton kalır.
= Bütün parça (dana, kuzu, domuz) :: merkezde 63 °C, ardından en az 3 dakika dinlendirme
= Kıyma (kırmızı et) :: merkezde 71 °C
= Tavuk ve hindi (kıyması dahil) :: 74 °C
+ Termometre en kalın yerin ortasında hedef sıcaklığı gösteriyor; kararı renge göre vermiyorsun.
- Kahverengileşen köfteyi pişmiş saymak :: renk erken dönebilir. Merkezden termometreyle ölç.
- Pembe kalan eti pişmemiş sanıp kurutmak :: sıcaklık hedefe ulaştıysa pembelik tek başına sorun değildir.
- Vakumdan mor çıkan eti bozuk sanmak :: mor renk havasızlıktandır. Bozulmayı kötü koku, yapışkanlık ve sümüksü yüzeyden anla.
* Rengi değil termometreyi oku :: Köfteyi yandan, ortasına kadar sokarak ölç. Bedeli bir termometre almak ve her partide ölçmektir.
* Vakum etine biraz hava ver :: Paketi açtıktan sonra eti kısa süre açıkta tut; yüzeyi kırmızıya dönebilir. Bekleyemiyorsan renge bakmadan kokla ve dokun.
! Müşteri ya da sofradaki biri pembelik için sorarsa gözünle savunma yapma; ölçtüğün sıcaklığı söyle.
? Çiğ kıymadan bir parçayı sıkıca kapat, bir parçayı açıkta bırak. Bir süre dolapta tuttuktan sonra yüzeylerinin ve içlerinin rengini karşılaştır.
`);

V('sos', String.raw`
# yesil-soslar | Yeşil ot sosları | yeşil ot sosu, pesto, chimichurri, salsa verde, gremolata | 2 | oran:Ot;Yağ;Asit;Tuzlu eşlikçi | herb sauce pesto chimichurri salsa verde technique | 2026-12-22
> Taze otu yağ, tuz ve çoğu zaman asitle birleştiren, pişirmeden yapılan sostur.
Pesto fesleğen, sarımsak, çam fıstığı, sert peynir ve zeytinyağıyla bağlanan bir ezmedir. Chimichurri maydanoz, kekik otu, sarımsak, sirke ve yağla daha akışkan ve taneli kalır. İtalyan salsa verde ise maydanozu kapari, ançüez ve limonla keskinleştirir.
Dokuyu sen seçersin. Bıçakla kıymak taneleri ayrı tutar, havan otu ezerek kokusunu açar, robot en hızlı yoldur ama kısa vuruşlarla çalışmak gerekir. Sabit bir oran arama: yağı azar azar ekle, tadıp tuzu ve asidi en sonda ayarla.
~ Kesilen ve ezilen yaprakta enzimler havayla buluşur, yaprak kararır. Kısa haşlama bu enzimleri durdurur, asit ve yüzeydeki yağ ise kararmayı yavaşlatır.
= Fesleğeni haşlama :: kaynar suda çok kısa, hemen ardından buzlu suya
= Ev yapımı otlu yağlı sos :: buzdolabında en çok 4 gün
= Uzun saklama :: dondurucuda
+ Renk canlı yeşil, yağ ile ot tek kaşıkta birlikte geliyor.
- Islak otla çalışmak :: sos sulanır ve tadı seyrelir. Yaprakları yıkadıktan sonra iyice kurut.
- Robotu uzun süre aralıksız çalıştırmak :: ısınan ot koyulaşır ve kokusu donuklaşır. Kısa vuruşlarla çalış.
- Otlu ya da sarımsaklı yağı tezgâhta bekletmek :: botulizm riski vardır. Hemen dolaba koy, süresi geçeni tatmadan at.
* Sapları da kullan :: Maydanozun ince saplarını yapraklarla birlikte kıy, ayıklama süren kısalır. Bedeli biraz daha lifli bir dokudur; kalın ve odunsu sapları at.
* Küp kalıbında dondur :: Sosu buz kalıbına bölüp dondur, donunca kapalı poşete al. Tek porsiyon hazır olur; bedeli tazeliğin bir kısmının gitmesidir.
! Asidi servise yakın ekle. Uzun bekleyen sirke ve limon otun rengini soldurur.
? Aynı pestoyu iki kez yap: birinde fesleğeni haşla, birinde çiğ kullan. İki saat sonra renklerini ve kokularını karşılaştır.

# domates-sosu | Domates sosu | domates sosu, marinara, pomodoro, passata | 1 | oran:Domates;Yağ;Aromatik;Tuz | tomato sauce technique marinara pomodoro fresh vs slow cooked | 2026-12-23
> Domatesin yağ, tuz ve bir aromatikle suyunu azaltarak sosa dönüşmüş hâlidir.
İki yön vardır. Kısa pişen sos parlak, ekşimsi ve taze kokar; marinara ve pomodoro bu yöne yakındır. Uzun pişen sos daha koyu, tatlı ve derin olur. Hangisini istediğine yemeğe göre karar ver: ince makarnaya taze sos, etli ve fırınlanan yemeklere yoğun sos yakışır.
Mevsim dışında iyi bir konserve bütün domates, soluk taze domatesten daha güvenilir sonuç verir. Elle ezersen taneli, süzgeçten ya da sebze değirmeninden geçirirsen pürüzsüz olur. Sarımsağı ya da soğanı önce yağda yumuşat, domatesi sonra ekle.
~ Uzun kaynama suyu uçurup tadı yoğunlaştırır, ama taze kokuyu veren uçucu bileşikler de gider. İkisini birden istiyorsan domatesin bir kısmını ayır ve sona doğru ekle.
= Taze tarz sos :: kısa pişir, suyu hafif çekince ocaktan al
= Buzdolabında saklama :: 3-4 gün
= Evde kavanozlama, limon suyu :: yarım litreye 1 yemek kaşığı, litreye 2 yemek kaşığı şişe limon suyu
= Evde kavanozlama, limon tuzu :: yarım litreye çeyrek çay kaşığı, litreye yarım çay kaşığı
+ Kaşıkla tencerenin dibinde yol açtığında sos hemen geri akıp suyla dolmuyor.
- Sarımsağı yakmak :: sosun tamamı acılaşır. Kısık ateşte açık altın rengine gelmeden domatesi ekle.
- Asitliği yalnızca şekerle bastırmak :: tat düz ve yapışkan olur. Önce tuzu ayarla, biraz daha pişir ya da sonda bir parça tereyağı ekle.
- Asit eklemeden kavanozlamak :: domates her zaman yeterince asitli değildir, botulizm riski doğar. Güncel resmî bir konserve tarifini süresiyle birlikte uygula ya da dondur.
* Soğanı bütün bırak :: İkiye bölünmüş soğanı tereyağı ve domatesle birlikte pişir, sonunda çıkar. Doğramazsın; bedeli soğan tadının daha hafif kalmasıdır.
* Geniş tavada pişir :: Geniş yüzey suyu daha hızlı uçurur, sos kısa sürede koyulaşır. Bedeli daha çok sıçrama ve dibi gözleme gereğidir.
! Etiketi oku. Kalsiyum klorür eklenmiş konserve domates parça hâlini daha çok korur; pürüzsüz sos istiyorsan ez ya da süzgeçten geçir.
? Aynı konserveyi ikiye böl: birini kısa, birini birkaç kat daha uzun pişir. Yan yana tat ve hangisinin hangi yemeğe gideceğini yaz.

# corbalar | Çorba mantığı ve terbiye | çorbalar, terbiyeli çorba, yayla çorbası, mercimek çorbası | 2 | kase:Sıvı#d9b45a;Gövde#c9703a;Bağlayıcı#f2eee0;Bitiriş#7f9a4a | soup making liaison tempering yogurt egg soup | 2026-12-24
> Çorba, lezzetli bir sıvının gövde, kıvam ve bitirişle kurulmuş hâlidir; terbiye ise yumurta, yoğurt ya da limonla yapılan son bağlamadır.
Berrak çorbada iş sıvıdadır: iyi bir et ya da sebze suyu, az ve düzgün kesilmiş malzeme. Püre çorbada gövdeyi sebze ya da bakliyat verir. Terbiyeli ve yoğurtlu çorbada kıvam yumurta, un ve yoğurttan gelir ve ısı kontrolü ister.
Sırayı koru: önce aromatikleri yağda yumuşat, sonra sıvıyı ekle, ana malzeme pişince kıvamı ayarla. Tuz, asit ve taze otu sonda tadarak bitir.
~ Yumurta ve yoğurt proteinleri ani ısıda sıkışıp pütür pütür toplanır. Karışımı sıcak sıvıyla azar azar ılıtmak ani sıcaklık farkını azaltır; un ya da nişasta da kesilmeye karşı tampon olur.
= Yumurtalı terbiye :: karışım en az 71 °C'ye ulaşmalı
= Artan çorbayı ısıtma :: fokurdayarak kaynayana kadar; yumurtalı çorbada kesilmemesi için sürekli karıştır
= Artan çorbayı dolaba koyma :: en geç 2 saat içinde, yayvan kaplarda
= 32 °C'den sıcak ortam :: bekleme sınırı 1 saat
+ Terbiyeli çorba kaşığın arkasını ince ve pürüzsüz bir tabaka hâlinde kaplıyor.
- Terbiyeyi doğrudan kaynayan tencereye dökmek :: yumurta topaklanır. Önce kepçeyle sıcak sıvı ekleyip ılıt, ocağı kıs ve karıştırarak kat.
- Büyük tencereyi olduğu gibi soğumaya bırakmak :: orta kısım uzun süre ılık kalır. Yayvan kaplara böl.
* Unu yoğurda baştan çırp :: Yoğurt, yumurta sarısı ve unu soğukken pürüzsüz çırp, sonra ılıt. Kesilme riski azalır; bedeli biraz daha koyu ve az keskin bir çorbadır.
* Tencerede püre yap :: El blenderıyla doğrudan tencerede çek. Kap aktarmazsın; bedeli süzülmüş çorba kadar ipeksi olmamasıdır.
! Kıvamı en sonda sıvıyla ayarla. Çorba beklerken koyulaşır; sıcak su ya da et suyu ekleyince tuzu yeniden tat.
? Bir kepçe çorbayı üç kâseye böl: birine tuz, birine birkaç damla limon, birine ikisini ekle. Yan yana tadıp farkı not et.

# aromali-tereyagi | Aromalı tereyağı | aromalı tereyağı, bileşik tereyağı, beurre composé, maître d'hôtel, otlu tereyağı | 2 | kase:Tereyağı#f2d57e;Taze ot#5f8a3a;Limon kabuğu#e8c53a | compound butter herb butter log | 2026-12-26
> Yumuşak tereyağına ot, baharat ya da narenciye kabuğu yedirip soğutarak hazırlanan, sıcak yemeğin üstünde eriyip sosa dönüşen yağdır.
Izgara et, balık, sebze ve ekmek için hazır bir bitiriş sosudur. Maydanoz ve limonlu maître d'hôtel en bilinen örneğidir; sarımsak, hardal, ançüez ya da acı biberle sonsuz çeşitlenir.
Tereyağı yumuşak olmalı ama erimemeli. Erimiş yağ ayrışır ve rulo tutmaz. Karışımı yağlı kâğıda koyup rulo yap, sertleşince dilimle.
~ Aroma bileşiklerinin çoğu yağda çözünür. Tereyağı bu kokuları tutar ve sıcak yemeğin üstünde erirken yavaşça bırakır.
~ Ottaki ve sarımsaktaki su, yağın içinde bakterilere yer açar. Bu yüzden tereyağı da taze bir gıda gibi soğukta tutulur.
= Temel oran :: 115 g tereyağına 1-2 yemek kaşığı ek malzeme
= Rulo kalınlığı :: yaklaşık 2,5 cm
= Buzdolabında, genel tarif önerisi :: en çok 1 hafta
= Taze sarımsak ya da otluysa temkinli sınır :: 4 gün (yağda ot ve sarımsak kuralından uyarlama)
= Dondurucuda :: 1 ay içinde kullan
+ Parmağınla bastırınca tereyağı kolayca göçüyor ama parlayıp akmıyor; karıştırmaya hazır.
+ Dilim sıcak etin üstünde yavaşça eriyor ve otlar eşit dağılmış görünüyor.
- Tereyağını eritip karıştırmak :: doku ayrışır, rulo olmaz. Oda sıcaklığında yumuşat.
- Otları ıslak doğramak :: yağ suyu tutmaz, damlalar kalır ve ömrü kısalır. Yaprakları iyice kurula.
- Ruloyu tezgâhta unutmak :: taze malzemeli yağ ılık ortamda güvenli kalmaz. Gereken dilimi kes, kalanı hemen dolaba koy.
* Dilimleyip dondur :: Sertleşen ruloyu dilimle ve dilimleri kapalı kapta dondur. İstediğin kadarını alırsın; bedeli dondurucuda biraz daha yer tutmasıdır.
* Kırpıntı otu değerlendir :: Elde kalan yumuşak otları kurulayıp doğra ve tereyağına kat. İsraf azalır; bedeli karışımın tadının her seferinde değişmesidir.
! Tuzu azar azar ekle ve küçük bir parçayı sıcak ekmekte tat. Soğuk yağ, tuzu ve asidi olduğundan sönük gösterir.
? Aynı tereyağını ikiye böl: birine yalnızca maydanoz, ötekine maydanoz ve limon kabuğu kat. İkisini sıcak patateste yan yana tat.

# yemisli-soslar | Yemişli soslar: tarator ve romesco | tarator, romesco, muhammara, yemişli sos, cevizli sos | 2 | kase:Yemiş#b08a5a;Ekmek#e3c99a;Zeytinyağı#b5b84a;Asit#f0d860 | tarator romesco walnut sauce technique | 2026-12-28
> Yemişli sos, dövülmüş ceviz, badem ya da fındığın ekmek, yağ ve asitle koyu bir macuna dönüştürülmesidir.
Türk taratoru ceviz, sarımsak, ıslatılmış ekmek, limon ve zeytinyağıyla kurulur. Lübnan ve Suriye'de tarator adı çoğunlukla tahinli sosu anlatır. İspanyol romescosu aynı aileye közlenmiş kırmızı biber ve şeri sirkesi ekler.
Kıvamı yemişin öğütülme derecesi belirler. Kısa çalıştırırsan taneli, uzun çalıştırırsan pürüzsüz olur. Koyulaşan sosu suyla aç.
~ Ekmek suyu tutup sosa gövde verir ve keskin tatları yumuşatır. Kavurmak yemişin aromasını belirginleştirir.
= Fırında yemiş kavurma süresi :: 5-10 dakika, bir iki kez karıştırarak; renge ve kokuya bak
= Tavada kavurma ısısı :: yağsız tavada orta ateş, sürekli karıştır
= Romesco için şeri sirkesi :: bir kavanoz közlenmiş bibere yaklaşık 1,5 yemek kaşığı
= Kavrulmuş yemişi dondurmak :: hava almayan kapta en az 1 ay dayanır
+ Yemiş mis gibi kokuyor ve rengi bir ton koyulaşmış.
+ Sos kaşıkta duruyor, yüzeyinde ayrılmış yağ gölü yok.
- Yemişi fırında unutmak :: kısa sürede yanar ve acılaşır. Kenarlı tepsi kullan, sık bak.
- Hepsini uzun süre çalıştırmak :: doku kaybolur. Kısa darbelerle çalıştır ve arada bak.
- Misafire içindekini söylememek :: ceviz, badem, fındık ve buğday ekmeği alerjendir. Servisten önce belirt.
* Kavanoz biberi :: Romesco için közlenmiş biberi hazır al, süzüp kullan. Bedeli taze köz kokusunun azalmasıdır.
* Toplu kavur :: Yemişi bir kerede kavurup soğut ve dondur. Bedeli dondurucuda yer ayırmaktır.
! Tuzu ve asidi sosu biraz beklettikten sonra bir kez daha tat; sosu oda sıcaklığında servis et.
? Aynı taratoru yarı kavrulmuş, yarı çiğ cevizle iki kâse yap ve ekmekle yan yana tat.

# toum | Toum (Lübnan sarımsak sosu) | toum sosu, sarımsak sosu, sarımsaklı sos, lübnan sarımsak sosu | 2 | oran:Sarımsak 4;Yağ 12;Limon suyu 1 | 2026-12-29 | toum lebanese garlic sauce
> Toum, sarımsak, nötr yağ, limon suyu ve tuzun çırpılmasıyla kurulan, yumurtasız, bembeyaz ve kabarık bir emülsiyondur.
Mayonezin akrabasıdır ama burada yağı tutan şey yumurta sarısı değil, ezilen sarımsağın kendisidir. Izgara tavuk ve etin, kızarmış patatesin, dürümün yanına gider.
Sarımsak tuzla pürüzsüz bir ezme olana kadar parçalanır, sonra yağ çok ince akıtılır ve limon suyuyla sırayla verilir. Sos giderek beyazlar, koyulaşır ve kaşıkta dik durur.
~ Parçalanan sarımsak, yağ damlacıklarını sulu kısımda asılı tutan maddeler salar. Bu tutucu güç yumurtanınkinden zayıftır; yağ hızlı gelirse damlacıklar birleşir ve sos ayrılır.
= Sarımsak ve yağ (hacimce) :: 1 ölçü ayıklanmış sarımsağa 2,5-3 ölçü nötr yağ
= Limon suyu :: 1 su bardağı sarımsağa yaklaşık çeyrek su bardağı
= Buzdolabında saklama :: 4 °C ve altında en çok 4 gün; taze sarımsaklı yağ karışımlarının resmi sınırıdır
+ Sos mat beyaz, hacimli ve kalın mayonez kıvamında; kaşıktan akmıyor.
- Yağı hızlı dökmek :: emülsiyon kırılır. İnce iplik gibi akıt, koyulaştığını gördükçe devam et.
- Limonu sona bırakmak :: ağırlaşan karışım ayrılabilir. Yağla sırayla, azar azar ver.
- Sızma zeytinyağı kullanmak :: sosa acılık ve renk verir. Tadı ve rengi nötr bir yağ seç.
- Oda sıcaklığında bekletmek :: çiğ sarımsak ve yağ botulizm riski taşır. Hemen soğut; internette gördüğün haftalarca saklama sürelerine güvenme.
* Kesileni yeni ezmeyle topla :: Yeni bir sarımsak ezmesi hazırla ve ayrılan sosu ona azar azar yedir. Bedeli sosun çoğalmasıdır.
* Nohut suyuyla kurtar :: Robota biraz nohut haşlama suyu koy, kesilen sosu ince ince akıt. Bedeli tadın bir miktar yumuşamasıdır.
! Az miktarı büyük robotta yapma; bıçak ezmeyi yakalayamaz. Robotu durdurup kenarları sık sık sıyır.
? Sostan bir kaşık yoğurda, bir kaşık mayoneze karıştır; sarımsağın keskinliğinin nasıl değiştiğini karşılaştır.

# beurre-noisette | Kahverengi tereyağı (beurre noisette) | beurre noisette, kahverengi tereyağı, fındık tereyağı, brown butter | 2 | tava:arroser | beurre noisette brown butter technique | 2026-12-30
> Tereyağını suyu uçup süt katıları fındık rengine gelene kadar pişirerek yapılan, yemiş kokulu yağ.
Tereyağı yağ, su ve süt katılarından oluşur. Isınınca önce erir, sonra suyu kaynayarak uçar ve köpürür. Su bitince sıcaklık yükselir, dipteki süt katıları renk alır. Tatlıda da tuzluda da sade tereyağının yerine derinlik verir.
Açık renkli bir tava kullan ki dipteki rengi görebilesin. Sürekli karıştırırsan katılar dibe yapışmadan eşit renk alır. Renk tutunca yağı hemen başka kaba al; sıcak tavada pişmeye devam eder.
~ Kokuyu veren süt katılarındaki protein ve şekerin kahverengileşmesidir. Katılar kütlenin çok küçük bir parçasıdır ama lezzetin çoğunu onlar taşır.
= Tereyağının yapısı :: yaklaşık %80 yağ; kalanı büyük ölçüde su, %1-2 kadarı süt katıları
= Renk alma :: su uçtuktan sonra, 130 °C'nin üstünde
= Fire :: 115 g tereyağından yaklaşık 100 g kahverengi tereyağı; eksilen çoğunlukla sudur
+ Dipteki tortu fındık renginde, koku kavrulmuş yemiş gibi.
+ Cızırtı azalır; köpüğü aralayıp rengi kontrol etme vakti gelmiştir.
- Tortuyu siyaha götürmek :: tat acılaşır. Siyah tortuyu süzüp at, acılık yağa geçtiyse baştan başla.
- Koyu renkli tavada yapmak :: rengi seçemezsin. Açık renkli tava kullan ya da kaşıkla beyaz tabağa örnek al.
- Tarifte doğrudan tereyağı yerine koymak :: su eksildiği için hamur kurur. 115 g tereyağı başına yaklaşık 1 yemek kaşığı sıvı geri ekle.
* Süt tozuyla çoğalt :: Eriyen yağa biraz yağsız süt tozu kat, kısık ateşte karıştır; kahverengi tortu artar. Bedeli tozun çabuk yanmasıdır.
* Toplu yap, dolapta tut :: Kapalı kapta buzdolabında saklanır, donunca yeniden hafifçe erit. Bedeli dokusunun taze tereyağından daha taneli olmasıdır.
! Tortuyu süzme; lezzet oradadır. Süzersen elde ettiğin daha dayanıklı ama daha sade bir yağ olur.
? Aynı tereyağının yarısını yalnız erit, yarısını kahverengileştir; iki kaşığı yan yana kokla ve tat.
`);

V('ferment', String.raw`
# taze-sosis | Taze sosis yapımı | sosis, sosis yapımı, taze sosis, sosis kılıfı | 3 | oran:Yağsız et 75;Yağ 25 | how to make fresh sausage grinding binding casing | 2026-12-22
> Taze sosis, tuzlanmış ve çekilmiş et ile yağın yoğrularak bağlanmasıyla yapılan, kürlenmediği için çiğ et gibi saklanıp pişirilen karışımdır.
İyi sosisi üç şey belirler: yeterli yağ, tartılmış tuz ve soğukluk. Yağsız karışım kuru ve sert olur. Yağ ısınırsa bıçakta sıvanır, ete dağılır ve pişerken dışarı akar. Bu yüzden et, yağ ve makine parçaları çalışmaya başlamadan iyice soğutulur, hatta et kısa süre dondurucuda sertleştirilir.
Çekilen karışım tuzla birlikte, yüzeyi yapış yapış olana kadar yoğrulur. Kılıf şart değildir: aynı karışım köfte gibi yassı ya da silindir biçiminde de pişer. Kılıfa dolduracaksan hava boşluğu bırakma ve kılıfı çatlayacak kadar sıkı doldurma.
~ Tuz etin kas proteinlerinin bir kısmını çözer. Yoğurma bu yapışkan proteinleri parçaların arasına yayar; ısıyla pıhtılaşınca suyu ve yağı tutan bir ağ oluşur.
= Yağ oranı :: toplam ağırlığın yüzde 20-30'u
= Tuz :: et ve yağ ağırlığının yüzde 1,5-2'si; tartarak koy
= İç sıcaklık (dana, kuzu, domuz) :: en az 71 °C
= Çiğ taze sosis dolapta :: 1-2 gün; daha uzunsa dondur
+ Avucuna aldığın karışım yapışkan bir yüzey gösteriyor ve parçalar birbirinden ayrılmıyor.
+ Kesitte et ve yağ ayrı taneler olarak görünüyor, tavada erimiş yağ gölü oluşmuyor.
- Eti ılık çekmek :: yağ sıvanır, doku yağlı ve kumlu olur. Et ve parçaları yeniden soğut.
- Az yoğurmak :: sosis dilimlenince dağılır, suyunu bırakır. Yüzey yapışkanlaşana kadar yoğur.
- Harlı ateşte pişirmek :: kılıf patlar, dışı yanar, içi çiğ kalır. Orta ateşte çevirerek pişir ve ortasını ölç.
* Kılıfsız başla :: Karışımı streçle sarıp silindir yap ya da yassı köfte biçimi ver. Doldurma aleti gerekmez; bedeli kılıfın gevrek ısırığından vazgeçmektir.
* Hazır kıymayla dene :: Kasaptan yağ oranı yüksek, iri çekilmiş kıyma iste, tuzunu tartıp yoğur. Makine gerekmez; bedeli dokuyu ve yağ oranını daha az denetlemendir.
! Bütün partiyi doldurmadan küçük bir parça pişirip tat. Tuz ve baharatı düzeltmenin son anı budur. Tavuk ve hindi sosisi daha yüksek iç sıcaklık ister, resmî tabloya bak.
? Aynı karışımı ikiye böl: yarısını yalnızca karıştır, yarısını yapışkanlaşana kadar yoğur. Pişirip dilimle ve dağılmayı, sululuğu karşılaştır.

# kombucha | Kombucha | kombucha, kombuça, scoby | 3 | olcek:7-10 | how to brew kombucha safely at home scoby ph | 2026-12-23
> Kombucha, şekerli çayın maya ve asetik asit bakterilerinden oluşan canlı bir kültürle mayalanmasıyla yapılan ekşi içecektir.
Kültürün gözle görülen kısmı SCOBY denen jelimsi disktir. İşe onunla birlikte önceki partiden ayrılan ekşi sıvıyla başlanır. Bu sıvı yeni çayı ilk günden asitlendirir ve istenmeyen canlılara yer bırakmaz.
Çay demlenir, şeker eritilir ve karışım oda ısısına inmeden kültür eklenmez. Kavanozun ağzı sinek girmeyecek ama hava alacak biçimde bezle kapatılır. Süre uzadıkça tatlılık azalır, ekşilik artar; kararı tadarak ver, güvenliği pH ölçerek denetle.
Hamile olanlar ve bağışıklığı zayıf kişiler ev yapımı kombuchadan uzak durmalıdır. İçecekte doğal olarak bir miktar alkol de oluşur.
~ Maya şekeri parçalayıp alkol ve gaz üretir, bakteriler alkolün bir bölümünü aside çevirir. Düşen pH küfü ve zararlı bakterileri baskılar.
= Şeker :: litre suya yaklaşık 50 g
= Başlangıç sıvısı :: litreye yaklaşık 60-125 ml; pH'ı 4,0 ya da altında
= Sıcaklık :: oda ısısı, yaklaşık 21 °C
= İlk mayalanma :: 7-10 gün
= Bitmiş içeceğin pH'ı :: 4,2 ya da altında, 2,5'in altına inmeden
+ Yüzeyde yeni, soluk renkli ve pürüzsüz bir tabaka oluşuyor, koku ekşi ve temiz.
+ Tadı tatlıdan ekşiye dönmüş, ölçtüğün pH güvenli aralıkta.
- Başlangıç sıvısını az koymak :: çay geç asitlenir, küf riski artar. Ekşi sıvıyı ölçerek ekle.
- Tüylü küfü kazıyıp devam etmek :: mavi, yeşil, gri, kahverengi ya da siyah tüylenme varsa kültürü de sıvıyı da at.
- Şişeyi oda ısısında unutmak :: gaz birikir, şişe patlayabilir. Gazlanınca buzdolabına al.
* Hazır kültürle başla :: Güvenilir bir satıcıdan SCOBY'yi ekşi sıvısıyla birlikte al. Kendin üretmeyle uğraşmazsın; bedeli para vermektir.
* Sade partiyi bölerek tatlandır :: Kültürü yalnızca sade çayda tut, meyve ve baharatı ayırdığın şişeye ekle. Kültür temiz kalır; bedeli fazladan şişe ve takiptir.
! Her partiden bir sonrakine yetecek ekşi sıvıyı ilk iş olarak ayır ve her mayalanmanın gününü, sıcaklığını, pH'ını not et.
? Yedinci günden başlayarak her gün bir kaşık tat ve pH ölç. Damağının beğendiği noktanın sayıda nereye denk geldiğini gör.

# tarhana | Tarhana | tarhana, tarhana mayalama, yaş tarhana, toz tarhana | 2 | oran:Un 3;Süzme yoğurt 1 | how to make tarhana fermented yogurt soup drying | 2026-12-25
> Tarhana, un ya da tahılın yoğurt, sebze ve baharatla yoğrulup mayalandırıldıktan sonra kurutulmasıyla yapılan çorbalıktır.
Hamurda iki canlı birlikte çalışır: laktik asit bakterileri ekşiliği, maya ise kabarmayı ve ekmeğimsi kokuyu getirir. Yoğurt hem bakteriyi hem sütün tadını taşır. Domates, biber ve soğan oranı yöreden yöreye, evden eve değişir.
Mayalanan hamur küçük parçalar hâlinde bez üstüne serilip kurutulur, yarı kuruyken ufalanır, iyice kuruyunca elenir. Kurutma onu yazdan kışa taşıyan adımdır. Toz, pişerken suda ya da et suyunda çözülür ve nişastasıyla çorbayı koyulaştırır.
~ Asit pH'ı düşürür, kurutma suyu uzaklaştırır. İkisi birlikte bozulmaya yol açan canlıların çoğalmasını zorlaştırır. Bu, kirli ya da küflü hamuru temize çıkarmaz.
= Un ve süzme yoğurt :: ağırlıkça yaklaşık 3-4 kısım una 1 kısım yoğurt
= Mayalanma :: serin oda koşulunda yaklaşık 3-7 gün, hamurun durumuna göre
= Kuru tarhananın nemi :: yüzde 10'un altında
= Kuru tarhananın pH'ı :: yaklaşık 3,8-4,4
+ Hamur kabarmış, kokusu temiz ve ekşi.
+ Kuru parça ovalayınca çıtırdayarak dağılıyor, ortasında yumuşak ya da koyu nokta kalmıyor.
- Kalın parçalarla kurutmak :: dışı kurur, içi nemli kalıp küflenebilir. İnce ve eşit parçala, sık sık çevir.
- Küflü yeri ayıklayıp devam etmek :: küf gözle görünenden derine yayılabilir. Küflenen partiyi at.
- Tam kurumadan kavanoza koymak :: kalan nem kapalı kapta küf yapar. Elediğin tozu bir süre daha serip öyle kaldır.
* Sebzeyi önceden pişirip koyulaştır :: Domates ve biberi suyunu çektirip soğut, öyle yoğur. Daha az un gider ve kurutma kısalır; bedeli ocak başında geçen süre ve taze sebze kokusunun azalmasıdır.
* Gıda kurutucu kullan :: Parçaları tek sıra diz. Havaya ve güneşe bağlı kalmazsın; bedeli elektrik ve küçük partilerdir.
! Kurutmayı gölgede ve hava akımında yap; rengi daha iyi korunur. Hamuru kurak günlere denk getir.
? Aynı hamurun yarısını üçüncü gün, yarısını yedinci gün kurut. İki çorbayı yan yana pişirip ekşilik ve koku farkını tat.

# kefir | Süt kefiri | kefir, süt kefiri, kefir tanesi, kefir mayalama | 2 | olcek:20-25 | how to make milk kefir with grains | 2026-12-27
> Süt kefiri, süte kefir taneleri katılıp oda sıcaklığında mayalanan, ekşi ve hafif gazlı bir içecektir.
Kefir tanesi tahıl değildir. Küçük karnabahar çiçeklerine benzeyen, içinde laktik asit bakterileri, asetik asit bakterileri ve mayalar yaşayan bir topaktır. Süzüp yeni süte attıkça yeniden kullanırsın.
Yoğurttan farkı mayanın da çalışmasıdır. Bu yüzden karbondioksit ve az miktarda alkol oluşur. Mayalanma uzadıkça tat keskinleşir, süzme altı ayrılır.
Pastörize süt kullan; çiğ sütteki zararlı bakteriler kısa mayalanmadan sağ çıkabilir. Uzun ömürlü (UHT) süt yerine günlük pastörize sütü seç. Kavanozu, süzgeci ve elini temiz tut.
~ Bakteriler süt şekerini asite çevirir. Asit arttıkça süt proteini pıhtılaşır, içecek koyulaşır ve zararlıların çoğalması zorlaşır. Bu koruma sonradan bulaşan her şeyi yok etmez.
= Tane oranı :: sütün ağırlıkça yüzde 2-10'u
= Mayalanma sıcaklığı :: 20-25 °C
= Mayalanma süresi :: yaklaşık 18-24 saat
= Buzdolabı :: 4 °C veya altı
= Saklama :: ev kefiri için 3-12 gün
+ Süt hafif koyulaşmış ama hâlâ akıyor, taze ve ekşi kokuyor.
+ Taneler diri, beyazdan açık sarıya; renk ve koku her seferinde benzer.
- Kavanozun kapağını sıkıca kapatmak :: gaz basınç yapar. Ağzı temiz bez ya da kâğıt filtreyle gevşekçe ört.
- Süzme altı ayrılana kadar bekletmek :: tat fazla ekşir. Karıştırıp kullan; sonraki turda süreyi kısalt ya da sütü artır.
- Garip renkli ya da kötü kokulu taneyle devam etmek :: kültür bozulmuş olabilir. Taneyi de kefiri de at.
* Oranla hızı ayarla :: Kefir yavaş kalıyorsa tane oranını, çok hızlıysa süt miktarını artır. Bedeli birkaç tur deneme yapmaktır.
* Taneyi sütte beklet :: Ara vereceksen taneleri taze süte koyup buzdolabına kaldır. Dönüşte canlanması için bir iki tur gerekebilir ve ilk partiler zayıf olabilir.
! Kefirde az da olsa alkol bulunabilir; uzun mayalanma ve sıcakta saklama artırır. Küçük çocuklara, hamilelere ya da alkolden tümüyle kaçınanlara sunmadan önce bunu söyle.
? Aynı sütü iki kavanoza böl, birine iki kat tane koy. Birkaç saatte bir kokla ve tat; oranın hızı ve ekşiliği nasıl değiştirdiğini not et.

# zeytin-kurma | Sofralık zeytin kurma | zeytin kurma, sofralık zeytin, kırma zeytin, çizik zeytin, zeytin tatlandırma | 3 | kase:Yeşil#7d8c3c;Alacalı#8a4a55;Siyah#2b1d2b | home olive curing water brine dry salt safety | 2026-12-28
> Zeytin kurma, daldan yenemeyecek kadar acı olan meyveyi su, salamura, kuru tuz ya da kostikle yenir hale getirme işidir.
Acılığın kaynağı oleuropeindir. Suda bekletme en sade yoldur: zeytini kırar ya da çizersin, suyu her gün yenilersin; hafif bir acılık kalır. Salamurada doğal laktik fermentasyon yürür, tat derinleşir ama sabır ister. Kuru tuz olgun siyah zeytinden su çeker, buruşuk ve yoğun tatlı bir sonuç verir. Kostik en hızlısıdır, fakat yakıcıdır ve ayrı bir güvenlik bilgisi gerektirir.
Yöntemi meyvenin olgunluğu belirler. Yeşil zeytin sıkınca sütlü beyaz bir su bırakır; kırmaya ve çizmeye uygundur. Tam kararmış zeytin kolay ezilir, nazik davran. Yalnızca yeni toplanmış, beresiz meyve kullan.
~ Oleuropein suda çözünür. Kırmak ya da çizmek suya yol açar; salamurada ise fermentasyon bu bileşiğin şekerle bağını da çözer.
= Suda tatlandırma :: su her gün yenilenir, en az bir hafta
= Salamurada olgunlaşma :: aylar sürer, altı ayı bulabilir ya da aşabilir
= Kostikten sonra yıkama :: su sık yenilenir, yaklaşık bir hafta sürebilir
+ Tadınca acılık sevdiğin düzeye inmiş, et hâlâ diri.
+ Kostikle yapılanda yıkama bitince ağızda sabunsu tat kalmaz.
- Bereli ya da bekletilmiş zeytinle başlamak :: yumuşar. Toplandıktan sonra birkaç gün içinde işle.
- Yumuşamış, küflü ya da kötü kokulu zeytini denemek :: tadına bile bakma, at.
- Ev zeytinini kaynar su banyosunda konserve etmek :: botulizm riski vardır. Zeytin az asitlidir; konserve yalnızca basınçlı konserve kabında ve test edilmiş tarifle yapılır.
* Kır, çizme :: Yeşil zeytini tokmakla çekirdeği ezmeden kır; su daha çabuk işler. Bedeli, görüntünün dağınık ve etin daha hassas olmasıdır.
* Küçük parti, ayrı kavanoz :: Zeytinleri boy ve renge göre ayır; aynı anda hazır olurlar. Bedeli daha çok kap ve etikettir.
! Tuz ve saklama süresi yönteme göre değişir. Tuzu göz kararı azaltma; denenmiş bir tarifin oranına uy ve emin değilsen zeytini buzdolabında tut.
? Bir avuç yeşil zeytinin yarısını kır, yarısını çiz. Suyu her gün değiştir, iki günde bir birer tane tat ve hangisinin önce tatlandığını not et.

# tempeh-yapimi | Tempeh yapımı | tempeh yapımı, tempe yapımı, rhizopus | 3 | cubuk:Kuluçka süresi alt (saat) 24;Kuluçka süresi üst (saat) 48 | how to make tempeh at home incubation | 2026-12-31
> Tempeh, kabuğu ayrılıp pişirilmiş soyanın Rhizopus küfüyle sıkı bir kalıba dönüştürülmesidir.
Soyayı ıslat, kabuklarını ovarak ayır ve diri kalacak kadar haşla. Taneleri iyice kurut, ılıyınca sirke ve tempeh mayasıyla karıştır. İnce bir tabaka hâlinde, delikli bir poşete ya da kaba yay ve ılık yerde beklet.
İlk saatlerde gözle görülür bir şey olmaz. Küf uyanınca kendi ısısını üretmeye başlar; o andan sonra işin ısıtmak değil, fazla ısınmayı önlemektir. Pazardan gelmeyen bu kalıp çiğ yenecek bir ürün değildir: her zaman pişir.
~ Küfün beyaz iplikleri taneleri birbirine bağlar. Küf hava ister, bu yüzden delik açılır. Islak yüzey ve aşırı sıcak istenmeyen bakterilere yarar; kurutmak, sirke katmak ve ısıyı izlemek küfe öncelik kazandırır.
= Kuluçka sıcaklığı :: yaklaşık 30-31 °C
= Kuluçka süresi :: çoğunlukla 24-48 saat
= Tabaka kalınlığı :: en çok yaklaşık 2,5-3 cm
= Buzdolabında saklama :: yaklaşık 1 hafta
+ Bütün taneler beyaz örtüyle kaplanmış, kalıp dağılmadan tek parça kalkıyor ve mantar ya da yemiş gibi kokuyor.
+ Hava deliklerinin çevresindeki gri-siyah benekler küfün sporlarıdır ve olağandır.
- Taneleri ıslakken mayalamak :: kalıp bozulabilir. Yüzeyleri dokununca kuru olana dek havluyla kurut.
- Isıtmayı açık bırakıp gitmek :: küf kendi ısısıyla fazla ısınır. Yarım gün dolayında yokla, gerekirse ısıyı kıs.
- Yapışkan, ekşimiş ya da pembe, yeşil, turuncu küflü kalıbı kurtarmaya çalışmak :: tadına bakmadan bütününü at.
* Kabuğu ayrılmış soya al :: Kuru ve kabuksuz soya en zahmetli işi ortadan kaldırır. Bedeli her yerde bulunmamasıdır.
* Fazlasını dondur :: Taze kalıbı dilimle, sar ve dondurucuya koy. Bedeli dokunun biraz değişebilmesidir.
! Termometrenin ucunu odanın havasına değil, kalıbın içine bakacak biçimde yerleştir. Seni yanıltan genellikle ortam değil, tanenin kendi ısısıdır.
? Aynı karışımdan biri ince, biri kalın iki paket yap. Ortalarının ne zaman ısındığını ve hangisinin daha sıkı bağlandığını not et.

# boza | Boza | boza, boza mayalama, bulgur bozası | 2 | kase:Bulgur#c9a15a;Su#9fc5e8;Şeker#f2f2f2;Maya#e8d9a0 | boza yapımı evde turkish boza fermentation | 2027-01-02
> Boza, pişirilip ezilmiş tahılın şekerle birlikte mayalanmasıyla yapılan koyu, mayhoş ve az alkollü bir içecektir.
Darı, bulgur, buğday ve mısır kullanılan başlıca tahıllardır. Evde bulgur ya da darı iyi bir başlangıçtır; yanına biraz pirinç konabilir. Tahıl bol suda iyice dağılana kadar pişirilir, süzülür ya da ezilir ve pürüzsüz bir bulamaca çevrilir.
Mayalanmayı başlatmanın yolları mayadır, önceki partiden ayrılan boza ya da kendiliğinden fermentasyondur. Maya ya da eski boza, bulamaç soğuyup ılıklaştıktan sonra katılır.
Boza canlı bir içecektir: dolapta da yavaşça ekşimeyi sürdürür. Az da olsa alkol içerdiğini, sunacağın kişiye göre aklında tut.
~ Laktik asit bakterileri ortamı ekşitir, mayalar aroma, hafif gaz ve az miktarda alkol üretir. Pişirme nişastayı açtığı için bulamaç koyulaşır.
= Tahılı pişirme :: yaklaşık 1 saat, taneler yumuşayıp dağılana kadar
= Maya ile mayalama :: yaklaşık 20-24 saat, ara sıra karıştırarak
= Önceki partiyle ya da karışık kültürle oda sıcaklığında :: 1-2 gün
+ Yüzeyde kabarcıklar ve hafif köpük görülür; kıvam koyu, tat hoş bir mayhoşluktadır.
+ Koku taze, ekşimsi ve tahıllıdır.
- Mayayı sıcak bulamaca katmak :: maya zarar görür, mayalanma başlamaz. Parmağını rahatça tutabileceğin ılıklığı bekle.
- Sıcak yerde unutmak :: boza hızla fazla ekşir ve bozulur. Tadına sık bak, istediğin ekşilikte dolaba al.
- Bütün şekeri baştan koymak :: tatlılığı sonradan ayarlayamazsın. Bir kısmını mayalanma bitince tada tada ekle.
* Hazır bulgurla başla :: Darı aramadan iri bulgurla yap. Bedeli, tadın darı bozasından farklı olmasıdır.
* Süzgeç yerine el blenderı :: Pişen tahılı tencerede ez, sonra gerekiyorsa süz. Bedeli, süzmezsen daha pütürlü bir içecektir.
! Dolaba aldıktan sonra da tadı değişir; büyük parti yerine birkaç günde bitireceğin kadar yap. Küf, pembe leke ya da çürük koku görürsen tadına bakmadan at.
? Bulamacı iki kavanoza böl. Birini 20 saatte, diğerini daha geç dolaba al; ekşilik, köpük ve kıvamı yan yana tat.
`);

V('usta', String.raw`
# kahve-cay | Kahve ve çay demleme | kahve demleme, çay demleme, filtre kahve, ekstraksiyon | 2 | oran:Kahve 1;Su 18 | how to brew filter coffee and tea ratio temperature extraction | 2026-12-22
> Demleme, suyun kahve ya da çaydan tat ve aroma maddelerini çözüp almasıdır; sonucu oran, sıcaklık, süre ve parça boyu belirler.
Kahveyi iki ayrı ölçüyle düşün. Güç, fincandaki çözünmüş maddenin yoğunluğudur. Verim, kuru kahvenin ne kadarının suya geçtiğidir. Bir kahve hem koyu hem az çözünmüş olabilir. Gücü esas olarak oranla, verimi öğütme ve süreyle ayarlarsın.
Çayda yaprağın türü sıcaklığı belirler. Yeşil çay sıcak suya karşı hassastır, siyah çay kaynar suya dayanır. Oolong ikisinin arasında, çoğunlukla 85-95 °C civarında demlenir. Paketteki öneri iyi bir başlangıçtır, sonrasını tadarak ayarla.
~ İnce öğütme ve küçük yaprak parçası suyla temas eden yüzeyi büyütür, çözünme hızlanır. Sıcak su da daha hızlı ve daha çok madde çeker. Az çözünme çoğunlukla ince ve ekşi, fazla çözünme sert ve acı bir tat verir.
= Filtre kahve oranı :: 1 litre suya yaklaşık 55 g kahve (1:18)
= Kahve için su :: 90-96 °C
= Hedef verim :: kuru kahvenin yüzde 18-22'si
= Yeşil çay :: 70-80 °C, 1-3 dakika
= Siyah çay :: 93-100 °C, 3-5 dakika
= Dökme çay :: 240 ml suya yaklaşık 2 g; damağına göre artır
+ Kahvede tatlılık, asit ve acılık dengeli; hiçbiri tek başına öne çıkmıyor.
+ Aynı oran, öğütme ve süreyle her gün aynı fincanı alıyorsun.
- Ölçmeden demlemek :: neyi değiştireceğini bilemezsin. Kahveyi ve suyu tart, süreyi tut.
- Yeşil çaya kaynar su dökmek :: acı ve buruk olur. Suyu kaynattıktan sonra biraz bekletip kullan.
- Birkaç şeyi birden değiştirmek :: hangisinin işe yaradığı anlaşılmaz. Her denemede tek değişken oynat.
* Suyu bir kez tart :: Sürahinde ve kahve kaşığında doğru miktarı bir kez ölçüp işaretle. Her sabah terazi gerekmez; bedeli, kahve değişince ağırlığın kaymasıdır.
* Süzgeçli demlik kullan :: Çayı süre dolunca süzgeçle birlikte çıkar. Acılaşmayı önlersin; bedeli, dar süzgeçte yaprağın rahat açılamamasıdır.
! Kahve ekşi ve cılızsa önce öğütmeyi incelt, acı ve sertse kalınlaştır. Gücü beğenmiyorsan oranı değiştir.
? Aynı kahveyi aynı oranla üç öğütme boyunda demle. Yan yana, ılıyınca tat ve ekşiden acıya giden çizgiyi not et.

# servis-isisi | Servis sıcaklığı ve tabak ısısı | servis sıcaklığı, servis ısısı, tabak ısıtma, tabak ısısı | 2 | olcek:4-60 | serving temperature warm plates hot holding food | 2026-12-24
> Yemeğin sofraya doğru sıcaklıkta ulaşması için tabağı, bekleme yerini ve süreyi birlikte yönetmektir.
Tabak da pişirmenin parçasıdır. Soğuk porselen, üstüne koyduğun sosun ısısını hemen çeker; sos donuklaşır, tereyağlı bağ sertleşir. Sıcak yemeğe ılık tabak, soğuk yemeğe serin tabak hazırla.
Damak sıcaklığa duyarlıdır. Buz gibi yemekte tat ve koku geride kalır, bu yüzden peyniri ve olgun domatesi tadarken çok soğuk olmamasına dikkat et. Tuz ayarını da yemeği servis edeceğin sıcaklıkta yap.
Beklemek zorunda kalan yemekte lezzetten önce güvenlik gelir: sıcak olan sıcak, soğuk olan soğuk kalır. Arada kalan ılık bölge bakterilerin hızla çoğaldığı yerdir.
~ Isı her zaman sıcaktan soğuğa akar. İnce ve yayvan duran yemek geniş yüzeyinden ve altındaki tabaktan hızla ısı kaybeder; yığılmış ve üstü örtülü yemek daha geç soğur.
= Sıcak bekletme :: 60 °C ve üstü
= Soğuk bekletme :: 4 °C ve altı
= Oda sıcaklığında süre :: en çok 2 saat
= Çok sıcak havada süre :: ortam 32 °C'yi aşıyorsa en çok 1 saat
+ Tabak elle rahat tutulacak kadar ılık ve sos ilk lokmada hâlâ akışkan.
+ Bekleyen sıcak yemeği termometreyle ölçtüğünde 60 °C'nin altına inmemiş.
- Sıcak yemeği soğuk tabağa koymak :: sos donar, yemek hemen ılır. Tabakları servisten önce ısıt.
- Yeşilliği ve soğuk mezeyi sıcak tabağa dizmek :: yaprak solar, yağ erir. Soğuk yemeğin tabağını ayrı ve serin tut.
- Yemeği kısık bir ısıtıcıda güvende sanmak :: bazı ısıtıcılar 60 °C'yi tutamaz. Yemeğin kendisini ölç.
* Sıcak suyla ısıt :: Tabakları sıcak suda beklet ve servisten hemen önce kurula. Fırında yer açman gerekmez; bedeli her tabağı tek tek kurulamaktır.
* Küçük partiler çıkar :: Yemeğin tamamını masaya koyma, küçük kaplarla yenile. Kalanı ocakta ya da dolapta doğru sıcaklıkta tutarsın; bedeli mutfağa sık gidip gelmektir.
! Tabağı kurmadan önce sırayı düşün: en geç soğuyan önce, en çabuk soğuyan ve eriyen en son girer.
? Aynı sosu biri ılık biri soğuk iki tabağa koy. Birkaç dakika sonra ikisinin kıvamını, parlaklığını ve tadını karşılaştır.

# sarap-eslestirme | Şarap ve yemek eşleştirme | şarap eşleştirme, şarap seçimi, tanen | 3 | cubuk:Köpüklü 5;Beyaz ve roze 9;Hafif kırmızı 13;Gövdeli kırmızı 17 | wine and food pairing basics | 2026-12-25
> Şarap eşleştirme, yemeğin tadının şarabı nasıl değiştirdiğini hesaba katarak şişe seçmektir.
Renk kuralından önce tabaktaki baskın tada bak. Çoğu zaman belirleyici olan etin kendisi değil, sosun tuzu, ekşisi, tatlısı ve acısıdır.
Tuz ve yağ, tanenli ve asitli şarabı yumuşatır. Asitli yemek asitli şarap ister. Tatlı yemeğin yanında şarap en az onun kadar tatlı olmalı, yoksa ince ve ekşi gelir. Acı biber alkolün yakıcılığını artırır; düşük tanenli, hafif tatlı bir şarap daha rahat eder. Umami baskınsa genç, meyvemsi ve az tanenli olanı seç.
~ Şarap şişede aynı kalır ama ağzındaki algı değişir. Lokmadaki tuz, asit ya da şeker, hemen ardından gelen yudumda asidi, taneni ve meyveyi daha güçlü ya da daha zayıf hissettirir.
= Köpüklü şarap :: yaklaşık 3–7 °C
= Beyaz ve roze :: yaklaşık 7–12 °C
= Hafif kırmızı :: yaklaşık 12–15 °C
= Gövdeli kırmızı :: yaklaşık 15–18 °C
+ Yudum lokmadan sonra da meyveli ve dengeli kalıyor.
+ Ne yemek şarabı ne de şarap yemeği bastırıyor.
- Tatlının yanına sek şarap vermek :: şarap ekşi ve boş kalır. Tatlıdan daha az tatlı olmayanı seç.
- Çok acılı yemeğe yüksek alkollü, tanenli kırmızı açmak :: yanma ve burukluk büyür. Hafif, az tanenli bir şişeye geç.
- Kırmızıyı sıcak odada bekletmek :: alkol öne çıkar. Servisten önce kısa süre buzdolabında tut.
* Yöreyi eşleştir :: Yemek nereninse önce oranın şarabını dene. Düşünme yükü azalır; bedeli her zaman en iyi eşi bulamamandır.
* Tek şişe gerekiyorsa orta yolu al :: Asidi canlı, tanesi az bir şarap ya da sek bir köpüklü çok tabağa uyar; bedeli hiçbirinde çarpıcı olmamasıdır.
! Menüde şarabı en son düşünme. Sosu tadarken yanındaki yudumu da tat; bazen şişeyi değil, tabaktaki tuzu ya da asidi ayarlamak gerekir.
? Aynı şaraptan önce sade, sonra bir dilim limonun, en son bir tutam tuzun ardından yudum al. Üç yudumu yan yana not et.

# alerjen | Mutfakta alerjen yönetimi | alerjen, alerjen yönetimi, anafilaksi, çapraz temas, gıda alerjisi | 3 | olcek:ABD 9-İngiltere 14 | restaurant food allergen cross contact kitchen training | 2026-12-27
> Alerjen yönetimi, hangi tabakta ne olduğunu kesin bilmek ve bir alerjenin istemeden başka yemeğe geçmesini önlemektir.
Alerjisi olan konuk için eser miktar bile tehlikeli olabilir. İş sosun, marinenin, süslemenin ve hazır ürünün etiketini bilmekle başlar. Tedarikçi ya da tarif değişince alerjen listesi de güncellenir.
Zorunlu liste ülkeye göre değişir. ABD listesinde süt, yumurta, balık, kabuklular, sert kabuklu yemişler, yer fıstığı, buğday, soya ve susam vardır. İngiltere listesi ayrıca kereviz, hardal, acı bakla, yumuşakçalar, sülfit ve buğday dışındaki glutenli tahılları da kapsar. Çalıştığın ülkenin güncel mevzuatını esas al.
~ Alerjiyi tetikleyen proteindir ve pişirmenin onu zararsız yaptığına güvenemezsin. Aynı yağ, aynı tahta ya da aynı kaşık onu bir tabaktan ötekine taşır.
= ABD'de başlıca alerjen :: 9
= İngiltere'de bildirilmesi zorunlu alerjen :: 14
= Belirtiler düzelmezse ikinci adrenalin kalemi :: 5 dakika sonra
+ Servisteki herkes bir tabağın içindekini tahmin etmeden, yazılı listeden söyleyebiliyor.
+ Alerjili sipariş temizlenmiş tezgâhta, ayrı aletle hazırlanıp karışmayacak biçimde servise çıkıyor.
- Alerjeni tabaktan ayıklayıp geri göndermek :: kalıntı kalır. Tabağı temiz kapta baştan hazırla.
- Glutensiz ya da alerjensiz istenen kızartmayı ortak yağda yapmak :: yağ önceki üründen iz taşır. Ayrı yağ ve ayrı kap kullan.
- Tezgâhı kuru ya da nemli bezle silip geçmek :: protein yüzeyde kalır. Sıcak, sabunlu suyla yıka.
* Sos ve süslemeyi listeye yaz :: Her yemeğin yanına gizli kaynakları da not et; soru gelince mutfağa koşmazsın. Bedeli listeyi güncel tutmaktır.
* Kapalı ve etiketli kap :: Alerjenli malzemeyi adı yazılı, kapaklı kapta ayrı tut; karışma ve arama azalır. Bedeli raf yeridir.
! Emin değilsen "yoktur" deme. Güvenli hazırlayamayacağını açıkça söylemek doğru cevaptır. Nefes darlığı, boğazda ya da dilde şişme veya bayılma hissi varsa hemen acil yardım çağır, varsa adrenalin kalemini kullandır, kişiyi yatır ve ayağa kaldırma.
? Menünden bir yemek seç ve sosundaki, süslemesindeki, hazır ürünlerindeki her etiketi oku. İlk tahminine göre kaç alerjen kaçırdığını say.

# mal-kabul | Mal kabul ve soğuk depo dizilimi | mal kabul, teslim alma, depo düzeni, raf düzeni, dolap dizilimi | 2 | olcek:0-5 | receiving deliveries food storage order walk-in cooler | 2026-12-28
> Mal kabul, gelen ürünü içeri girmeden denetlemek ve bozmadan doğru rafa koymaktır.
Denetim kapıda başlar. Aracın temizliğine, soğutulan ürünün iç sıcaklığına, ambalajın bütünlüğüne ve tarihe bakarsın. Şartı tutmayan ürünü teslim almazsın; dolaba girdikten sonra sorunun kaynağını bulmak zordur.
Kabul ettiğini bekletmeden kaldırırsın: önce soğuk ürünler, sonra donmuşlar, en son kuru gıda. Her kabın üstüne adını ve geliş tarihini yaz. Eski stoğu öne çek, yeniyi arkaya koy.
Soğuk dolapta yerleşimi pişirme sıcaklığı belirler. En üstte yenmeye hazır yiyecekler durur. Alta indikçe daha yüksek sıcaklıkta pişirilmesi gereken çiğ ürünler gelir: bütün parça et, altında kıyma, en altta kanatlı.
~ Çiğ üründen damlayan sıvı alt rafa iner. En riskli olan en altta durursa, daha düşük sıcaklıkta pişecek ya da hiç pişmeyecek yiyeceğe damlayamaz.
= Soğuk ürün kabulü :: iç sıcaklık en çok 4-5 °C
= Donmuş ürün :: kaskatı; dondurucu -18 °C ya da altı
= Kabuklu çiğ yumurta :: en çok 7 °C ortamda kabul et ve sakla
= Raf sırası (yukarıdan aşağı) :: yenmeye hazır, bütün et (63 °C), kıyma (68 °C), kanatlı (74 °C)
+ Donmuş ürün sert, kolinin dibi kuru, içinde iri buz kristali yok.
+ Dolapta hiçbir çiğ ürün pişmiş ya da yenmeye hazır yiyeceğin üstünde değil.
- Teslimatı kapıda bekletip sonra bakmak :: soğuk zincir kırılır. Gelir gelmez ölç ve kaldır.
- Ezik, paslı ya da şişmiş konserveyi, yırtık paketi almak :: içerik bozulmuş ya da kirlenmiş olabilir. Geri gönder.
- Yeni geleni öne koymak :: eskisi arkada unutulur. Her kabulde sırayı çevir.
* Önce yer aç :: Teslimat gelmeden rafları düzenle; ürün beklemeden yerine girer. Bedeli teslimattan önce ayrılan zamandır.
* Alta tepsi koy :: Çiğ eti ve tavuğu derin bir tepside tut; sızıntı tek yerde kalır, temizlik kısalır. Bedeli biraz raf yeridir.
! Faturayı imzalamadan önce ölç ve bak. Geri çevirmek kapıda en kolaydır.
? Kendi dolabını raf raf yaz ve bu sırayla karşılaştır. Yanlış yerde duran her kabı taşı.

# tarif-olcekleme | Tarif ölçekleme | tarif ölçekleme, tarifi büyütme, tarifi ikiye katlama, çevirme katsayısı | 3 | cubuk:Ana malzeme 100;Maya 75;Baharat 65 | how to scale a recipe professional kitchen conversion factor | 2026-12-31
> Tarif ölçekleme, bir tarifi daha çok ya da daha az porsiyona, tadını ve yapısını koruyarak çevirmektir.
Hesabın temeli çevirme katsayısıdır: istediğin verimi tarifin verimine bölersin, her miktarı bu sayıyla çarparsın. Ana malzemeler bu hesaba iyi uyar. Baharat, aroma, tuz, mayalar, kabartıcılar ve kıvam vericiler ise çoğu zaman düz oranla davranmaz.
Büyüyen yalnızca malzeme değildir. Kap, yiyeceğin derinliği, karıştırıcının kapasitesi ve pişme süresi de değişir. Süreyi katsayıyla çarpma; pişme durumunu erken yoklamaya başla.
~ Derinlik artarsa ısının merkeze gideceği yol uzar. Aynı derinliği korumak için tek büyük kap yerine birkaç eş kap kullanırsan ilk tarifin davranışına yakın kalırsın.
= Çevirme katsayısı :: istenen verim ÷ tarifin verimi
= Büyütürken baharat ve aroma :: hesaplanan miktarın yaklaşık üçte ikisiyle başla, tadarak tamamla
= Büyütürken maya :: hesaplanan miktarın yaklaşık yüzde 75'iyle başla
+ Büyütülen yemek, küçük tarifle yan yana tadıldığında aynı dengeyi veriyor.
+ Kaptaki yiyeceğin derinliği ilk tarifle hemen hemen aynı.
- Her şeyi katsayıyla çarpıp geçmek :: baharat baskın çıkabilir, hamur taşabilir. Bunları eksik başlat.
- Tek büyük kaba doldurmak :: dışı fazla pişerken ortası geride kalır. Eş kaplara böl.
- Davet günü ilk kez büyütmek :: hatayı düzeltecek zaman kalmaz. Önce deneme partisi yap.
* Tartıyla çalış :: Tarifi bir kez grama çevir; sonraki her çarpım kolaylaşır ve kepçe ya da bardak farkı kalkar. Bedeli ilk seferde her malzemeyi tartmaktır.
* İki parti yap :: Tarifi büyütmek yerine aynı tarifi iki kez hazırla; bildiğin kap ve süre değişmez. Bedeli daha uzun çalışma ve daha çok bulaşıktır.
! Ölçeklediğin tarifi yeni bir tarif say: kullandığın miktarı, kabı ve süreyi yanına yaz.
? Bildiğin bir sosu dört katına çıkar, baharatın üçte ikisini koy. Küçük partiyle yan yana tadıp eksik kalanı azar azar ekle ve son miktarı not et.

# tarih-etiketi | Tarih etiketi ve 7 gün kuralı | tarih etiketi, tarih etiketleme, date marking, son tüketim etiketi | 2 | olcek:0-5 | date marking ready to eat TCS food 7 day rule kitchen | 2027-01-02
> Tarih etiketi, soğukta bekleyen yemeye hazır yiyeceğin en geç hangi gün tüketileceğini ya da atılacağını kabın üstünde gösterir.
Buradaki ölçüler ABD gıda kodunun profesyonel mutfak kuralıdır; çalıştığın yerin mevzuatını ayrıca öğren. Kural, güvenli kalması soğuğa bağlı olan, yemeye hazır ve bir günden uzun tutulacak yiyecekleri kapsar: mutfakta hazırladıkların ve ambalajını açtığın hazır ürünler.
Birleştirmek süreyi yenilemez. Tarihli bir malzemeden yeni bir şey yaparsan etiket, karışıma giren en eski malzemenin tarihini taşır. Başka kaba aktarmak ya da yeniden sarmak da tarihi uzatmaz.
~ Soğuk bazı zararlı bakterileri durdurmaz, yalnızca yavaşlatır. Gün sayısını sınırlamak, çoğalmalarına tanınan süreyi sınırlar.
= Etiket ne zaman gerekir :: yiyecek 24 saatten uzun tutulacaksa
= Soğukta en uzun süre :: 5 °C (41 °F) ve altında 7 gün
= İlk gün :: hazırlandığı ya da ambalajın açıldığı gün 1. gündür; son gün buna 6 gün eklenerek bulunur
= Dondurucudan çıkan :: 7 günden, donmadan önce soğukta geçen gün sayısı çıkarılır
+ Dolaptaki her kabın üstünde, sormaya gerek bırakmadan okunan bir tarih var.
+ Karışımın etiketi, içindeki en eski malzemenin tarihini taşıyor.
- Hazırlık gününü saymamak :: yiyecek bir gün fazla kalır. O gün 1. gündür.
- Yeni kaba yeni tarih yazmak :: eski yiyecek taze görünür. İlk tarihi aynen taşı.
- Süreyi koku ve görünüşle uzatmak :: zararlı bakteri belli olmayabilir. Günü geçeni at.
* Son günü yaz :: Etikete yalnızca hazırlık gününü değil, atılacağı günü de yaz; servis ortasında gün saymazsın. Bedeli etiketlerken bir kez hesap yapmaktır.
* Gün tablosu as :: Dolap kapağına hazırlık gününün karşısına son günü gösteren küçük bir tablo as. Bedeli tabloyu bir kez hazırlamaktır.
! Yedi gün tavandır, tazelik sözü değildir. Üreticinin verdiği tarih daha önceyse o geçerlidir; kalitesi düşen yemeği süresi dolmadan da çıkar.
? Dolabındaki açılmış ve pişmiş yiyeceklerin her biri için hangi gün hazırlandığını yazmayı dene. Hatırlayamadıkların etiketin neden gerektiğini gösterir.
`);

V('modern', String.raw`
# transglutaminaz | Transglutaminaz (et yapıştırıcı) | transglutaminaz, transglutaminase, et yapıştırıcı, meat glue | 3 | olcek:8-10 | transglutaminase meat glue technique bonding restructured meat | 2026-12-23
> Transglutaminaz, proteinleri birbirine bağlayarak ayrı parçaları tek parça gibi tutturan bir enzimdir.
Mutfakta toz olarak kullanılır. İnce bir fileto kuyruğunu ikiye katlayıp eşit kalınlıkta porsiyon yapabilir, derisi ayrılmış tavuğa deriyi geri tutturabilir ya da küçük parçalardan düzgün bir rulo kurabilirsin. Amaç çoğunlukla eşit pişme ve düzgün dilimdir.
Tozu kuru olarak serpebilir ya da az suyla bulamaç yapıp fırçayla sürebilirsin. Parçaları hemen birleştir, arada hava bırakmadan streçle sıkıca sar ve buzdolabında beklet. Bağ kurulduktan sonra dilimleyip pişirirsin.
Bağlanmış et artık bütün parça sayılmaz. Dış yüzeydeki bakteriler içeri taşınmış olabilir, bu yüzden yalnızca dışını mühürleyip içini pembe bırakmak güvenli değildir. Misafire sunarken parçaların birleştirildiğini söyle.
~ Enzim, komşu protein zincirlerindeki iki amino asit (glutamin ve lizin) arasında güçlü bir bağ kurar. Bağ için zaman ve sıkı temas gerekir; arada boşluk kalan yer tutmaz.
= Doz :: 1 kg ürüne yaklaşık 8-10 g; ürünün etiketine bak
= Bekletme :: buzdolabında en az 4 saat, 24 saate kadar
= Bağlanmış dana, kuzu, domuz :: merkezde en az 71 °C
= Bağlanmış kümes eti :: merkezde en az 74 °C
+ Streci açtığında parça tek gövde gibi kalkıyor, ek yeri kendiliğinden ayrılmıyor.
+ Dilimde kalınlık her yerde eşit ve pişme dengeli.
- Bol toz serpmek :: fazlası bağı güçlendirmez, yüzeyde istenmeyen tat ve doku bırakabilir. İnce ve eşit bir tabaka yeter.
- Gevşek sarmak :: arada hava kalır ve ek yeri pişerken açılır. Streci uçlarından çevirerek sıkılaştır.
- Bağlanmış bifteği az pişirmek :: içte kalan yüzey bakterileri ölmeyebilir. Merkezi termometreyle ölç.
* Bulamaçla sür :: Tozu az suyla karıştırıp fırçayla sür; toz havaya kalkmaz ve dağılım eşitlenir. Bedeli, karışımı hemen kullanmak zorunda olmandır.
* Streçle rulo yap :: Parçaları streç üstünde dizip sucuk gibi sar. Kalıp ya da vakum makinesi gerekmez; bedeli biraz el alışkanlığıdır.
! Toz enzimi soluma ve havaya savurma. Eldiven tak, büyük miktarda çalışıyorsan maske kullan; açtığın paketi ağzı sıkı kapalı ve ürünün söylediği sıcaklıkta sakla.
? İki eş tavuk göğsü şeridini al. Birine enzim sür, birine sürme; ikisini aynı şekilde sarıp beklet, pişirip dilimle ve ek yerlerini karşılaştır.

# sodyum-sitrat | Sodyum sitratlı peynir sosu | sodyum sitrat, eritme tuzu, peynir sosu | 3 | olcek:2-3 | sodium citrate cheese sauce technique emulsifying salt | 2026-12-24
> Sodyum sitrat, peynirin erirken yağını salmadan pürüzsüz bir sosa dönüşmesini sağlayan bir eritme tuzudur.
Un ve meyane olmadan, neredeyse yalnızca peynir tadı taşıyan bir sos kurarsın. Sıvıda sitratı erit, ocağı kıs ve rendelenmiş peyniri azar azar ekleyip karıştır ya da el blenderıyla çek. Sıvı su, süt ya da bira olabilir.
Kıvamı sıvı miktarı belirler. Az sıvı koyu bir kaplama ve soğuyunca dilimlenebilen bir kütle, çok sıvı akışkan bir sos verir. Sitrat ekşimsi ve tuzlu bir iz bırakır; fazlası peynirin tadını da köreltir, bu yüzden tuzu en sonda ayarla.
~ Peynirde süt proteinlerini kalsiyum köprüleri bir arada tutar. Sitrat kalsiyumu bağlar, yerine sodyum geçer. Proteinler suda daha iyi dağılır ve yağı sıvının içinde tutan bir emülgatör gibi çalışır.
= Sitrat :: peynir ağırlığının yüzde 2-3'ü
= Sıvı :: 100 g peynire yaklaşık 50-100 g; koyuluğa göre ayarla
= Sıcak tutma :: en az 57 °C
= Oda sıcaklığında en çok :: 2 saat
= Sıcak tutulacak artan sosu yeniden ısıtma :: en az 74 °C
+ Sos kaşıktan kesintisiz akıyor, üstünde ayrılmış yağ ya da pütür yok.
- Peyniri bir kerede dökmek :: topak oluşur ve ortası geç erir. Azar azar ekle, her parti eriyince devam et.
- Sitratı göz kararı artırmak :: tat tuzlu ve ekşimsi olur. Tart ve alt sınırdan başla.
- Sosu ocak kenarında ılık bekletmek :: bakteri çoğalır. Sıcak tut ya da sığ kaplara bölüp hızla soğut.
* Dilim peynir yap :: Az sıvıyla hazırladığın sosu kâğıt serili kaba ince dök, dolapta dondurup kes. Burgerde düzgün erir; bedeli beklemek ve dolapta yer ayırmaktır.
* Artık peynirleri birleştir :: Kalan sert ve yarı sert parçaları rendeleyip aynı sosta erit. Fire azalır; bedeli tadın her seferinde değişmesidir.
! Sosun karakteri peynirden gelir. Eriyen genç bir peyniri gövde, olgun bir peyniri tat için birlikte kullan.
? Aynı peynirden iki küçük parti yap: birine sitrat koy, birine koyma. Aynı kısık ateşte erit ve yağın ayrılıp ayrılmadığını karşılaştır.

# akiskan-jel | Akışkan jel (fluid gel) | akışkan jel, fluid gel, agar sosu | 3 | cubuk:Akıcı sos (g agar/kg) 5;Koyu kıvam (g agar/kg) 20 | fluid gel agar technique plating sauce | 2026-12-25
> Akışkan jel, önce katı olarak dondurulan bir jelin blenderda parçalanmasıyla elde edilen, püre gibi duran ama kaşıkla rahat akan sostur.
Meyve suyu, et suyu, kahve ya da turşu suyu gibi ince bir sıvıyı un, nişasta ve uzun çektirme olmadan parlak bir sosa çevirir. En yaygın aracı agardır: sıvıda kaynatılır, soğuyunca sert jel olur, sonra pürüzsüzleşene kadar çekilir.
Kıvamı agar miktarı belirler. Az agar akıcı bir sos, çok agar tabakta dik duran koyu bir krema verir. Çektikten sonra hâlâ pütürlüyse ince süzgeçten geçir; çok koyuysa azar azar sıvı ekleyip yeniden çek.
~ Agar soğurken suyu tutan bir ağ kurar. Blender bu ağı küçücük jel parçalarına böler. Parçalar birbirine dayandığı için sos tabakta durur, kaşık ya da sıkma şişesi itince kayıp akar.
= Agar oranı :: sıvı ağırlığının %0,5-2'si; az olanı akıcı, çok olanı koyu
= Başlangıç denemesi :: 400 g sıvıya 4 g agar (%1)
= Eritme :: karıştırarak kaynama noktasına (100 °C) getir
= Donma :: ılıklaşınca, yaklaşık 45 °C'nin altında
= Erime :: yaklaşık 80 °C'ye kadar jel kalır
+ Kaşıkla bıraktığın nokta yayılmadan duruyor, yüzeyi parlak ve pürüzsüz.
- Agarı kaynatmadan bırakmak :: toz tam çözünmez, jel tutmaz. Karıştırarak kaynat.
- Jel tam donmadan çekmek :: kıvam düzensiz olur. Sığ bir kapta soğut ve sertleşmesini bekle.
- Ekşi sıvıda az agar kullanmak :: asit jeli zayıflatır. Agarı nötr bir sıvıda kaynat, ekşi kısmı sonra kat ya da oranı biraz artır.
* Sığ tepside dondur :: Sıcak karışımı ince bir tabaka hâlinde dök ve dolaba koy. Çabuk sertleşir; bedeli dolapta düz bir yer ayırmaktır.
* El blenderıyla dar kapta çek :: Jeli küp küp kesip yüksek ve dar bir kaba koy. Küçük miktarda bile bıçaklar boşa dönmez; bedeli robot kadar pürüzsüz olmayabilmesidir.
* Sıkma şişesine doldur :: Servisten önce şişeye al, dolapta tut. Noktaları hızla atarsın; bedeli sık süzmezsen ucun tıkanmasıdır.
! Sosun tadını jel yapmadan önce ayarla, serviste bir kez daha tat. Soğuk yenecek bir sosu soğukken dene.
? Aynı meyve suyundan %0,5 ve %1,5 agarlı iki küçük jel yap, çek ve tabağa birer kaşık koy. Hangisinin yayıldığını, hangisinin dik durduğunu gör.

# yag-tozu | Yağ tozu (tapyoka maltodekstrini) | yağ tozu, maltodekstrin, toz zeytinyağı, n-zorbit | 2 | oran:Yağ 2;Maltodekstrin 1 | tapioca maltodextrin olive oil powder technique | 2026-12-27
> Yağ tozu, çok hafif bir tapyoka maltodekstriniyle karıştırılan yağın kuru, serpilebilir bir toza dönüşmüş hâlidir.
Zeytinyağı, fındık yağları, erimiş ördek ya da pastırma yağı ve fındık kreması gibi yumuşak yağlı ürünler toz olabilir. Oda sıcaklığında sıvı ya da yumuşak olanlar en kolayıdır; katı yağı önce erit. Ağızda toz çözülür ve geriye yağın kendi tadı kalır.
Her maltodekstrin bu işi görmez: aradığın, yağ için üretilmiş, hacmine göre çok hafif tapyoka türüdür. Tadı hafif tatlıdır ve yağın aromasını biraz seyreltir, bu yüzden güçlü tatlı yağlar daha iyi sonuç verir.
~ Bu maltodekstrin çok gözenekli ve hafiftir; geniş yüzeyi yağı tutar, karışım sıvı olmaktan çıkar. Maltodekstrin suda çözünür. Ağızdaki nem onu dağıtınca yağ serbest kalır.
= Akıcı toz için başlangıç :: 100 g yağa 50 g maltodekstrin
= Daha kuru toz :: 100 g yağa 60-70 g maltodekstrin
= Saklama :: hava almaz kapta, serin, karanlık ve kuru yerde
+ Karışım önce topaklanır; süzgeçten geçince ince, kuru bir toza dönüşür.
+ Dile değdiğinde erir ve yağın tadı hemen gelir.
- Sulu yüzeye serpmek :: nem tozu çözer. Kuru bir yüzeye, servis anında koy.
- Sıradan, yoğun maltodekstrin kullanmak :: toz yerine macun çıkabilir. Yağ için üretilmiş tapyoka türünü seç.
- Bütün maltodekstrini ya da yağı tartmadan katmak :: oran yağa göre değişir. Tart, yavaş ekle ve kıvama bakarak tamamla.
* Robotta çek :: Küçük hazne ile yağ ve toz hızla birleşir; arada kenarları sıyır. Robot yoksa çırpma teli de olur, bedeli daha çok emektir.
* Süzgeçten geçir :: Topakları ince süzgeçte kaşık ya da çırpma teliyle bastır. Toz incelir; bedeli süzgeç bulaşığıdır.
! Yağı önce tat. Zayıf bir yağ toz olunca daha da silikleşir; tuzu da karışımın içine küçük bir tutamla ayarla.
? Aynı zeytinyağından bir damla ve bir tutam toz tat. Aromanın ne kadar geç ve ne kadar hafif geldiğini karşılaştır.

# izomalt | İzomaltla şeker süsleme | izomalt, isomalt, şeker heykeli, çekme şeker | 3 | olcek:160-170 | isomalt sugar work pulled sugar decoration | 2026-12-29
> İzomalt, pancar şekerinden elde edilen, şeffaf süs ve şeker heykeli işinde sofra şekerinin yerine kullanılan bir şeker alkolüdür.
Cam gibi levha, döküm parça, çekme ve üfleme süsler için kullanılır. Sofra şekerinden daha geç renk alır ve neme daha dayanıklıdır; bu yüzden berrak bir iş çıkarmak kolaylaşır. Tadı sofra şekerinin yaklaşık yarısı kadar tatlıdır, yani tatlandırıcıdan çok yapı malzemesidir.
Toz ya da kristal hali az suyla eritilip pişirilir. Hazır pişirilmiş çubukları ya da taneleri ise yalnızca eritmen yeter. Çok miktarda yenirse bağırsağı rahatsız edebilir; süsü küçük tut.
~ Geç renk aldığı için pişirme sırasında berrak kalır. Az nem çektiği için de bitmiş parça sofra şekerine göre daha geç yapışkanlaşır; yine de nem onun düşmanıdır.
= Pişirme sıcaklığı :: 160-170 °C
= Kristale eklenen su :: ağırlığının yaklaşık yüzde 10-20'si, tercihen arıtılmış su
= Döküm öncesi bekletme :: yaklaşık 150 °C
= Tatlılık :: sofra şekerinin yaklaşık yarısı
+ Kaynayan şurup berrak; döktüğün parçada sarılık ve hapsolmuş kabarcık yok.
- Sıcak şurubu çıplak elle tutmak :: deriye yapışır ve ağır yakar. Isıya dayanıklı eldiven giy, uzun kol ve uzun spatula kullan.
- Pişer pişmez dökmek :: kabarcıklar içinde kalır. Kısa süre beklet, kıvam biraz koyulaşsın.
- Bitmiş süsü açıkta bırakmak :: nem yüzeyi matlaştırır ve yapışkan yapar. Kapalı kapta sakla.
* Hazır pişirilmiş tane kullan :: Su ve pişirme derdi olmadan eritip dökersin. Bedeli kristale göre daha pahalı olmasıdır.
* Saklama kabına nem çekici koy :: Silika jel paketi parçaları kuru tutar. Bedeli paketi yiyecekten ayrı tutmayı gözetmektir.
! Parçaları birleştirirken iki yüzü de ısıtıp yapıştır; soğuk yüze sürülen sıcak şeker zayıf tutar.
? Pişirdiğin izomalttan silikon mata iki küçük disk dök. Birini kapalı kapta, birini açıkta beklet; ertesi gün parlaklığını ve yapışkanlığını karşılaştır.

# yag-yikama | Yağ yıkama (fat washing) | yağ yıkama, fat washing, fat-washing | 2 | oran:İçki 10;Yağ 1 | fat washing spirits technique bacon butter bourbon | 2026-12-31
> Yağ yıkama, erimiş yağın aromasını içkiye geçirip yağı soğukta katılaştırarak geri alma tekniğidir.
Yağ ile içki bir kapta buluşur, ara sıra çalkalanır, sonra soğutulur. Yağ üstte sert bir tabaka olur; altındaki içki süzülür. Elinde yağın tadını ve dolgunluğunu taşıyan ama yağlı olmayan bir sıvı kalır.
Tereyağı, pastırma yağı gibi soğukta donan yağlar en kolay ayrılanlardır. Güçlü kokulu yağdan daha az, yumuşak tatlı yağdan biraz daha fazla gerekir. İlk denemede az yağla başla; artırmak, fazlasını geri almaktan kolaydır.
~ Alkol, aroma bileşiklerinin bir kısmını yağdan çözüp alır. Soğuyan yağ katılaştığı için sıvıdan bütün olarak ayrılır; kalan küçük parçacıkları da ince süzgeç tutar.
= Başlangıç oranı :: yaklaşık 1 ölçü yağ, 10 ölçü içki
= Demlenme :: oda sıcaklığında birkaç saatten bir geceye kadar
= Saklama (et ve süt yağıyla) :: buzdolabında, yaklaşık 2 hafta içinde tüket
+ Yağ üstte tek parça, sert bir kapak oluşturdu; süzülen içkide yüzen damla yok.
+ Yudumda yağın kokusu belli, ağızda yağlı bir film kalmıyor.
- Kızgın yağı içkiye dökmek :: sıçrar ve tutuşma riski doğar. Yağı ocaktan al, akışkan ama ılık olana kadar beklet.
- Katılaşmadan süzmek :: yağ içkiye karışır. Yüzey sertleşene kadar soğukta tut.
- Konuğa söylemeden sunmak :: süt, yemiş ya da et yağının izi içkide kalabilir. Alerjiyi ve beslenme kısıtını önceden sor.
* Kapağı delip dök :: Donmuş yağ tabakasında küçük bir delik aç, içkiyi oradan filtreye aktar; yağ kapta kalır. Bedeli kırılan parçaları ayrıca süzmen gerekebilmesidir.
* Kahve filtresini önce ıslat :: Filtreyi az suyla ıslatıp süz; kâğıda daha az içki gider. Bedeli süzmenin yine de yavaş olmasıdır.
! Geri aldığın yağı atma; içki kokusu taşır. Uygun düştüğü bir sosta ya da hamur işinde kullan.
? Aynı içkiden iki küçük kavanoz hazırla; birine kahverengi tereyağı, birine hindistancevizi yağı koy. Süzdükten sonra sade içkiyle yan yana tat.

# sutle-berraklastirma | Sütle berraklaştırma (milk punch) | milk punch, süt punçu, sütle berraklaştırma, clarified punch | 3 | oran:Punch 4;Süt 1 | clarified milk punch technique | 2027-01-02
> Sütle berraklaştırma, ekşi bir karışımda sütü bilerek kestirip pıhtıları süzgeç gibi kullanarak berrak ve yumuşak içimli bir sıvı elde etmektir.
Klasik hali alkol, şeker ve asitten oluşan punçtur. Karışım sütle buluşunca süt kesilir, pıhtılar dibe ya da yüze toplanır. Süzerken bu pıhtı yatağını bozmazsan sıvı her geçişte biraz daha açılır.
Sütü punca değil, puncu süte ekle. Tersinde süt birden iri iri kesilir. Tarihi tariflerde kaynatılmış sütün punca döküldüğünü de görürsün; bugünkü yöntemlerde süt çoğunlukla ısıtılmadan kullanılır.
~ Asit, sütteki kazeini pıhtılaştırır. Pıhtılar bulanıklık veren parçacıkları ve buruk tat veren fenolik maddelerin bir kısmını tutar. Bu yüzden sonuç hem berrak hem daha yumuşak olur.
= Başlangıç oranı :: yaklaşık 4 ölçü punç, 1 ölçü süt
= Süt :: tam yağlı inek sütü, küçük ve düzgün pıhtı için iyi bir başlangıç
= Saklama :: kapalı şişede, buzdolabında
+ Pıhtılar belirgin biçimde ayrıldı; aralarındaki sıvı artık süt beyazı değil.
+ Süzgeçten gelen damlalar başta bulanık, pıhtı yatağı oturunca berrak.
- Sütü punca dökmek :: iri topaklar oluşur. Puncu süte yavaşça ekle.
- Dinlenen kabı sallamak ya da karıştırmak :: pıhtılar dağılır, süzme bulanır. Kabı yerinden az oynat.
- İlk gelen sıvıyı ayırmamak :: bulanık kısım berrak olana karışır. Onu aynı pıhtı yatağından yeniden geçir.
* İlk damlaları geri dök :: İnce süzgeci bez ya da filtreyle kapla, berraklaşana kadar çıkanı üstten yeniden ver. Bedeli süzmenin yavaş olmasıdır.
* Bir gün önceden kur :: Kestirdiğin karışımı kapalı kapta buzdolabında bekletip ertesi gün süz; servis günü yalnızca şişeden dökersin.
! Süt gözden kaybolsa da alerjen olarak kalır. Menüde ve serviste süt içerdiğini mutlaka belirt; alkollü olduğunu da söyle.
? Demli çay, limon ve şekerden küçük bir karışım yap, yarısını sütle berraklaştır. İki bardağı yan yana tat; burukluk ve renk farkını not al.
`);

V('kolay', String.raw`
# cozdurme | Güvenli çözdürme | çözdürme, buz çözdürme, çözündürme, donmuş et | 1 | cubuk:Kıyma, kümes, deniz ürünü (gün) 2;Büyük kırmızı et parçası (gün) 5 | how to thaw frozen meat safely refrigerator cold water | 2026-12-23
> Donmuş besini, dışı bakterilerin hızla çoğaldığı sıcaklığa çıkmadan yumuşatma işidir.
Üç güvenli yol vardır: buzdolabı, soğuk su ve mikrodalga. Buzdolabı en yavaş ama en rahat olanıdır: akşamdan indirir, suyu akıp başka yiyeceğe damlamasın diye bir kabın içinde en alt rafa koyarsın. Büyük parçalar bir günden uzun isteyebilir.
Acelen varsa eti sızdırmaz bir poşete koyup soğuk suya batır. Mikrodalga en hızlısıdır ama bazı köşeler pişmeye başlar, bu yüzden hemen ocağa geçmen gerekir.
~ Çözülme dıştan içe ilerler. Tezgâhta bekleyen parçanın ortası hâlâ buz tutarken dışı ısınır ve bakteri çoğalmaya başlar. Soğuk su ısıyı soğuk havadan çok daha hızlı taşır, ama besini yine serin tutar.
= Buzdolabı sıcaklığı :: 4 °C ya da altı
= Soğuk suda süre :: bütün hindide her 500 g için yaklaşık 30 dakika
= Soğuk suyu değiştirme :: 30 dakikada bir
= Çözüldükten sonra dolapta kıyma, kümes, deniz ürünü :: 1-2 gün
= Çözüldükten sonra dolapta büyük kırmızı et parçası :: 3-5 gün
+ Parça baştan sona bükülüyor, ortasında sert buz çekirdeği kalmamış.
- Tezgâhta ya da sıcak suda çözdürmek :: dış yüzey tehlikeli sıcaklıkta bekler. Dolap, soğuk su ya da mikrodalga kullan.
- Soğuk suda ya da mikrodalgada çözüleni çiğ hâlde yeniden dondurmak :: önce pişir, sonra dondur. Yalnızca dolapta çözülen pişirmeden yeniden dondurulabilir, kalitesi biraz düşer.
- Poşetsiz suya koymak :: et su çeker, tadı dağılır ve bakteri çevreye yayılabilir. Sızdırmaz poşet kullan.
* Yassı dondur :: Kıymayı ve kuşbaşını poşette ince bir levha hâlinde yay, öyle dondur. Çok daha çabuk çözülür; bedeli dondururken porsiyonlamaya ayırdığın birkaç dakikadır.
* Donmuşken pişir :: Küçük parçaları, kıymayı ve balık filetosunu doğrudan tavada pişirebilirsin. Çözdürme beklemezsin; bedeli sürenin uzaması ve mühür renginin zayıf kalmasıdır. İçini termometreyle ölç.
! Yarının etini bu akşamdan dolaba indirmeyi mise en place listene yaz. İyi mutfakta çözdürme acil iş değil, planlı iştir.
? Aynı ağırlıkta iki kıyma paketinden birini top, birini yassı dondur. İkisini soğuk suda çöz ve süreleri karşılaştır.

# sogutma-isitma | Artıkları güvenle soğutma ve ısıtma | hızlı soğutma, yeniden ısıtma, buz banyosu, artık yemek | 1 | cubuk:57 °C'den 21 °C'ye (en çok saat) 2;21 °C'den 5 °C'ye (en çok saat) 4 | how to cool and reheat leftovers safely ice bath shallow pan | 2026-12-26
> Pişmiş yemeği bakterilerin çoğaldığı sıcaklık aralığından hızla geçirip sonra güvenle yeniden ısıtma işidir.
Büyük ve derin bir tencere dolapta bile saatlerce ortasından ılık kalır. Yemeği sığ kaplara böl, büyük eti parçala. Çorba ve yahniyi yarısı buz, yarısı su dolu lavaboya oturtup karıştırarak soğut.
Sığ kaptaki sıcak yemeği dolaba koyabilirsin. Soğuyana kadar kapağı aralık bırak ya da gevşek ört, soğuyunca sıkıca kapat. Çiğ besinlerin üstündeki bir rafa yerleştir.
~ Isı yemeğin ortasından yüzeye yavaş ilerler. Sığ kap bu yolu kısaltır, yüzeyi büyütür. Karıştırmak ortadaki sıcak kısmı soğuk kenara taşır.
= Dolaba girme süresi :: pişirme ya da servisten sonra en geç 2 saat; ortam 32 °C'den sıcaksa 1 saat
= Profesyonel mutfak ölçütü :: 57 °C'den 21 °C'ye 2 saatte, ardından 5 °C ve altına 4 saatte
= Kaptaki yemek derinliği :: 5-7 cm'yi geçmesin
= Yeniden ısıtma :: merkezde en az 74 °C
= Dolapta bekleme :: 3-4 gün
+ Isıttığın yemeğin en kalın yerinde termometre 74 °C gösteriyor; çorba ve sos fokur fokur kaynıyor.
- Tencereyi soğusun diye gece boyu ocakta bırakmak :: yemek uzun süre tehlikeli aralıkta kalır. Böl ve 2 saat dolmadan dolaba kaldır.
- Koklayıp güvenli saymak :: hastalık yapan bakteri koku ve görüntü değiştirmeyebilir. Süreyi ve tarihi esas al.
- Sıcak yemeği derin kapta sıkıca kapatmak :: ısı içeride hapsolur. Sığ kap kullan, soğuyana kadar gevşek ört.
* Tarihli bant :: Her kaba pişirme gününü yaz. Neyi ne zaman atacağını düşünmezsin; bedeli bant ve kalemi el altında tutmaktır.
* Porsiyonla soğut :: Yemeği baştan yiyeceğin porsiyonlara ayır. Hem çabuk soğur hem yalnızca gerekeni ısıtırsın; bedeli daha çok kap yıkamaktır.
! Soğutmayı pişirme planının parçası say: ocağı kapatmadan önce kaplar ve buz hazır olsun.
? Aynı çorbanın yarısını derin kapta, yarısını sığ kapta buz banyosuna oturt. Yarım saat sonra iki merkezi termometreyle ölç.

# yesillik-saklama | Yeşillik ve taze otları yıkamak, saklamak | yeşillik yıkama, yeşillik saklama, taze ot saklama, marul, fesleğen saklama | 1 | kase:Marul#8fbf5a;Maydanoz#3f8f3a;Fesleğen#2f6b2f;Roka#5a9a45 | how to wash dry and store leafy greens and fresh herbs | 2026-12-27
> Yaprağı temiz, kuru ve canlı tutmak için ne zaman yıkanacağını ve nerede bekleyeceğini bilmektir.
Marul ve benzeri yaprakları saklarken kural basit: torbada, dolabın sebzeliğinde beklet, kullanacağın zaman yıka. Yaprakları ayır, serin suda kısaca çalkala, akan suda durula ve salata kurutucusu ya da temiz havluyla kurut.
Fesleğen soğuğu sevmez, dolapta çabuk kararır. Saplarının ucunu kesip tezgâhta bir bardak suya koy, üstüne ağzı açık bir torba geçir ve doğrudan güneşten uzak tut. Suyunu sık sık değiştir.
Paketinde yıkandığı yazan salata yeniden yıkanmadan kullanılabilir. Alırken soğutulan ya da buz üstünde duran paketi seç.
~ Fazla nem bozulmayı hızlandırır. Yıkayıp ıslak kaldırdığın yaprak bu yüzden erken yumuşar.
~ Yıkamak bakteriyi azaltır ama yok etmez. Bu yüzden soğuk tutmak ve temiz alet kullanmak yıkama kadar önemlidir.
= Dolap sıcaklığı :: 4 °C ya da altı
= El yıkama :: yaprağa dokunmadan önce sabunla en az 20 saniye
= Kesilmiş ürün :: en geç 2 saat içinde dolaba
+ Yaprak diri, yüzeyi kuru, kesik ucu kararmamış.
+ Yıkama suyunun dibinde kum kalmıyor.
- Yaprağı sabun ya da deterjanla yıkamak :: kalıntı yaprağa geçebilir ve hasta edebilir. Yalnızca akan su kullan.
- Fesleğeni dolaba koymak :: soğuk yaprağı karartır. Tezgâhta suda beklet.
- Islak yaprağı torbaya kapatmak :: nem çürümeyi hızlandırır. Kaldıracağın yaprak kuru olsun.
* Buket yöntemi :: Fesleğeni çiçek gibi suya koy; elinin altında durur ve soğuktan kararmaz. Bedeli tezgâhta yer tutması ve su değiştirmektir.
* Havluyla döndür :: Salata kurutucun yoksa yaprakları temiz bir havluya sar, uçlarını tutup hafifçe salla. Bedeli ıslak bir havlu ve ezilmemesi için dikkattir.
! Yaprağı gününe göre al: ince ve körpe olanı önce kullan, her gün bak, yumuşayanı ayır.
? İki eş fesleğen demetinden birini dolaba, birini tezgâhta suya koy. Ertesi gün renklerini ve kokularını karşılaştır.

# ekmek-saklama | Ekmek saklama ve bayat ekmeği canlandırma | ekmek saklama, bayat ekmek, ekmek bayatlaması | 1 | cubuk:Ekmek içinin yumuşadığı ısı (°C) 60;Canlandırma fırını (°C) 150 | how to store bread freeze and revive stale bread | 2026-12-29
> Ekmeğin bayatlamasını yavaşlatma, küften koruma ve sertleşen içi ısıyla geri yumuşatma işidir.
Kısa sürede yiyeceğin ekmek tezgâhta kalır: kesik somunu kesik yüzü tahtaya gelecek biçimde koy ya da sar. Sarmak içi yumuşak tutar ama çıtır kabuğu yumuşatır. Birkaç gün içinde bitmeyecek olanı dilimle, hava almayacak biçimde sar ve dondur.
Buzdolabı ekmek için kötü yerdir, çünkü bayatlamayı hızlandırır. Tek istisna, ekmeğin tezgâhta çabucak küflendiği çok nemli ve sıcak mutfaktır; o zaman dolaptan çıkanı ısıtarak ye.
~ Bayatlama yalnızca kuruma değildir. Pişerken yumuşayan nişasta soğudukça yeniden düzenli kristallere döner ve suyu içine hapseder. Dolap soğuğu bu dizilişi hızlandırır, dondurucu büyük ölçüde durdurur, ısı ise bir süreliğine çözer.
= Dondurucuda bekleme :: en iyi sonuç için yaklaşık 1 ay
= Canlandırma fırını :: yaklaşık 150 °C
= İçin yeniden yumuşadığı ısı :: yaklaşık 60 °C
+ Canlandırılan somunun kabuğu çıtırdıyor, ortası sıcak ve bastırınca geri yaylanıyor.
- Ekmeği buzdolabında saklamak :: içi erken sertleşir. Tezgâhta tut ya da dondur.
- Canlandırılan ekmeği sonraya bırakmak :: yumuşaklık en çok birkaç saat sürer. Yiyeceğin kadarını ısıt ve hemen servis et.
- Küflü yeri kesip kalanını yemek :: ekmek gözeneklidir, küf görünenden derine yayılabilir. Küflü parçayı at, yanındakileri de kontrol et.
* Musluk altından geçir :: Sert kabuklu bütün somunu akan suyun altında kısaca ıslat, sıcak fırına koy. Kabuk çıtırlaşır, içi yumuşar; bedeli fırını yakmak ve ekmeği hemen tüketmektir. Dilimli ekmekte kullanma.
* Donmuş dilimi doğrudan kızart :: Dilimleri çözdürmeden ekmek kızartıcıya at. Bedeli yumuşak dilim yerine kızarmış dilim almandır.
! Ekmeği alır almaz ya da soğur soğumaz böl: bugün yiyeceğini tezgâha, kalanını tazeyken dondurucuya. Dondurucu bayat ekmeği tazelemez, yalnızca koyduğun hâlini korur.
? Aynı somundan üç dilim al: birini sarılı olarak tezgâhta, birini dolapta, birini dondurucuda tut. Ertesi gün donanı çözdürüp üçünü parmağınla bastır ve tat.

# yumurta-saklama | Artan yumurta akı ve sarısını dondurmak | yumurta saklama, yumurta dondurma, artan yumurta akı, artan yumurta sarısı | 1 | cubuk:Bir sarı (yemek kaşığı) 1;Bir ak (yemek kaşığı) 2;Bir bütün yumurta (yemek kaşığı) 3 | how to freeze egg whites and egg yolks | 2026-12-31
> Tariften artan akı, sarıyı ya da çırpılmış yumurtayı kabuksuz olarak dondurup sonra ölçerek kullanma yöntemidir.
Yumurta kabuğunda dondurulmaz. Akı ve sarıyı ayırıp ayrı kaplara al; akı yalnızca hafifçe karıştır, köpürtme, hiçbir şey ekleme. Sarıya ise dondurmadan önce tuz ya da şeker kat: tuzlusunu sos ve makarna hamuruna, şekerlisini tatlıya ayır.
Kabın üstüne içeriği, adedi, tarihi ve tuzlu mu şekerli mi olduğunu yaz. Çözdürmeyi buzdolabında yap. Sıkı kapalı kabı soğuk akan suyun altında da çözdürebilirsin. Çözülen yumurtayı bekletmeden, tam pişecek bir yemekte kullan.
~ Sarı, hiçbir katkı olmadan donarsa çözülünce koyu ve pütürlü kalır. Az miktarda tuz ya da şeker bu pütürlenmeyi önler. Akta böyle bir katkıya gerek yoktur.
= Sarıya katkı (1 su bardağı, yaklaşık 240 ml) :: yarım çay kaşığı tuz ya da 1,5 yemek kaşığı şeker
= Ölçüyle karşılık :: 1 yemek kaşığı sarı = 1 sarı, 2 yemek kaşığı ak = 1 ak
= Bütün yumurta karşılığı :: 3 yemek kaşığı çırpılmış karışım = 1 yumurta
= Dondurucuda bekleme :: en çok 1 yıl
= Yumurtalı yemeğin pişme sıcaklığı :: 71 °C
+ Çözülen sarı pürüzsüz akıyor, kaşıkta topak bırakmıyor.
- Yumurtayı kabuğuyla dondurmak :: kabuksuz dondur.
- Sert haşlanmış yumurtayı dondurmak :: akı sertleşir ve sulanır. Haşlanmışı buzdolabında tut.
- Dondurmanın mikrobu öldürdüğünü sanmak :: salmonella donmaya dayanır. Çözülen yumurtayı iyice pişir.
* Buz kalıbında porsiyonla :: Her göze bir adetlik ölçü koy, donunca küpleri kapaklı kaba al. Bedeli kalıbı ayrıca yıkaman ve aktarmayı unutmamandır.
* Kabı tarife göre böl :: Sık yaptığın tarifin istediği adedi tek kapta dondur, ölçmeden kullan. Bedeli küçük miktar gerektiğinde bütün kabı çözdürmendir.
! Ak ve sarıyı ayırır ayırmaz kaplayıp etiketle. Etiketsiz tuzlu sarı bir tatlıyı bozar.
? Bir sarıyı tuzla, birini katkısız dondur. Buzdolabında çözdürüp ikisini kaşıkla karıştır ve kıvam farkına bak.

# meyve-sebze-saklama | Meyve ve sebze nerede durur: etilen ve soğuk | etilen, soğuk zararı, meyve olgunlaştırma, sebze saklama | 2 | cubuk:Yeşil domates alt sınırı (°C) 13;Olgun domates alt sınırı (°C) 7;Salatalık ve biber alt sınırı (°C) 7;Patates alt sınırı (°C) 3 | which fruits and vegetables not to refrigerate ethylene | 2027-01-01
> Bir ürünün tezgâhta mı dolapta mı, kimin yanında duracağını iki şey belirler: soğuğa dayanıklılığı ve olgunlaştırıcı bir gaz olan etilene tepkisi.
Elma, armut, avokado, şeftali ve kayısı bol etilen verir. Muz, domates ve biber de tam olgunlaşınca gaz salar. Havuç, brokoli, lahana, marul, ıspanak, salatalık, kabak ve maydanoz ise bu gazdan zarar görür: sararır, pörsür ya da acılaşır.
Soğuk her ürünü korumaz. Domates, salatalık, biber, patlıcan ve muz gibi sıcak iklim ürünleri fazla soğukta zarar görür. Patatesi de buzdolabına koyma; tezgâhtan uzakta, karanlık ve serin bir dolapta tut.
Olgunlaşmayı hasattan sonra sürdüren meyveyi oda sıcaklığında beklet, olunca dolaba al. Yıkamayı yemeden hemen önceye bırak. Kesilmiş ürün ise her zaman dolaba girer.
~ Etilen meyveye olgunlaşmayı hızlandıran sinyaldir. Kapalı torba gazı içeride tutar: ham meyvede işine yarar, olgun meyvede ömrü kısaltır.
~ Buzdolabında patatesin nişastası şekere döner. Bu patates kızartılınca ya da fırınlanınca daha çok akrilamid oluşur.
= Olgun domates :: yaklaşık 7-10 °C altında sulanır ve yumuşar
= Olgunlaşmamış yeşil domates :: 13 °C altında rengini düzgün almaz
= Salatalık, biber, patlıcan :: 7 °C altında çukurlanma ve lekelenme riski
= Patates :: 3 °C dolayında tatlanır
+ Olgunlaşan avokado hafif bastırınca esniyor; artık dolaba alabilirsin.
+ Soğuktan zarar gören salatalıkta çukurlar ve sulu lekeler görünür; belirti çoğu zaman ürün ısınınca ortaya çıkar.
- Elmayı yeşilliklerle aynı çekmeceye koymak :: etilen yaprakları sarartır. Ayrı çekmece kullan.
- Ham domatesi dolaba atmak :: olgunlaşması bozulur. Oda sıcaklığında beklet.
- Patatesi buzdolabında tutmak :: tatlanır ve yüksek ısıda daha çok akrilamid verir. Karanlık, serin dolaba koy.
* Torbayla olgunlaştır :: Ham avokadoyu olgun bir muzla kâğıt torbaya koyup ağzını katla. Bedeli her gün bakman gerekmesidir; unutursan fazla yumuşar.
* Çekmeceleri ayır :: Bir çekmeceyi gaz verenlere, ötekini hassas yeşilliklere ayır ve etiketle. Bedeli alıştığın dizilimi değiştirmendir.
! Alışverişi boşaltırken her ürün için iki soru sor: soğuğa dayanır mı, yanındakine gaz verir mi? Fire büyük ölçüde burada başlar.
? İki ham domatesten birini tezgâhta, birini buzdolabında beklet. Birkaç gün sonra ikisini oda sıcaklığına getirip renk, koku ve dokusunu karşılaştır.
`);

KOLAYLAR(String.raw`
fond |Karides kabuğu poşeti :: Karides kabuklarını ve kafalarını dondurucuda biriktir. Dolunca az yağda kavur, üstünü suyla ört ve kısa süre tıkırdat; risotto ve makarna sosu için hazır deniz tabanın olur.
sote | Havlu arasında 10 dakika :: Deniz tarağı ve karidesi iki kat kâğıt havlu arasına al, hafifçe bastır ve dolapta 10 dakika beklet. Kuru yüzey tavada daha çabuk renk alır.
seker-asamalari | Kenarı ıslak fırçayla sil :: Tencerenin kenarında biriken şeker taneleri şurubun tamamını kristalleştirebilir. Suya batırılmış fırçayla bir kez silmen yeter.
yufka-acma | Baklavayı pişmeden dilimle :: Dilimleri fırına girmeden, keskin bıçakla kes. Pişmiş yufka kesilirken dağılır; çiğken kesilen dilim şerbeti de aralardan alır.
blanching | Haşlanmış otu bezle sık :: Ispanağı soğuttuktan sonra temiz bir beze koy ve burarak sık. Elle sıkmaktan hızlıdır; bedeli yıkanacak bir bezdir.
baharat-acma | Karışımı küçük kavanozda kur :: Sık kullandığın kuru ot ve tohumları az miktarda önceden karıştır ve tarih yaz. Her yemekte tek tek ölçmezsin; bedeli, oranı sonradan ayıramamandır.
braise | Bir gün önceden pişir :: Braise'i soğutup dolapta beklet, donan yağı kaşıkla al ve ertesi gün ısıt. Yağ süzmek kolaylaşır; bedeli dolapta yer ve plan yapmaktır. Sıcak tencereyi tezgâhta uzun bırakma, küçük kaplara bölerek hızlı soğut.
rosto | Kemiksiz parçayı iple bağla :: Kalınlığı eşitlenen parça daha dengeli pişer ve düzgün dilimlenir. Birkaç halka yeter; kasaptan bağlı da isteyebilirsin.
dinlendirmeli-pilav | Karabuğdayı yumurtayla kapla :: Tencereye girmeden önce karabuğdayı çırpılmış yumurtayla karıştırıp tavada taneler ayrılana kadar kurut, sonra sıcak suyu ekle. Taneler lapalaşmadan kalır; bedeli bir yumurta ve birkaç dakikadır.
kolay-saklama | Pişmiş tahılı yassı paketle :: Fazla pişirdiğin bulgur ya da arpayı tepside soğut, poşete ince bir tabaka hâlinde koyup dondur. Gerektiği kadar kırıp alırsın; bedeli dokunun biraz yumuşamasıdır.
vinaigrette | Kavanozun dibini değerlendir :: Biten hardal kavanozuna sirke, yağ ve tuz koyup kapağı kapat ve çalkala. Kâse kirletmezsin; bedeli ölçünün göz kararı kalmasıdır.
izgara | Ot demetini fırça yap :: Biberiye ve kekik dallarını iple bağla, yağa batırıp ete sür. Ayrı fırça gerekmez. Çiğ ete değen demeti ve yağı servis sosu olarak kullanma.
kurleme | Küçük parçayla tat testi :: Kıymalı bir karışımı kılıfa ya da kalıba almadan önce fındık kadar bir parça pişirip tat. Tuz hatasını parti bitmeden yakalarsın; bedeli bir tava kirletmektir. Çiğ karışımı tatma.
kolay-temizlik | Et makinesini ekmekle süpür :: Çekim bitince birkaç parça bayat ekmek geçir; içeride kalan et ve yağı önüne katar. Ardından parçaları yine söküp sıcak sabunlu suyla yıka ve kurula.
kolay-aletler | French press ile süz :: Aromatik yağı ya da ılık süt infüzyonunu French press'e al ve pistonu yavaşça indir. Bez süzgeç aramazsın; bedeli ince tortunun bir kısmının geçmesi ve kokunun hazneye sinebilmesidir.
kolay-misafir | Çayı koyu demle, bardakta aç :: Küçük demlikte koyu bir dem hazırla, her bardağı sıcak suyla isteğe göre aç. Kalabalıkta herkes kendi koyuluğunu alır; bedeli, uzun bekleyen demin acılaşmasıdır.
sous-vide | Ruloyu önce streçle biçimlendir :: Eti streçle sıkı rulo yapıp dolapta dinlendir, sonra poşete koy. Şekil daha düzgün kalır ve dilim dağılmaz; bedeli bekleme süresidir.
tavuk-parcalama | Kemiksiz budu rulo sar :: Budu açıp kalınlığı eşitle, baharatla ve sıkıca sarıp bağla. Eşit pişer, kolay dilimlenir; bedeli kemiği ayırmak için birkaç dakikadır.
balik-fileto | Deriye sığ çizik at :: Filetonun derisine keskin bıçakla birkaç sığ kesik aç. Deri ısıda büzülüp eti kıvırmaz. Bedeli, derin kesersen etin açılıp kurumasıdır.
muhurleme | Kâğıtla yapışmaz mühür :: İnce balık filetosunu tavaya pişirme kâğıdı serip üstünde mühürle. Deri yapışmadan kalkar; bedeli rengin biraz daha açık olması ve dipte az fond kalmasıdır.
terletme | Mantarı robotta kıy :: Duxelles için mantarı robotta kısa darbelerle çek, sonra suyu uçana kadar kavur. Elde kıymaktan hızlıdır; bedeli fazla çekersen püreleşmesidir.
fond | Mantar sapı poşeti :: Temiz mantar saplarını ve kırpıntılarını dondurucuda biriktirip sebze suyuna kat. Ek malzemesiz derinlik verir; bedeli suyun rengini koyulaştırmasıdır.
wok | Yarı donmuş eti dilimle :: Eti dondurucuda sertleşene ama taş kesmeyene kadar tut, sonra liflere dik ince dilimle. İnce dilim kolaylaşır; bedeli süreyi kaçırırsan bıçağın zor girmesidir.
kolay-misafir | Çözdürmeyi takvime yaz :: Davet menüsündeki donmuş parçaları hangi gün dolaba indireceğini listeye ekle. Son gün telaşı kalmaz; bedeli dolapta yer ayırman gerekmesidir.
makarna-baglama | Makarnayı sos tavasında bitir :: Makarnayı biraz diri süz, domates sosunun içinde kısaca çevir ve haşlama suyundan bir kaşık ekle. Sos yapışır, ayrıca koyulaştırman gerekmez; bedeli geniş bir tava kirletmektir.
puree-coulis | Domatesi rendele :: Yaz domatesini ikiye kes ve kesik yüzünden iri rendeye sür; kabuk elinde kalır. Soymakla uğraşmazsın; bedeli çekirdeklerin sosta kalmasıdır.
laktik-ferment | Kavanozun altına tabak koy :: Mayalanan kavanozu derin bir tabağın üstünde beklet. Taşan su tezgâha yayılmaz; bedeli bir tabağın günlerce meşgul kalmasıdır.
sirke-tursu | Sıcak salamurayla hızlandır :: İnce dilimlenmiş sebzenin üstüne sıcak sirkeli karışımı dök ve soğuyunca dolaba kaldır. Tat daha çabuk işler; bedeli sebzenin biraz yumuşamasıdır.
tabaklama | Boş tabakta prova yap :: Servisten önce parçaların yerini boş bir tabakta kurup fotoğrafını çek. Sıcak yemek elindeyken düşünmezsin; bedeli birkaç dakikalık ön hazırlıktır.
jus | Sosu termosta beklet :: Bitmiş tava sosunu önceden sıcak suyla ısıtılmış bir termosa koy. Ocakta yer açılır ve sos koyulaşıp gitmez; bedeli kısa süre içinde kullanmak ve termosu iyi yıkamaktır.
ana-soslar | Sosun üstüne kâğıt değdir :: Beşameli bekletecek ya da soğutacaksan pişirme kâğıdını doğrudan yüzeyine yapıştır. Kabuk tutmaz, süzmekle uğraşmazsın; bedeli bir parça kâğıttır.
kizartma | Paneli parçayı tel üstünde beklet :: Kaplanan parçaları tabağa yığmak yerine tel ızgaraya diz ve dolapta beklet. Altı ıslanmaz; bedeli dolapta yer ve yıkanacak bir teldir.
custard | Kremayı geniş tepside soğut :: Pastacı kremasını ince bir tabaka halinde yay ve yüzeyine pişirme kâğıdı değdir. Hızlı soğur, kabuk tutmaz; bedeli fazladan bir tepsidir.
nisasta | Kıvamı soğuk tabakta sına :: Servis tabağını dolapta beklet ve üstüne bir kaşık karışım damlat. Soğuk hali erken görürsün; bedeli birkaç dakika beklemektir.
yag | Sade yağı küçük porsiyonla :: Baharatlı ya da sade yağı küçük temiz kaplara bölüp dolaba koy. Büyük kavanozu her seferinde açmazsın; bedeli birkaç kap daha yıkamaktır.
eksi-maya | Mayanın yerini işaretle :: Besledikten sonra kavanoza seviye hizasında bir lastik geçir. Ne kadar kabardığını bir bakışta görürsün; bedeli her beslemede lastiği kaydırmaktır.
tavuk-parcalama | Sakatatı ayrı kaba al :: Tavuğu parçalamadan önce ciğer, yürek ve taşlığı çıkarıp ayrı bir kapla dolaba koy ya da dondur. Ziyan olmaz; bedeli bir kap daha yıkamaktır.
bileme | Temizlikten önce masatla :: Zar ve damar ayıklamadan önce küçük bıçağın ağzını masattan geçir. Bıçak dokuyu çekiştirmeden keser; bedeli yarım dakikadır.
fond | Suyu porsiyonla dondur :: Süzülmüş et suyunu soğutup küçük kaplarda dondur. Çorbaya hazır taban olur; bedeli dondurucuda yer kaplamasıdır.
roux | Fazla meyane hazırla :: Meyaneyi soğutup küçük parçalar hâlinde dolapta ya da dondurucuda sakla. Çorbayı hızla koyulaştırırsın; bedeli baştan biraz daha karıştırmaktır.
yogurt-peynir | Yoğurdu akşamdan süz :: Bezli süzgeci bir kabın üstüne koyup buzdolabında beklet. Sabaha koyu yoğurdun hazır olur; bedeli ayrılan suyla miktarın azalmasıdır.
kurutma-toz | Kuruyanı ele :: Yarı kuru parçaları iri delikli süzgeçten ovarak geçir. Yüzey büyür, kurutma hızlanır; bedeli elle uğraşmaktır.
damak-egitimi | Tek bardakla kıyasla :: Bir bardak suya limon, öbürüne tuz ekleyip aynı lokmanın ardından dene. Tatların birbirini nasıl değiştirdiğini ucuza öğrenirsin; bedeli birkaç bardak yıkamaktır.
menu-yazimi | Menüyü tek kâğıtta sına :: Her tabağın yanına baskın tadını tek sözcükle yaz. Art arda gelen tekrarları hemen görürsün; bedeli ayrıntıların bu listede görünmemesidir.
jole | Jelden küçük deneme al :: Bütün karışımı dökmeden önce soğuk bir tabağa bir kaşık damlat ve dolapta beklet. Kıvamı erken görürsün; bedeli birkaç dakika beklemektir.
puree-coulis | Coulis'i şişede tut :: Süzülmüş coulis'i sıkma şişesine al ve dolapta sakla. Tabakta hızlı ve temiz çalışırsın; bedeli şişeyi yıkamaktır.
wok | Sosu kâsede önceden karıştır :: Soya, sirke, şeker ve nişastayı ocağı açmadan tek kâsede birleştir, dökmeden önce bir kez daha karıştır. Kızgın wokta şişe aramazsın; bedeli bir kâse daha yıkamaktır.
kizartma | Yağı soğuyunca süz :: Tamamen soğuyan kızartma yağını ince süzgeçten kapaklı bir kaba al. Dipteki kırıntılar bir sonraki partide yanmaz; bedeli süzgeci ve kabı yıkamaktır. Kötü kokan ya da köpüren yağı atman gerekir.
kesim-boylari | Önce düz bir taban aç :: Yuvarlak sebzenin bir yanından ince bir dilim al ve o yüze yatır. Sebze yuvarlanmaz, kesimler eşitlenir; bedeli küçük bir kırpıntıdır, onu et suyuna ayır.
kolay-hazirlik | Tezgâha kırpıntı kâsesi koy :: Kabuk ve sapları tek kâsede topla, işin sonunda bir kerede boşalt. Çöpe gidip gelmezsin; bedeli bir kâse daha yıkamaktır.
izgara | Sosu hazır dilim yap :: Ateşten önce aromalı tereyağını hazırla, et dinlenirken üstüne bir dilim koy. Tava sosuyla uğraşmazsın; bedeli yağı önceden soğutmaktır.
kolay-restoran | Sade sebzeye yağlı bitiriş :: Haşlanmış sıcak sebzeyi süzüp bir dilim otlu tereyağıyla salla. Parlak ve kokulu olur; bedeli tabağın yağının artmasıdır.
gluten | Unu ve suyu önce buluştur :: Unla suyu karıştırıp bir süre beklet, sonra yoğur. Gluten kendiliğinden gelişmeye başlar, yoğurma kısalır; bedeli beklemektir.
ekmek | Kabı işaretle :: Hamuru düz kenarlı şeffaf kapta mayalandır ve ilk seviyesini bantla işaretle. Kabarmayı saatle tahmin etmezsin; bedeli uygun bir kap bulundurmaktır.
baharat-acma | Ezmeyi önceden kavur :: Sık kullandığın baharat ezmesini bir kerede kavur, soğutup porsiyonlar halinde dondur. Yemeğe doğrudan tabandan başlarsın; bedeli kokunun bir miktar solmasıdır.
kolay-saklama | Pirinci tepsiye yay :: Ertesi gün için pişirdiğin pirinci geniş tepsiye ince yay, buharı çıkınca hemen dolaba koy. Çabuk soğur ve taneler ayrılır; bedeli bir tepsi yıkamaktır.
kabuklular | Tavayı parti parti doldur :: Deniz ürününü tavaya az az koy; yüzey soğumaz, su bırakıp haşlanmaz. Bedeli birkaç tur beklemektir.
balik-fileto | Kâğıtla kavra :: Kaygan deriyi ya da zarı kâğıt havluyla tutarak çek; parmakların kaymaz. Bedeli biraz kâğıt harcamaktır.
buhar | Sepetsiz buhar paketi :: Buhar sepetin yoksa balığı ya da sebzeyi pişirme kâğıdında kapatıp fırına ver; kendi suyuyla buğulanır. Bedeli paketi açmadan kontrol edememektir.
kolay-misafir | Kişiye özel paket :: Her konuğa ayrı kâğıt paket hazırlayıp buzdolabında kısa süre beklet, servise yakın hepsini birlikte fırına ver. Porsiyonlama derdi kalmaz; bedeli tepside yer ve kâğıt harcamaktır.
yogurt-peynir | Kefirle hızlı sos :: Süzme yoğurdun sosa ağır geldiği yerde sade kefiri tuz ve otla çırp; akışkan, ekşi bir sos hazır olur. Bedeli tabakta tutunmamasıdır.
vinaigrette | Kefirli salata sosu :: Yağın bir kısmı yerine kefir kullan; sos kremamsı ve ekşi olur, asidi buna göre azalt. Bedeli buzdolabında saklama zorunluluğu ve kısa ömürdür.
mise-en-place | Alerjenli siparişi ayır :: Fişi işaretle, tezgâhı ve aletleri yıka, o tabağın malzemesini ayrı kaplardan al. Bedeli servisin biraz yavaşlamasıdır.
servis-brigad | Tek elden teslim :: Alerjili tabağı hazırlayan ya da sorumlu şef, adını söyleyerek servise versin; diğer tabaklarla karışmaz. Bedeli pasta kısa bir duraklamadır.
aromali-tereyagi | Tereyağını toza çevir :: Erittiğin aromalı tereyağını tapyoka maltodekstriniyle toz yap, sıcak tabağa son anda serp. Bedeli özel bir malzeme almak ve aromanın biraz hafiflemesidir.
kolay-restoran | Zeytinyağı tozu :: Güçlü bir zeytinyağını maltodekstrinle toz yapıp domates ya da peynirin yanına servis anında koy. Bedeli nemli yüzeyde çabuk erimesidir.
vinaigrette | Yaprağı kuru sosla :: Salatayı soslamadan önce yaprakları iyice kurut; sos sulanmaz ve yaprağa tutunur. Bedeli kurutmaya ayırdığın zamandır.
kolay-temizlik | Lavabo yerine geniş kap :: Yaprakları geniş bir kapta suda çalkala, kumu dipte bırakıp elle yukarıdan al, sonra akan suda durula. Lavabo kumla dolmaz; bedeli bir kap daha yıkamaktır.
izgara | Yedek köz sepeti :: Ana ızgaranın yanında küçük bir ateş yak ve gerektikçe köz aktar; ısı düşmez. Bedeli daha fazla odun ya da kömürdür.
yesil-soslar | Ete fırça niyetine ot demeti :: Tuzlu suyu biberiye demetiyle sür; fırça aramazsın ve et hafif koku alır. Bedeli yaprakların bir kısmının ızgaraya dökülmesidir.
blanching | Sosu serviste dök :: Blanşe yeşil sebzeye limonlu sosu tabağa giderken ekle; renk donmaz, yeniden pişirmek gerekmez. Bedeli sosun içine az işlemesidir.
buhar | Renge göre ayrı koy :: Kırmızı lahanayı yeşil sebzeden ayrı pişir; akan rengi ötekine bulaşmaz. Bedeli ikinci bir tur ya da kattır.
sogan-dograma | Kabuk kâsesi :: Tahtanın yanına bir kâse koy, kabuk ve kökleri hemen içine at; tahta açık kalır. Bedeli yıkanacak bir kâsedir.
bileme | Sırtla süpür :: Doğradığını tahtadan bıçağın ağzıyla değil sırtıyla it; ağız tahtaya sürtüp yıpranmaz. Bedeli elini buna alıştırmaktır.
puree-coulis | Püre sebzesini mikrodalgada yumuşat :: Sebzeyi küçük doğra, az suyla ört ve arada karıştırarak yumuşat; ocakta tencere tutmazsın. Bedeli büyük miktarda eşit pişirmenin zorlaşmasıdır.
sogutma-isitma | Ortayı boşalt :: Isıtacağın yemeği tabakta ortası boş bir halka yap; soğuk merkez kalmaz. Bedeli geniş bir tabaktır.
yesil-soslar | Fıstığı tavada kavur :: Pesto yapacaksan çam fıstığını ya da cevizi yağsız tavada orta ateşte karıştırarak kavur, soğutup ekle. Bedeli, gözünü ayırırsan yanmasıdır.
kolay-saklama | Kavrulmuş yemişi dondur :: Soğuyan yemişi hava almayan kapta dondur; sos ve salata için hazır bekler. Bedeli dondurucu yeridir.
domates-sosu | Konserve domatesi elle ez :: Bütün konserve domatesi parmaklarınla ez; alet aramazsın, çekirdekler de parçalanıp acılık vermez. Bedeli sıçramasıdır, derin kapta ez.
ekmek | Dinlenen hamurun üstünü ört :: Hamuru nemli bezle ya da ters çevrilmiş kapla ört; yüzey kuruyup kabuk bağlamaz. Bedeli, bezi arada nemlendirmektir.
salamura | Yüzeni tabakla bastır :: Salamuradaki sebze ya da meyvenin üstüne tabak veya su dolu gıda poşeti koy; her şey suyun altında kalır. Bedeli kapta biraz yer kaplamasıdır.
laktik-ferment | Kavanoza başlangıç tarihini yaz :: Etikete tarihi ve tuz miktarını yaz; tatmaya ne zaman başlayacağını ve neyi değiştireceğini bilirsin. Bedeli bir dakikalık iştir.
gida-guvenligi | Alışverişte soğukları sona bırak :: Et, balık ve süt ürününü sepete en son al, eve gelince ilk onları kaldır. Bedeli market turunu buna göre planlamaktır.
alerjen | Teslimatta etiketi karşılaştır :: Marka ya da ürün değiştiyse içindekiler listesini kapıda oku; yeni alerjen menüye habersiz girmez. Bedeli birkaç dakikadır.
seker-asamalari | Kenardaki kristali fırçayla indir :: Tencerenin iç duvarını ıslak fırçayla sil; duvarda kalan kristal şurubu şekerlendiremez. Bedeli ocağın başında beklemektir.
kurutma-toz | Kuru tozu nem çekiciyle sakla :: Kavanozun içine yiyeceğe değmeyecek bir silika jel paketi koy; toz daha geç topaklanır. Bedeli paketi ayrıca takip etmektir.
pane-dizisi | Bayat ekmeği kaplamaya çevir :: Küfsüz bayat ekmeği robottan geçir ve torbada dondur; pane için kırıntın hazır olur. Bedeli robotu yıkamaktır.
kolay-saklama | Dilimlerin arasını ayır :: Ekmek dilimlerini torbaya yassı ve az üst üste diz, havasını bastırıp çıkar; istediğin kadarını koparıp alırsın. Bedeli dondurucuda biraz yer tutmasıdır.
rosto | Birkaç noktadan ölç :: Fırından almadan önce en kalın yeri iki ayrı noktadan yokla ve düşük okumayı esas al. Bedeli ette fazladan bir delik açmaktır.
gida-guvenligi | Sondayı ölçümler arasında yıka :: Çiğe batan ucu sabunlu suyla yıkamadan pişmişe sokma. Bedeli her ölçümde lavaboya uğramaktır.
enzimatik-kararma | Sıkılan limonu suda bırak :: Suyunu sıktığın limon yarımlarını da bekletme kabına at; kesik yüzeyleri onlarla ovabilirsin. Bedeli uzun beklemede limon tadının sebzeye geçebilmesidir.
mise-en-place | Atık kabını tezgâha al :: Çok fire veren sebzeyi ayıklarken kabuk kabını tahtanın yanına koy, çöpe gidip gelme. Bedeli tezgâhta bir kap daha yer tutmasıdır.
kizartma | Patatesi önce suda beklet :: Kestiğin çiğ patatesi suda beklet, süz ve iyice kurula; kızarırken akrilamid oluşumu azalır. Bedeli önceden başlamak ve kurulamaktır.
kolay-temizlik | Sepeti kazıma, ıslat :: Yapışmaz fritöz sepetinde yanmış artığı sıcak sabunlu suda bekleterek çöz; metal alet kullanma. Bedeli beklemektir.
mayonez | Kesileni patatesle topla :: Sarımsaklı sos ayrıldıysa robotta küçük bir haşlanmış patatesi döndür ve kesik sosu azar azar yedir. Bedeli daha ağır bir doku ve daha kısa ömürdür.
kolay-saklama | Sarımsaklı yağı porsiyonla dondur :: Taze sarımsaklı yağ karışımını 4 günde bitiremeyeceksen küçük porsiyonlarda dondur. Bedeli dondurucuda yer ve etiketlemektir.
gluten | Yumuşak istiyorsan dinlendir :: Akışkan hamuru topaklar kaybolunca bırak ve dolapta beklet; gluten gevşer, ürün yumuşar. Bedeli beklemektir.
kolay-saklama | Krebi aralarına kâğıt koyup dondur :: Soğuyan krepleri pişirme kâğıdıyla ayırıp paketle ve dondur, gerektiği kadar al. Bedeli dondurucuda yer ve çözdürürken yırtılma riskidir.
dinlendirmeli-pilav | Buhar deliği aç :: Sıvı yüzeyden çekilince kaşık sapıyla pirinçte dibe kadar birkaç delik aç, sonra kapat; buhar eşit yükselir. Bedeli derin karıştırırsan katmanın bozulmasıdır.
kolay-misafir | Tek kazanda ana yemek :: Etli ve sebzeli katmanlı pilavı seç; et ve pirinç aynı kapta biter, yanına yalnızca salata koyarsın. Bedeli ocağın başında zamanlamayı tutturmaktır.
kolay-saklama | Limon suyunu küp küp dondur :: Artan suyu buz kalıbında dondur, gerektikçe küp al. Bedeli taze sıkılmış kokunun bir kısmını yitirmesidir.
vinaigrette | Narenciye suyunu sosa kat :: Suprême sonrası zarlardan sıktığın suyu sirkenin bir kısmının yerine kullan. Bedeli ekşiliğin daha yumuşak kalmasıdır; tadıp ayarla.
seker-asamalari | Rakımda soğuk su testine güven :: Damlanın suda aldığı kıvam her yükseklikte aynı şeyi söyler. Bedeli sık sık yoklaman ve o sırada tencereyi ateşten çekmendir.
kizartma | Rakımda önce bir parça dene :: Yağı biraz düşük tut, tek parça kızartıp ortasını kes, süreyi ona göre ayarla. Bedeli bir parça ve birkaç dakikadır.
mayonez | Artan sarıyı sosa çevir :: Tuz kabuğu ya da mereng için akı ayırınca kalan sarıyı aynı gün mayoneze kat. Bedeli çiğ yumurtalı sosun bekletmeye gelmemesidir.
izgara-balik | Izgara yoksa tuza göm :: Derisi yapışır ya da dağılır diye çekiniyorsan bütün balığı tuz kabuğunda fırınla. Bedeli ızgaranın is kokusu ve çıtır derisinin olmamasıdır.
puree-coulis | Püreyi kahverengi yağla bitir :: Sebze püresine sade tereyağı yerine beurre noisette kat; ek malzeme olmadan yemiş tadı gelir. Bedeli rengin koyulaşmasıdır.
makarna-baglama | Üç malzemelik sos :: Kahverengi tereyağını biraz makarna suyuyla çalkala, adaçayı ya da rendelenmiş peynir ekle. Bedeli sosun bekleyince ayrılmasıdır.
bakliyat | Haşlamayı mayaya ayır :: Soya haşlarken bir bölümünü diri hâlde süzüp kurut ve tempeh için kullan. Bedeli kabuk ayıklama ve kurutma zahmetidir.
koji-garum | Kuluçka kutusunu ortak kullan :: Koji için kurduğun ılık kutu tempehe de yarar; yalnızca ısıyı yeniden ayarla. Bedeli iki küfü aynı anda değil, sırayla ve temizlik yaparak çalıştırmandır.
beurre-noisette | Fazlasıyla içki yıka :: Kahverengi tereyağından bir miktar ayırıp içkiyle yağ yıkama yap; aynı pişirme iki işe yarar. Bedeli süzme için soğukta beklemektir.
yag | Kavurmadan kalan yağı değerlendir :: Temiz süzülmüş pastırma ya da ördek yağını içkiye aroma vermek için kullan. Bedeli içkinin raf ömrünün kısalmasıdır.
mayonez | Artan akı boşa atma :: Mayonezden kalan akı etiketleyip dondur; merenge ya da pane için sonra kullanırsın. Bedeli kullanmadan önce buzdolabında çözdürmeyi planlamandır.
mereng | Akları adediyle dondur :: Mereng için biriktirdiğin akı 2 yemek kaşığı bir ak hesabıyla ölç. Bedeli çözdürme süresini beklemektir.
maliyet | Katsayıyı kâğıdın başına yaz :: Verimi değiştirirken katsayıyı bir kez hesapla ve yeni miktarları ayrı bir sütuna yaz; kafadan çarpma hatası azalır. Bedeli birkaç dakikalık ön hazırlıktır.
mise-en-place | Büyük partide tuzun bir kısmını ayır :: Tuzu ve baharatı eksik koy, kalanı küçük bir kapta yanında tut; tadarak eklersin. Bedeli bir kez daha tatmaktır.
haslama | Dağılmasın istediğine asit kat :: Salatada kullanacağın sebzenin haşlama suyuna az sirke ekle; dilimler şeklini daha iyi korur. Bedeli sürenin uzamasıdır.
puree-coulis | Limonu püreden sonra ekle :: Sebzeyi önce tam yumuşat ve ez, asidi en son kat; pürüzsüz püreye daha kolay varırsın. Bedeli tadı sonda yeniden ayarlamaktır.
et-parcalari | İri lifliyi dilimlenecek parça diye al :: Flank ya da etek alırken life dik, ince dilimlemeyi planla; tabakta belirgin biçimde yumuşar. Bedeli bütün porsiyon olarak sunamamaktır.
rosto | Kesmeden önce ipi ve lifi kontrol et :: İpi aldıktan sonra uç kısımdan lif yönüne bak, parçayı tahtada bıçağa dik gelecek şekilde çevir. Bedeli birkaç saniyedir.
deglacer | İçkiyi ateş dışında ekle :: Dibi sert içkiyle çözeceksen tavayı önce ocaktan al; istemeden alevlenme olasılığı azalır. Bedeli tavanın biraz soğumasıdır.
jus | İçkiyi önceden ölç :: Sosa girecek içkiyi pişirmeye başlamadan küçük bir kaba koy; servis telaşında şişeyle ocağa gitmezsin. Bedeli bir kap daha yıkamaktır.
mereng | Akları temiz kapta ayır :: Her akı önce küçük bir kâseye al, sonra çırpma kabına aktar; bir sarı kaçarsa bütün parti bozulmaz. Bedeli bir kâse daha yıkamaktır.
custard | Kremanın yüzeyine film kapat :: Streç filmi doğrudan kremaya değdir; kabuk oluşmaz, süzmekle uğraşmazsın. Bedeli biraz kremanın filme yapışmasıdır.
bakliyat | Suyunu tanesiyle koyulaştır :: Bir kepçe pişmiş taneyi soğanlı tabanda ezip tencereye geri kat; un gerekmez. Bedeli bir tava daha yıkamaktır.
kolay-saklama | Peynirli hamur toplarını çiğ dondur :: Pão de queijo toplarını tepside dondurup torbaya al, çözdürmeden pişir. Bedeli birkaç dakika daha uzun pişirmedir.
domates-sosu | Yumuşayanı sosa ayır :: Fazla olgunlaşan ama bozulmamış domatesleri ayrı bir kapta topla ve aynı gün sosa çevir. Küflü olanı at. Bedeli o gün ocağa zaman ayırmandır.
yesillik-saklama | Yeşilliği meyveden uzak koy :: Marul ve maydanozu elma ile armudun olmadığı çekmeceye yerleştir; daha geç sararır. Bedeli çekmeceleri yeniden düzenlemektir.
mal-kabul | Mor vakum etini hemen geri çevirme :: Vakum paketteki kırmızı etin morumsu olması olağandır. Paketin sağlamlığına, sıcaklığa ve açınca kokusuna bak.
tutsu | Pembe halkayı pişmişlik sanma, çiğlik de sanma :: Tütsülenen etin dışındaki pembelik dumanın gazlarından gelir. Kararı merkezden ölçtüğün sıcaklıkla ver.
bileme | Açıyı bıçağın geldiği gibi koru :: Bilemeden önce üreticinin ağız açısını öğren ve onu izle. Daha az çelik aşındırırsın; bedeli her bıçak için açıyı ayrı hatırlamaktır.
tavuk-parcalama | Parçalamaya dayanıklı bıçakla gir :: Kemiğe değecek işlerde sert ve ince ağızlı bıçağını kenara koy, daha dayanıklı olanı al. Eklemden geçmek ağzı yine korur.
rosto | Fanı renk için kullan :: Derisi çıtır olsun istediğin tavukta fanlı ayarı aç ve fansız dereceden biraz aşağı in. Daha erken kontrol et; kararı yine iç sıcaklık verir.
kurutma-toz | Hafif kırıntıyı fansız kavur :: Ekmek kırıntısı ya da hindistancevizi gibi uçuşan malzemede fanı kapat. Bedeli ara sıra karıştırman gerekmesidir.
ekmek | Yumuşak iç için unun azını pişir :: Sandviç ekmeğinde tarifteki un ve sıvının küçük bir bölümünü ocakta macun yapıp hamura kat. Bedeli bir tencere fazla bulaşık ve macunun soğumasını beklemektir.
ekmek-saklama | Bayatlamayı baştan geciktir :: Birkaç güne yayılacak yumuşak ekmeği tangzhong ile yoğur; içi daha geç kurur. Küf riskine karşı yine gözünle kontrol et.
kefir | Kavanozu etiketle :: Mayalamayı kurduğun saati kapağa yaz; tadım zamanını tahminle değil kayıtla bulursun.
tarhana | Mayalanma kabını büyük seç :: Hamurun kabaracağı payı baştan bırak; taşma temizliğinden kurtulursun. Bedeli daha fazla yer kaplamasıdır.
yag-yikama | Dar ve şeffaf kap kullan :: Yağ tabakasını ve altındaki sıvıyı görürsün; süzerken neyin geçtiğini izlersin.
vinaigrette | Kavanozda çalkala :: Küçük miktar için malzemeyi kapaklı kavanozda çalkala, kalanı aynı kapta sakla. Bedeli emülsiyonun beklerken ayrılabilmesidir; servisten önce yeniden çalkala.
sogutma-isitma | Etiketi soğutmadan önce hazırla :: Adı ve tarihi yazılı bandı boş kaba yapıştır; yemek dolaba kimliksiz girmez.
mal-kabul | Yeni geleni arkaya koy :: Eski tarihliyi öne çek, yeniyi arkasına diz; ilk eline gelen ilk tüketilmesi gereken olur. Bedeli her teslimatta rafı yeniden dizmektir.
`);

SORU(String.raw`
S: Pişince açılmayan midye yenir mi?
C: Yeme, at. Resmî öneri yalnızca pişerken açılanları yemektir. Pişirmeden önce de seç: açık duran midyeyi tıklat, kapanmıyorsa at; kabuğu kırık olanı hiç kullanma. Haşlıyorsan kabuk açıldıktan sonra 3-5 dakika daha pişir.
S: Şekerlenen şerbet kurtarılır mı?
C: Çoğu zaman evet. Biraz su ve birkaç damla limon ekle, kristaller eriyene kadar kısık ateşte ısıt. Kaynamaya başlayınca karıştırma.
S: Khinkali haşlanırken neden patlar?
C: Çoğunlukla hamur ince ya da yumuşaktır, ağzı iyi büzülmemiştir veya tencere kalabalıktır. Hamuru sıkı yoğurup dinlendir, pileleri sıkıca birleştir ve parti parti haşla.
S: Kuzunun ağır kokusu nasıl azaltılır?
C: Koku büyük ölçüde yağdadır. Dıştaki kalın yağ ve zarı incelt, daha genç hayvanın etini seç. Sarımsak, biberiye, kimyon ve limon gibi güçlü eşlikçiler de tadı dengeler.
S: Tahıl pişti ama tencerede su kaldı, ne yapmalı?
C: Tane kıvamındaysa fazla suyu süz, sıcak tencereye geri koy ve kapağı kapalı birkaç dakika beklet. Ortası hâlâ sertse süzme, kısık ateşte biraz daha pişir.
S: Pesto neden kararır, nasıl önlenir?
C: Kesilen yaprak havayla tepkimeye girer. Fesleğeni kaynar suda çok kısa haşlayıp buzlu suya al, iyice kurut ve sosun üstünü ince bir yağ tabakasıyla ört.
S: Sosis pişerken neden patlar?
C: Çoğunlukla ateş fazla yüksektir ya da kılıf çok sıkı doldurulmuştur. Doldururken biraz pay bırak, hava kabarcıklarını ince bir iğneyle al ve orta ateşte çevirerek pişir.
S: Kahvem neden bir gün ekşi, bir gün acı oluyor?
C: Çoğunlukla ölçü, öğütme ya da süre değişiyordur. Kahveyi ve suyu tart, süreyi tut. Ekşiyse öğütmeyi biraz incelt, acıysa biraz kalınlaştır.
S: Et yapıştırıcıyla birleştirilmiş biftek az pişmiş yenir mi?
C: Güvenli değildir. Yüzey bakterileri birleşme yerinden içeride kalabilir. Merkezi dana ve kuzuda en az 71 °C, kümes etinde en az 74 °C olana kadar pişir.
S: Balık ızgaraya neden yapışır?
C: Çoğunlukla tel kirli ya da yeterince kızgın değildir, balık ıslaktır veya erken çevrilmiştir. Teli ısıtıp fırçala ve yağla, balığı kurula, kendiliğinden ayrılana kadar dokunma.
S: Mantar yıkanır mı?
C: Saklamadan önce yıkama. Pişirmeden hemen önce nemli bezle sil; çok topraklıysa akan suda hızlıca yıka, suda bekletme ve iyice kurula.
S: Çözülen et yeniden dondurulur mu?
C: Buzdolabında çözüldüyse pişirmeden yeniden dondurabilirsin, yalnızca kalitesi biraz düşer. Soğuk suda ya da mikrodalgada çözdüysen önce pişir.
S: Domates sosum çok ekşi oldu, ne yapmalı?
C: Önce tuzunu ayarla ve birkaç dakika daha pişir. Hâlâ keskinse bir parça tereyağı ya da uzun pişmiş soğan ekle; şekeri en son ve çok az kullan.
S: Kombuchada küf mü, yeni tabaka mı, nasıl anlarım?
C: Yeni tabaka ıslak, pürüzsüz ve soluk renklidir. Kuru ve tüylü, renkli lekeler küftür; kültürü ve sıvıyı at, kabı iyice yıka.
S: Sofrada bekleyen yemek ne kadar sonra atılır?
C: Sıcak ya da soğuk tutulmadan 2 saati geçtiyse at. Ortam 32 °C'den sıcaksa bu süre 1 saattir. Görünüşü ve kokusu güvenli olduğunu göstermez.
S: Peynir sosum neden yağ salıp pütürlendi?
C: Çoğunlukla ateş yüksek kalmıştır; proteinler sıkışır ve yağ ayrılır. Ocağı kıs, biraz sıcak sıvı ekleyip blenderdan geçir. Sodyum sitrat kullanmak bu ayrılmayı büyük ölçüde önler.
S: Sütlacım neden soğuyunca su saldı ya da sertleşti?
C: Soğurken nişasta zincirleri yeniden dizilir; fazla bağlayıcı sert doku verir, uzun beklemede su ayrılır. Bağlayıcıyı azalt ve tatlıyı taze tüket.
S: Injeramda neden göz açılmıyor?
C: Çoğunlukla hamur yeterince mayalanmamıştır, çok koyudur ya da sac yeterince kızgın değildir. Hamurda kabarcık görene kadar bekle, gerekirse biraz su ekle ve sacı iyice ısıt.
S: Ciğer ezmesi için ciğer pembe bırakılır mı?
C: Kümes ciğerinde bırakma. Bakteri yalnızca yüzeyde değil, içeride de olabilir. Merkez en az 74 °C olana kadar pişir ve termometreyle ölç.
S: Çorbanın terbiyesi kesildi, düzelir mi?
C: Çoğu zaman görünüşü toparlanır. Ocaktan al ve el blenderıyla çek. Bir dahaki sefere karışımı sıcak sıvıyla azar azar ılıt ve kattıktan sonra ateşi kısık tut.
S: Tarhana çorbası neden topaklanır?
C: Toz sıcak suya birden girince dışı hemen şişer, içi kuru kalır. Önce soğuk suda ezip beklet, sonra karıştırarak ısıt.
S: Balığın yanında kırmızı şarap olur mu?
C: Olabilir. Az tanenli, hafif bir kırmızıyı serin servis et; domatesli ya da mantarlı balıkta rahat uyar. Tanenli ve ağır olanlardan kaçın.
S: Akışkan jelim neden pütürlü oldu?
C: Çoğunlukla yeterince uzun çekilmemiştir ya da agar tam kaynamadığı için topak kalmıştır. Biraz sıvı ekleyip yeniden çek ve ince süzgeçten geçir.
S: Sıcak yemek doğrudan buzdolabına konur mu?
C: Konur, ama sığ kaplara bölerek. Büyük ve derin tencereyi önce bölmen ya da buz banyosunda soğutman gerekir; yoksa ortası uzun süre ılık kalır.
S: Kararan elma dilimi yenir mi?
C: Taze kesilmiş ve yalnızca rengi dönmüşse yenir. Kötü koku, küf ya da yapışkanlık varsa at.
S: Sarımsaklı tereyağı dolapta ne kadar durur?
C: Taze sarımsaklıysa temkinli davran: 4 gün içinde kullan ya da dondur. Bu süre yağda sarımsak ve ot için verilen öneriden uyarlanmıştır. Oda sıcaklığında bekletme.
S: Brioche hamurum yağlandı ve yapışıyor, kurtulur mu?
C: Çoğu zaman evet. Hamur ısınmıştır; kabı kapatıp buzdolabında soğut, sonra düşük hızda yeniden yoğur.
S: Nasi goreng için dünden kalan pirinç güvenli mi?
C: Pişince hemen soğutulup buzdolabında tutulduysa kullanılır. Oda sıcaklığında uzun beklemiş pirinci at, çünkü bakterinin bıraktığı toksin yeniden ısıtmayla yok olmayabilir. Dolaptaki pirinci bekletmeden tüket ve iyice ısıt.
S: Kalamarım lastik gibi oldu, kurtarabilir miyim?
C: Çoğu zaman evet. Az sıvı ekle, kapağını kapat ve kısık ateşte yumuşayana kadar pişirmeyi sürdür. Çıtır ya da mühürlü doku geri gelmez; onu sosa ya da yahniye çevir.
S: Pişirme kâğıdı yerine alüminyum folyo ile paket yapabilir miyim?
C: Yaparsın, ama limon ya da domates gibi ekşi malzemede kâğıdı seç. Folyoyu mikrodalgaya koyma.
S: Kefirim ikiye ayrıldı, altta sarımsı su var. Bozuldu mu?
C: Çoğu zaman yalnızca fazla mayalanmıştır; karıştırıp kullanabilirsin. Sonraki turda süreyi kısalt ya da sütü artır. Küf, garip renk ya da kötü koku varsa kefiri ve taneyi at.
S: Konuk fıstık alerjisi olduğunu söyledi. Tabağın üstündeki fıstığı alsam yeter mi?
C: Hayır. Kalıntı tabakta kalır. Temiz alet ve kapla baştan hazırla; sosta ya da yağda fıstık olup olmadığını da etiketten denetle.
S: Yağ tozum macun gibi kaldı, neden?
C: Yağ fazla gelmiş ya da maltodekstrin yoğun bir tür olabilir. Azar azar toz ekleyip yeniden karıştır; düzelmezse yağ için üretilmiş tapyoka maltodekstrini kullan.
S: Paketteki yıkanmış salatayı yine de yıkamalı mıyım?
C: Pakette yıkandığı yazıyorsa yıkamadan kullanabilirsin. Yeniden yıkayacaksan temiz el, kap ve tezgâhla çalış; yoksa kirliliği sen eklersin.
S: Parrillam yok, evde asado tadını nasıl yaklaştırırım?
C: Kömürlü mangalda közü bir yana topla, eti iri tuzla dolaylı ısıda pişir, sonunda közün üstünde kızart. Chimichurriyi sofrada ver.
S: Kırmızı lahanam pişerken neden maviye döndü?
C: Rengi veren antosiyanin bazik ortamda maviye kayar; sert su ya da karbonat buna yol açabilir. Biraz sirke ya da limon ekle, renk kırmızıya döner.
S: Ahşap kesme tahtasında çiğ et doğranır mı?
C: İyi temizlenip tam kurutulursa kullanılabilir, ama plastiği dezenfekte etmek daha kolaydır. Hangisini seçersen seç, çiğ ete ayrı tahta ayır.
S: Mikrodalgada ısıttığım su neden birden taşabilir?
C: Su kaynama noktasını kabarcık çıkarmadan aşabilir ve kıpırdatınca fışkırır. Önerilen süreyi aşma; kahve ya da şeker gibi bir şey ekleyeceksen ısıtmadan önce eklemek riski azaltır.
S: Taratorum çok koyu ve ağır oldu, ne yapayım?
C: Azar azar su ekleyip karıştır. Sonra tuzu ve limonu yeniden tat, çünkü su ikisini de seyreltir.
S: Pizza hamurum açarken sürekli geri toplanıyor, ne yapayım?
C: Zorlama. Üstünü örtüp birkaç dakika dinlendir, sonra yeniden aç; gevşeyen gluten daha kolay uzar.
S: Kurduğum zeytin yumuşadı, yenir mi?
C: Yeme, tadına da bakma. Yumuşama, küf ya da kötü koku bozulma işaretidir; partiyi at.
S: Donmuş teslimatta kolinin dibinde buz ve sıvı izi var, alayım mı?
C: Alma. Sıvı izi ve iri buz kristalleri ürünün çözünüp yeniden donduğunu gösterir; geri gönder ve tedarikçiye bildir.
S: İzomalt döküm parçamda küçük kabarcıklar kalıyor, ne yapayım?
C: Dökmeden önce şurubu kısa süre beklet ve ince, alçaktan akıt. Yüzeyde kalan kabarcıkları pürmüz alevini hızla gezdirerek patlat.
S: Ekmeğin bir köşesi küflenmiş, o kısmı kesip kalanını yiyebilir miyim?
C: Küflü parçayı at, kesip kurtarma. Ekmek gözenekli olduğu için küf görünenden öteye yayılabilir; aynı torbadaki öbür parçaları da tek tek kontrol et.
S: Termometrem buzlu suda sıfır göstermiyor, atmalı mıyım?
C: Önce ayarla: kadranlıda alttaki somunu, dijitalde varsa sıfırlama düğmesini kullan. Ayarlanmıyorsa farkı hesaba kat; sapma büyükse yenile.
S: Limonlu suda beklettiğim enginar yine de biraz karardı, kullanılır mı?
C: Hafif kararma enzimatik tepkimedir, bozulma işareti değildir ve pişince büyük ölçüde belirsizleşir. Kötü koku ya da yumuşayıp kayganlaşma varsa kullanma.
S: Sıcak hava fritözünden beyaz duman çıkıyor, ne yapayım?
C: Çoğunlukla alta damlayan fazla yağdandır. Alt haznedeki yağı partiler arasında sil; yağlı yiyecekte hazneye biraz su ya da bir dilim ekmek koymak da dumanı azaltır.
S: Evde yaptığım sarımsak sosunu buzdolabında kaç gün tutabilirim?
C: İçinde çiğ sarımsak ve yağ varsa 4 °C ve altında en çok 4 gün tut; daha uzun saklayacaksan dondur. Limon suyu eklemiş olman, ölçüsü sınanmış bir asitlendirme yerine geçmez.
S: Kreplerim tavada yırtılıyor, neden?
C: Çoğunlukla erken çevirirsin ya da tava yeterince ısınmamıştır. Kenarlar kuruyup tavadan ayrılana kadar bekle, tavayı hafifçe yağla ve hamuru pişirmeden önce dinlendir.
S: Plovda pirinç diri kaldı ama su bitti, ne yapayım?
C: Karıştırma. Delikler açıp dibe az miktarda sıcak su gezdir, kapağı sıkıca kapat ve en kısık ateşte biraz daha buharda tut.
S: Limon rendem neden acı oldu?
C: Büyük olasılıkla renkli kabuğun altındaki beyaz katmana indin. Hafif bastır, renk gidince meyveyi çevir.
S: Yaylada kekim neden ortadan çöküyor?
C: Düşük basınçta gaz hızlı genleşir ve yapı tutmadan söner. Kabartıcıyı ve şekeri biraz azalt, sıvıyı ve fırın sıcaklığını biraz artır.
S: Tuz kabuğunda pişen balık neden aşırı tuzlu oldu?
C: Büyük olasılıkla deri yırtıktı, karın boşluğuna tuz girdi ya da kırarken ete tuz döküldü. Açıklığı kapat, kabuğu kapak gibi kaldır ve kırıntıları fırçayla al.
S: Kahverengi tereyağıyla yaptığım kurabiye neden kuru oldu?
C: Tereyağının suyu piştiği için hamurda sıvı eksildi. 115 g tereyağı başına yaklaşık 1 yemek kaşığı su ya da süt geri ekle.
S: Tempehin üstünde siyah benekler çıktı, atmalı mıyım?
C: Hava deliklerine yakın gri-siyah benekler küfün sporlarıdır ve olağandır. Yapışkanlık, ekşimiş koku ya da pembe, yeşil, turuncu küf varsa at.
S: Yağ yıkadığım içki neden hâlâ yağlı?
C: Yağ tam katılaşmadan süzmüş ya da kaba süzgeç kullanmış olabilirsin. Yeniden soğut, sertleşen yağı al ve kahve filtresinden geçir.
S: Dondurduğum yumurta sarısı neden macun gibi oldu?
C: Sarı katkısız donunca koyulaşıp pütürlenir. Bir dahaki sefer dondurmadan önce az tuz ya da şeker karıştır.
S: Tarifi ikiye katladım, pişme süresi de iki katı mı?
C: Hayır. Süre kabın derinliğine ve parçanın kalınlığına bağlıdır. Aynı derinlikte iki kap kullan ve pişme durumunu erkenden yoklamaya başla.
S: Domatesli yemekte havuç ve patates neden bir türlü yumuşamıyor?
C: Domatesin asidi pektinin çözülmesini yavaşlatır. Sebzeyi önce yağda ya da az suda yumuşat, domatesi sonra ekle.
S: Eti doğru pişirdim ama dilimler neden sakız gibi?
C: Büyük olasılıkla life paralel kestin. Kesik yüzde uzun çizgiler görüyorsan dilimleri çevir ve onları enine kısa parçalara böl.
S: Flambé yaptım, yemekte alkol kalmadı diyebilir miyim?
C: Hayır. Alevlendirmeden sonra alkolün yaklaşık yüzde 75'i yemekte kalabilir. Alkolden kaçınan biri için içkisiz pişir.
S: Suflem fırından çıkınca indi, yanlış mı yaptım?
C: Hayır. İçindeki gaz soğudukça her sufle iner. Fırında hiç kabarmadıysa akların çırpımına, katlamaya ve fırın sıcaklığına bak.
S: Feijoada'nın suyu ince kaldı, ne yapayım?
C: Bir kepçe fasulyeyi ezip tencereye geri kat ve kapağı açık, dibini karıştırarak tıkırdat. Tuzu koyulaştıktan sonra ayarla.
S: Domatesi buzdolabına koymalı mıyım?
C: Hamsa hayır, oda sıcaklığında olgunlaşsın. Olgun ya da kesilmiş domates dolaba girebilir; kesilmemiş olanı yemeden önce oda sıcaklığına getir.
S: Köftenin içi hâlâ pembe, yenir mi?
C: Renge göre karar verme. Merkezde 71 °C ölçtüysen pembe olsa da güvenlidir; ölçemiyorsan pembe ya da kırmızı köfteyi pişirmeyi sürdür, ama kahverengiye dönmesinin de güvence olmadığını bil.
S: Karbon bıçağım karardı, bozuldu mu?
C: Hayır, koyu ve düzgün renk patinadır, olağandır. Turuncu-kahverengi pas görürsen hemen temizle, sonra bıçağı kurulayarak sakla.
S: Kekimi fanlı ayarda pişirebilir miyim?
C: Kabarması kırılgan kekte fansız ayar daha güvenlidir. Yalnızca fanın varsa dereceyi düşür, erken kontrol et ve sonucu not al.
S: Ekmeğim ertesi gün kuruyor, ne yapabilirim?
C: Unun küçük bir bölümünü sütle ya da suyla macun kıvamında pişirip hamura kat (tangzhong). Tutulan nem içi daha uzun süre yumuşak bırakır.
S: Evde yaptığım boza neden hiç mayhoşlaşmadı?
C: Maya sıcak bulamaçta zarar görmüş ya da ortam çok serin olabilir. Bulamaç ılıkken maya ya da taze bir partiden boza kat, oda sıcaklığında bekletip ara ara tat.
S: Sütle berraklaştırdığım punç neden hâlâ bulanık?
C: İlk süzülen kısmı geri dökmemiş ya da pıhtı yatağını bozmuş olabilirsin. Sıvıyı aynı pıhtıların üstünden yavaşça yeniden geçir ve karışımda yeterli asit olduğunu kontrol et.
S: Yemeği dondurup çözersem yedi gün baştan mı başlar?
C: Hayır. Donuk geçen süre sayılmaz ama sayaç sıfırlanmaz. Donmadan önce soğukta kaç gün geçtiyse yediden çıkar; kalan gün kadar hakkın vardır.
`);
