# 🚗 Autocentrum Roškota - Janoušek s.r.o.

> **Autorizovaný dealer FIAT • FIAT Professional • Alfa Romeo**

Moderní, responzivní webová stránka pro autocentrum specializující se na prodej a servis vozidel značek FIAT a Alfa Romeo.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

## 📋 Obsah

- [O projektu](#-o-projektu)
- [Funkce](#-funkce)
- [Technologie](#-technologie)
- [Struktura projektu](#-struktura-projektu)
- [Instalace](#-instalace)
- [Použití](#-použití)
- [Konfigurace](#-konfigurace)
- [Nasazení](#-nasazení)
- [Příspěvky](#-příspěvky)
- [Licence](#-licence)

## 🎯 O projektu

Webová stránka pro autocentrum poskytující kompletní služby v oblasti prodeje a servisu vozidel značek FIAT a Alfa Romeo. Stránka je navržena s důrazem na moderní design, responzivitu a uživatelskou přívětivost.

### 🏢 O společnosti
- **Název:** Autocentrum Roškota - Janoušek s.r.o.
- **Adresa:** Hlavní 101, 250 84 Křenice, Praha - východ
- **Telefon:** +420 323 605 313
- **Email:** info@fiat-krenice.cz

## ✨ Funkce

### 🎨 Design & UX
- **Responzivní design** - optimalizováno pro všechny zařízení
- **Moderní UI/UX** - čistý a profesionální vzhled
- **Přístupnost** - WCAG kompatibilní design
- **Rychlé načítání** - optimalizované obrázky a kód

### 🖼️ Interaktivní prvky
- **Swiper.js carousel** - automatický slider s navigací
- **Hamburger menu** - animované mobilní menu
- **Hover efekty** - vizuální feedback pro uživatele
- **Smooth transitions** - plynulé animace

### 📞 Kontakt & Informace
- **Kontaktní formulář** - s GDPR compliance
- **Google Maps integrace** - interaktivní mapa
- **Otevírací doba** - přehledné zobrazení
- **Quick contact bar** - rychlý přístup k kontaktům

### 🔧 Technické funkce
- **SEO optimalizace** - meta tagy a struktura
- **Cross-browser kompatibilita** - funguje ve všech prohlížečích
- **Mobile-first přístup** - primárně navrženo pro mobilní zařízení

## 🛠️ Technologie

| Technologie | Verze | Účel |
|-------------|-------|------|
| **HTML5** | Latest | Sémantická struktura |
| **CSS3** | Latest | Stylování |
| **Tailwind CSS** | 3.4+ | Utility-first CSS framework |
| **JavaScript (ES6+)** | Latest | Interaktivita |
| **Swiper.js** | 11+ | Carousel/slider |
| **Google Maps API** | Latest | Interaktivní mapa |
| **Formspree** | Latest | Kontaktní formulář |

## 📁 Struktura projektu

```
fiat_dealership_v2/
├── 📄 HTML soubory
│   ├── index.html              # 🏠 Hlavní stránka
│   ├── servis.html             # 🔧 Servis
│   ├── prodej.html             # 🚗 Prodej
│   ├── pojisteni.html          # 🛡️ Pojištění
│   ├── onas.html               # 👥 O nás
│   ├── kontakt.html             # 📞 Kontakt
│   ├── thank-you.html          # ✅ Děkujeme
│   └── privacy-policy.html     # 🔒 Ochrana osobních údajů
│
├── 🖼️ images/
│   ├── logo.png                # 🏢 Logo autocentra
│   ├── logo2.png               # 🏢 Bílé logo (footer)
│   ├── icon.png                # 🎯 Favicon
│   ├── GrandePanda.webp        # 🚗 Fiat Grande Panda
│   ├── fiatP_fleet.webp        # 🚛 Fiat Professional Fleet
│   ├── 600e.webp               # ⚡ Fiat 600e
│   ├── 500e.webp               # ⚡ Fiat 500e
│   ├── Doblo.webp              # 🚐 Fiat Doblo
│   ├── fiat-logo.png           # 🏁 FIAT logo
│   ├── fiat-professional-logo.png # 🏁 FIAT Professional logo
│   ├── alfa-logo.png           # 🏁 Alfa Romeo logo
│   ├── autosalon.webp          # 🏢 Autosalon
│   └── puvodni_dilna.webp      # 🔧 Původní autodílna
│
└── 📖 README.md                # 📋 Dokumentace
```

## 🚀 Instalace

### Předpoklady
- Moderní webový prohlížeč
- Lokální webový server (doporučeno)

### Kroky instalace

1. **Klonování repozitáře**
   ```bash
   git clone https://github.com/username/fiat_dealership_v2.git
   cd fiat_dealership_v2
   ```

2. **Spuštění lokálního serveru**

   **Pomocí Python:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Pomocí Node.js:**
   ```bash
   npx serve .
   ```

   **Pomocí PHP:**
   ```bash
   php -S localhost:8000
   ```

3. **Otevření v prohlížeči**
   ```
   http://localhost:8000
   ```

## 📖 Použití

### 🏠 Hlavní stránka (`index.html`)
- **Hero sekce** s interaktivním sliderem
- **Kategorie služeb** (FIAT, FIAT Professional, Alfa Romeo)
- **Příběh společnosti** s klíčovými službami
- **Kontaktní informace** a mapa

### 🔧 Servis (`servis.html`)
- **Seznam servisních služeb**
- **Tým servisu** s kontaktními údaji
- **Autorizované značky** (FIAT, FIAT Professional, Alfa Romeo)

### 🚗 Prodej (`prodej.html`)
- **Seznam prodejních služeb**
- **Prodejci** s kontaktními údaji
- **Nové a ojeté vozy**

### 🛡️ Pojištění (`pojisteni.html`)
- **Pojišťovací služby**
- **Sjednání pojištění**
- **Poradenství**

### 👥 O nás (`onas.html`)
- **Historie společnosti**
- **Tým** s kontaktními údaji
- **Klíčové služby**

### 📞 Kontakt (`kontakt.html`)
- **Kontaktní formulář** s GDPR compliance
- **Kontaktní údaje**
- **Otevírací doba**
- **Mapa**

## ⚙️ Konfigurace

### 🎨 Změna barev
Barvy jsou definované v Tailwind konfiguraci na začátku každého HTML souboru:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'fiat-red': '#dc2626',      // Hlavní červená
                'fiat-bordo': '#963720',    // Bordo
                'fiat-black': '#000000',    // Černá
                'fiat-white': '#ffffff',    // Bílá
            }
        }
    }
}
```

### 🖼️ Změna obrázků ve slideru
Upravte sekci Swiper slider v `index.html`:

```html
<div class="swiper-slide">
    <img src="images/vas-obrazek.webp" alt="Popis obrázku" class="object-cover w-full h-full">
</div>
```

### 📍 Změna mapy
Upravte iframe element v `index.html`:

```html
<iframe 
    src="VAŠE_GOOGLE_MAPS_URL"
    width="100%" 
    height="400" 
    style="border:0;" 
    allowfullscreen="" 
    loading="lazy">
</iframe>
```

### 📧 Konfigurace kontaktního formuláře
Upravte Formspree endpoint v `kontakt.html`:

```html
<form action="https://formspree.io/f/VAS_ENDPOINT" method="POST">
```

### ⚡ Swiper.js konfigurace
Nastavení slideru v `index.html`:

```javascript
const swiper = new Swiper('.swiper', {
    loop: true,
    autoplay: {
        delay: 6000,                    // Doba zobrazení snímku
        disableOnInteraction: false,    // Pokračovat po interakci
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});
```

## 🌐 Nasazení

### 📦 Statický hosting

**GitHub Pages:**
```bash
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main
```

**Netlify:**
1. Přetáhněte složku do Netlify
2. Nebo připojte GitHub repozitář

**Vercel:**
```bash
npm i -g vercel
vercel
```

### 🔧 Klasický web hosting
1. Nahrajte všechny soubory na FTP server
2. Ujistěte se, že `index.html` je v root složce
3. Zkontrolujte funkčnost všech odkazů

### 🔒 HTTPS
Web je připraven pro HTTPS nasazení. Všechny externí odkazy používají HTTPS protokol.

## 📝 Příspěvky

Příspěvky jsou vítány! Pro přispění:

1. Fork repozitáře
2. Vytvořte feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit změn (`git commit -m 'Add some AmazingFeature'`)
4. Push do branch (`git push origin feature/AmazingFeature`)
5. Otevřete Pull Request

### 📋 Coding standards
- Používejte sémantické HTML5 tagy
- Dodržujte Tailwind CSS konvence
- Pište čistý, čitelný JavaScript
- Optimalizujte obrázky (WebP formát)
- Testujte responzivitu

## 📄 Licence

Tento projekt je vytvořen pro **Autocentrum Roškota - Janoušek s.r.o.** jako autorizovaný dealer FIAT a Alfa Romeo.

**Všechna práva vyhrazena.** © 2025 Autocentrum Roškota - Janoušek s.r.o.

## 📞 Podpora

### 🆘 Technická podpora
- **Email:** info@fiat-krenice.cz
- **Telefon:** +420 323 605 313

### 🐛 Reportování bugů
Pokud najdete bug nebo máte návrh na vylepšení, vytvořte issue v GitHub repozitáři.

### 💡 Návrhy na vylepšení
Všechny návrhy na vylepšení jsou vítány. Prosím, vytvořte issue s popisem požadované funkce.

---

<div align="center">

**Vytvořeno s ❤️ pro autorizovaného dealera FIAT a Alfa Romeo**

[🏠 Domů](index.html) • [🔧 Servis](servis.html) • [🚗 Prodej](prodej.html) • [📞 Kontakt](kontakt.html)

</div> 