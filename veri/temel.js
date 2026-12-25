/* Yazım kuralı (bütün veri dosyalarında aynı):
   # kimlik | Ad | takma adlar (virgülle) | seviye 1-4 | çizim | video arama sözcükleri
   > tek cümlelik tanım        ~ neden işler        = ölçü :: değer
   + doğru işareti             - hata :: sebep ve çözüm
   ! usta notu                 ? dene               @ başlık :: metin
   % seviye :: ölçüt           düz satır = paragraf                              */
V('temel', String.raw`
# isi-transferi | Isı nasıl taşınır | ısı transferi, kondüksiyon, konveksiyon, radyasyon, iletim, taşınım, ışıma | 1 | tava:isi | heat transfer cooking conduction convection
> Pişirme, ısının besine üç yoldan girmesidir: temasla iletim, hareketli hava ya da sıvıyla taşınım, kızgın yüzeyden ışıma.
Bütün pişirme teknikleri bu üç yolun farklı karışımlarıdır. Tavada et büyük ölçüde iletimle, haşlamada sebze suyun taşınımıyla, salamander altında gratin ışımayla pişer. Fırın üçünü birden yapar: sıcak hava taşır, duvarlar ışır, tepsi iletir.
Besinin içine giren ısı ise her zaman iletimle ilerler ve yavaştır. Bu yüzden kalınlık iki katına çıkınca süre iki katına değil, yaklaşık dört katına çıkar. Dışarıdaki ısıyı artırmak içeriyi aynı oranda hızlandırmaz, yalnızca dışını yakar.
~ Su, aynı sıcaklıktaki havadan çok daha fazla ısı taşır. 100 °C'lik suya elini sokamazsın ama 100 °C'lik fırına kısa süre uzatabilirsin. Buhar daha da güçlüdür, çünkü besinin üstünde yoğuşurken gizli ısısını bırakır.
= Suyun kaynama noktası :: deniz seviyesinde 100 °C, her 300 m yükseklikte yaklaşık 1 °C düşer
= Kalınlık kuralı :: 2 kat kalınlık ≈ 4 kat süre
+ Isı kaynağını değil, besine giren ısıyı düşünerek ocak ayarı yapıyorsun.
- Kalın parçayı yüksek ateşte pişirmek :: dışı geçer, içi çiğ kalır. Renk için yüksek, iç için düşük ısı kullan.
- Tavayı fazla doldurmak :: tava soğur, çıkan su buharlaşamaz, besin haşlanır.
! Bir tekniği öğrenirken ilk soru şudur: burada ısıyı kim taşıyor? Cevabı bilirsen tarif olmadan süre ve ateş ayarı yapabilirsin.
? İki eş patates al. Birini 100 °C suda, birini 100 °C fırında 20 dakika tut, ortadan kes. Suyun ne kadar hızlı ısı taşıdığını gözünle görürsün.

# maillard | Maillard tepkimesi | maillard, kahverengileşme, esmerleşme | 1 | olcek:140-180 | maillard reaction explained cooking
> Amino asitlerle indirgen şekerlerin ısı altında birleşip yüzlerce yeni aroma ve kahverengi renk oluşturması.
Ekmeğin kabuğu, kavrulmuş kahve, mühürlenmiş et ve kızarmış soğanın ortak lezzet kaynağıdır. Karamelizasyondan farkı proteine ihtiyaç duymasıdır.
Su, bu tepkimenin frenidir. Yüzeyde su olduğu sürece sıcaklık 100 °C'yi aşamaz ve belirgin renk oluşmaz. Bu yüzden renk istiyorsan ilk işin kurutmaktır.
~ Tepkime düşük sıcaklıkta da olur ama çok yavaştır; mutfakta işe yarar hızına 140 °C civarında ulaşır. Alkali ortam hızlandırır, asit yavaşlatır. Pretzelin koyu rengi alkali banyodan gelir.
= Belirgin hız :: 140-165 °C yüzey sıcaklığı
= Yanık ve acılık :: 180 °C üzeri uzun süre
= Hızlandıran :: kuru yüzey, biraz şeker, hafif alkali (karbonat binde birkaç)
+ Yüzey eşit, fındık-kestane tonunda; koku kavrulmuş ve tatlımsı.
- Islak eti tavaya koymak :: önce su buharlaşır, o sırada iç pişer. Kâğıtla kurula, mümkünse tuzlayıp buzdolabında açık beklet.
- Siyaha yakın renk :: lezzet değil acılık. Ateşi kıs, yağı tazele.
! Renk lezzettir ama hepsi değil. Beyaz fond ya da poşe balıkta bilerek Maillard istemezsin; amaç temizliktir. Ne zaman renk vermeyeceğini bilmek de ustalıktır.
? Üç soğan dilimi: biri kuru tavada, biri yağda, biri yağ ve bir tutam karbonatla. Renk hızını ve dokuyu karşılaştır; karbonatlının neden püreleştiğini de not et.

# karamelizasyon | Karamelizasyon | karamelize, karamelleşme, karamel | 1 | olcek:160-190 | caramelization sugar stages
> Şekerin protein olmadan, yalnızca ısıyla parçalanıp renk, acılık ve karmaşık aroma kazanması.
Günlük dilde her kahverengileşmeye karamelize denir. Teknikte ayrım önemlidir: soğanda iki olay birlikte yürür, saf şekerde yalnızca karamelizasyon vardır.
~ Meyve şekeri (fruktoz) yaklaşık 110 °C'de, sakkaroz ve glikoz yaklaşık 160 °C'de başlar. Fruktozu bol meyve ve bal bu yüzden çok çabuk kararır.
= Açık karamel :: 160-168 °C, tatlı ve yumuşak
= Amber :: 170-178 °C, dengeli acılık
= Koyu :: 180-188 °C, gastrique ve acı tatlılar için
= Yanık :: 190 °C ve üzeri
+ Koku tatlıdan kavrulmuşa döner, köpük incelir, renk dakikada değişmeye başlar.
- Kristalleşme :: tencere kenarında kalan şeker taneleri. Kenarı ıslak fırçayla temizle, birkaç damla asit ya da glikoz ekle.
- Rengi görünce ateşten almak :: tencere pişirmeye devam eder. Hedeften bir ton önce al ya da dibini soğuk suya değdir.
! Soğan karamelizasyonu 10 dakikalık iş değildir. Gerçek, marmelat kıvamında soğan orta-kısık ateşte 45-60 dakika ister.
? Aynı şekeri açık, amber ve koyu noktada durdur, kremayla aç. Üç karameli tuzlu ve tuzsuz tat.

# denaturasyon | Protein denatürasyonu | denatürasyon, denatüre, koagülasyon, pıhtılaşma | 1 | olcek:40-80 | protein denaturation meat temperature
> Proteinin ısı, asit, tuz ya da mekanik güçle katlı yapısının açılması; ardından birbirine bağlanıp katılaşması.
Etin sertleşmesi, yumurtanın katılaşması, sütün kesilmesi, cevichedeki balığın beyazlaması aynı ailedendir. Açılma denatürasyon, birbirine bağlanıp ağ kurma koagülasyondur.
~ Ette miyozin yaklaşık 50 °C'de, aktin 65-70 °C civarında çöker. Aktin çökünce lifler sıkışır ve suyu dışarı atar. Kuru etin nedeni budur: yağsız etin 65 °C'yi geçmesi.
= Miyozin :: 50-55 °C, et sıkılaşır ama sulu kalır
= Aktin :: 65-70 °C, su kaybı hızla artar
= Yumurta akı :: 62 °C'de başlar, 80 °C'de tam sert
= Yumurta sarısı :: 65-70 °C
= Balık :: 40-50 °C arası çoğu tür için en iyi aralık (pastörizasyon değildir)
+ Kesince tabağa su boşalmaz, lifler parlak ve esnektir.
- Aşırı pişirme :: geri dönüşü yoktur. İnce dilimleyip soslamak zararı azaltır.
! Asit proteini pişirir gibi sertleştirir ama mikropları güvenilir biçimde öldürmez. Ceviche çiğ balıktır; balığın kalitesi ve dondurma geçmişi ona göre seçilir.
? Termometreyle aynı tavuk göğsünü 63, 68 ve 75 °C'de çıkar (63 için iç sıcaklığı en az 15 dakika koru). Tartarak su kaybını karşılaştır.

# kolajen | Kolajen ve jelatin | kolajen, kollajen, jelatinleşme, bağ dokusu | 1 | ag:kolajen | collagen to gelatin braising science
> Çok çalışan kaslardaki sert bağ dokusunun, nemli ortamda ve zamanla yumuşak, dudağa yapışan jelatine dönüşmesi.
Dana kaburga, incik, gerdan, yanak, paça kolajen zenginidir. Hızlı pişince kayış gibi, yavaş pişince lokum gibi olur. Bonfile ve kontrfile kolajen fakiridir; uzun pişirmek onları yalnızca kurutur.
Bu yüzden et pişirmenin ilk kararı parçayı okumaktır: bu kas çok mu çalışmış, az mı?
~ Dönüşüm 60 °C civarında çok yavaş başlar, 70 °C üzerinde hızlanır, 80-95 °C arasında saatler içinde tamamlanır. Sıcaklık kadar zaman da belirleyicidir.
= Klasik braise :: iç sıcaklık 88-96 °C, 2,5-4 saat
= Sous vide kısa kaburga :: 57 °C'de 48-72 saat ya da 80 °C'de 12-16 saat
= Jelatinli fond testi :: buzdolabında titreyen jöle kıvamı
+ Çatal direnç görmeden girer ve çıkar, ama et dağılmaz.
- Sert kaldı diye ateşi açmak :: lifler kurur, kolajen yine çözülmez. Kısık tut, süre ver.
! Aradaki bölge aldatır: et 70-80 °C'de en sert hâlindedir. Pek çok aşçı tam burada pes eder; bir saat daha gerekir.
? İki eş incik: birini 1,5 saatte, birini 3,5 saatte çıkar. Çatalla direnç farkını ve sosun kıvamını not et.

# nisasta | Nişasta jelatinizasyonu | nişasta, jelatinizasyon, retrogradasyon | 1 | egri:nisasta | starch gelatinization sauce thickening
> Nişasta taneciklerinin sıcak suda şişip patlayarak sıvıyı koyulaştırması; soğuyunca yeniden sıkılaşması.
Roux ile bağlanan sos, muhallebi, pilav, makarna suyu ve patates püresi bu olayla çalışır. Soğuyan sosun katılaşması ve ekmeğin bayatlaması ise retrogradasyondur.
~ Tanecikler 60 °C civarında su çekmeye başlar, çoğu 85-95 °C'de tam kıvama ulaşır. Asit ve uzun kaynatma kıvamı bozar. Kök nişastaları (patates, tapyoka, ararot) berrak ve çabuk; tahıl nişastaları (un, mısır) mat ve dayanıklı bağlar.
= Un :: 1 litre için 50-60 g, hafif sos kıvamı
= Mısır nişastası :: 1 litre için 25-30 g, unun yaklaşık iki katı güçlü
= Patates nişastası :: 1 litre için 15-25 g, kaynatınca incelir
+ Sos kaşığın arkasını kaplar, çiğ un tadı yoktur, parlaktır.
- Topaklanma :: kuru nişasta sıcak sıvıya girmiştir. Önce soğuk suyla aç ya da yağla kapla.
- Çiğ un tadı :: yeterince pişmemiştir. Kaynama noktasında en az 10-15 dakika tut.
! Patates püresinde düşman aynı nişastadır: robotla çekince tanecikler patlar ve zamk olur. Elek ya da püre presi kullan.
? Aynı miktar un, mısır ve patates nişastasıyla üç sos bağla. Sıcak, ılık ve soğuk hâlini yan yana incele.

# emulsiyon | Emülsiyon | emülsifiye, emülgatör, lesitin | 1 | emulsiyon | emulsion sauce science mayonnaise
> Normalde karışmayan yağ ile suyun, çok küçük damlacıklara bölünüp bir bağlayıcıyla birbirine asılı tutulması.
Mayonez, hollandaise, vinaigrette, beurre blanc, tereyağı, ganache ve iyi bir makarna sosu aynı yapıdadır. Birini anlarsan hepsini kurtarabilirsin.
~ Emülgatörün bir ucu suyu, bir ucu yağı sever ve damlanın çevresini sarar. Yumurta sarısında lesitin ve proteinler, hardalda müsilaj, tereyağında süt proteinleri bu işi görür. Damla ne kadar küçükse emülsiyon o kadar koyu ve dayanıklıdır.
= Mayonez sınırı :: yağ, toplamın yaklaşık %80'ini aşınca kırılır
= Vinaigrette :: geçici, 3 yağ : 1 asit; hardalla yarı kalıcı
= Sıcak emülsiyon :: 50-62 °C güvenli çalışma aralığı
+ Mat-parlak, tek tip, kaşıkta iz bırakıyor; kenarda yağ halkası yok.
- Kesilme :: yağ çok hızlı girmiş, su yetmemiş ya da sıcaklık kaçmıştır. Temiz kapta bir kaşık su ya da yeni sarı ile başla, kesik sosu damla damla yedir.
! Kesilen sosta çoğu zaman eksik olan yağ değil sudur. İlk refleksin bir çay kaşığı ılık su olsun.
? Bir mayonezi bilerek kes, sonra kurtar. Kurtarmayı bir kez başaran, servis sırasında panik yapmaz.

# tuzlama | Tuz ve osmoz | osmoz, difüzyon, tuzlama, tuzlamak, kuru salamura | 1 | egri:tuz | dry brining salt meat science
> Tuzun önce su çekip ardından besinin içine ilerleyerek hem tadı hem proteinin su tutma gücünü değiştirmesi.
Tuz yalnızca tuzlu tat vermez; acılığı bastırır, tatlılığı ve aromayı öne çıkarır, proteini çözüp eti sulu tutar. Aşçılığı en hızlı geliştiren tek beceri doğru tuzlamadır.
~ Ete serpilen tuz ilk dakikalarda su çıkarır. Bu su tuzu çözer, sonra yavaşça geri emilir. Bu yüzden et ya pişirmeden hemen önce ya da en az 45 dakika önce tuzlanır; arası en kötü andır, yüzey ıslaktır.
= Et :: ağırlığının %0,8-1,2'si
= Sebze haşlama suyu :: %1-2 tuz
= Makarna suyu :: %0,7-1 (litreye 7-10 g)
= Ekmek :: un ağırlığının %1,8-2,2'si
= Kuru salamura :: biftek 1-24 saat, bütün tavuk 24-48 saat
+ Yemek tuzlu gelmez; tadı daha çok kendisi gibidir.
- Yalnızca sonda tuzlamak :: tuz yüzeyde kalır, yemek hem tuzlu hem yavan olur. Her aşamada az az ver.
- Kaşıkla ölçmek :: tuzların yoğunluğu farklıdır, bir kaşık ince tuz bir kaşık deniz tuzunun iki katı ağır olabilir. Tart.
! Tek bir tuz markasına alış ve elini ona kalibre et. Üç parmakla aldığın tutamı on kez tart; elin zamanla teraziye dönüşür.
? Aynı çorbayı dört kaseye böl: %0,4, %0,7, %1,0 ve %1,3 tuz. Kendi eşiğini ve yemeğin "açıldığı" noktayı bul.

# asit | Asit ve denge | asidite, pH, ekşilik | 1 | oran:Tuz 1;Asit 1;Yağ 3 | acid in cooking balance flavor
> Limon, sirke, koruk, sumak, şarap, yoğurt gibi ekşi öğelerin ağırlığı kesip tadı canlandırması.
"Bir şey eksik ama ne" duygusunun en sık cevabı tuz, ikinci en sık cevabı asittir. Asit yağlılığı ve tuzu dengeler, ağzı sulandırır, sonraki lokmayı çağırır.
~ Asit tükürük salgısını artırır ve damaktaki yağı temizler gibi algılanır. Yeşil sebzede klorofili zeytin yeşiline çevirir, bakliyat ve sebzede yumuşamayı yavaşlatır, proteini sıkılaştırır.
= Limon suyu :: pH ≈ 2-2,6
= Sofra sirkesi :: %4-5 asit, pH ≈ 2,4-3
= Domates :: pH ≈ 4,3-4,9
= Güvenlik sınırı :: pH 4,6 altında botulinum çoğalamaz
+ Ekşi gelmez; yemek "uyanır".
- Asidi başta eklemek :: aroması uçar, bakliyat yumuşamaz. Taze asit sonda girer, pişmiş asit (şarap, domates) başta.
- Yeşil salatayı erken soslamak :: yaprak solar, rengi kaçar.
! Asitleri tek tip sanma. Limon keskin ve uçucu, şeri sirkesi yuvarlak, sumak kuru, nar ekşisi tatlı-ağır, koruk yeşildir. Bir yemeğe iki farklı asit koymak derinlik verir.
? Mercimek çorbasına kaselerde limon, üzüm sirkesi, nar ekşisi ve sumak ekle. Hangisi neyi öne çıkarıyor, yaz.

# tat-aroma | Tat, aroma ve umami | umami, retronazal, beş tat | 1 | oran:Aroma (burun) 8;Tat (dil) 2 | umami taste aroma training chef
> Dil beş temel tadı alır: tatlı, tuzlu, ekşi, acı, umami. Lezzet dediğimiz şeyin büyük bölümü ise burundan gelir.
Aroma iki yoldan ulaşır: koklayarak ve çiğnerken ağızdan buruna yükselerek (retronazal). Acı biber yakması, nane serinliği ve çay burukluğu tat değil, sinir ve dokunma duyusudur.
~ Umami glutamattan gelir; inosinat (et, balık) ve guanilat (kuru mantar) ile birleşince etkisi toplamından kat kat güçlü algılanır. Dashi bu yüzden kombu ile katsuobushiyi, bolonez domatesle eti birleştirir.
= Glutamat kaynakları :: kombu, parmesan, domates, soya sosu, olgun peynir
= İnosinat kaynakları :: kurutulmuş balık, et, hamsi
= Guanilat kaynakları :: kuru shiitake, porçini
= Servis sıcaklığı :: sıcak yemek 60-70 °C; soğukta tat körelir, bu yüzden soğuk yemek daha çok tuz ve şeker ister
+ Bir lokmada giriş, orta ve bitişi ayrı ayrı tarif edebiliyorsun.
- Yalnızca tuz eklemek :: eksik olan umami, asit ya da aroma olabilir. Sırayla düşün: tuz, asit, umami, yağ, tatlı, acı, taze aroma.
! Aromaların çoğu yağda ya da alkolde çözünür. Baharatı yağda açmak, otu tereyağına koymak, sosa bir damla alkol eklemek aynı mantıktır.
? Burnunu kapatıp kırmızı biber, elma ve soğan tat. Sonra bırak. Aromanın payını bir daha unutmazsın.

# yag | Yağlar ve dumanlanma noktası | dumanlanma noktası, sade yağ, clarified butter, ghee | 1 | cubuk:Sızma zeytinyağı 190;Tereyağı 150;Sade yağ 250;Rafine ayçiçek 230;İç yağı 200;Yer fıstığı (rafine) 230;Rafine avokado 265 | smoke point clarified butter
> Yağ hem ısıyı besine taşır hem aromayı çözüp damakta uzatır. Dumanlanma noktası, parçalanıp acılaşmaya başladığı sıcaklıktır.
Pişirme yağı ile lezzet yağı ayrı işlerdir. Yüksek ısıda rafine ya da sade yağ çalışır; sızma zeytinyağı, susam yağı, kahverengi tereyağı bitişte parlar.
~ Tereyağı %80-82 yağ, yaklaşık %16 su ve %1-2 süt katısıdır. Önce yanan bu katılardır. Suyu ve katıyı ayırınca sade yağ elde edilir ve dayanımı yaklaşık 100 °C artar.
= Derin kızartma :: 160-190 °C
= Wok :: 230 °C ve üzeri, rafine yağ
= Sayılar :: yağın tazeliğine ve saflığına göre 10-20 °C oynar
+ Yağ dalgalanıp parlıyor ama duman çıkarmıyor: besin koymanın zamanı.
- Dumanlı yağla devam etmek :: acı tat bütün tabağa geçer. Dök, tavayı sil, yeniden başla.
- Alevlenen yağa su dökmek :: patlar. Ateşi kapat, kapağı kapat, gerekiyorsa F sınıfı söndürücü kullan.
! "Tereyağına biraz sıvı yağ koyarsam yanmaz" yanlıştır; süt katıları aynı sıcaklıkta yine yanar. Yalnızca seyrelir. Çözüm sade yağ ya da tereyağını sonda eklemektir.
? Tereyağını erit, köpürt, fındık kokusunda durdur. Beurre noisette budur. Üzerine limon sık, haşlanmış sebzeye gezdir.

# tasinan-isi | Taşınan ısı ve dinlendirme | carry-over, dinlendirme, taşınan ısı | 2 | egri:dinlendirme | resting meat carryover cooking
> Ateşten alınan etin dışındaki ısının içe ilerlemeye devam etmesi; bu sürede sıcaklığın eşitlenmesi ve suyun koyulaşıp tutulması.
Pişirme, etin ateşten alındığı anda bitmez. Parça ne kadar büyük ve ateş ne kadar yüksekse iç sıcaklık o kadar yükselir.
~ Soğurken etin suyu jelatin ve proteinle hafif koyulaşır; kesildiğinde daha azı akar. Dinlendirme suyu "geri çekmez", akmasını azaltır.
= Biftek :: +2-4 °C, 5-8 dakika
= Bütün tavuk :: +4-6 °C, 15-20 dakika
= Büyük rosto :: +6-10 °C, 25-40 dakika
= Sous vide et :: neredeyse sıfır, 1-2 dakika yeter
+ Kesince tahtada gölcük oluşmuyor, renk kenardan ortaya eşit.
- Folyoya sıkı sarmak :: kabuk buharla yumuşar. Izgara telinde, gevşek örterek beklet.
! Dinlenme süresi kayıp zaman değildir; sosu bitirdiğin, tabağı ısıttığın zamandır. Planını etten geriye doğru kur.
? Rosto yaparken termometreyi içinde bırak, 5 dakikada bir sıcaklığı yaz. Kendi fırınının taşınan ısı eğrisini çıkar.

# gida-guvenligi | Gıda güvenliği | tehlikeli bölge, çapraz bulaşma, HACCP, FIFO | 1 | olcek:5-60 | chef food safety danger zone cooling
> Mikrobun çoğaldığı sıcaklık ve süreyi denetlemek. Profesyonelliğin pazarlık kabul etmeyen kısmı.
Tehlikeli bölge 5-60 °C arasıdır. Bakteri burada hızla çoğalır; kimi türün bıraktığı toksin sonradan kaynatmayla yok olmaz.
HACCP, riskin doğduğu noktaları (teslim alma, soğutma, pişirme, yeniden ısıtma) önceden belirleyip ölçerek kayıt altına almaktır. FIFO ise ilk girenin ilk çıkmasıdır: etiketle, tarihle, öne al.
= Kümes hayvanı :: 74 °C anlık (ya da daha düşük sıcaklıkta yeterli süre)
= Kıyma :: 71 °C
= Bütün parça dana/kuzu :: 63 °C ve 3 dakika dinlendirme resmî öneridir; daha az pişmiş servis bilinçli risktir
= Yeniden ısıtma :: 74 °C, hızlıca
= Sıcak tutma :: 60 °C üzeri
= Soğutma :: 60'tan 21 °C'ye en çok 2 saatte, 21'den 5 °C'ye en çok 4 saatte
= Buzdolabı :: 0-4 °C; çiğ et en altta
+ Her kapta ürün adı, tarih ve baş harfin var.
- Sıcak tencereyi bütün hâlde dolaba koymak :: ortası saatlerce ılık kalır, dolabı da ısıtır. Sığ kaplara böl, buz banyosuna oturt.
- Çiğ tavuğu yıkamak :: mikrobu lavaboya ve çevreye sıçratır.
- Pilavı oda sıcaklığında bırakmak :: Bacillus cereus sporları çoğalıp toksin üretir.
! Hamile, yaşlı, çocuk ya da bağışıklığı zayıf konuk için çiğ ve az pişmiş ürünleri çıkar. Alerji bildirimi geldiğinde tahta, bıçak, tava ve eldiven baştan temizlenir.
? Bir tencere çorbayı iki yolla soğut: bütün hâlde ve sığ tepside buz banyosunda. Sıcaklığı yarım saatte bir yaz.

# su-aktivitesi | Su aktivitesi | aw | 3 | cubuk:Taze et 99;Ekmek 95;Kürlenmiş salam 85;Reçel 80;Bal 60;Kraker 30 | water activity food preservation
> Besindeki suyun ne kadarının mikroplar ve tepkimeler için "serbest" olduğunu gösteren 0-1 arası değer.
Nem oranıyla aynı şey değildir. Balda su vardır ama şeker onu bağlar, bakteri kullanamaz. Kür, reçel, kurutma ve şekerleme aynı ilkeye dayanır: suyu çıkar ya da bağla.
~ Tuz ve şeker su moleküllerini tutar. Aynı zamanda çıtırlık da bir su aktivitesi konusudur: nem çekince aw yükselir, kıtır bisküvi yumuşar.
= Çoğu bakteri :: aw 0,91 altında çoğalamaz
= Staphylococcus aureus :: 0,86'ya kadar dayanır
= Çoğu küf :: 0,80 altında durur
+ Kuru ürünün kapalı kapta günlerce çıtır kalıyor.
- Sıcakken kapatmak :: buhar içeride yoğuşur. Tam soğut, nem çekici paketle sakla.
! Katmanlı tatlıda çıtır tabanı korumak için araya yağ bariyeri koy: ince çikolata ya da kakao yağı. Su yağdan geçemez.
? İki tart tabanı: birinin içini eritilmiş çikolatayla kapla. İkisine de krema koy, 4 saat sonra kes ve dinle.
`);

