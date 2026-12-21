/**
 * Sincronizador automático de proyectos públicos de Behance -> assets/data/behance.json
 * Ejecutado automáticamente por GitHub Actions (.github/workflows/sync-behance.yml).
 *
 * 1. Lee el feed RSS público del perfil (https://www.behance.net/feeds/user?username=tabbidm02)
 * 2. Para cada proyecto nuevo (o actualizado), abre su galería pública con Playwright Chromium
 *    para extraer la secuencia completa de módulos (imágenes HD 1400_webp/fs_webp, grillas, videos, textos)
 *    que alimentan tanto el abanico de vistas de cada carpeta como el scroll completo al abrirla.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const USERNAME = process.env.BEHANCE_USER || 'tabbidm02';
const RSS_URL = `https://www.behance.net/feeds/user?username=${encodeURIComponent(USERNAME)}`;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, '../assets/data/behance.json');

const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

function stripCdata(str = '') {
  return str.replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i, '$1').trim();
}

function decodeEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function parseRssItems(xml) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const getTag = (tag) => {
      const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? stripCdata(m[1]) : '';
    };

    const title = decodeEntities(getTag('title'));
    const url = stripCdata(getTag('link'));
    const pubDateRaw = stripCdata(getTag('pubDate'));
    const rawDesc = getTag('description');

    const idMatch = url.match(/\/gallery\/(\d+)\//);
    const id = idMatch ? idMatch[1] : url;

    const imgMatch = rawDesc.match(/<img[^>]+src=['"]([^'"]+)['"]/i);
    const cover404 = imgMatch ? imgMatch[1] : '';
    const coverUrl = cover404.replace('/projects/404/', '/projects/808/');

    const textDesc = decodeEntities(
      rawDesc
        .replace(/<img[^>]*>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
    ).trim();

    const dateObj = pubDateRaw ? new Date(pubDateRaw) : new Date();
    const validDate = !Number.isNaN(dateObj.getTime()) ? dateObj : new Date();
    const publishedIso = validDate.toISOString().slice(0, 10);
    const publishedLabel = `${MONTHS_ES[validDate.getUTCMonth()]} ${validDate.getUTCFullYear()}`;

    items.push({
      id,
      title,
      tabTitle: title.replace(/^Fanzine\s*-\s*["“]?([^"”]+)["”]?$/i, 'Fanzine — $1').replace(/["“”]/g, ''),
      url,
      publishedIso,
      publishedLabel,
      description: textDesc,
      coverUrl
    });
  }

  return items;
}

async function extractProjectModules(browser, projectUrl) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'es-AR'
  });
  const page = await context.newPage();

  try {
    await page.goto(projectUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(1800);

    // Desplazar gradualmente para activar lazy-load de todos los módulos
    await page.evaluate(async () => {
      const step = 650;
      let y = 0;
      while (y < document.body.scrollHeight) {
        y += step;
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 140));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1200);

    const extracted = await page.evaluate(() => {
      const modules = [];
      const seen = new Set();

      const imgs = document.querySelectorAll(
        '#project-canvas img, [class*="Project-module"] img, img[src*="project_modules/"]'
      );

      imgs.forEach((img) => {
        const rawSrc = img.currentSrc || img.src || '';
        if (!rawSrc.includes('project_modules/')) return;

        // Normalizar a 1400_webp para balance ideal nitidez/peso y fs_webp para HD
        const cleanSrc = rawSrc.replace(/\/project_modules\/[^/]+\//, '/project_modules/1400_webp/');
        const hdSrc = rawSrc.replace(/\/project_modules\/[^/]+\//, '/project_modules/fs_webp/');
        if (seen.has(cleanSrc)) return;
        seen.add(cleanSrc);

        const w = img.naturalWidth || Number(img.getAttribute('width')) || 1400;
        const h = img.naturalHeight || Number(img.getAttribute('height')) || 788;

        modules.push({
          type: 'image',
          src: cleanSrc,
          hdSrc,
          width: w,
          height: h,
          alt: img.alt || ''
        });
      });

      const canvasEl = document.querySelector('#project-canvas');
      const canvasBg = canvasEl ? getComputedStyle(canvasEl).backgroundColor : '#1B1B1B';

      // Extraer el color más significativo (saturado y representativo) de las imágenes del proyecto
      function extractSignatureTheme(imgNodes) {
        const candidates = Array.from(imgNodes).filter((img) => {
          const w = img.naturalWidth || 0;
          const h = img.naturalHeight || 0;
          return img.complete && w >= 200 && h / Math.max(1, w) > 0.24;
        }).slice(0, 3);

        const buckets = new Map();
        const canvas = document.createElement('canvas');
        canvas.width = 40;
        canvas.height = 40;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

        for (const img of candidates) {
          try {
            ctx.clearRect(0, 0, 40, 40);
            ctx.drawImage(img, 0, 0, 40, 40);
            const data = ctx.getImageData(0, 0, 40, 40).data;
            for (let i = 0; i < data.length; i += 4) {
              const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
              if (a < 200) continue;
              const rn = r / 255, gn = g / 255, bn = b / 255;
              const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
              const l = (max + min) / 2;
              const d = max - min;
              const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
              if (l < 0.14 || l > 0.88 || s < 0.22) continue;

              const key = `${Math.round(r / 24) * 24},${Math.round(g / 24) * 24},${Math.round(b / 24) * 24}`;
              const prev = buckets.get(key) || { score: 0, r: 0, g: 0, b: 0, count: 0 };
              const weight = Math.pow(s, 1.5);
              prev.score += weight;
              prev.r += r * weight;
              prev.g += g * weight;
              prev.b += b * weight;
              prev.count += 1;
              buckets.set(key, prev);
            }
          } catch {
            // Imagen sin CORS: continuar con la siguiente
          }
        }

        let best = null;
        for (const b of buckets.values()) {
          if (!best || b.score > best.score) best = b;
        }
        if (!best || best.score < 3) {
          return { front: '#FAF6E8', back: '#D8D0B8', text: '#212121', isDark: false };
        }

        const r = Math.round(best.r / best.score);
        const g = Math.round(best.g / best.score);
        const b = Math.round(best.b / best.score);

        // Convertir a HSL para ajustar a tono editorial de cartulina física (sobrio, nunca neón chillón)
        const rn = r / 255, gn = g / 255, bn = b / 255;
        const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
        let h = 0, s = 0;
        const l = (max + min) / 2;
        const d = max - min;
        if (d !== 0) {
          s = d / (1 - Math.abs(2 * l - 1));
          if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
          else if (max === gn) h = ((bn - rn) / d + 2) / 6;
          else h = ((rn - gn) / d + 4) / 6;
        }

        const hslToHex = (hh, ss, ll) => {
          const hue2rgb = (p, q, t) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p;
          };
          const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
          const p = 2 * ll - q;
          const rr = Math.round(hue2rgb(p, q, hh + 1 / 3) * 255);
          const gg = Math.round(hue2rgb(p, q, hh) * 255);
          const bb = Math.round(hue2rgb(p, q, hh - 1 / 3) * 255);
          return '#' + [rr, gg, bb].map((v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('').toUpperCase();
        };

        const frontS = Math.min(0.38, Math.max(0.22, s * 0.52));
        const frontL = Math.min(0.34, Math.max(0.25, l * 0.85));
        const backL = Math.max(0.17, frontL - 0.08);

        return {
          front: hslToHex(h, frontS, frontL),
          back: hslToHex(h, Math.min(0.42, frontS + 0.03), backL),
          text: '#FFFEF6',
          isDark: true
        };
      }

      const folderTheme = extractSignatureTheme(imgs);

      return { modules, canvasBg, folderTheme };
    });

    return extracted;
  } finally {
    await context.close();
  }
}

async function main() {
  console.log(`Consultando RSS público de Behance para @${USERNAME}...`);
  const rssRes = await fetch(RSS_URL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PortfolioSync/1.0)' }
  });

  if (!rssRes.ok) {
    throw new Error(`RSS respondió con estado ${rssRes.status}`);
  }

  const xml = await rssRes.text();
  const rssItems = parseRssItems(xml);

  if (rssItems.length === 0) {
    console.log('El RSS no devolvió proyectos; se conserva behance.json actual.');
    return;
  }

  let existing = { projects: [] };
  try {
    existing = JSON.parse(await fs.readFile(DATA_PATH, 'utf8'));
  } catch {
    // Archivo aún no existe
  }

  const existingById = new Map((existing.projects || []).map((p) => [String(p.id), p]));

  let playwrightMod = null;
  let browser = null;

  const updatedProjects = [];

  try {
    for (const item of rssItems) {
      const prev = existingById.get(String(item.id));

      // Si ya tenemos los módulos extraídos de este proyecto, reutilizarlos salvo que se fuerce FORCE_RESYNC=1
      if (prev && Array.isArray(prev.modules) && prev.modules.length > 0 && process.env.FORCE_RESYNC !== '1') {
        updatedProjects.push({
          ...prev,
          title: item.title || prev.title,
          url: item.url || prev.url,
          coverUrl: item.coverUrl || prev.coverUrl,
          description: prev.description || item.description
        });
        continue;
      }

      if (!browser) {
        playwrightMod = await import('playwright');
        browser = await playwrightMod.chromium.launch({ headless: true });
      }

      console.log(`Extrayendo módulos completos de: ${item.title} (${item.url})`);
      const { modules, canvasBg, folderTheme } = await extractProjectModules(browser, item.url);

      const finalModules = modules.length > 0
        ? modules
        : (prev?.modules || [{
            type: 'image',
            src: item.coverUrl,
            hdSrc: item.coverUrl,
            width: 808,
            height: 632,
            alt: item.title
          }]);

      // Elegir hasta 4 láminas visuales (evitando separadores finos de 108px de alto) para el abanico de la carpeta
      const visualSlides = finalModules
        .filter((m) => m.type === 'image' && (m.height / Math.max(1, m.width)) > 0.24)
        .slice(0, 4)
        .map((m) => m.src);

      updatedProjects.push({
        id: String(item.id),
        title: item.title,
        tabTitle: prev?.tabTitle || item.tabTitle,
        url: item.url,
        publishedIso: item.publishedIso,
        publishedLabel: item.publishedLabel,
        description: prev?.description || item.description,
        ...(prev?.repoUrl ? { repoUrl: prev.repoUrl } : {}),
        tools: prev?.tools || [],
        categories: prev?.categories || [],
        canvasBg: prev?.canvasBg || canvasBg || '#1B1B1B',
        folderTheme: prev?.folderTheme || folderTheme || { front: '#FAF6E8', back: '#D8D0B8', text: '#212121', isDark: false },
        moduleGap: 0,
        coverUrl: item.coverUrl,
        previewImages: visualSlides.length > 0 ? visualSlides : [item.coverUrl],
        modules: finalModules
      });
    }
  } finally {
    if (browser) await browser.close();
  }

  const nextPayload = {
    profile: {
      username: USERNAME,
      name: 'Agustin Tabbita',
      url: `https://www.behance.net/${USERNAME}`
    },
    updatedAt: existing.updatedAt || new Date().toISOString(),
    projects: updatedProjects
  };

  // Solo actualizar disco si cambió la lista o contenido de proyectos (evita commits vacíos)
  const prevComparable = JSON.stringify(existing.projects || []);
  const nextComparable = JSON.stringify(updatedProjects);

  if (prevComparable === nextComparable) {
    console.log('Sin cambios en proyectos de Behance.');
    return;
  }

  nextPayload.updatedAt = new Date().toISOString();
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(nextPayload, null, 2) + '\n', 'utf8');
  console.log(`Actualizado ${DATA_PATH} con ${updatedProjects.length} proyectos.`);
}

main().catch((err) => {
  console.error('Error sincronizando Behance:', err);
  process.exit(1);
});
