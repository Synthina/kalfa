/* Kolay yollar.
   1) Var olan sayfalara eklenen kısa yollar: "sayfa-kimliği | Başlık :: açıklama"
   2) Kendi sayfası olan kısa yol konuları: V('kolay', ...) içinde "* Başlık :: açıklama"
   Her kısa yolun bir bedeli varsa açıklamada söylenir. */
KOLAYLAR(String.raw`
isi-transferi | Kapakla kaynat :: Su kapaklı tencerede açık tencereye göre belirgin biçimde daha çabuk kaynar. Tuzu ve makarnayı koyunca kapağı aç.
isi-transferi | Küçük kes, çabuk piş :: Süre kalınlığın karesiyle artar. Acelen varsa malzemeyi yarı kalınlığa kes; süre kabaca dörtte birine iner.
maillard | Kâğıt havlu ve açık dolap :: Eti kâğıtla kurula, tuzla, tel üstünde dolapta açık beklet. Hiçbir uğraş istemez, kabuğu en çok iyileştiren adımdır.
maillard | Bir tutam şeker ya da karbonat :: Soluk kalan sebzeye çok az şeker, soğana bir tutam karbonat rengi hızlandırır. Bedeli: karbonat soğanı yumuşatıp püreleştirir.
karamelizasyon | Suyla tekrar tekrar déglacer :: Karamelize soğanı orta-yüksek ateşte pişir; dip tutunca 2-3 kaşık su döküp kazı, tekrarla. 50 dakikalık iş 15-20 dakikaya iner.
karamelizasyon | Sulu karamel daha affedicidir :: Şekere biraz su ekleyip başlamak (sulu karamel) kuru karamelden yavaştır ama eşit renk alır ve yanması zordur.
kolajen | Düdüklü tencere :: Braise süresini kabaca üçte bire indirir: 3 saatlik incik 45-60 dakikada yumuşar. Sonra sosu açık tencerede çektir.
kolajen | Toz jelatinle gövde :: Jelatinsiz sosa ya da hazır et suyuna 250 ml için 1 çay kaşığı toz jelatin, dudağa yapışan restoran gövdesini taklit eder.
nisasta | Bulamaç :: Sos son anda incelirse 1 kaşık nişastayı 2 kaşık soğuk suyla aç, kaynayan sosa çırparak ekle, 1 dakika kaynat. Roux'dan çok daha hızlıdır.
emulsiyon | El blenderı :: Uzun dar kapta emülsiyonu el blenderıyla kurmak çırpıcıdan hem hızlı hem güvenlidir.
emulsiyon | Hardal sigortası :: Her sıcak ve soğuk emülsiyona yarım çay kaşığı hardal, kesilme riskini belirgin azaltır.
tuzlama | Tuz kâsesi :: Tuzu tuzluktan değil, ağzı açık küçük bir kâseden parmakla al. Hem hızlıdır hem miktarı elin öğrenir.
tuzlama | Tuzu bir kez tart :: Kendi tutamını ve kaşığını bir kez tart, deftere yaz. Sonra her tarifi yüzdeyle hesaplayıp tutamla uygularsın.
asit | Önce kabuk, sonra su :: Limonu sıkmadan önce kabuğunu rendele; sonra yapamazsın. Rendelenmiş kabuk buzdolabında bir hafta, dondurucuda aylarca durur.
asit | Ilık limon çok su verir :: Limonu tezgâhta bastırarak yuvarla ya da 10-15 saniye mikrodalgada ılıt; daha kolay sıkılır, daha çok su verir.
yag | Fırında sade yağ :: Tereyağını 120 °C fırında 45-60 dakika karıştırmadan beklet; köpüğü al, berrak yağı tortusundan süz. Ocak başında beklemek gerekmez.
gida-guvenligi | Buz şişesi :: Pet şişeye su doldurup dondur. Büyük tencere çorbanın içine koyup karıştırınca soğutma süresi kısalır.
gida-guvenligi | Bant ve kalem hep yanında :: Kâğıt bant ile kalemi tezgâhın sabit bir yerinde tut. Etiketleme alışkanlığı en çok bu basitlikle oturur.
bicak-tanima | Tek bıçakla başla :: İyi bir şef bıçağı işlerin %90'ını görür. Bıçak seti almak yerine tek bıçak ve bir taş al.
tutus | Islak bez :: Tahtanın altına nemli bez ya da kaymaz örtü koymak, en ucuz güvenlik ve hız artışıdır.
kesim-boylari | Süzülecekse biçim önemsiz :: Fond ve süzülecek soslarda sebzeyi robotta kaba çek. Kesim yalnızca tabağa çıkan sebzede önemlidir.
kesim-boylari | Y soyacak ile julienne :: Havucu Y soyacakla şerit şerit soy, şeritleri üst üste koyup kes. Mandolin yoksa en hızlı ince julienne budur.
kesim-boylari | Koruyuculu mandolin :: Çok sayıda eşit dilim için mandolin dakikada bıçağın saatlik işini yapar. Bedeli: koruyucu ya da kesilmez eldiven olmadan kullanma.
bileme | Kupa dibi :: Acil durumda sırsız seramik kupa dibinin halkası ince bir taş gibi kenarı tazeler.
bileme | Açı kılavuzu :: Bıçak sırtına takılan plastik açı kılavuzu, taşta açıyı tutmayı ilk aylarda çok kolaylaştırır.
bileme | Çekmeli bileyiciler :: Kolaydır ama çok metal alır ve kenarı kaba bırakır. Ucuz bıçakta kabul edilebilir, iyi bıçakta taş kullan.
sogan-dograma | Önce ikiye böl :: Soğanı kökten uca ikiye böl, düz yüzü tahtaya koy, sonra soy. Yuvarlanmaz, kabuk kolay çıkar.
sogan-dograma | Rende :: Köfte, kıyma harcı ve sos için soğanı rendele, suyunu hafif sık. Daha ince dağılır, saniyeler sürer.
tavuk-parcalama | Mutfak makası :: Sırt kemiğini makasla iki yandan kesip çıkarmak, tavuğu yassı açmanın (spatchcock) en kolay yoludur. Yassı tavuk aynı fırında yarı sürede ve eşit pişer.
tavuk-parcalama | Kemiksiz but :: Hızlı akşam yemeği için kemiksiz tavuk butu göğüsten çok daha affedicidir; birkaç derece fazlası onu kurutmaz.
balik-fileto | Balıkçıya yaptır :: Pul ve iç temizliği balıkçıya yaptır, kılçıkları ve kafayı iste. Asıl öğrenmen gereken pişirmedir.
balik-fileto | Ters kâse üstünde kılçık :: Filetoyu ters çevrilmiş kâsenin üstüne koy; et bükülünce kılçık uçları dışarı çıkar, cımbızla kolay alınır.
balik-fileto | Poşet içinde pul :: Balığı büyük bir naylon poşetin içinde pullarsan pullar etrafa sıçramaz.
et-parcalari | Yarı dondur, ince dilimle :: Eti 20-30 dakika dondurucuda sertleştir; kâğıt inceliğinde dilimler kolayca çıkar. Wok, carpaccio ve döner için idealdir.
et-parcalari | Kasaba sor :: Kemik alma, kıyma çekme ve porsiyonlamayı kasap ücretsiz ya da ucuza yapar. Ne pişireceğini söyle, parçayı o seçsin.
sote | Önce ısıt, sonra yağ :: Boş tavayı 1-2 dakika ısıtıp yağı sonra koymak yapışmayı azaltır ve beklemeyi kısaltır.
sote | İki parti :: Tavaya sığmayan miktarı ikiye bölmek tek seferde doldurmaktan hem hızlı hem lezzetlidir; sulanan tava zaman kaybettirir.
muhurleme | Sık çevir :: Bifteği her 30 saniyede bir çevirmek daha eşit ve biraz daha hızlı pişirir. "Bir kez çevir" kuralına uymak zorunda değilsin.
muhurleme | Döküm tava :: Isıyı tuttuğu için soğuk et koyunca sıcaklığı düşmez. Kabuk için en az uğraş isteyen tavadır.
deglacer | Su da yeter :: Şarap ya da fond yoksa sıcak tavaya biraz su dök. Tadın çoğu tavanın dibindedir.
terletme | Tuz ve kapak :: Bir tutam tuz atıp kapağı 5 dakika kapatmak terletmeyi hızlandırır ve rengi önler.
blanching | Tuzlu suyu tekrar kullan :: Aynı suda sırayla açık renkliden koyuya doğru birden çok sebze haşla: önce fasulye, sonra brokoli, en son ıspanak.
blanching | Mikrodalga buharı :: Az miktar yeşil sebzeyi kapaklı kapta 1-2 kaşık suyla 2-3 dakika mikrodalgada pişir, buza al. Renk ve doku iyi kalır.
pose | Fırında poşe :: Somonu 120 °C fırında, üstüne biraz yağ sürülmüş hâlde 15-20 dakika pişirmek de nazik ve eşit sonuç verir; ocak başında beklemezsin.
pose | Yumurtaları önceden poşele :: Poşe yumurtaları buzlu suya al, dolapta sakla. Serviste 30-60 saniye sıcak suda ısıt.
haslama | Fırına al :: Tıkırdaması gereken tencereyi kapaklı biçimde 140-150 °C fırına koy. Taşmaz, dibi tutmaz, ateş ayarı gerekmez.
buhar | Üç folyo topu :: Buharlık yoksa geniş tencereye üç top folyo koy, üstüne ısıya dayanıklı tabak yerleştir. Bu, tam bir buhar düzeneğidir.
kizartma | Sığ kızartma :: Şinitzel ve köfte için tavada 1-2 cm yağ yeterlidir; derin fritöze gerek yok.
kizartma | Fırın patatesi için karbonatlı su :: Patatesi 2 litre suya yarım çay kaşığı karbonat ve tuz ekleyip 8-10 dakika haşla, salla, yağla. 230 °C fırında derin kızartmaya yakın çıtır olur.
kizartma | İlk kızartmadan sonra dondur :: İlk kızartmayı yapıp tepside dondur. Servis anında yalnızca ikinci kızartma kalır.
pane-dizisi | Poşette unlama :: Eti un ve baharatla poşette çalkalamak tabak tabak bulamaktan hızlı ve temizdir.
pane-dizisi | Mayonez ile yapıştırma :: Yumurta yerine ince bir kat mayonez de kırıntıyı tutar; fırında panelemede çok pratiktir.
braise | Ocak yerine fırın :: Kapaklı tencereyi 150 °C fırına koy. Dibi tutmaz, karıştırma gerekmez, ısı her yönden eşittir.
braise | Bir gün önceden :: Braise ertesi gün daha iyidir: yağ donar ve kolay alınır, servis günü yalnızca ısıtırsın.
konfi | Fırın konfisi :: Ocakta yağ sıcaklığını tutmak zordur. Kabı 90-100 °C fırına koy, saatlerce kendi kendine pişsin.
rosto | Tek tepsi akşam yemeği :: Uzun pişeni (patates, havuç) önce koy, sonra tavuğu, en son çabuk pişen sebzeyi ekle. Tek tepsi, tek bulaşık.
reverse-sear | Alarmlı termometre :: Fırına konan problu termometreye hedef sıcaklığı gir; ötünce çıkar. Saat tutmazsın, tahmin etmezsin.
arroser | Tavayı eğ :: Tavayı kulpundan hafif kendine doğru eğip yağı bir köşede topla; kaşıkla almak çok kolaylaşır.
glasaj | Hepsi birlikte :: Sebze, su, tereyağı, şeker ve tuzu aynı anda koy. Suyu bitince glasaj kendiliğinden oluşur; ayrı sos yapmana gerek yok.
izgara | Baca ile köz :: Bacalı kömür tutuşturucu, kömürü 15-20 dakikada çakmak sıvısı olmadan hazırlar.
izgara | Izgarayı değil yiyeceği yağla :: Yiyeceği ince yağla kapla. Izgara teline yağ dökmek alev ve is yapar.
izgara | Fırın ızgarası :: Mangal yoksa fırının üst ızgara rezistansı ve en üst raf, yüksek ışıma ısısı verir.
tutsu | Wokta tütsü :: Wokun dibine folyo, üstüne bir avuç pirinç, çay ve şeker, onun üstüne tel ve yiyecek koy; kapağı kapat, 10-15 dakika orta ateş. Havalandırmayı aç.
tutsu | Tütsülü malzemeyle bitir :: Tütsülenmiş pul biber, tütsülü tuz ya da çay, gerçek tütsü yapmadan duman notası verir.
wok | Sosu önceden kavanozda karıştır :: Soya, sirke, şeker, nişasta ve suyu bir kavanozda karıştır. Wok başında ölçü yapma, tek seferde dök.
wok | Ev ocağında döküm tava :: Ev ocağında geniş ve ağır bir döküm tava, ince bir woktan daha fazla ısı tutar.
dinlendirmeli-pilav | Fırın pilavı :: Pirinci kavur, ölçülü sıcak suyu ekle, kaynayınca kapağı kapat, 180 °C fırında 18-20 dakika pişir. Dibi tutmaz, her seferinde aynı çıkar.
dinlendirmeli-pilav | Düdüklüde risotto :: Kavrulmuş pirinç ve şarap sonrası bütün sıcak fondu ekle, yüksek basınçta 6-7 dakika pişir, hızlı boşalt, tereyağı ve peynirle karıştır. Karıştırmadan kremamsı olur.
makarna-baglama | Az suda haşla :: Geniş tavada makarnayı ancak örtecek kadar suda haşla. Su daha çabuk kaynar ve nişastalı su sosu kendiliğinden bağlar.
makarna-baglama | İnce rende peynir :: Peyniri mikro rendeyle toz gibi rendele. Kalın rende topaklanır, ince rende sosun içinde erir.
yumurta | Haşlamak yerine buharda pişir :: Yumurtaları buharda 12-13 dakika pişirip buza al. Kabukları sudan haşlanmış yumurtaya göre çok daha kolay soyulur.
yumurta | Soğuk yumurta kolay ayrılır :: Sarıyı akından buz gibiyken ayır, akı çırpmadan önce oda sıcaklığına getir.
yumurta | Fırında omlet :: Kalabalık kahvaltıda çırpılmış yumurtayı sebzeyle tepsiye dök, 180 °C fırında 15-20 dakika pişir, dilimle.
bakliyat | Düdüklü tencere :: Islatılmış nohut düdüklüde 15-20 dakika, ıslatılmamış 40-50 dakika pişer.
bakliyat | Çok pişir, dondur :: Bakliyatı bir kerede bol pişir, suyuyla porsiyon porsiyon dondur. Konserve kolaylığında ama daha lezzetlidir.
fond | Kemik poşeti :: Tavuk kemiklerini ve sebze artıklarını dondurucudaki bir poşette biriktir. Dolunca fondunu yap.
fond | Hazır et suyunu güçlendir :: Tuzsuz hazır et suyunu kızartılmış soğan ve havuçla 20 dakika tıkırdat, 250 ml'ye 1 çay kaşığı jelatin ekle. Sıfırdan fondun çoğu lezzetini verir.
fond | Kanat fondu :: Tavuk kanadı çok jelatinlidir; 1,5-2 saatte gövdeli bir fond verir.
roux | Fırın roux'su :: Koyu roux için un ve yağı fırına dayanıklı kapta 180 °C'de, arada bir karıştırarak 60-90 dakika pişir. Ocak başında yarım saat karıştırmaktan kurtulursun.
roux | Her şey soğuk başlasın :: Beşamelde soğuk süt, un ve tereyağını birlikte tencereye koy, kısık ateşte sürekli çırp. Topaklanmadan koyulaşır.
ana-soslar | Sos tabanlarını dondur :: Velouté ve demi-glace'ı buz kalıplarında dondur. Bir küp, tava sosunu restoran seviyesine çıkarır.
hollandaise | Blender ile hollandaise :: Sarı, limon ve tuzu blendere koy; çalışırken köpüren sıcak tereyağını ince ip gibi dök. 1 dakika sürer.
beurre-blanc | Krema sigortası :: Çektirmeye bir kaşık krema ekle. Beurre blanc daha geç kesilir, servise kadar bekler.
vinaigrette | Kavanozda çalkala :: Bütün malzemeyi kapaklı kavanoza koy, 20 saniye çalkala. Kavanoz aynı zamanda saklama kabıdır.
mayonez | 30 saniyelik mayonez :: Uzun dar kaba önce yumurtayı, asidi ve hardalı, sonra bütün yağı koy. El blenderını dibe bastır, çalıştır, yavaşça yukarı çek. Yağ damla damla eklenmeden emülsiyon kurulur.
jus | Fond küpleri ve kırpıntı :: Kızartılmış kırpıntının tavasına iki küp donmuş fond ve biraz su ekle, 10 dakika çektir. Hızlı jus budur.
gastrique | Nar ekşisi ve bal :: Gerçek gastrique için vaktin yoksa bir kaşık nar ekşisi ve biraz bal ya da pekmez, sosa aynı tatlı-ekşi omurgayı verir.
puree-coulis | Tencerede el blenderı :: Sebze çorbası ve püreleri tencerede el blenderıyla çek; patateste bunu yapma, zamk olur.
baharat-acma | Toplu öğüt :: Baharatları bir kerede kavurup öğüt, kapalı kavanozda ışıksız sakla. Bir ay boyunca her gün taze sayılır.
gluten | Çırpmak yerine katla :: Islak hamuru yoğurmak yerine 30 dakika arayla 3-4 kez ıslak elle katla. Az emekle yoğurmakla aynı ağı kurar.
ekmek | Yoğurmasız ekmek :: 400 g un, 300 g su, 8 g tuz, 1 g kuru maya; karıştır, 12-18 saat oda sıcaklığında beklet. Şekillendir, 250 °C'de kızdırılmış döküm tencerede kapaklı 30, kapaksız 15 dakika pişir. Kapak buhar fırınının işini görür.
ekmek | Dolapta yavaş mayalama :: Hamuru akşam yap, dolaba koy, sabah pişir. Zaman çizelgen esner, aroma artar.
eksi-maya | Küçük ve soğuk tut :: Mayadan yalnızca 20-30 g sakla, dolapta haftada bir besle. Pişirmeden bir gün önce dışarı al, iki kez besle.
tart-hamuru | Robotta 30 saniye :: Unu ve soğuk tereyağını robotta kısa basışlarla nohut boyutuna getir, suyu ekleyip bir-iki basış daha yap. Elin sıcaklığı tereyağını eritmez.
tart-hamuru | Rendelenmiş donuk tereyağı :: Dondurulmuş tereyağını una rendele, çatalla karıştır. En kolay pul pul tart hamuru budur.
tart-hamuru | Votka ile hamur :: Suyun yarısı yerine buz gibi votka koy. Alkol glutenin gelişmesine katılmadığından hamur yumuşak açılır ve büzülmez; alkolü fırında uçar.
milfoy | Hızlı milföy :: Tereyağını iri küp hâlinde una kat, az suyla topla, 4 kez aç-katla. Klasik milföyün yarı süresinde, ona yakın kabarma verir.
milfoy | Hazır yufka ile katman :: Yufkaları eritilmiş tereyağıyla fırçalayıp üst üste koymak, milföy yerine geçen çıtır bir taban verir.
choux | Sıkıp dondur :: Choux'yu tepsiye sık, dondur, poşete al. İstediğin zaman donuk hâlde fırına koy, 5 dakika fazla pişir.
custard | Mikrodalgada pastacı kreması :: Bütün malzemeyi cam kapta çırp, 1 dakikalık turlarla ısıt, her tur arası çırp. 4-6 dakikada koyulaşır, dibi tutmaz.
custard | Termometre :: Anglaise'yi göz kararı değil termometreyle 82 °C'de durdurmak işi tümüyle kolaylaştırır.
mereng | İsviçre merengi :: Yeni başlıyorsan İsviçre merengi yap. Ak ve şekeri ben-mari'de 71 °C'ye ısıtıp çırpmak şeker eritme derdini bitirir ve dayanıklı köpük verir.
cikolata | Mikrodalga temperi :: İyi temperlenmiş çikolatayı 15 saniyelik turlarla, her tur arası karıştırarak erit. Bitterde 32 °C'yi hiç geçirmezsen kristaller bozulmaz, temperli kalır.
ganache | Bekle, sonra karıştır :: Sıcak kremayı çikolatanın üstüne dök, 1-2 dakika dokunma, sonra ortadan başlayarak karıştır. Daha pürüzsüz sonuç için el blenderı kullan.
seker-asamalari | Termometre :: Soğuk su testleri yerine dijital termometre al. Şeker işindeki hataların çoğu ortadan kalkar.
jole | Agar daha affedicidir :: Agar oda sıcaklığında donar, buzdolabı beklemez. Jöle bozulursa yeniden eritip dökebilirsin.
kabartici | Ters krema yöntemi :: Unu, şekeri ve kabartıcıyı yumuşak tereyağıyla kum gibi karıştır, sonra sıvıları ekle. Kek daha ince gözenekli olur ve fazla çırpmaya daha az duyarlıdır.
dondurma | Makinesiz dondurma :: 400 ml krema kat kat çırpılıp bir kutu (yaklaşık 400 g) şekerli kondanse sütle katlanır, dondurulur. Şekerli sütün şekeri buz kristalini küçük tutar.
dondurma | Robotta sorbe :: Meyveyi parçalayıp dondur, servis anında robotta şurupla çek. Makine gerektirmez.
yufka-acma | Hazır yufka akıllıca :: Hazır yufka börek ve tatlı için meşru bir kısa yoldur. Asıl farkı yağın ve fırının doğruluğu yaratır.
salamura | Ölçülü poşet :: Kuru salamuralı eti fermuarlı poşette dolaba koy. Tuz eşit dağılır, kap gerekmez.
laktik-ferment | Su dolu poşet ağırlık :: Sebzenin üstüne %2 tuzlu suyla doldurulmuş fermuarlı poşet koy. Hem ağırlık yapar hem havayı keser; poşet sızsa da salamura bozulmaz.
laktik-ferment | Toplam ağırlığı tart :: Kavanozu teraziye koy, sebze ve suyu ekle, toplamın %2'si kadar tuz koy. Hesap yapmadan doğru oran.
sirke-tursu | Kaynar sıvıyı dök :: Hızlı turşu için sebzeyi kavanoza koy, kaynar sirke karışımını üstüne dök, kapat. Soğuyunca kullanılabilir.
yogurt-peynir | Fırın lambası :: Mayalanan yoğurdu kapalı fırında yalnızca lamba açıkken beklet; ortam 40 °C civarında kalır. Termos da aynı işi görür.
kurutma-toz | Fırın kapağını arala :: Kurutucu yoksa fırını en düşük derecede, kapağı tahta kaşıkla aralık bırakarak kullan.
kurutma-toz | Otu 10 saniye blanşe et :: Ot yağı yapmadan önce otu 10 saniye kaynar suya batırıp buza al, sık. Yağın yeşili günlerce kahverengiye dönmez.
sous-vide | Su çekme yöntemi :: Vakum makinesi yoksa fermuarlı poşeti suya yavaşça batır, su basıncı havayı dışarı itsin, poşeti su yüzeyinin hemen üstünde kapat.
sous-vide | Termos kutu :: Kısa pişirmelerde (somon, biftek) sıcak suyu ve poşeti termos ya da soğutucu kutuya koy, birkaç kez sıcaklığı termometreyle kontrol et. Alet almadan sabit ısı denersin.
kopuk-sifon | El blenderıyla hava :: Lesitinli ya da sütlü sıvının yüzeyinde el blenderını eğik çalıştır, köpüğü kaşıkla al. Sifon gerekmez.
vakum-demleme | Düdüklü tencere :: Fondun en kolay yolu düdüklüdür: 1,5 saatte berrak ve jelatinli tavuk fondu.
hizlanma | Temizleyerek pişir :: Bekleyiş anlarında (su kaynarken, fırın ısınırken) bir kap yıka, tezgâhı sil. Yemek bitince mutfak da bitmiş olur.
hizlanma | Çöp kâsesi :: Tezgâha büyük bir kâse koy, kabukları oraya at. Her kabuk için çöpe yürümek dakikalar kaybettirir.
mise-en-place | Tek tepsi :: Bir yemeğin bütün hazırlığını tek tepside topla. Ocağa giderken tepsiyi götürürsün, hiçbir şey unutulmaz.
mise-en-place | Ölçme kapları yerine küçük kâseler :: Malzemeyi tarifteki sırayla küçük kâselere ölç, sonra yalnızca sırayla dök.
tabaklama | Sıkma şişesi :: Sos ve püreleri sıkma şişesine koy. Nokta, çizgi ve küçük havuzlar kaşıkla yapmaktan çok daha temiz ve hızlıdır.
tabaklama | Halka kalıp :: Pilav, tartar ve salatayı halka kalıba bastırıp çıkar. En az emekle düzgün yükseklik verir.
tabaklama | Kaşıkla sürme :: Bir kaşık püreyi tabağa koy, kaşığın arkasıyla bastırıp tek hareketle çek. En kolay ve en çok işe yarayan tabak zemini budur.
maliyet | Bütün tavuk ve hesap tablosu :: Bütün tavuk al, parçala; malzeme fiyatlarını bir tabloya bir kez gir. Sonraki her tarif saniyede hesaplanır.
kitap-okuma | Fotoğrafla aktar :: Okuduğun sayfanın fotoğrafını Defter'deki "Kitap ya da yazı aktar" ile yükle; notlara kendiliğinden ayrılsın.
turk | Salçayı kavurup sakla :: Salçayı zeytinyağıyla kavur, kavanoza bas, üstünü yağla kapat, dolapta tut. Her yemekte kavurma adımını atlarsın.
turk | Mantı ve dolmayı dondur :: Mantıyı unlanmış tepside tek tek dondur, sonra poşete al. Sarma ve dolmayı pişirmeden dondurabilirsin.
fransiz | Bileşik tereyağı :: Tereyağını kıyılmış ot, sarımsak ve limon kabuğuyla yoğur, rulo yap, dondur. Bir dilim, ızgaranın sosu olur.
italyan | Parmesan kabuğu :: Parmesan kabuklarını dondurucuda biriktir, çorba ve sosa at, sonda çıkar. Bedava umami.
italyan | Rendelenmiş domates :: Domatesi ikiye bölüp kesik yüzünden rendele; kabuk elinde kalır. Kaynatıp soymadan çiğ ya da pişmiş sos.
japon | Soğuk dashi :: 1 litre suya 10 g kombu ve 1 kuru shiitake koy, gece boyu dolapta beklet, süz. Ocak gerektirmez.
japon | Hazır dashi granülü :: Gündelik miso çorbasında hazır dashi meşru bir kısa yoldur. Farkı öğrenmek için yine de gerçeğini bir kez yap.
cin | Sos kavanozu :: Sık kullandığın tatlı-ekşi ya da soya-sarımsak sosunu büyükçe hazırlayıp dolapta tut; wok yemeği 10 dakikaya iner.
hint | Soğan-zencefil-sarımsak macunu :: Üçünü robotta biraz yağla macun yap, buz kalıbında dondur. Her köride en uzun hazırlık adımı ortadan kalkar.
hint | Masalayı toplu kavur :: Uzun kavrulan soğan-domates masalasını büyük tencerede yap, porsiyonlayıp dondur.
tay | Köri macununu dondur :: Havanda dövdüğün macunu buz kalıplarına koy. Bir küp, iki kişilik köri.
kore | Kimchi suyu :: Kimchi kavanozunun suyunu atma; pilav, güveç ve sos için hazır ekşi-acı çeşnidir.
meksika | Konserve chipotle :: Adobo soslu konserve chipotle biberi, tütsülü-acı tadı saniyede verir.
levant | Kabuksuz humus :: Konserve nohudu yarım çay kaşığı karbonatlı suda 15-20 dakika kaynat. Kabukları kendiliğinden ayrılır, humus ipek gibi olur.
fas | Hazır ras el hanout ve harissa :: İyi bir hazır karışımla başla, sonra kendi karışımını kur.
yunan | Ahtapotu dondur :: Taze ahtapotu bir gece dondurup çözmek, döverek yumuşatmanın yerini tutar.
amerikan-bbq | Fırında brisket :: Duman yoksa döşü 120 °C fırında pişir, çeşniye tütsülü pul biber ekle. Bark için ilk saatleri kapaksız geçir.
denaturasyon | Hedefin biraz altında çıkar :: Proteinin geri dönüşü yoktur. Anlık termometreyle hedeften 2-4 °C önce ateşten almak, aşırı pişmeyi önlemenin en kolay yoludur.
tat-aroma | Umami kaşığı :: Yavan kalan tencereye bir çay kaşığı soya sosu, birkaç damla balık sosu ya da bir kaşık rendelenmiş parmesan ekle. Kendi tadı belli olmaz, yemek derinleşir.
tasinan-isi | Erken çıkar, beklet :: Biftekte 3-4 °C, büyük rostoda 6-8 °C erken çıkar. Pişmeyi dinlenme bitirir, sen bu sürede sosu yaparsın.
su-aktivitesi | Yumuşayanı fırında canlandır :: Nem çekmiş kraker, cips ya da kızarmış ekmeği 150 °C fırında 5 dakika tut; soğuyunca yeniden çıtır olur.
cartouche | Katlayarak kes :: Yağlı kâğıdı ikiye, sonra üçgen hâlinde birkaç kez katla. Ucunu tencerenin ortasına koy, kenarın hizasından kes, ucu biraz kırp. Açınca delikli daire hazırdır.
kurleme | Gravlax ile başla :: Somon filetoyu eşit tuz-şeker karışımıyla kapla, ağırlık koy, dolapta 24-48 saat beklet. Kürlemenin en kolay girişidir. Tuz paraziti güvenle öldürmez: önce -20 °C'de en az 24 saat dondurulmuş balık kullan.
koji-garum | Beyaz miso marinasyonu :: Shio koji yoksa beyaz misoyu biraz mirin ve suyla aç, balık ya da tavuğa sür, birkaç saat beklet. Benzer enzim ve umami etkisini verir.
jellestiriciler | Ksantanı yağda aç :: Ksantanı az yağla ya da şekerle karıştırıp sonra sıvıya ekle; topaklanmaz. Ölçü için ucuz bir 0,01 g hassas terazi al.
kurelestirme | Agar incisi :: Agarlı sıcak sıvıyı damlalık ya da şırıngayla buz gibi soğuk yağa damlat; damlalar inerken jöleleşip inci olur. Süz, durula. Kimyasal banyo gerekmez.
sivi-azot | Buz süzmesi sabır ister, emek istemez :: Jelatinli suyu dondur, süzgeçte dolapta erit; makine olmadan kristal berraklığı elde edersin.
kendini-egitme | Üç cümle kuralı :: Her pişirmeden sonra Defter'e üç cümle yaz: ne yaptım, ne oldu, bir dahaki sefere ne değişecek. Bir dakika sürer, yılda yüzlerce ders birikir.
damak-egitimi | Hep iki kaşık :: Bir şey eklediğinde önce iki kaşık ayır: birine ekle, diğerine ekleme, yan yana tat. Farkı hemen duyarsın, tencereyi riske atmazsın.
servis-brigad | Fişleri zaman sırasına diz :: Siparişleri geliş sırasına göre soldan sağa as; her tabak çıkınca fişi çek. Kafanda sıra tutmazsın.
menu-yazimi | Bir malzeme, üç tabak :: Menüde her malzemeyi en az iki üç yemekte kullan. Sipariş, hazırlık ve fire birlikte azalır.
staj | İlk gün için hazırlıklı git :: Bıçağın keskin, önlüğün ve defterin yanında olsun; mutfağın menüsünü önceden incele. İlk gün öğrenmeye ayıracağın zaman artar.
mutfak-ogrenme | Beş ürünlük kiler :: Yeni bir mutfağa başlarken önce o mutfağın en temel beş ürününü al. Gerisini tarifler istedikçe ekle.
eslestirme | Mevsime bak :: Aynı mevsimde ve aynı yerde yetişen malzemeler genellikle birlikte iyidir. Emin değilsen pazarda yan yana duranlara bak.
sorun-cozme | Kaşıkta dene :: Kurtarma fikrini önce bir kaşık ya da küçük kâsede dene. İşe yararsa tencereye uygula.
ispanyol | Bask cheesecake :: Yanması ve çatlaması istenen tek cheesecake: kalıba kâğıt bastır, 220-240 °C'de üstü koyulaşana dek pişir. Ben-mari ve dikkat gerektirmez.
nordik | Limon yerine sirke ve turşu suyu :: Kuzey mutfağının asidini taklit etmek için meyve sirkesi ve turşu suyunu kullan. Ekzotik malzeme gerekmez.
peru | Blenderda leche de tigre :: Lime, balık kırpığı, sarımsak, zencefil, kereviz sapı ve buzu blenderda 20 saniye çek, süz. Ceviche'nin sosu dakikalar içinde hazır.
`);

