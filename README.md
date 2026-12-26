# EkoVadi · UNESCO-SEMEP (v1.11.0)

Su, ekosistem ve teknoloji temalı, tarayıcıda çalışan üç boyutlu bir geri dönüşüm oyunu. Beş bölüm boyunca 140 atığı topla, vadiyi canlandır ve her bölümün sonunda atıkları geri dönüşüm merkezine götür.

## Çevrimdışı oynamak

- **Proje klasöründe** `index.html` dosyasını WebGL destekli güncel bir tarayıcıda aç. Kurulum ve internet gerekmez. `assets/`, `vendor/`, `navigation.js`, `wildlife.js` ve `style.css` aynı dizinde kalmalı.
- **Tek dosya olarak paylaşmak için** proje kökünde `python3 tools/build-offline.py` çalıştır. Oluşan `dist/ekovadi-offline.html` tüm görselleri, yazı tiplerini, oyun kodunu ve lisansları içerir. Bu dosya tek başına taşınabilir. Python sadece dosyayı oluştururken gerekir.
- **Telefonda** yerel HTML dosyasını açabilen bir tarayıcı kullan. Dosya önizleme uygulamaları JavaScript çalıştırmayabilir. HTTPS üzerinden barındırılan klasör sürümünü ilk kez internetle açıp dosyaların yüklenmesini bekledikten sonra aynı tarayıcıda aynı adrese çevrimdışı dönebilirsin. Site verileri silinirse yeniden bağlantı gerekir.

