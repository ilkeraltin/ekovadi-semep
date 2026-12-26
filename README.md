# EkoVadi — UNESCO-SEMEP Çevre ve Geri Dönüşüm Oyunu (`v1.2.0`)

**Ana Tema:** *"İklim Değişikliğinde Dirençli Yaşam Alanları için Su, Ekosistem, Teknoloji Odaklı Çözümler"*

Three.js ile tek dosya (`index.html`) olarak geliştirilmiş, tarayıcıda doğrudan oynanabilen izometrik 3D çevre bilinci ve geri dönüşüm oyunu.

## 🚀 Hızlı Çalıştırma / Yayınlama

### 1. Tiny Host (Önerilen — Canlı Web Linki)
1. [tiiny.host](https://tiiny.host/) adresine gidin.
2. `index.html` dosyasını sürükleyip bırakın.
3. Proje adı (ör. `ekovadi-semep`) belirleyip **Publish** butonuna basın.
4. Oluşan bağlantıyı okul sunumlarında ve projede doğrudan paylaşabilirsiniz.

### 2. JSFiddle ile Test Etme
1. [jsfiddle.net](https://jsfiddle.net/) adresini açın.
2. `index.html` dosyasının **tüm içeriğini** kopyalayıp JSFiddle'ın **HTML** paneline yapıştırın (CSS ve JS zaten dosyanın içindedir).
3. **Run** butonuna tıklayarak oyunu hemen test edin.

> **Not:** Three.js `cdn.jsdelivr.net` üzerinden yüklendiği için internet bağlantısı gerekir. Yerel bilgisayarda doğrudan `index.html` dosyasına çift tıklayarak da modern tarayıcılarda (Chrome, Edge, Firefox) oynayabilirsiniz.

## 🎮 Oynanış ve Kontroller
- **Bilgisayar:** Fare ile tıkla / basılı tut (isteğe bağlı `WASD` / Ok tuşları, tekerlek ile yakınlaştır).
- **Mobil / Tablet:** Sağ alttaki sanal **joystick** ile karakterini kolayca yönlendir.
- **Akarsu & Köprüler:** Akarsuyun içinden doğrudan geçilemez; karşı yakaya geçmek için **ahşap köprüleri** kullan.
- **Minimap:** Sol alttaki yuvarlak haritada kalan atık noktaları (türüne göre renkli), ek görev elmasları, köprüler, akarsu ve geri dönüşüm merkezi anlık görünür.
- **Geri Dönüşüm:** Tüm atıkları ve o levelin ek görevlerini bitirdiğinde, parlayan ışık sütunuyla işaretlenen **Geri Dönüşüm Noktasına** git; çöpler Sıfır Atık renklerine göre kendi kutularına uçar.
- **Her Levelde Farklı Harita:** Her bölümde akarsu kıvrımı, köprü konumları, geri dönüşüm merkezi yeri ve çevre yapıları (kütükler/variller → su kuyuları → ahşap kamelya → güneş kubbesi/pergola → eko-yaşam pavyonu) değişir.

## 🌍 5 Level ve Ekosistem Dönüşümü

| Level | Adı | Atık Sayısı | Türler | Ek Görev | Ortam |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **1** | Kurak Başlangıç | 20 | Kağıt, Metal, Cam | — | Gri, tozlu, kuru ağaçlar |
| **2** | Su Damlası | 24 | + Plastik | 💧 3 Su Vanası Aç | Dere yatağı canlanır |
| **3** | Filizlenen Ekosistem | 28 | Kağıt, Metal, Cam, Plastik | 🌱 5 Fidan Dik | Çimenler ve yapraklar yeşerir |
| **4** | Güneş ve Teknoloji | 32 | + E-Atık | ☀️ 4 Güneş Sensörü Aç | Çiçekler, kuşlar, berrak su |
| **5** | Dirençli Yaşam Alanı | 36 | Tüm türler | 💨 3 Eko-Türbin Çalıştır | **Masmavi gökyüzü**, kelebekler, nilüferler |

## ♻ Sıfır Atık Renk Kodları
- **Mavi:** Kağıt (buruşuk not kağıdı, karton kutu, gazete) — +10 puan
- **Gri:** Metal (ezilmiş alüminyum kutu, konserve, metal dişli) — +15 puan
- **Yeşil:** Cam (yeşil/kehribar şişe, cam kavanoz) — +20 puan
- **Sarı:** Plastik (PET su şişesi, kapaklı bardak) — +15 puan
- **Kırmızı:** E-Atık (devre kartı / PCB, pil) — +25 puan
- Ayrıştırma bonusu (+5 / atık), seri toplama bonusu (+5), ek görev (+50) ve level tamamlama bonusu (+100).
