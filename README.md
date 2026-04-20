# Redesign a implementace webových stránek pro autorizovaného prodejce vozidel

Tento repozitář obsahuje zdrojové soubory webového řešení vytvořeného v rámci bakalářské práce na Vysoké škole ekonomické v Praze.

## Cíl projektu

Cílem práce bylo navrhnout a implementovat moderní webové řešení pro autorizovaného prodejce vozidel s důrazem na principy User-Centered Design (UCD), použitelnost a přehlednou informační architekturu.

## Použitý přístup

Projekt vychází z metodiky User-Centered Design, která v rámci práce zahrnovala mimo jiné:

- analýzu původního řešení,
- sběr požadavků (stakeholder interview, uživatelské rozhovory),
- návrh informační architektury (card sorting),
- návrh uživatelského rozhraní (wireframy),
- implementaci webového řešení,
- uživatelské testování.

Podrobný popis jednotlivých fází, artefaktů a vyhodnocení je uveden v textu bakalářské práce.

## Použité technologie

- **HTML5** – struktura stránek, sémantické prvky, formulářová validace.
- **CSS** – framework **Tailwind CSS** (generovaný build do souboru `dist/output.css`), konfigurace v `tailwind.config.cjs`, zpracování přes **PostCSS** a **Autoprefixer**.
- **JavaScript** – klientská logika bez frameworku (mobilní menu, inicializace komponent, správa souhlasu s cookies a podmíněné načtení analytiky).
- **Knihovna Swiper** (verze 11) – karusel na úvodní stránce; soubory jsou součástí repozitáře ve složce `vendor/swiper/`.
- **Node.js** – vývojové prostředí pro generování CSS a skript pro optimalizaci obrázků (**Sharp**), závislosti dle `package.json`.

Externí služby integrované do řešení (např. odeslání kontaktního formuláře, mapa, písma) jsou popsány v práci; v kódu jsou volány přes standardní mechanismy prohlížeče (HTTPS, iframe, odkazy na styly).

## Struktura projektu

```
/
├── index.html                 # Úvodní stránka
├── servis/index.html          # Autorizovaný servis
├── prodej/index.html          # Prodej vozidel
├── pojisteni/index.html       # Pojištění
├── onas/index.html            # O nás
├── kontakt/index.html         # Kontakt (formulář)
├── privacy-policy/index.html  # Ochrana osobních údajů
├── dist/
│   └── output.css             # Zkompilované styly (Tailwind)
├── src/
│   └── tailwind.css           # Vstupní styly pro build
├── images/                    # Obrázky, loga, ikony
├── vendor/
│   └── swiper/                # CSS a JS knihovny Swiper
├── scripts/
│   └── optimize-images.mjs    # Generování / úprava variant obrázků (Sharp)
├── cookie-consent.js          # Lišta souhlasu s cookies, podmíněná analytika
├── sitemap.xml
├── package.json
├── package-lock.json
├── tailwind.config.cjs
└── postcss.config.cjs
```

Složka `node_modules/` se do repozitáře necommituje; po klonování ji obnoví příkaz `npm install`.

Soubory uvedené v `.gitignore` jako lokální doplňky (např. `thank-you.html`, ověření Search Console, pomocné obrázky, `netlify.toml`) **nejsou součástí vzdáleného repozitáře**; při klonování je nutné je doplnit vlastními soubory nebo je vynechat, pokud je nepotřebujete.

## Spuštění a sestavení

1. Nainstalujte závislosti (v kořeni repozitáře):

   ```bash
   npm install
   ```

2. Vygenerujte aktuální CSS (po úpravě tříd v HTML nebo konfigurace Tailwindu):

   ```bash
   npm run build:css
   ```

3. Pro náhled v prohlížeči použijte lokální HTTP server (kvůli absolutním cestám typu `/dist/...` a `/vendor/...` se nehodí pouze otevření souboru přes `file://`). Například:

   ```bash
   npx --yes serve .
   ```

   nebo libovolné rozšíření IDE typu Live Server s kořenem projektu.

Volitelně lze po úpravách zdrojových obrázků spustit:

```bash
npm run optimize:images
```

## Testování

Návrh i výsledné řešení byly ověřeny uživatelským testováním. Scénáře, průběh a závěry jsou popsány v bakalářské práci.

## Kontext práce

Tento repozitář slouží jako doplněk k bakalářské práci, v níž je detailně popsán proces návrhu, implementace a vyhodnocení řešení.

## Autor

Ondřej Soukup
