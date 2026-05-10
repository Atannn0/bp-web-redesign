/**
 * Jednorázové generování responzivních variant obrázků (WebP / PNG) pro lehčí načítání stránek.
 * Spouštění z kořene projektu: npm run optimize:images
 *
 * Čte zdroje ve složce images/ podle níže vyjmenovaných souborů; pokud soubor chybí, přeskočí ho.
 * Výstupy zapisuje vedle vstupů (např. slide-760.webp, logo-400.png) podle použití v HTML (srcset).
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function resizeToWebp({ input, output, width, quality = 72 }) {
  await ensureDir(path.dirname(output));
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(output);
}

/** Re-encode WebP at same dimensions with stronger compression (smaller file). */
async function recompressWebp({ input, output, quality }) {
  await ensureDir(path.dirname(output));
  await sharp(input).webp({ quality }).toFile(output);
}

async function resizeToPng({ input, output, width }) {
  await ensureDir(path.dirname(output));
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(output);
}

/** PNG → WebP at given width (for logos / icons). */
async function pngToWebp({ input, output, width, quality = 70 }) {
  await ensureDir(path.dirname(output));
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(output);
}

async function main() {
  const imagesDir = path.join(root, "images");

  const slider = [
    "500.webp",
    "ProfessionalDays.webp",
    "GrandePanda.webp",
    "FiatProFleet.webp",
    "600.webp",
    "DobloPanorama.webp"
  ];

  const sliderQuality760 = 65;
  const sliderQuality1200 = 66;

  for (const file of slider) {
    const input = path.join(imagesDir, file);
    if (!(await exists(input))) continue;

    const base = file.replace(/\.webp$/i, "");
    await resizeToWebp({
      input,
      output: path.join(imagesDir, `${base}-760.webp`),
      width: 760,
      quality: sliderQuality760
    });
    await resizeToWebp({
      input,
      output: path.join(imagesDir, `${base}-1200.webp`),
      width: 1200,
      quality: sliderQuality1200
    });
  }

  // Logos: smaller PNGs (keeps transparency if any)
  const logos = [
    { file: "logo.png", widths: [400, 800] },
    { file: "logo2.png", widths: [400, 800] }
  ];

  for (const { file, widths } of logos) {
    const input = path.join(imagesDir, file);
    if (!(await exists(input))) continue;
    const base = file.replace(/\.png$/i, "");
    for (const w of widths) {
      await resizeToPng({
        input,
        output: path.join(imagesDir, `${base}-${w}.png`),
        width: w
      });
    }
  }

  // Header/footer: WebP companions for PNG fallbacks (smaller transfer)
  const logoPngVariants = ["logo-400.png", "logo2-400.png"];
  for (const name of logoPngVariants) {
    const input = path.join(imagesDir, name);
    if (!(await exists(input))) continue;
    const base = name.replace(/\.png$/i, "");
    await pngToWebp({
      input,
      output: path.join(imagesDir, `${base}.webp`),
      width: 400,
      quality: 68
    });
  }

  // Autosalon: already modest dimensions — recompress for smaller payload
  const autosalon = path.join(imagesDir, "autosalon.webp");
  if (await exists(autosalon)) {
    await recompressWebp({
      input: autosalon,
      output: path.join(imagesDir, "autosalon-opt.webp"),
      quality: 72
    });
  }

  // Brand logos in “categories” section: right-sized WebP + srcset fallbacks
  const brandLogos = [
    { file: "fiat-logo.png", widths: [200, 400] },
    { file: "fiat-professional-logo.png", widths: [200, 400] },
    { file: "alfa-logo.png", widths: [200, 400] }
  ];

  for (const { file, widths } of brandLogos) {
    const input = path.join(imagesDir, file);
    if (!(await exists(input))) continue;
    const base = file.replace(/\.png$/i, "");
    for (const w of widths) {
      await pngToWebp({
        input,
        output: path.join(imagesDir, `${base}-${w}.webp`),
        width: w,
        quality: 72
      });
    }
  }

  console.log("Done. Generated responsive variants in /images.");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
