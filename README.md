# EkoVadi — UNESCO-SEMEP Çevre ve Geri Dönüşüm Oyunu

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
- **Fare ile tıkla / basılı tut:** Karakterini istediğin yöne hareket ettir.
- **Fare tekerleği:** Yakınlaştır / uzaklaştır.
- **İsteğe bağlı klavye:** `WASD` veya Ok tuşları.
- **Geri Dönüşüm:** Tüm atıkları ve o levelin ek görevlerini bitirdiğinde, parlayan ışık sütunuyla işaretlenen **Geri Dönüşüm Noktasına** git; çöpler Sıfır Atık renklerine göre kendi kutularına uçar.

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
