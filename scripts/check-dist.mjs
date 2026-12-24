// Comprueba la web ya construida (spec 001: RF-16, RF-17, RF-18, RF-19).
//
// Uso (tras `npm run build`):  node scripts/check-dist.mjs
//   1. Todo enlace interno (href="#x") debe tener su elemento con id="x": no hay enlaces rotos.
//   2. Todo enlace de WhatsApp (wa.me) debe usar el número de contacto de los datos.
//   3. Ninguno de los textos que el template traía escritos (cifras, títulos y subtítulos antiguos)
//      puede verse si no está en los datos (spec 003).
//   4. Cada sección que se muestra tiene su título (h2).
//   5. La página declara el idioma de los datos (`language`, `es` por defecto) y no muestra textos fijos
//      ni mensajes de WhatsApp de otro idioma (spec 004).
//   6. Los botones de la galería («Ver más» externos con target/rel seguros, WhatsApp para el resto) y el enlace al CV (solo con `cv`).
// Los datos se leen de SITE_DATA o, si no existe, de src/content/site.data.json.
// Salida del proceso: 0 = sin problemas · 1 = hay problemas · 2 = no se pudo leer algún archivo.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const htmlPath = resolve(root, "dist/index.html");
const dataPath = process.env.SITE_DATA
  ? resolve(process.cwd(), process.env.SITE_DATA)
  : resolve(root, "src/content/site.data.json");

function read(path, hint) {
  try {
    return readFileSync(path, "utf8");
  } catch (error) {
    console.error(`No se pudo leer "${path}": ${error instanceof Error ? error.message : String(error)}${hint}`);
    process.exit(2);
  }
}

const html = read(htmlPath, " (¿ejecutaste `npm run build` antes?)");
const data = JSON.parse(read(dataPath, ""));
const whatsapp = String(data.contact?.whatsapp ?? "");

const problems = [];

