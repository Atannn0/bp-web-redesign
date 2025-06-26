# Autocentrum - Autorizovaný dealer FIAT

Moderní webová stránka pro autorizovaného dealera značky FIAT vytvořená pomocí HTML a Tailwind CSS.

## 📋 Popis projektu

Jedná se o statický web s moderním, responzivním designem pro autocentrum specializující se na prodej a servis vozidel značky FIAT. Web je vytvořen bez použití frameworků, pouze s HTML, Tailwind CSS a vanilla JavaScript.

## 🚀 Funkce

- **Responzivní design** - optimalizováno pro všechny zařízení
- **Moderní UI/UX** - čistý a profesionální vzhled
- **Hamburger menu** - animované mobilní menu
- **Kontaktní formulář** - funkční formulář s validací
- **Google Maps integrace** - interaktivní mapa s lokalizací
- **SEO optimalizace** - správné meta tagy a struktura

## 📁 Struktura souborů

```
fiat-dealership-v2/
├── index.html          # Hlavní stránka
├── servis.html         # Stránka servisu
├── prodej.html         # Stránka prodeje
├── onas.html           # Stránka O nás
├── kontakt.html        # Kontaktní stránka
├── images/             # Složka s obrázky
│   ├── logo.png
│   ├── fiat-hero.jpg
│   ├── fiat-logo.png
│   └── fiat-professional-logo.png
└── README.md           # Tento soubor
```

## 🎨 Design

- **Barvy**: FIAT červená (#e31837), šedá paleta
- **Typografie**: Moderní sans-serif fonty
- **Layout**: Grid a Flexbox pro responzivní design
- **Komponenty**: Karty, tlačítka, formuláře s konzistentním stylem

## 📱 Responzivita

Web je plně responzivní a optimalizovaný pro:
- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (do 767px)

## 🛠️ Technologie

- **HTML5** - sémantická struktura
- **Tailwind CSS** - utility-first CSS framework
- **Vanilla JavaScript** - interaktivita bez frameworků
- **Google Maps API** - integrovaná mapa

## 📦 Instalace a spuštění

1. **Stažení souborů**
   ```bash
   git clone [repository-url]
   cd fiat-dealership-v2
   ```

2. **Spuštění lokálního serveru** (volitelné)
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

### Změna obrázků
1. Nahraďte obrázky ve složce `images/`
2. Upravte cesty k obrázkům v HTML souborech

### Změna barev
Barvy jsou definované v Tailwind konfiguraci na začátku každého HTML souboru:
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'fiat-red': '#e31837', // Změňte zde
            }
        }
    }
}
```

### Změna mapy
Upravte URL v iframe elementu na stránce kontakt.html:
```html
<iframe src="VAŠE_GOOGLE_MAPS_URL"></iframe>
```

## 📞 Kontaktní informace

Pro úpravu kontaktních informací upravte následující soubory:
- `kontakt.html` - hlavní kontaktní údaje
- `index.html` - footer sekce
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

## 📈 SEO optimalizace

Web obsahuje základní SEO prvky:
- Správné meta tagy
- Sémantická HTML struktura
- Alt texty pro obrázky
- Responzivní design
- Rychlé načítání

## 🚀 Nasazení

Web lze nasadit na jakýkoliv statický hosting:
- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Firebase Hosting**
- **Klasický web hosting**

## 📄 Licence

Tento projekt je vytvořen pro autocentrum jako autorizovaný dealer FIAT.

## 🤝 Podpora

Pro technickou podporu nebo dotazy kontaktujte vývojový tým.

---

**Vytvořeno s ❤️ pro autorizovaného dealera FIAT** 