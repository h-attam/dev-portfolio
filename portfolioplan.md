# **📘 Portfolio Website Specification Document**

### *For: Hatice Kartal — React-Native & Fullstack Developer*

### *Format: Markdown (Cursor AI uyumlu)*

---

## # **1. Projenin Amacı**

Bu proje, modern UI/UX prensiplerine uygun, kullanıcıların beni ve yeteneklerimi hızlıca tanıyabileceği, temiz, profesyonel ve etkileyici bir portfolyo sitesi oluşturmaktır.
Site, **React / Next.js / TypeScript / TailwindCSS** teknolojileriyle oluşturulacak ve tamamen responsive çalışacaktır.

Kullanıcılar sayfada ilerledikçe **benim kim olduğumu, neler yapabildiğimi ve hangi projelerde yer aldığımı sezgisel olarak** anlayabilmelidir.

---

## # **2. Genel Tasarım & Teknik Gereksinimler**

### **2.1. Teknolojiler**

* **Next.js 14 (App Router)**
* **TypeScript**
* **TailwindCSS**
* **Framer Motion** (animasyon ve geçiş efektleri)
* **React Icons** (ikonlar)
* **Light/Dark Mode** zorunlu

---

### **2.2. Genel Tasarım Karakteri**

* Minimal, sade, modern UI
* Clear typography (Inter veya Poppins)
* Yumuşak animasyonlar
* Akıcı scroll deneyimi
* Bölümler arası belirgin hiyerarşi
* CTA butonları güçlü görünmelidir (Hire Me, View Projects…)

---

### **2.3. Renk Paleti (Tavsiye)**

* **Ana Renk:** #6366F1 (Indigo, modern)
* **Vurgu:** #8B5CF6 (Mor tonları)
* **Arkaplan:** #F9FAFB (light) / #111827 (dark)
* **Metin:** #1F2937 / #E5E7EB

Cursor, gerekli yerlerde daha soft bir palette alternatif verebilir.

---

### **2.4. Animasyonlar**

📌 **Her bölüm hafif fade-up animasyon ile ekran görünür olduğunda belirmeli.**
📌 **Hero section’da typewriter efekti kullanılmalı.**
📌 **Skill kartlarında hover’da büyüme efekti.**
📌 **Proje kartlarında shadow + scale efekti.**
📌 **Sayfa ilk yüklenirken kısa bir loading animation.**
📌 **Navbar scroll sonrası küçülerek yapışmalı (sticky shrinking navbar).**

---

## # **3. Sayfa Yapısı (Sections)**

Site aşağıdaki ana bölümlerden oluşacak:

1. Header / Navbar
2. Hero Section
3. About Me
4. Skills
5. Projects
6. Contact
7. Footer

Her section kendi bileşen dosyasında olmalı.

---

# **4. Bölümlerin Detaylı Gereksinimleri**

---

## ## **4.1. Header / Navbar**

### **İçerik**

* Sol: *Hatice Kartal* yazısı veya minimal logo
* Sağ: Menü butonları

  * Home
  * About
  * Skills
  * Projects
  * Contact
* Mobilde hamburger menu

### **Özellikler**

* Sticky navbar
* Scroll sonrası küçülme animasyonu
* Light/Dark mode toggle
* Smooth scroll

---

## ## **4.2. Hero Section**

### **Amaç**

Kullanıcının beni ilk 3 saniyede tanımasını sağlamak.

### **İçerik**

Başlık (typing effect):

```
React-Native & Fullstack Developer
```

Alt metin (kısa ve güçlü):

```
Modern teknolojilerle kullanıcı dostu, ölçeklenebilir ve etkili çözümler üreten bir yazılım geliştiricisiyim.
```

CTA butonları:

* **Hire Me**
* **View Projects**

Profil fotoğrafı veya 3D illüstrasyon olabilir.

### **Efektler**

* Büyük başlıkta typewriter efekti
* Hafif fade-in + slide animation
* CTA butonlarına hover’da parıltı efekti
* Arkaplanda yumuşak gradient veya particle efekti istenebilir

---

## ## **4.3. About Section**

### **Başlık**

“About Me”

### **İçerik Paragrafı**

Cursor, bu paragrafı olduğu gibi kullanmalıdır:

