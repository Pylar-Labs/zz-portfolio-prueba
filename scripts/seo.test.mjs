// Tests de las etiquetas para compartir, JSON-LD, sitemap y robots (seo-y-analitica: S1, S2, S3).
// Ejecutar: node --test scripts/seo.test.mjs   (o: npm run test:schema)
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { applyDefaults } from "../src/content/site.schema.ts";
import { buildSeo, robotsTxt, sitemapXml } from "../src/content/seo.ts";

const SITE = new URL("https://ejemplo.com");
const PHOTO = "https://img.example.com/foto.jpg";
const demo = JSON.parse(readFileSync(new URL("../src/content/site.data.json", import.meta.url), "utf8"));

// Datos sintéticos a partir de la demo, ya completados como los recibe la página.
function data(change = () => {}) {
  const raw = structuredClone(demo);
  raw.hero.image = PHOTO;
  change(raw);
  return applyDefaults(raw);
}
const tags = (seo) => Object.fromEntries(seo.meta.map((m) => [m.property ?? m.name, m.content]));
const ld = (seo) => JSON.parse(seo.jsonLd);

describe("dominio", () => {
  it("con dominio: canonical, og:url y url en JSON-LD con barra final", () => {
    const seo = buildSeo(data(), SITE);
    assert.equal(seo.canonical, "https://ejemplo.com/");
    assert.equal(tags(seo)["og:url"], "https://ejemplo.com/");
    assert.equal(ld(seo).url, "https://ejemplo.com/");
  });

  it("sin dominio: nada que exija una URL absoluta", () => {
    const seo = buildSeo(data(), undefined);
    assert.equal(seo.canonical, undefined);
    assert.ok(!("og:url" in tags(seo)));
    assert.ok(!("url" in ld(seo)));
  });

  it("sitemap: la página con dominio, vacío sin él, y escapa el XML", () => {
    assert.match(sitemapXml(SITE), /<url><loc>https:\/\/ejemplo\.com\/<\/loc><\/url>/);
    assert.ok(!sitemapXml(undefined).includes("<loc>"));
    assert.match(sitemapXml(SITE, ["/?a=1&b='2'"]), /a=1&amp;b=%272%27/);
  });

  it("robots: enlaza el sitemap solo con dominio", () => {
    assert.equal(robotsTxt(SITE), "User-agent: *\nAllow: /\nSitemap: https://ejemplo.com/sitemap.xml\n");
    assert.equal(robotsTxt(undefined), "User-agent: *\nAllow: /\n");
  });
});

describe("etiquetas para compartir", () => {
  it("básicas: título, descripción, tipo y nombre del sitio", () => {
    const t = tags(buildSeo(data(), SITE));
    assert.equal(t["og:title"], `${demo.name} · ${demo.tagline}`);
    assert.equal(t["og:description"], demo.description);
    assert.equal(t["og:type"], "website");
    assert.equal(t["og:site_name"], demo.name);
  });

  it("og:locale en los tres idiomas", () => {
    for (const [language, locale] of [["es", "es_AR"], ["en", "en_US"], ["pt", "pt_BR"]]) {
      assert.equal(tags(buildSeo(data((d) => (d.language = language)), SITE))["og:locale"], locale);
    }
  });

  it("foto remota: og:image con o sin dominio, tarjeta grande y sin alt", () => {
    for (const site of [SITE, undefined]) {
      const seo = buildSeo(data(), site);
      assert.equal(tags(seo)["og:image"], PHOTO);
      assert.equal(tags(seo)["twitter:card"], "summary_large_image");
      assert.ok(!("og:image:alt" in tags(seo)));
      assert.equal(ld(seo).image, PHOTO);
    }
  });

  it("foto local: absoluta con dominio y omitida sin él", () => {
    // El contrato hoy solo admite http/https; la regla protege si la ruta llegara a ser local.
    const local = data();
    local.hero.image = "/foto.jpg";
    assert.equal(tags(buildSeo(local, SITE))["og:image"], "https://ejemplo.com/foto.jpg");
    const without = buildSeo(local, undefined);
    assert.ok(!("og:image" in tags(without)));
    assert.equal(tags(without)["twitter:card"], "summary");
    assert.ok(!("image" in ld(without)));
  });

  it("sin foto: sin og:image y tarjeta summary", () => {
    const seo = buildSeo(data((d) => delete d.hero.image), SITE);
    assert.ok(!("og:image" in tags(seo)));
    assert.equal(tags(seo)["twitter:card"], "summary");
    assert.ok(!("image" in ld(seo)));
  });
});

describe("JSON-LD", () => {
  it("Person con profesión, contacto y redes", () => {
    const seo = buildSeo(
      data((d) => (d.social = { instagram: "https://instagram.com/x", facebook: "https://facebook.com/x" })),
      SITE,
    );
    assert.deepEqual(ld(seo), {
      "@context": "https://schema.org",
      "@type": "Person",
      name: demo.name,
      jobTitle: demo.profession,
      description: demo.description,
      url: "https://ejemplo.com/",
      image: PHOTO,
      telephone: demo.contact.phone,
      email: demo.contact.email,
      address: demo.contact.address,
      sameAs: ["https://instagram.com/x", "https://facebook.com/x"],
    });
  });

  it("sin redes, teléfono ni dirección: los campos se omiten", () => {
    const seo = buildSeo(
      data((d) => {
        delete d.social;
        delete d.contact.phone;
        delete d.contact.address;
      }),
      SITE,
    );
    for (const key of ["sameAs", "telephone", "address"]) assert.ok(!(key in ld(seo)), key);
  });

  it("un texto del cliente no puede cerrar el <script>", () => {
    const name = `Ana </script><script>alert("x")</script>`;
    const seo = buildSeo(data((d) => (d.name = name)), SITE);
    assert.ok(!seo.jsonLd.includes("<"));
    assert.equal(ld(seo).name, name);
  });
});