Yerel bir sunucuda denemek için proje klasöründe `python3 -m http.server 8000 --bind 127.0.0.1` çalıştırıp [oyunu aç](http://127.0.0.1:8000/). Sunucu üzerinden çevrimdışı önbellek HTTPS veya localhost üzerinde hizmet çalışanı (service worker) desteği gerektirir. Tek dosyalık sürüm hizmet çalışanı kullanmaz.

## Oynanış

| İşlem | Telefon veya tablet | Bilgisayar |
| --- | --- | --- |
| Yürü | Zemine dokun veya sağ alttaki yön çubuğunu sürükle | Tıkla, sürükle veya WASD / ok tuşlarını kullan |
| Yakınlaş ve uzaklaş | İki parmağınla açıp kapat | Fare tekerleğini çevir |
| Haritayı aç | Sol alttaki haritaya dokun | Haritaya tıkla veya M tuşuna bas |
| Duraklat | Sağ üstteki duraklat düğmesine dokun | Duraklat düğmesine tıkla veya Esc tuşuna bas |

Atıklar ve görevler yaklaştığında etkinleşir. Haritada renkli daireler atıkları, elmaslar ek görevleri, yeşil merkez geri dönüşüm noktasını gösterir. Bir hedef seçtiğinde karakterin engellerin çevresinden yürür ve nehri köprülerden geçer. Yön çubuğu veya klavye ile istediğin anda rotadan çıkabilirsin.

**Kamera** karakteri arkadan, izometriğe yakın 35° açıyla yukarıdan takip eder. Yakınlaştıkça ufka doğru alçalır, uzaklaştıkça yükselir. Yürürken gittiğin yönü biraz daha fazla gösterir. Dikey telefonlarda iki kıyıyı da görebilmen için kamera biraz daha uzaktan ve geniş açıyla bakar. Ekranı çevirdiğinde kadraj otomatik ayarlanır.

**Görevler tamamlandı!** Son atık çantaya girip tüm görevler bitince ekranda **Şimdi merkeze git** düğmesi belirir. Dokununca karakter geri dönüşüm merkezine yürür.

**Vadi adımlarına karşılık verir.** Yürürken çimenler ve çiçekler iki yana eğilip arkandan yeniden doğrulur. Adımların kuru toprakta toz kaldırır, su kenarında damla sıçratır. Hareketi azalt ayarı açıksa bu efektler görünmez.

**Doğru kutuyu seç.** Yalnızca ilk bölümde, merkezde çantandan beş atık sırayla çıkar. Alttaki düğmelerden veya vadideki kutulardan doğru olanı seç. Klavyede 1–5 tuşları da çalışır. İlk denemede doğru seçim 10 ek puan kazandırır. Yanlış seçim puan kaybettirmez: ilkinde atığın malzemesini öğrenirsin, ikincisinde doğru kutu parlar. Kalan atıklar sonra kendiliğinden kutularına gider. Bu görevde süre işlemez ve yıldızlar etkilenmez. Sonraki bölümlerde merkeze gelince çantandaki bütün atıklar kendiliğinden doğru kutulara boşalır.

**Vadide ne değişti?** Atıkları teslim ettikten sonra altı saniye boyunca aynı yeri bölümün başındaki ve sonundaki hâliyle görürsün. **Geç** düğmesi veya Esc seni sonuçlara götürür. **Değişimi tekrar izle** ile sahneyi yeniden izleyebilirsin. Puan ve ilerleme yalnızca teslimatta kaydedilir. Hareketi azalt ayarı açıksa sahne iki görüntü arasında doğrudan geçiş yapar.

**Yıldızlar ve bölümler** · Her bölümde üç yıldız vardır: bölümü bitirmek, art arda 6 atık toplamak ve hedef sürenin altında kalmak. Süre dolunca bölüm bitmez, yalnızca o yıldız kazanılmaz. İlk bölümü bitirince açılış ekranında ve duraklatma menüsünde **Bölümler** düğmesi belirir. Bitirdiğin bölümleri buradan yeniden oynayabilirsin. Tekrarlar kayıtlı hikâyeni ve puanını değiştirmez.

**Müzik ve ses** · Oyun başladığında EkoVadi için Sound ile hazırlanan 96 saniyelik enstrümantal *Vadi Esintisi* düşük sesle çalar. Duraklatma menüsünden müzik ve efektleri ayrı ayrı açıp kapatabilirsin. Hoparlör düğmesi o oturumdaki seçimlerini koruyarak tüm sesleri birlikte yönetir.

Menüler, rota seçimi, seri bonusu, merkeze dönme zamanı ve bölüm sonundaki değişimler için kısa sesler kullanılır. Web Audio ile üretilen efektlere Sound ile hazırlanan kısa dokunuş, damla ve hışırtı sesleri eşlik eder. Bu kayıtlar (`assets/feedback.mp3`) tek dosyalık sürüme ve çevrimdışı önbelleğe dahildir. Proje klasöründen `index.html` doğrudan açıldığında tarayıcının yerel dosya erişim kısıtları nedeniyle efektlerin yalnızca Web Audio katmanı çalar.

**Vadideki canlılar** · Çayır yeşerdikçe çiçeklerin çevresinde kelebekler belirir. Vadi canlandıkça daha çok kırlangıç görebilirsin. İkinci bölümde son plastik şişeyi aldığında balıklar yüzmeye başlar ve sonraki bölümlerde derede kalır. Hareketi azalt ayarı açıksa canlıları sabit görürsün.

**Vadi sesleri** · Adımlar yürüyüş hızını izler. Çimde ve ahşap köprüde farklı sesler duyulur. Su sesi dereye yaklaştıkça belirginleşir. Vadi yeşerdikçe yaprak hışırtısı artar ve aralıklı kuş sesleri duyulur. Duraklatma menüsündeki **Efektler** düğmesi doğa seslerini ve oyun efektlerini birlikte kontrol eder. Müziği kapatıp yalnızca vadiyi dinleyebilirsin.

**Dereyi temizlemek için** ikinci bölümde suyun üstündeki şişeye veya haritadaki sarı noktasına dokun. Karakterin kıyıya yürür ve şişeyi otomatik olarak toplar. Kendin de kıyıya yaklaşabilirsin. Dere sayacındaki 5 şişe, bölümdeki 24 atığın içindedir.

Tarayıcı yerel depolamaya izin veriyorsa her bölüm sonunda puan ve sıradaki bölüm cihazda kaydedilir. Yarım kalan bölüm baştan başlar. Kaydı temizlemek için duraklatma menüsünden **Baştan başla** seçeneğini onayla. Son bölümü bitirmek de devam kaydını temizler. Yıldızlar ayrı saklanır ve silinmez.

## Bölümler

| Bölüm | Atık | Hedef |
| --- | ---: | --- |
| 1 · Kurak Başlangıç | 20 | Kağıt, metal ve cam topla |
| 2 · Su Damlası | 24 | Deredeki 5 plastik şişeyi kıyıdan topla |
| 3 · Filizlenen Ekosistem | 28 | 5 fidan dik |
| 4 · Güneş ve Teknoloji | 32 | 4 güneş sensörünü aç |
| 5 · Dirençli Yaşam Alanı | 36 | 3 rüzgâr türbinini çalıştır |

Mavi kağıt kutusu 10, gri metal 15, yeşil cam 20, sarı plastik 15 ve kırmızı elektronik atık 25 puan kazandırır. Seri toplama üçüncü atıktan itibaren 5 ek puan verir. Her ayrıştırılan atık 5, ilk bölümde ilk denemede doğru kutu 10, ek görev 50, tamamlanan bölüm 100 puan değerindedir. Çevresel kazanımlar oyun içi temsili değerlerdir.

## Geliştirme

Oyun HTML, CSS ve JavaScript kullanır. Three.js r160 ve Nunito yerel olarak paketlenmiştir. Kaynak adresleri ve dosya özetleri [vendor/sources.json](vendor/sources.json) içinde, ilgili lisanslar [Three.js](vendor/THREE-LICENSE.txt) ve [Nunito](vendor/NUNITO-LICENSE.txt) dosyalarındadır.

Sound ile hazırlanan çim ve ahşap adımları, dere, yaprak ve kuş kayıtları tek bir ses dosyasında birleştirildi. `assets/nature.js`, bu MP3 kaydını ve her sesin saniye cinsinden başlangıç ve süresini içerir. Böylece klasörden doğrudan açılan oyun da kayıtları yerel ağ isteği olmadan çözebilir.

`wildlife.js` her tür için bir Three.js `InstancedMesh` kullanır. Kanatlar ve kuyruklar aynı modelin parçasıdır. Telefon ve bilgisayarda tüm haritada en fazla 2 kırlangıç, 3 kelebek ve 3 balık bulunur. Canlılar var olan oyun döngüsünde güncellenir.

Ağaçlar, çalılar, çiçekler ve taşlar `InstancedMesh` ile çizilir. Diğer nesnelerin parçaları `batchByMaterial` ile malzemeye göre birleştirilir. Kendi başına hareket edecek bir parçaya `userData.keep = true` ver. Atık modelleri bir kez oluşturulur ve bölümler arasında paylaşılır.

Merkezdeki sorular `SORT_ITEMS`, kutu ipuçları `SORT_BINS`, soruların sorulduğu bölüm `SORT_LEVEL` içindedir. Piller gerçek hayatta ayrı atık pil kutularında toplandığı için sorulmaz.

Kare hızı 44'ün altına inerse `tuneQuality` çözünürlüğü kademeli olarak düşürür. Bunun hızı artırmadığı durumda, örneğin pil tasarrufunda, netliği geri alır. İlk bölüm açılış ekranının arkasında hazırlanır.

Klasör sürümü güncellenirken `sw.js` içindeki `RELEASE` değerini değiştir ve yeni yerel dosyaları `ASSETS` listesine ekle. Önce dosyaları, sonra hizmet çalışanını güncelle. Açık oyun sekmeleri kapanınca yeni önbellek devreye girer. Tek dosyalık sürümü kaynaklardan tekrar oluştur.

Açılıştaki kurum görselleri [UNESCO Türkiye Millî Komisyonu](https://www.unesco.org.tr/images/logo.png) ve [TAK Okulları](https://soketakokullari.com/wp-content/uploads/2025/09/TAK-Resmi-Logo.webp) sitelerinden alınmıştır. Logolar ilgili kurumlara aittir. Vadi çizimleri ve elde tutulan dünya görseli bu oyun için yapay zekâ ile üretilmiştir.
