# ⚔️ RPG Savaş Oyunu — OOP Practice (HTML • CSS • JavaScript)

Bu proje, JavaScript ile **Nesne Yönelimli Programlama (OOP)** kavramlarını pratik yapmak için oluşturulmuş basit ama modern bir RPG (Role-Playing Game) savaş oyunudur. Arayüz tamamen **iOS tarzı**, pastel renkli, blur-cam efektli ve modern bir tasarımla geliştirilmiştir.

JS dosyası sabit tutulmuş, tüm görsel iyileştirmeler yalnızca **HTML + CSS** ile yapılmıştır.

---

## 🎮 Özellikler

### ✅ **OOP yapısı (Class Sistemi)**

- `Character` sınıfı: hp, saldırı, savunma, iyileşme, hasar hesaplama.
- `Player` sınıfı:
  - Kritik vuruş (%25)
  - Seviye atlama
  - Stat artışı
- `Enemy` sınıfı:
  - Seviyeye göre otomatik güçlenme
  - Kritik vuruş (%20)

### ✅ **Savaş Sistemi**

- Saldır butonu → tur sırasına göre ilerler.
- İyileşme butonu → sınırlı sayıda (3 kullanımlık).
- Can barları (% olarak animasyonlu).
- Kritik vuruş efektli savaş logları.
- Rakip ölünce yeni bir seviyeye geçiş.

### ✅ **Modern iOS Arayüz**

- iOS Large Title kullanımı.
- Glassmorphism (blur + cam efekti).
- iOS renk paleti (blue, green, red).
- Responsive (mobil/tablet uyumlu).
- Light/Dark Mode otomatik destek.
- Safe-Area uyumlu (iPhone çentikli ekranlar için).

### ✅ **Tamamen Frontend**

- Sadece HTML + CSS + JS
- Harici kütüphane yok
- İndir-aç-oyna yapısı

---

## 📂 Proje Yapısı

project/
│
├── index.html # iOS tarzı arayüz
├── style.css # Cam efektleri, HP barları, iOS UI
├── app.js # Oyun mantığı (Player, Enemy, Game sınıfları)
└── README.md # Bu dosya

---

## 🛠 Teknolojiler

| Teknoloji            | Kullanım                                      |
| -------------------- | --------------------------------------------- |
| **HTML5**            | UI yapısı, düğmeler, can barları              |
| **CSS3**             | iOS tasarım, glassmorphism, responsive layout |
| **JavaScript (ES6)** | OOP mimarisi, sınıflar, savaş mantığı         |

---

## 🚀 Nasıl Çalıştırılır?

1. Bu projeyi indir veya klonla:

   ```bash
   git clone https://github.com/kullaniciadi/rpg-savas-oyunu.git

   ```

2. Proje klasörüne gir:
   cd rpg-savas-oyunu

3. index.html dosyasını tarayıcıda aç:
   • çift tıkla
   veya
   • VSCode kullanıyorsan “Live Server” ile çalıştır

Ek sunucuya ihtiyaç yok → Tamamen lokal çalışır.