> Süleyman Demirel Üniversitesi mezunuyum ve React-Native ile Fullstack Development alanında uzmanlaşmış bir yazılım geliştiricisiyim. Tek başıma ve ekip halinde birçok projede aktif rol aldım. Yüksek motivasyona sahip, öğrenmeye ve kendimi geliştirmeye daima açık, ihtiyaçlara yönelik etkili ve sürdürülebilir çözümler üretebilen bir geliştiriciyim. Çalışmalarımda modern yazılım geliştirme araçlarını etkin şekilde kullanıyor; işbirliğine dayalı ortamlarda güçlü iletişim becerilerimle sürece değer katıyorum. Kod yazmak benim için bir tutku ve bu tutkuyu her projede daha ileri taşımayı hedefliyorum.

### **Ek Öğeler**

* Profil fotoğrafı
* CV butonu
* Sosyal medya ikonları

  * GitHub: h-attam
  * Mail: [haticetamdeger@gmail.com](mailto:haticetamdeger@gmail.com)

### **Efektler**

* Görsel girişte yumuşak zoom-in
* Yazılar fade-up

---

## ## **4.4. Skills Section**

### **Başlık**

“Skills & Technologies”

### **Gösterim**

Grid yapısı (4–6 sütun, responsive)

### **Skill Listesi**

* JavaScript
* HTML
* CSS
* Scss
* Sass
* Bootstrap
* React
* Redux
* Git
* GitHub
* Node.js
* Express.js
* MongoDB
* Firebase
* TypeScript
* Unit Test
* React Query
* Next.js
* Lynx.js
* React Native

Cursor: Her skill bir kart veya ikonlu kutu şeklinde verilmeli.

### **Efektler**

* Hover’da scale + shadow
* Section scroll ile görünür olduğunda grid animasyon

---

## ## **4.5. Projects Section**

### **Başlık**

“My Projects”

### **Gösterim**

Modern grid/card yapısı
Her proje kartında:

* Proje ekran görüntüsü
* Proje adı
* Kısa açıklama
* Kullanılan teknolojiler
* GitHub Link
* Live Demo Link (varsa)

### **Not**

Gerçek proje bilgisi girilmezse Cursor **dummy data** ile 3–6 adet proje kartı oluşturmalıdır.

### **Efektler**

* Hover’da kartın hafif büyümesi
* Görselin kararma ve butonların ortaya çıkması
* Scroll görünümü fade-up + stagger animation

---

## ## **4.6. Contact Section**

### **Başlık**

“Contact Me”

### **İçerik**

Kısa iletişim çağrısı:

```
Benimle çalışma fırsatlarını konuşmak isterseniz memnuniyetle iletişime geçebilirsiniz.
```

Form alanları:

* Name
* Email
* Message
* Send button

### **Ayrıca gösterilecek bilgiler:**

* **Mail:** [haticetamdeger@gmail.com](mailto:haticetamdeger@gmail.com)
* **GitHub:** h-attam

### **Efektler**

* Form elemanlarında soft shadow
* Input focus animasyonları
* Gönderme butonunda hover glow

---

## ## **4.7. Footer**

### **İçerik**

* © 2025 Hatice Kartal
* GitHub & LinkedIn ikonları
* “Designed & Built by Hatice Kartal"

### **Efekt**

* Hafif fade-in
* Dark mode uyumlu

---

# **5. Ek Fonksiyonlar**

### **5.1. Loading Screen**

Sayfa ilk açıldığında 1–1.5 saniyelik modern bir loading animasyonu:

* Dot pulse
* Progress bar
* Minimal logo animasyonu

( Cursor uygun bir şey seçebilir. )

---

### **5.2. Smooth Scroll**

Tüm menüde smooth scroll aktif olacak.

---

### **5.3. Section Intersection Trigger**

Her bölüm ekranda görünürken animasyonlar tetiklenecek.

---

### **5.4. SEO**

* Başlık: *Hatice Kartal – React-Native & Fullstack Developer*
* Açıklama: Portfolyo sitesi meta description
* Open Graph görselleri

---

# **6. Dosya Yapısı Önerisi**

```
src/
  app/
    page.tsx
    globals.css
  components/
  sections/
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    Contact.tsx
  data/
    skills.ts
    projects.ts
  public/
    images/
```

---

# **7. Cursor AI’dan Beklenen Çıktılar**

Cursor aşağıdakileri üretmelidir:

* Eksiksiz Next.js projesi
* Her section için ayrı component
* Animasyonlu, modern UI
* Responsive tasarım
* Dummy veri ile çalışan proje kartları
* Light/dark mode
* Yükleme animasyonu
* Typewriter efektleri
* Smooth scroll
* SEO ayarları

---
