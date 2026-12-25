// Etiquetas para compartir, JSON-LD, sitemap y robots. `site` es `Astro.site`: sin dominio (build local)
// se omite todo lo que exige una URL absoluta.
import type { ResolvedSite } from "./site.schema.ts";

const OG_LOCALE: Record<string, string> = { es: "es_AR", en: "en_US", "pt-BR": "pt_BR" };

const isHttp = (value: string) => /^https?:\/\//i.test(value);
const absolute = (path: string, site: URL | undefined) => (site ? new URL(path, site).href : undefined);

export function buildSeo(data: ResolvedSite, site: URL | undefined, pathname = "/") {
  const { name, profession, tagline, description, hero, contact, social, ui } = data;
  const canonical = absolute(pathname, site);
  const image = hero.image && (isHttp(hero.image) ? hero.image : absolute(hero.image, site));
  const sameAs = [social.instagram, social.facebook].filter((url): url is string => !!url && isHttp(url));

  const meta: { property?: string; name?: string; content: string }[] = [
    { property: "og:title", content: `${name} · ${tagline}` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: OG_LOCALE[ui.htmlLang] },
    { property: "og:site_name", content: name },
    ...(canonical ? [{ property: "og:url", content: canonical }] : []),
    ...(image ? [{ property: "og:image", content: image }] : []),
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
  ];

  // JSON.stringify omite los `undefined`; `<` escapado para que ningún texto cierre el <script>.
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: profession,
    description,
    url: canonical,
    image: image || undefined,
    telephone: contact.phone || undefined,
    email: contact.email || undefined,
    address: contact.address || undefined,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  }).replace(/</g, "\\u003c");

  return { canonical, meta, jsonLd };
}

const XML_ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const escapeXml = (text: string) => text.replace(/[&<>"']/g, (char) => XML_ENTITIES[char]);

// Sin dominio el sitemap sale vacío: no publica URLs inventadas.
export function sitemapXml(site: URL | undefined, paths = ["/"]) {
  const urls = site ? paths.map((path) => `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>\n`).join("") : "";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`;
}

export function robotsTxt(site: URL | undefined) {
  const sitemap = absolute("/sitemap.xml", site);
  return `User-agent: *\nAllow: /\n${sitemap ? `Sitemap: ${sitemap}\n` : ""}`;
}