// 1) Enlaces internos con destino.
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const anchors = [...new Set([...html.matchAll(/\shref="#([^"]*)"/g)].map((m) => m[1]))];
for (const anchor of anchors) {
  if (anchor === "" || !ids.has(anchor)) {
    problems.push(`Enlace roto: href="#${anchor}" no tiene ningún elemento con id="${anchor}".`);
  }
}

// 2) Todos los enlaces wa.me usan el WhatsApp de contacto.
const waLinks = [...html.matchAll(/https:\/\/wa\.me\/([^?"'\s&<>]*)/g)].map((m) => m[1]);
if (waLinks.length === 0) {
  problems.push("No se encontró ningún enlace wa.me (el botón flotante y el contacto deben tenerlo).");
}
for (const number of new Set(waLinks)) {
  if (number !== whatsapp) {
    problems.push(`Un enlace wa.me usa "${number}" en lugar del WhatsApp de contacto "${whatsapp}".`);
  }
}

// 3) Textos que el template traía escritos (spec 003: RF-6, RF-11): solo pueden verse si están en los datos.
const OLD_FIXED_TEXTS = [
  "Sabores del Norte",
  "Productos artesanales con alma regional",
  "Dulce de Cayote",
  "Mermelada de Tuna",
  "Llajua Seca",
  "Mix Anchi",
  "Caja Regalo",
  "Venta al por mayor",
  "Envíos a todo el país",
  "Productos naturales",
  "Laura Giménez",
  "Lo que dicen nuestros clientes",
  "Nuestros servicios",
  "Nuestros productos",
  "Elaborados con ingredientes naturales de la región",
  "14+",
  "500+",
  "clientes satisfechos",
  "artesanal",
  // Textos fijos de la interfaz que el portfolio cambió (plural de landing, "producto").
  "Envianos un mensaje",
  "¿En qué podemos ayudarte?",
  "Contanos tu consulta",
  "Escribinos por WhatsApp",
  "Respondemos rápido",
  "me interesa el producto",
  "Send us a message",
  "How can we help you?",
  "Tell us about your inquiry",
  "Message us on WhatsApp",
  "We reply quickly",
  "Contact us on WhatsApp",
  "interested in the product",
  "Como podemos ajudar?",
  "Conte-nos sobre sua dúvida",
  "Escreva para nós no WhatsApp",
  "Respondemos rapidamente",
  "Fale conosco pelo WhatsApp",
  "interesse no produto",
  "Quiénes somos",
];
const strings = [];
(function collect(node) {
  if (typeof node === "string") strings.push(node.toLowerCase());
  else if (node && typeof node === "object") Object.values(node).forEach(collect);
})(data);
const visibleText = html
  .replace(/<script\b[\s\S]*?<\/script>/g, " ")
  .replace(/<style\b[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&quot;/g, '"')
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&amp;/g, "&")
  .replace(/\s+/g, " ")
  .toLowerCase();
for (const text of OLD_FIXED_TEXTS) {
  const needle = text.toLowerCase();
  if (visibleText.includes(needle) && !strings.some((s) => s.includes(needle))) {
    problems.push(`La web muestra "${text}", un texto del template que no está en los datos.`);
  }
}

// 4) Cada sección que se muestra conserva un título (h2) (spec 003: RF-24).
const SECTION_IDS = ["sobre-mi", "proyectos", "contacto"];
for (const id of SECTION_IDS) {
  const match = html.match(new RegExp(`<section\\b[^>]*\\sid="${id}"[^>]*>([\\s\\S]*?)</section>`));
  if (match && !/<h2\b/.test(match[1])) problems.push(`La sección "${id}" se muestra sin título (h2).`);
}

// 5) Idioma de la interfaz (spec 004: RF-9, RF-11, RF-12, RF-13, RF-18). La web lleva `lang`, y ningún
// texto fijo (visible, `aria-label` o `placeholder`) ni mensaje de WhatsApp de otro idioma puede estar
// presente si no viene de los datos. Se busca por palabra completa para que "Contact" no salte dentro
// de "Contacto", y se eximen los textos que son iguales en el idioma de la web ("Email").
const { LANGUAGES, UI_TEXT } = await import("../src/content/ui-text.ts");
const language = LANGUAGES.includes(data.language) ? data.language : "es";
const own = UI_TEXT[language];

function flatten(node, skip, out = []) {
  for (const [key, value] of Object.entries(node)) {
    if (skip.includes(key)) continue;
    if (typeof value === "object") flatten(value, skip, out);
    else out.push(value);
  }
  return out;
}
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ownTexts = new Set(flatten(own, ["htmlLang"]).map((t) => t.toLowerCase()));

// 5a) Atributo de idioma de la página.
const lang = /<html\b[^>]*\slang="([^"]*)"/.exec(html)?.[1];
if (lang !== own.htmlLang) problems.push(`La página declara lang="${lang}" y debería declarar "${own.htmlLang}" (idioma "${language}").`);

// 5b) Textos de otros idiomas en el texto visible y en los atributos que se leen en voz alta o se ven.
const attributeTexts = [...html.matchAll(/\s(?:aria-label|placeholder|title)="([^"]*)"/g)].map((m) => m[1]);
// Las direcciones de correo (el ejemplo del formulario o el del cliente) no son texto de interfaz:
// "voce@email.com" contiene la palabra "email" sin ser una etiqueta en otro idioma.
const scanned = `${visibleText} | ${attributeTexts.join(" | ").toLowerCase()}`.replace(/\S+@\S+/g, " ");
for (const other of LANGUAGES.filter((l) => l !== language)) {
  for (const text of flatten(UI_TEXT[other], ["htmlLang", "message"])) {
    const needle = text.toLowerCase();
    if (ownTexts.has(needle) || strings.some((s) => s.includes(needle))) continue;
    const word = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(needle)}(?![\\p{L}\\p{N}])`, "u");
    if (word.test(scanned)) problems.push(`La web en "${language}" muestra "${text}", un texto fijo del idioma "${other}" que no está en los datos.`);
  }
}

// 5c) Mensajes prellenados de WhatsApp: deben ser los del idioma de la web.
const messagePatterns = Object.values(own.message).map((template) => {
  const pieces = template.split(/\{\w+\}/).map(escapeRegExp);
  return new RegExp(`^${pieces.join(".+")}$`, "s");
});
for (const raw of new Set([...html.matchAll(/https:\/\/wa\.me\/[^?"'\s<>]*\?text=([^"\s<>]*)/g)].map((m) => m[1]))) {
  let text;
  try {
    text = decodeURIComponent(raw);
  } catch {
    problems.push(`Un enlace de WhatsApp lleva un mensaje mal codificado: ${raw.slice(0, 60)}`);
    continue;
  }
  if (!messagePatterns.some((pattern) => pattern.test(text))) {
    problems.push(`Un mensaje de WhatsApp no está en el idioma de la web ("${language}"): "${text.slice(0, 80)}".`);
  }
}

// 6) Botón de la galería y CV (S4, S5). Se leen las etiquetas <a> completas para mirar target y rel.
const attr = (tag, name) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const safeBlank = (tag) => attr(tag, "target") === "_blank" && /\bnoopener\b/.test(attr(tag, "rel") ?? "") && /\bnoreferrer\b/.test(attr(tag, "rel") ?? "");
const unescapeAttr = (text) => text.replace(/&amp;/g, "&");
const products = data.products ?? [];
const gallery = /<section\b[^>]*\sid="proyectos"[^>]*>([\s\S]*?)<\/section>/.exec(html)?.[1];
if (products.length > 0 && gallery === undefined) problems.push('Hay proyectos y no se muestra la sección "proyectos".');
if (products.length === 0 && gallery !== undefined) problems.push('Se muestra la sección "proyectos" sin proyectos.');
if (gallery !== undefined) {
  const tags = [...gallery.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
  const wa = tags.filter((t) => /\shref="https:\/\/wa\.me\//.test(t));
  const external = tags.filter((t) => /\shref="https?:\/\//.test(t) && !wa.includes(t));
  const withLink = products.filter((p) => p.link).length;
  if (external.length !== withLink) problems.push(`La galería tiene ${external.length} botón(es) "Ver más" y los datos tienen ${withLink} proyecto(s) con link.`);
  if (wa.length !== products.length - withLink) problems.push(`La galería tiene ${wa.length} botón(es) de WhatsApp y los datos tienen ${products.length - withLink} proyecto(s) sin link.`);
  for (const tag of external) {
    if (!safeBlank(tag)) problems.push(`Un enlace externo de la galería no lleva target="_blank" con rel="noopener noreferrer": ${tag.slice(0, 100)}`);
  }
}
const cvTags = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]).filter((t) => attr(t, "aria-label") === own.cv.aria);
if (data.cv) {
  const mine = cvTags.filter((t) => unescapeAttr(attr(t, "href") ?? "") === data.cv);
  if (mine.length !== 1) problems.push(`Con cv se esperaba 1 enlace al CV y hay ${mine.length}.`);
  for (const tag of mine) if (!safeBlank(tag)) problems.push(`El enlace al CV no lleva target="_blank" con rel="noopener noreferrer": ${tag.slice(0, 100)}`);
} else if (cvTags.length > 0) {
  problems.push("Sin cv en los datos, la web muestra un enlace al CV.");
}

// 7) SEO mínimo del inicio: que borrar las etiquetas del .astro no pase en silencio.
if (!/<meta\b[^>]*\sproperty="og:title"/.test(html)) problems.push("El inicio no tiene og:title.");
const jsonLdTypes = [...html.matchAll(/<script\b[^>]*\stype="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => {
  try {
    return JSON.parse(m[1])["@type"];
  } catch {
    return undefined;
  }
});
if (!jsonLdTypes.includes("Person")) problems.push('El inicio no tiene un JSON-LD legible con @type "Person".');
for (const file of ["robots.txt", "sitemap.xml"]) {
  if (!existsSync(resolve(root, "dist", file))) problems.push(`Falta dist/${file}.`);
}
const robotsPath = resolve(root, "dist/robots.txt");
const sitemapUrl = existsSync(robotsPath) ? /^Sitemap:\s*(\S+)/m.exec(read(robotsPath, ""))?.[1] : undefined;
if (sitemapUrl) {
  const link = /<link\b[^>]*\srel="canonical"[^>]*>/.exec(html)?.[0] ?? "";
  const canonical = /\shref="([^"]*)"/.exec(link)?.[1] ?? "";
  if (!URL.canParse(canonical) || new URL(canonical).origin !== new URL(sitemapUrl).origin) {
    problems.push(`robots.txt enlaza ${sitemapUrl} y el canonical del inicio es "${canonical}": deben tener el mismo dominio.`);
  }
}

// 8) Analítica y cookies (S6, S8). Sin `analytics` no queda rastro; con ella hay aviso y nada de Google ni de
// Meta en una etiqueta que el navegador cargue solo (solo el script, tras aceptar).
const THIRD_PARTY = /googletagmanager\.com|google-analytics\.com|connect\.facebook\.net|facebook\.com\/tr\b/;
const hasBanner = /<[^>]+\sdata-cookie-consent[\s=>]/.test(html);
if (data.analytics?.ga4Id || data.analytics?.metaPixelId) {
  if (!hasBanner) problems.push("Con analytics en los datos, falta el aviso de cookies.");
  if (!/<button\b[^>]*\sdata-cookie-preferences\b/.test(html)) problems.push("Con analytics en los datos, falta el botón de preferencias de cookies del pie.");
  const autoLoaded = [
    ...[...html.matchAll(/<(?:script|img|iframe|link)\b[^>]*>/g)].map((m) => m[0]),
    ...[...html.matchAll(/<noscript\b[\s\S]*?<\/noscript>/g)].map((m) => m[0]),
  ].filter((tag) => THIRD_PARTY.test(tag));
  for (const tag of autoLoaded) problems.push(`Se pide algo a Google o Meta antes de aceptar: ${tag.slice(0, 100)}`);
} else if (hasBanner || THIRD_PARTY.test(html) || html.includes("cookie-consent")) {
  problems.push("Sin analytics en los datos, la web tiene rastro de analítica o del aviso de cookies.");
}

if (problems.length > 0) {
  console.log(`dist/index.html: ${problems.length} problema(s):`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log(
  `dist/index.html: ${anchors.length} enlace(s) interno(s) con destino y ${waLinks.length} enlace(s) wa.me con el número de contacto. Sin problemas.`,
);