V('kolay', String.raw`
# kolay-hazirlik | Hazırlıkta kısa yollar | kısa yol, püf noktası, pratik yöntem | 1 | kase:Sarımsak#f3ead2;Zencefil#ecd9a0;Domates#d8432b;Nar#b01f3c;Limon#f1d94b;Ot#4d8a3a | kitchen prep hacks garlic ginger pomegranate
> Malzeme hazırlığının en uzun süren işlerini kısaltan, sonucu bozmayan yöntemler.
Kısa yol, emeği azaltırken sonucu korumalıdır. Sonucu bozan kestirme, zamanı yalnızca başka bir yere taşır. Bu sayfadaki her yöntem profesyonel mutfaklarda da kullanılır.
* Sarımsağı iki kâsede çalkala :: Dişleri ayır, iki metal kâseyi ağız ağıza kapatıp 15-20 saniye kuvvetle salla. Kabukların çoğu kendiliğinden ayrılır.
* Bıçağın yanıyla ez :: Sarımsağı bıçağın düz yüzüyle bastırıp ez; kabuk çatlar ve kolay çıkar. Kıyacaksan zaten ezilmiş olur.
* Zencefili kaşıkla soy :: Kaşığın kenarıyla kazımak, kabuğu atıp eti korur ve girintilere girer.
* Zencefili dondur :: Bütün zencefili dondurucuda sakla, donukken mikro rendeyle rendele. Lifsiz rendelenir, hiç bozulmaz.
* Narı kaşıkla vur :: Narı ikiye böl, kesik yüzü avucuna, altına kâse; kabuğun üstüne tahta kaşıkla vur. Taneler kâseye dökülür.
* Mısırı kalıpta sıyır :: Koçanı ortası delik kek kalıbının ortasına dik yerleştir, bıçakla aşağı sıyır. Taneler kalıbın içinde toplanır.
* Çeri domatesi iki kapak arasında kes :: Domatesleri iki düz kapak ya da tabak arasına diz, üstteki kapağa hafif bastırıp aradan uzun bıçakla tek hamlede kes.
* Domates kabuğu :: Altına X çiz, 15-30 saniye kaynar suda tut, buza al. Kabuk elle soyulur.
* Otları buz kalıbında dondur :: Kıyılmış otu zeytinyağıyla buz kalıbına doldur, dondur. Pişen yemeğe doğrudan at.
* Avokado ve mangoyu kirpi kesimi :: Yarım avokado ya da mango yanağını kabuğundan kesmeden ızgara gibi çiz, kabuğu ters çevir, kaşıkla al.
* Kabak ve patlıcanı tuzla :: Dilimleri tuzlayıp 20-30 dakika süzgeçte beklet, kurula. Kızartırken daha az yağ çeker.
! En büyük kısa yol iyi bir bıçak ve doğru tutuştur. Bütün diğer hileler onun yanında küçük kalır.
? Bu hafta sarımsak soymanın üç yolunu kronometreyle dene: tırnakla, kâsede, bıçakla ezerek.

# kolay-saklama | Önceden hazırla, dondur, sakla | toplu pişirme, meal prep, dondurma kalıbı, hafta sonu hazırlığı | 1 | cubuk:Fond 6;Domates sosu 6;Pişmiş bakliyat 6;Pesto 4;Bileşik tereyağı 3;Çiğ hamur 3 | batch cooking freezer prep chef tips
> Bir kez emek, birçok yemek: hafta içi yemeklerinin en yavaş adımlarını önceden bitirmek.
Restoran mutfağı da böyle çalışır: servis anında yalnızca birleştirme ve son pişirme yapılır. Ev mutfağında da hafta sonu iki saatlik hazırlık hafta içini kurtarır. Çizimdeki sayılar dondurucuda yaklaşık kaç ay iyi kaldıklarıdır.
* Buz kalıbı küpleri :: Fond, domates sosu, ot yağı, köri macunu ve limon suyunu buz kalıbında dondur, sonra poşete al. Tam ihtiyacın kadarını çıkarırsın.
* Düz poşet :: Kıyma, sos ve çorbayı poşette yassı dondur. Dakikalarda çözülür ve kitap gibi dik dizilir.
* Tek tek dondur, sonra topla :: Köfte, mantı, meyve ve kurabiye hamurunu tepside aralıklı dondur, sonra poşete koy. Birbirine yapışmaz.
* Yarım pişmiş garnitür :: Sebzeleri blanşe edip kurula, kutulara koy. Akşam yalnızca tavada 2 dakika.
* Tahıl stoğu :: Bulgur, pirinç ve kinoayı bir kerede pişir, sığ kapta hızla soğut; dolapta 3-4 gün dayanır, kızarmış pilav ve salata için hazırdır.
* Sos tabanları :: Kavrulmuş soğan, sofrito, masala gibi uzun süren tabanları büyük tencerede yap, porsiyonla.
* Etiketle :: Her kaba ne olduğunu ve tarihi yaz. Dondurucudaki tanımsız kutu, atılan kutudur.
- Sıcak yiyeceği hemen dondurucuya koymak :: önce sığ kapta hızla soğut; dondurucu yükü azalır, diğer ürünler çözülmez.
! Dondurucunda bir "temeller" rafı olsun: fond, sos tabanı, pişmiş bakliyat, hamur. On beş dakikada iyi bir akşam yemeği bu raftan çıkar.
? Bu hafta sonu bir fond, bir domates sosu ve bir bakliyat pişirip dondur. Hafta içi kaç dakika kazandığını yaz.

# kolay-temizlik | Temizlik ve düzen | temizlik, bulaşık, yanmış tencere, döküm bakımı, koku | 1 | istasyon | kitchen cleaning hacks burnt pan
> Mutfağı yemekten sonra değil, yemekle birlikte temizlemek ve zor lekeyi emek yerine kimyayla çözmek.
* Temizleyerek pişir :: Su kaynarken, et dinlenirken bir kap yıka. Bulaşık yığılmadan biter.
* Yanmış tencere :: Dibi örtecek kadar su ve 1-2 kaşık karbonat koy, 10 dakika kaynat, ılınınca tahta spatulayla kazı. Ovmak gerekmez.
* Yapışkan tava :: Tava daha sıcakken biraz su dök; buhar yapışığı çözer. Kurumuş kirden çok daha kolay çıkar.
* Döküm tava :: Sıcakken suyla durula, iri tuzla ovala, ocakta kurut, ince yağ sür.
* Ahşap tahta :: Limon ve iri tuzla ovala, durula, dik kurut. Ayda bir mineral yağ sür.
* Soğan ve balık kokusu :: Ellerini soğuk suda paslanmaz çeliğe sür; tahtayı limon ya da sirkeyle sil.
* Rendeye yapışan :: Rendeyi hemen ya da kullanmadan önce yağlanmış hâlde kullan; peynir ve limon kabuğu için yarım patatesle rendeyi sil.
* Mikrodalga :: Bir kâse su ve limon dilimini 3-4 dakika kaynat, 2 dakika kapağı açma, sil.
* Bez sistemi :: Bir bez kuru (sıcak tutmak için), bir bez nemli (silmek için). Hiçbir zaman ıslak bezle sıcak tencere tutma; buhar yakar.
! Temiz tezgâh hızın ön koşuludur. Usta aşçının tezgâhı servis ortasında bile boş görünür.
? Bir akşam yemeği boyunca "temizleyerek pişir" kuralını uygula, sonunda kalan bulaşığı say.

# kolay-olcu | Terazisiz ve termometresiz | göz kararı, el kararı, ölçüsüz, yaklaşık ölçü | 1 | cubuk:Tutam tuz 1;Çay kaşığı tuz 6;Yemek kaşığı un 8;Yemek kaşığı su 15;Avuç pirinç 40;Avuç ıspanak 25 | cooking without measuring guide
> Alet yokken güvenle iş görmek için duyuları ve yaklaşık ölçüleri kullanmak.
Çizimdeki değerler yaklaşık gram karşılıklarıdır; elden ele değişir. Hamur ve pastanede terazi yerine hiçbir şey geçmez, ama tencere yemeğinde duyuların yeterlidir.
* Su testi :: Tavaya düşen su damlası boncuk gibi yuvarlanıyorsa tava yaklaşık 190 °C ve üstündedir.
* Tahta çubuk testi :: Kızartma yağına batırılan tahta çubuğun çevresinde düzenli kabarcık çıkıyorsa yağ 165-175 °C civarındadır.
* Su yüzeyi :: Kıpırdama poşe, gülümseyen kabarcık tıkırdama, sert hareket kaynamadır.
* Parmak boğumu yöntemi :: Tencere pilavında pirincin üstüne, işaret parmağının ilk boğumuna kadar su koyma alışkanlığı uzun taneli pirinçte işe yarar. Bedeli: tencere genişliğine göre şaşar.
* El testi :: Izgara üstünde 10 cm'de elini 2 saniye tutabiliyorsan çok sıcak, 4-5 saniye orta, 8 saniye düşük ateştir.
* Ses ve koku :: Sotede tiz cızırtı doğru, fokurtu fazla sudur. Fındık kokusu doğru, acı koku yanıktır.
* Tat, sonra ekle :: Tuz ve asitte her zaman önce az koy. Eklenen geri alınmaz, eksik tamamlanır.
- Tavuk, kıyma ve deniz ürününde göz kararı :: güvenlik konusunda tahmin olmaz. Ucuz bir anlık termometre al.
! Terazisiz yaşamak bir beceridir, terazisiz pastacılık değildir. Pastada ölçü, tarifin kendisidir.
? Bir hafta boyunca tuzu önce elle koy, sonra tart. Tahminin ile gerçek arasındaki farkı deftere yaz.

# kolay-aletler | Aletlerden en çok verimi almak | el blenderı, robot, düdüklü tencere, mutfak makası, mikro rende, termometre | 1 | cubuk:Ocak fondu 100;Düdüklü fond 25;Ocak nohudu 100;Düdüklü nohut 30;Ocak braise 100;Düdüklü braise 35 | best kitchen tools time saving
> Birkaç doğru aletle en uzun işler kısalır. Çizimde düdüklü tencerenin süreyi ocağa göre yüzde kaça indirdiği gösteriliyor.
* Anlık termometre :: Et, yağ, şeker, ekmek ve kremada tahmini ortadan kaldırır. Mutfağı en çok kolaylaştıran tek alettir.
* Dijital terazi :: Ölçü kabı yıkamazsın; kâseyi teraziye koy, sıfırla, ekle.
* El blenderı :: Çorba tencerede, mayonez kavanozda, sos tavada çekilir; blender ve aktarma derdi biter.
* Robot :: Hamur, pesto, kıyma, kaba doğrama. Süzülecek her sebzede bıçak yerine kullanılabilir.
* Düdüklü tencere :: Fond, bakliyat, braise ve risotto süresini yarıdan fazla kısaltır.
* Mutfak makası :: Tavuk sırtı, ot, pastırma, pizza ve kurutulmuş biber. Bıçaktan hızlı ve güvenlidir.
* Mikro rende :: Limon kabuğu, sarımsak, zencefil, parmesan, muskat. Kıymaktan hızlı ve daha ince.
* Y soyacak :: Sebzeyi düz soyacaktan iki kat hızlı soyar; şerit ve julienne için de kullanılır.
* Tel ızgaralı tepsi :: Dinlendirme, kurutma, kızartma süzme ve fırınlama için tek tepsi.
- Tek iş yapan aletler :: avokado dilimleyici, sarımsak presi gibi aletler çekmecede yer kaplar. Aynı işi bıçak ve rende yapar.
! Pahalı alet değil, sık kullandığın alet kazandırır. Bir aleti üç ay içinde on kez kullanmadıysan ona ihtiyacın yoktur.
? Termometreyle bir hafta boyunca pişirdiğin her et ve yağı ölç. Tahminlerinin ne kadar şaştığını not et.

# kolay-restoran | Evde restoran etkisi veren kısa yollar | restoran sırrı, son dokunuş, bitiriş | 2 | kase:Pul tuz#f4f1ea;Limon#f1d94b;Tereyağı#f4d35e;Ot yağı#4d8a3a;Turşu soğan#b54a7a;Kızarmış kırıntı#c98f4a | restaurant finishing tricks at home
> Restoran tabağını evden ayıran şeylerin çoğu karmaşık teknik değil, son bir dakikadaki küçük dokunuşlardır.
* Son tereyağı :: Tava sosunu ateşten alınca bir parça soğuk tereyağıyla salla. Parlaklık ve gövde gelir.
* Son asit :: Servisten hemen önce birkaç damla limon ya da sirke. Yemek "uyanır".
* Pul tuz :: Kızarmış et ve sebzenin üstüne son anda iri pul tuz, hem çıtırtı hem lezzet patlaması verir.
* Kızarmış kırıntı :: Bayat ekmeği zeytinyağı, sarımsak ve limon kabuğuyla tavada kızart (pangrattato). Makarna, salata ve sebzeye çıtırlık katar.
* Hızlı turşu soğan :: İnce kırmızı soğanı 20 dakika sirke-şeker-tuzda beklet. Ağır her tabağı dengeler.
* Ot yağı ya da gremolata :: Bir kaşık yeşil, kahverengi tabağı canlandırır.
* Isıtılmış tabak :: Sıcak yemeği 60-70 °C'de tutulan tabakta servis et; yemek daha uzun sıcak ve lezzetli kalır.
* Az ve yüksek :: Tabağın tamamını doldurmak yerine ortada yükseklik kur, kenarları boş bırak.
! Bu kısa yollar temel tekniğin yerini tutmaz; iyi pişmiş yemeği parlatır, kötü pişmiş yemeği kurtarmaz.
? Her zamanki bir yemeğini iki tabakta sun: biri olduğu gibi, diğeri son tereyağı, asit ve pul tuzla. Aileye kör tattır.

# kolay-misafir | Kalabalığa kolay pişirmek | misafir yemeği, davet, kalabalık, sıcak tutma | 2 | firin:rosto | cooking for a crowd make ahead tips
> Kalabalık sofrada hedef, son saate yalnızca ısıtma ve tabaklama bırakmaktır.
* Önceden yapılabilenleri seç :: Braise, güveç, zeytinyağlılar, salata sosları, tatlılar bir gün önceden hazır olabilir; çoğu daha da iyileşir.
* Fırını çalıştır :: Tencere başında beklemek yerine tepsi yemeklerini seç. Bir fırın, dört göz ocaktan çok iş görür.
* Geriye doğru plan :: Servis saatinden geriye doğru dakika dakika yaz: et ne zaman fırına, sebze ne zaman tepsiye, sos ne zaman ocağa.
* Sıcak tutma :: Pişen yemekleri 65-80 °C fırında kapaklı tut. Kızartmaları kapaksız tel ızgarada tut ki yumuşamasın.
* Oda sıcaklığı yemekleri :: Menünün yarısı oda sıcaklığında güzel olan yemeklerden olsun: zeytinyağlılar, salatalar, mezeler.
* Bir sürpriz yeter :: Bilmediğin bir tarifi davet günü deneme. Bir yeni tabak, geri kalanı ezbere bildiklerin.
* Yardım istasyonu :: İçecek ve buzu mutfak dışına koy; mutfağa giren kalabalık azalır.
! Misafir yemek tarifini değil ortamı hatırlar. Ev sahibi sakin, yemek sıcak ve yeterliyse sofra başarılıdır.
? Bir sonraki davette zaman planını yazıp dolaba as; gerçek saatleri yanına not et.
`);
