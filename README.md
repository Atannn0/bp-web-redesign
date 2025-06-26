# Autocentrum - Autorizovaný dealer FIAT

Moderní webová stránka pro autorizovaného dealera značek FIAT a Alfa Romeo vytvořená pomocí HTML, Tailwind CSS a Swiper.js.

## 📋 Popis projektu

Jedná se o statický web s moderním, responzivním designem pro autocentrum specializující se na prodej a servis vozidel značek FIAT a Alfa Romeo. Web je vytvořen s použitím HTML, Tailwind CSS, Swiper.js pro interaktivní slider a vanilla JavaScript pro mobilní menu.

## 🚀 Funkce

- **Responzivní design** - optimalizováno pro všechny zařízení
- **Moderní UI/UX** - čistý a profesionální vzhled
- **Interaktivní slider** - Swiper.js carousel s autoplay a navigací
- **Hamburger menu** - animované mobilní menu s backdrop blur efektem
- **Kontaktní informace** - přehledné zobrazení kontaktů a otevírací doby
- **Google Maps integrace** - interaktivní mapa s lokalizací
- **SEO optimalizace** - správné meta tagy a struktura
- **Přístupnost** - WCAG kompatibilní design

## 📁 Struktura souborů

```
fiat_dealership_v2/
├── index.html                    # Hlavní stránka s sliderem
├── servis.html                   # Stránka servisu
├── prodej.html                   # Stránka prodeje
├── pojisteni.html                # Stránka pojištění
├── onas.html                     # Stránka O nás
├── kontakt.html                  # Kontaktní stránka
├── images/                       # Složka s obrázky
│   ├── logo.png                  # Logo autocentra
│   ├── grandePanda.jpg           # Fiat Grande Panda
│   ├── 600e.jpg                  # Fiat 600e
│   ├── 500e.jpg                  # Fiat 500e
│   ├── fiat-logo.png             # FIAT logo
│   ├── fiat-professional-logo.png # FIAT Professional logo
│   └── alfa-logo.png             # Alfa Romeo logo
└── README.md                     # Tento soubor
```

## 🎨 Design

- **Barvy**: FIAT červená (#dc2626), bordo (#963720), černá a bílá
- **Typografie**: Poppins font pro text, Arial Black pro nadpisy
- **Layout**: Grid a Flexbox pro responzivní design
- **Komponenty**: Karty, tlačítka, slider s konzistentním stylem
- **Animace**: Plynulé přechody a hover efekty

## 📱 Responzivita

Web je plně responzivní a optimalizovaný pro:
- **Desktop** (1024px+) - třísloupcový layout, plná navigace
- **Tablet** (768px - 1023px) - adaptivní layout
- **Mobile** (do 767px) - jednosloupcový layout, hamburger menu

## 🛠️ Technologie

- **HTML5** - sémantická struktura
- **Tailwind CSS** - utility-first CSS framework
- **Swiper.js** - moderní slider/carousel knihovna
- **Vanilla JavaScript** - interaktivita bez frameworků
- **Google Maps API** - integrovaná mapa

## 🚗 Značky a služby

### FIAT
- **Osobní vozidla** - autorizovaný servis a prodej
- **Užitková vozidla** - autorizovaný servis a prodej

### Alfa Romeo
- **Autorizovaný servis**

## 📦 Instalace a spuštění

1. **Stažení souborů**
   ```bash
   git clone [repository-url]
   cd fiat_dealership_v2
   ```

2. **Spuštění lokálního serveru** (doporučeno kvůli Swiper.js)
   ```bash
   # Pomocí Python
   python -m http.server 8000
   
   # Pomocí Node.js
   npx serve .
   
   # Nebo jednoduše otevřete index.html v prohlížeči
   ```

3. **Otevření v prohlížeči**
   - Přejděte na `http://localhost:8000` (pokud používáte server)
   - Nebo otevřete `index.html` přímo v prohlížeči

## 📝 Úprava obsahu

### Změna textů
Všechny texty jsou přímo v HTML souborech. Jednoduše upravte obsah v příslušných souborech.

### Změna obrázků ve slideru
1. Nahraďte obrázky ve složce `images/`
2. Upravte cesty k obrázům v `index.html` v sekci Swiper slider:
   ```html
   <div class="swiper-slide">
     <img src="images/vas-obrazek.jpg" alt="Popis obrázku" class="object-cover w-full h-[250px] md:h-[400px]">
   </div>
   ```

### Změna barev
Barvy jsou definované v Tailwind konfiguraci na začátku každého HTML souboru:
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'fiat-bordo': '#963720',
                'fiat-red': '#dc2626',
                'fiat-red-dark': '#b91c1c',
                'fiat-black': '#000000',
                'fiat-white': '#ffffff',
            }
        }
    }
}
```

### Úprava Swiper slideru
Nastavení slideru je v `index.html` na konci souboru:
```javascript
const swiper = new Swiper('.swiper', {
  loop: true,
  autoplay: {
    delay: 6000, // Doba zobrazení snímku v ms
    disableOnInteraction: false,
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

### Změna mapy
Upravte URL v iframe elementu na stránce `index.html`:
```html
<iframe src="VAŠE_GOOGLE_MAPS_URL"></iframe>
```

## 📞 Kontaktní informace

Pro úpravu kontaktních informací upravte následující soubory:
- `kontakt.html` - hlavní kontaktní údaje
- `index.html` - footer sekce a quick contact bar
- Všechny ostatní stránky - footer sekce

## 🔧 Přizpůsobení

### Přidání nové stránky
1. Vytvořte nový HTML soubor
2. Zkopírujte základní strukturu z existující stránky
3. Upravte obsah a navigaci
4. Přidejte odkaz do navigace všech stránek

### Změna navigace
Upravte navigační menu ve všech HTML souborech:
- Desktop navigace v `<nav>` elementu
- Mobilní menu v `#mobile-menu` divu

### Přidání nové značky
1. Přidejte logo do složky `images/`
2. Upravte sekci kategorií v `index.html`
3. Vytvořte příslušnou stránku pro značku

## 📈 SEO optimalizace

Web obsahuje základní SEO prvky:
- Správné meta tagy
- Sémantická HTML struktura
- Alt texty pro obrázky
- Responzivní design
- Rychlé načítání
- Optimalizované obrázky (WebP formát)

## 🚀 Nasazení

Web lze nasadit na jakýkoliv statický hosting:
- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Firebase Hosting**
- **Klasický web hosting**

## 🔄 Aktualizace a údržba

### Pravidelné úkoly
- Kontrola a aktualizace kontaktních informací
- Přidání nových vozidel do slideru
- Aktualizace otevírací doby
- Kontrola funkčnosti formulářů

### Monitoring
- Rychlost načítání stránek
- Funkčnost na různých zařízeních
- SEO pozice

## 📄 Licence

Tento projekt je vytvořen pro autocentrum jako autorizovaný dealer FIAT a Alfa Romeo.

## 🤝 Podpora

Pro technickou podporu nebo dotazy kontaktujte vývojový tým.

---

**Vytvořeno s ❤️ pro autorizovaného dealera FIAT a Alfa Romeo** 