V('bicak', String.raw`
# bicak-tanima | Şef bıçağını tanımak | şef bıçağı, gyuto, santoku, petty, topuk | 1 | bicak | chef knife anatomy types
> Bıçağın her bölgesi ayrı iş yapar: uç detay, orta karın dilim, topuk güç içindir.
Bir aşçıya üç bıçak yeter: 20-24 cm şef bıçağı, 8-15 cm petty ya da soyma bıçağı, tırtıklı ekmek bıçağı. Kasaplık ya da balık yapıyorsan ince sıyırma bıçağı ve esnek fileto bıçağı eklenir.
Alman tipi kalın, dayanıklı ve kavislidir, sallama kesime uygundur. Japon tipi daha ince ve sert çeliktir, itme-çekme kesimde üstündür ama kemik ve donmuş üründe çıtlar.
= Alman çeliği :: 54-58 HRC, 15-20° kenar açısı
= Japon çeliği :: 60-65 HRC, 10-15° kenar açısı
= Boy :: ev için 20 cm, profesyonel kullanım için 24 cm
+ Bıçak, parmağını sapla ağız arasındaki denge noktasına koyunca yatay durur.
- Bulaşık makinesi :: ağzı çentikler, sapı çatlatır. Elde yıka, hemen kurula.
- Cam, mermer, çelik tahta :: ağzı bir günde kör eder. Ahşap ya da yumuşak plastik kullan.
! Pahalı kör bıçak, ucuz keskin bıçaktan kötüdür. Bütçenin üçte birini taşa ayır.
? Aynı domatesi topuk, orta ve uçla dilimle. Hangi bölgede elinin nereye baskı yaptığını hisset.

# tutus | Tutuş ve kılavuz el | pinch grip, pençe tutuşu, kılavuz el, claw grip | 1 | kesimeli | pinch grip claw grip knife technique
> Bıçak elinde başparmak ve işaret parmağı çeliği kavrar; diğer el pençe olur ve parmak boğumları bıçağa yol gösterir.
Sapı yumruk gibi tutmak bıçağı uzaklaştırır ve bileği yorar. Çelikten kavramak (pinch grip) bıçağı elin uzantısı yapar. Hız bu tutuştan gelir, kol gücünden değil.
Kılavuz elin parmak uçları içeri kıvrılır, boğum öne çıkar. Bıçağın yan yüzü boğuma yaslanır. Dilim kalınlığını bıçak değil, geri çekilen kılavuz el belirler.
= Tahta yüksekliği :: dirseğin 10-15 cm altı
= Duruş :: ayaklar omuz genişliğinde, beden tahtaya hafif çapraz
= Tahta :: altına ıslak bez, hiç kaymayacak
+ Bakmadan kesebiliyorsun; dilimler eşit, omuzların düşük.
- Başparmağın öne çıkması :: en sık kesik sebebi. Başparmak her zaman diğer parmakların arkasında.
- Düşen bıçağı tutmaya çalışmak :: geri çekil, düşsün.
! Kendini yandan videoya çek. Omuz kalkıyorsa tahta yüksektir, bilek kırılıyorsa tutuş yanlıştır.
? Bir hafta boyunca her akşam tek soğanı en yavaş hâlinle kusursuz doğra. Hızı ikinci hafta kendiliğinden fark edersin.

# kesim-boylari | Klasik kesimler | brunoise, julienne, jülyen, batonnet, macédoine, paysanne, concasse, konkase, chiffonade, şifonad, mirepoix, tourné, oblique | 1 | kesim | classic knife cuts julienne brunoise
> Her biri ölçüsü belli kesimlerdir. Ölçü süs değil, eşit pişmenin şartıdır.
Aynı boyda parça aynı anda pişer. Kesim ayrıca dokuyu ve aroma salımını belirler: küçük kesim çabuk aroma verir, çabuk dağılır; büyük kesim uzun pişirmeye dayanır.
Mirepoix iki anlam taşır: iri küp kesim ve soğan, havuç, kereviz sapından oluşan 2:1:1 aroma tabanı.
= Brunoise :: 3 × 3 × 3 mm küp; ince brunoise 1,5 mm
= Julienne :: 3 × 3 × 50 mm çubuk; ince julienne 1,5 mm
= Batonnet :: 6 × 6 × 50 mm
= Macédoine :: 6 mm küp
= Orta küp :: 12 mm
= Mirepoix :: 12-20 mm, pişme süresine göre
= Paysanne :: 12 × 12 × 3 mm yassı
= Chiffonade :: rulo yapılmış yapraktan 1-2 mm şerit
= Concasse :: soyulup çekirdeği çıkarılmış domatesin 5-10 mm küpü
= Oblique :: çevirerek çapraz kesim; yüzey alanı geniş, glasaja uygun
+ Tahtadan rastgele on parça al, yan yana diz: hepsi aynı.
- Kırpıntıyı atmak :: kare kesimin çıkardığı fire fond, çorba ve püreye gider.
! Önce yassı yüzey aç. Yuvarlanan sebze hem yavaşlatır hem keser. Küp yapmanın sırrı temiz levha, temiz çubuk, sonra küptür.
? Bir havuçtan julienne çıkar, aynı julienneden brunoise yap. Sonucu cetvelle ölç, fotoğrafla, tarih at. Bir ay sonra tekrarla.

# bileme | Bileme ve masat | bileme taşı, masat, su taşı, honlama, burr, çapak | 2 | aci | whetstone sharpening chef knife
> Bileme ağızdan metal alıp yeni bir kenar açar. Masat metal almaz, yana yatmış kenarı düzeltir.
İkisi birbirinin yerine geçmez. Masat her servis öncesi birkaç saniyelik bakımdır; taş birkaç haftada bir yapılan asıl iştir. Sert Japon çeliği kaba masatta çıtlayabilir, deri ya da ince seramik ister.
~ Taşta bir yüz çalışınca karşı tarafta çapak (burr) oluşur. Çapak, kenarın tam ortaya ulaştığının kanıtıdır. Çapak oluşmadan taraf değiştirirsen bıçak bilenmiş olmaz.
= Onarım :: 200-400 kum
= Ana bileme :: 1000 kum
= Cila :: 3000-6000 kum
= Açı :: taşta her yüzde 15° (Alman tipi 15-20°)
+ Bıçak kâğıdı takılmadan keser, domates kabuğuna baskısız girer.
- Açıyı oynatmak :: kenar yuvarlanır. Keçeli kalemle ağzı boya; taş boyayı nereden siliyorsa oraya değiyorsun.
- Taşı düzlememek :: ortası çukurlaşır, açı bozulur. Düzleme taşıyla ara ara düzelt.
! Bilemeyi kendi ucuz bıçağında öğren. Ayda iki kez düzenli bilenen orta sınıf bıçak, yılda bir servise giden pahalı bıçağı her gün geçer.
? Bilemeden önce ve sonra aynı soğanı doğra. Göz yaşarması azalır, çünkü hücre ezilmez, kesilir.

# sogan-dograma | Soğan mantığı | soğan doğrama, ciseler, ince kıyma | 1 | sogan | how to dice an onion professional
> Soğanın kendi katmanları zaten bir yöndeki kesimdir; sen yalnızca diğer iki yönü tamamlarsın.
Kök ucu bütün bırakılır, çünkü katmanları bir arada o tutar. Dikey kesimler köke varmadan durur, ardından köke paralel kesimler küpü tamamlar. Yatay kesim çok ince brunoise dışında gereksizdir.
Kesim yönü tadı da değiştirir. Kökten uca (liflere paralel) kesilen soğan formunu korur ve daha tatlı kalır; enine halka daha çok hücre kırar, daha keskin olur ve çabuk dağılır.
= Karamelize soğan :: kökten uca, 3-4 mm dilim
= Çiğ salata :: çok ince halka, buzlu suda 10 dakika
= Sos tabanı :: 2-3 mm küp
+ Bıçağın yan yüzüyle topladığında ıslak ezik parça yok.
- Göz yaşarması :: kör bıçak ve sıcak soğan. Soğanı 20 dakika soğut, bıçağı bile.
! Bıçakla aynı yere iki kez geçmek (tekrar tekrar kıymak) soğanı sulandırır. Tek geçişte bitecek kadar ince çalış.
? Beş soğanı kronometreyle doğra; süreyi ve kusurlu parça sayısını birlikte yaz. Kusur artıyorsa hız kazanmıyorsun.

# tavuk-parcalama | Tavuk parçalama | sekiz parça, ballotine, oyster, spatchcock | 2 | tavuk | how to break down a chicken professional
> Bütün tavuğu kemiği kırarak değil, eklem yerlerini bularak parçalara ayırmak.
Bir tavuk iki göğüs, iki üst but, iki alt but, iki kanat ve bir karkas verir. Karkas fond, deri çıtırı ve yağı da üründür. Bütün tavuk almak hem maliyeti düşürür hem kasaplığı öğretir.
Sırtta, but ekleminin üstündeki iki yuvarlak parça "oyster"dır; tavuğun en lezzetli eti orasıdır, bırakma.
~ Göğüs az çalışan beyaz kastır, 65 °C üstünde kurur. But çalışan kırmızı kas ve bağ dokusudur, 75-85 °C'de en iyidir. Bütün tavuğun zor olması bu çelişkidendir; parçalamak ya da yassı açmak (spatchcock) çelişkiyi çözer.
= Verim :: karkas ağırlığının yaklaşık %65-70'i yenir et ve deri
= Hedef :: göğüs 63-66 °C (süre ile) ya da 74 °C, but 78-85 °C
+ Kemik üstünde et kalmamış, göğüs tek parça, deri yırtılmamış.
- Kemiğe bastırmak :: yanlış yerdesin. Eklemi parmakla bul, bıçak kendiliğinden geçer.
! Karkası temiz çıkarınca aynı bilgi ördeğe, hindiye, bıldırcına taşınır. Anatomi hep aynıdır.
? Art arda üç tavuk parçala, süre tut. Üçüncüsü ilkinin yarısı sürmeli. Karkasları aynı gün fonda kullan.

# balik-fileto | Balık seçimi ve fileto | fileto, pin kemiği, ikejime | 2 | balik | how to fillet a round fish
> Bıçağı omurgaya yaslayıp kemiği duyarak balığı iki temiz filetoya ayırmak.
Yuvarlak balık (levrek, çipura, somon) iki, yassı balık (kalkan, dil) dört fileto verir. Esnek ince bıçak kemik üstünde uzun ve tek hamlelerle kayar; testere gibi gidip gelmek eti parçalar.
Taze balık kokmaz, deniz gibi kokar. Göz dışa bombeli ve berrak, solungaç parlak kırmızı, et parmakla basınca geri döner.
~ Ikejime, balığın beynini ve omuriliğini hemen etkisiz hale getirip kanını akıtmaktır. Kas enerjisi korunur, sertleşme gecikir, et dinlendirildikçe umami kazanır.
= Verim :: yuvarlak balıkta %40-55
= Saklama :: 0-2 °C, buz üstünde, suya değmeden
= Çiğ servis :: parazit için -20 °C'de en az 24 saat (AB) ya da 7 gün (ABD önerisi); ev dolabı bu dereceye her zaman inmez
+ Omurgada saydam ince bir et tabakası dışında bir şey kalmamış.
- Balığı suda bekletmek :: lezzeti ve dokusu yıkanır. Kısa durula, hemen kurula.
- Derinin kıvrılması :: deri kurutulmamış ya da tavada bastırılmamıştır.
! Kafa, kılçık ve yanak çöp değildir. Yanak şefin payıdır; kılçıktan 25 dakikada fumet çıkar.
? İki çipura al. Birini kendin fileto yap, birini balıkçıya yaptır. Kalan eti tartıp verimini hesapla.

# et-parcalari | Sığır parçalarını okumak | kontrfile, bonfile, antrikot, incik, döş, kaburga, gerdan | 2 | sigir | beef cuts chart cooking method
> Parçanın hayvandaki yeri, o kasın ne kadar çalıştığını; bu da hangi teknikle pişeceğini söyler.
Sırt az çalışır: antrikot, kontrfile, bonfile yumuşaktır ve hızlı, yüksek ısıyla pişer. Ön kol, gerdan, döş, incik ve yanak çok çalışır: lezzetlidir, kolajeni boldur, yavaş ve nemli pişer.
Arada ucuz ama hızlı pişebilen "kasap parçaları" vardır: diyafram (skirt/hanger), flank, yaprak (flat iron). Kısa ve yüksek ateşte pişirip lifin tersine ince dilimlemek gerekir.
= Hızlı ısı :: bonfile, kontrfile, antrikot, flat iron
= Yavaş ısı :: gerdan, döş, incik, kaburga, yanak, kuyruk
= Kıyma :: gerdan ve döş karışımı, %18-22 yağ
= Kuru dinlendirme :: 0-3 °C, %75-85 nem, 21-45 gün
+ Kasaba "tencerelik et" yerine kas adı söylüyorsun.
- Life paralel dilimlemek :: en yumuşak eti bile sert hissettirir. Önce lif yönünü bul, çapraz kes.
! Kasapla dostluk bir tekniktir. Az istenen parçaları öğrenen aşçı hem ucuza hem daha lezzetli pişirir.
? Aynı eti life paralel ve dik dilimle, aynı anda tat. Farkı anlatmak için başka söze gerek kalmaz.
`);
