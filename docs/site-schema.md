# Contrato de datos del sitio

> Documento generado desde `src/content/site.schema.ts` con `npm run schema:export`. No se edita a mano.

Versión del contrato: 1.1

## Cómo se entregan los datos

Los datos del sitio son un archivo JSON (`src/content/site.data.json`). Se validan con `npm run validate` antes de construir la web, y la construcción (`npm run build`) falla si no son válidos.

Los datos no llevan un campo de versión: la versión es la de este contrato. Un campo `version` en los datos se rechaza como campo no previsto.

Los campos que no figuran en este documento se rechazan (`unrecognized_field`). Un campo opcional se omite quitándolo; si se incluye, no puede estar vacío. Las listas vacías equivalen a ausentes.

## Campos

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `language` | texto | No | Idioma de la interfaz fija de la web (opcional): `es` (español), `en` (inglés) o `pt` (portugués de Brasil), escritos exactos. Por defecto `es`. Cambia el menú, el formulario, los botones, el pie, las tarjetas de contacto, los `aria-label`, los mensajes de WhatsApp, los títulos neutros de sección y la etiqueta por defecto del botón de producto. No traduce lo que escribe el cliente. |
| `name` | texto | Sí | Nombre de la persona o del estudio. Máximo 80 caracteres, una sola línea. |
| `profession` | texto | Sí | Profesión que se muestra junto al nombre en el Hero (obligatoria), por ejemplo "Fotógrafa de bodas". Máximo 80 caracteres, una sola línea. |
| `tagline` | texto | Sí | Eslogan. Máximo 80 caracteres, una sola línea. |
| `description` | texto | Sí | Descripción de la web (también para buscadores). Máximo 500 caracteres. |
| `hero` | objeto | Sí | Sección inicial de la web (obligatoria). |
| `hero.headline` | texto | Sí | Titular principal de la web. Máximo 80 caracteres, una sola línea. |
| `hero.image` | texto | No | Foto o logo del Hero (opcional). URL http o https, hasta 2000 caracteres. Sin imagen, el Hero no muestra ninguna. |
| `hero.subheadline` | texto | Sí | Subtítulo bajo el titular. Máximo 500 caracteres. |
| `hero.ctaPrimary` | objeto | Sí | Botón principal (obligatorio). |
| `hero.ctaPrimary.label` | texto | Sí | Texto del botón. Máximo 40 caracteres, una sola línea. |
| `hero.ctaPrimary.href` | texto | Sí | Destino del botón: URL completa http/https o ancla interna en minúsculas (por ejemplo #contacto) a una sección que exista con estos datos. |
| `hero.ctaSecondary` | objeto | No | Botón secundario (opcional). Si se incluye, lleva etiqueta y destino. |
| `hero.ctaSecondary.label` | texto | Sí, si existe `hero.ctaSecondary` | Texto del botón. Máximo 40 caracteres, una sola línea. |
| `hero.ctaSecondary.href` | texto | Sí, si existe `hero.ctaSecondary` | Destino del botón: URL completa http/https o ancla interna en minúsculas (por ejemplo #contacto) a una sección que exista con estos datos. |
| `about` | objeto | Sí | Sección "Sobre mí" (obligatoria). |
| `about.title` | texto | Sí | Título de la sección "Sobre mí". Máximo 80 caracteres. |
| `about.body` | texto | Sí | Texto de la sección "Sobre mí". Máximo 500 caracteres. |
| `about.stats[]` | lista (0 a 3) | No | Cifras de "Sobre mí" (opcional): hasta 3, la primera se muestra destacada. Sin cifras no se muestra la tarjeta de cifras. Lista vacía equivale a ausente. Nunca se muestra una cifra que no esté aquí. |
| `about.stats[].value` | texto | Sí, si existe `about.stats` | Valor de la cifra, por ejemplo "+14", "100%" o "24/7". Máximo 10 caracteres, una sola línea. Obligatorio junto con `label`. |
| `about.stats[].label` | texto | Sí, si existe `about.stats` | Descripción de la cifra, por ejemplo "años de experiencia". Máximo 40 caracteres, una sola línea. Obligatoria junto con `value`. |
| `about.highlights[]` | lista (0 a 5) | No | Destacados breves (opcional): hasta 5, de 40 caracteres como máximo cada uno. Lista vacía equivale a ausente. |
| `contact` | objeto | Sí | Datos de contacto (obligatorio): WhatsApp y al menos un email o un teléfono. |
| `contact.whatsapp` | texto | Sí | WhatsApp de contacto: solo dígitos con código de país (de 8 a 15), sin +, espacios ni guiones. Lo usan el botón flotante, el contacto y las consultas de cada proyecto sin enlace. |
| `contact.email` | texto | No | Email de contacto. Formato válido, máximo 254 caracteres. Obligatorio si no hay teléfono. |
| `contact.phone` | texto | No | Teléfono de contacto. De 8 a 15 dígitos; admite +, espacios, guiones y paréntesis; se muestra tal cual. Obligatorio si no hay email. |
| `contact.address` | texto | No | Dirección (opcional). Máximo 150 caracteres, una sola línea. |
| `social` | objeto | No | Redes sociales (opcional). Solo Instagram y Facebook. |
| `social.instagram` | texto | No | URL de Instagram (opcional). http o https, hasta 2000 caracteres, sin usuario ni contraseña. |
| `social.facebook` | texto | No | URL de Facebook (opcional). http o https, hasta 2000 caracteres, sin usuario ni contraseña. |
| `cv` | texto | No | CV en PDF (opcional): URL http o https del archivo, hasta 2000 caracteres. No se comprueba que termine en `.pdf` (los enlaces de Drive no lo llevan). Sin CV no hay botón de descarga. |
| `products[]` | lista (0 a 60) | No | Proyectos de la galería (opcional): hasta 60. Lista vacía equivale a ausente: no hay galería. |
| `products[].id` | texto | Sí, si existe `products` | Identificador único del proyecto: solo minúsculas, números y guiones, de 1 a 60 caracteres. |
| `products[].name` | texto | Sí, si existe `products` | Nombre del proyecto. Máximo 80 caracteres. |
| `products[].description` | texto | Sí, si existe `products` | Descripción del proyecto. Máximo 500 caracteres. |
| `products[].image` | texto | Sí, si existe `products` | URL de la imagen del proyecto (http o https). |
| `products[].link` | texto | No | Enlace del proyecto (opcional): Behance, una web, Drive… URL http o https, hasta 2000 caracteres. Con enlace el botón dice "Ver más" y lo abre en otra pestaña; sin enlace dice "Consultar" y abre WhatsApp. |
| `products[].price` | número | No | Precio: número mayor que 0, hasta 2 decimales, máximo 99.999.999,99. Obligatorio si la galería muestra precios (`productGridConfig.showPrice: true`; por defecto no se muestran). Se muestra con el formato estándar de la moneda de la galería (`productGridConfig.currency`, por defecto ARS) y del idioma de la web, con los decimales de esa moneda. En CLP y COP no admite decimales. |
| `products[].category` | texto | No | Categoría (opcional). Máximo 40 caracteres. Obligatoria si la galería agrupa por categoría; hasta 12 distintas y escritas siempre igual. |
| `productGridConfig` | objeto | No | Configuración de la galería (opcional). Sin proyectos no tiene efecto. La galería usa siempre el WhatsApp de contacto. |
| `productGridConfig.showPrice` | verdadero/falso | No | Mostrar los precios (por defecto no). |
| `productGridConfig.currency` | texto | No | Moneda de los precios del catálogo (opcional): ARS, USD, EUR, BRL, MXN, CLP, COP, PEN o UYU, escritas exactas. Por defecto ARS. CLP y COP no usan decimales. Sin proyectos no tiene efecto. |
| `productGridConfig.ctaLabel` | texto | No | Texto del botón de WhatsApp de cada proyecto sin `link` (con `link` el botón dice siempre "Ver más"). Máximo 40 caracteres. Por defecto, según el idioma: "Consultar" (es), "Inquire" (en), "Consultar" (pt). |
| `productGridConfig.groupByCategory` | verdadero/falso | No | Agrupar los proyectos por categoría (por defecto no). |
| `sections` | objeto | No | Títulos y subtítulos de las secciones de proyectos y contacto (opcional). Sin título cada sección muestra uno neutro; sin subtítulo no se muestra ninguno. |
| `sections.products` | objeto | No | Título y subtítulo de la sección de proyectos (opcional). Si la sección no se muestra, no tiene efecto. |
| `sections.products.title` | texto | No | Título de la sección de proyectos (opcional). Máximo 80 caracteres, una sola línea. Por defecto, según el idioma: "Proyectos" (es), "Projects" (en), "Projetos" (pt). |
| `sections.products.subtitle` | texto | No | Subtítulo de la sección de proyectos (opcional). Máximo 200 caracteres, una sola línea. Sin subtítulo no se muestra ninguno. |
| `sections.contact` | objeto | No | Título y subtítulo de la sección de contacto (opcional). Si la sección no se muestra, no tiene efecto. |
| `sections.contact.title` | texto | No | Título de la sección de contacto (opcional). Máximo 80 caracteres, una sola línea. Por defecto, según el idioma: "Contacto" (es), "Contact" (en), "Contato" (pt). |
| `sections.contact.subtitle` | texto | No | Subtítulo de la sección de contacto (opcional). Máximo 200 caracteres, una sola línea. Sin subtítulo no se muestra ninguno. |
| `analytics` | objeto | No | Analítica de visitas (opcional): Google Analytics 4 y/o Meta Pixel. No se carga nada de ellos hasta que el visitante acepta el aviso de cookies. Vacío equivale a ausente. |
| `analytics.ga4Id` | texto | No | ID de medición de Google Analytics 4 (opcional): "G-" seguido de 4 a 20 letras mayúsculas o números. |
| `analytics.metaPixelId` | texto | No | ID del Meta Pixel (opcional): solo dígitos, de 5 a 20. |

## Reglas entre campos

Estas reglas relacionan varios campos y no se pueden expresar en el JSON Schema.

| Código | Regla |
|---|---|
| `missing_contact_method` | En `contact` debe haber al menos un email o un teléfono, además del WhatsApp. |
| `required` | El precio de cada proyecto es obligatorio si la galería muestra precios (por defecto no); la categoría, si la galería agrupa por categoría. |
| `duplicate_id` | Los identificadores de proyecto no se repiten. |
| `inconsistent_category` | Dos categorías que difieren solo en mayúsculas o espacios se rechazan: hay que escribirlas igual. |
| `too_many_categories` | Hasta 12 categorías distintas. |
| `unknown_anchor` | Los botones solo enlazan a secciones que existen con esos datos: `#inicio`, `#sobre-mi` y `#contacto` siempre; `#proyectos` solo con proyectos. |
| `price_currency_decimals` | En CLP y COP (monedas sin decimales) los precios no llevan decimales; se comprueba también si los precios están ocultos. Sin `productGridConfig.currency` la moneda es ARS. |

## Informe de validación

`npm run validate -- --json` devuelve un informe estructurado; sin `--json` imprime el mismo contenido como texto legible. Los errores salen ordenados por ruta y sin tope. Se informan todos a la vez: una lista que excede su máximo da el error de cantidad y además los errores de cada uno de sus elementos.

```json
{
  "ok": false,
  "schemaVersion": "1.1",
  "errors": [
    { "path": "products[2].price", "code": "price_not_positive", "message": "…", "expected": ["…"] }
  ]
}
```

`path` es la ruta exacta del campo (con la posición en las listas), `code` es estable, `message` está en español y `expected` solo aparece cuando hay valores permitidos.

## Códigos de error

| Código | Significado |
|---|---|
| `required` | Falta un campo obligatorio. |
| `invalid_type` | El valor no es del tipo esperado (texto, número, lista, objeto o verdadero/falso). |
| `empty` | Texto vacío o solo con espacios. |
| `too_long` | Texto más largo que el máximo permitido. |
| `line_break` | Salto de línea donde solo se admite una línea. |
| `too_many` | Lista con más elementos que el máximo. |
| `unrecognized_field` | Campo que no forma parte del contrato. |
| `invalid_whatsapp` | WhatsApp con formato inválido (solo dígitos con código de país, de 8 a 15). |
| `invalid_phone` | Teléfono con formato inválido (8 a 15 dígitos; solo +, espacios, guiones y paréntesis). |
| `invalid_email` | Email con formato inválido o de más de 254 caracteres. |
| `unknown_language` | Idioma que el template no incluye (solo `es`, `en` y `pt`, escritos exactos); `expected` lista los permitidos. |
| `unknown_currency` | Moneda que el template no incluye (solo ARS, USD, EUR, BRL, MXN, CLP, COP, PEN y UYU, escritas exactas); `expected` lista las permitidas. |
| `price_not_positive` | Precio igual o menor que 0. |
| `price_too_high` | Precio mayor que 99.999.999,99. |
| `price_too_many_decimals` | Precio con más de 2 decimales. |
| `price_currency_decimals` | Precio con decimales en una moneda que no los usa (CLP y COP); el mensaje nombra la moneda. |
| `invalid_id` | Identificador de proyecto con caracteres no permitidos o fuera de 1 a 60. |
| `invalid_analytics_id` | Identificador de Google Analytics 4 o de Meta Pixel con formato inválido. |
| `invalid_url` | URL que no es http/https completa, con espacios, con credenciales o de más de 2000 caracteres. |
| `invalid_anchor` | Ancla interna con formato inválido (minúsculas, números y guiones). |
| `missing_contact_method` | Falta un email o un teléfono además del WhatsApp. |
| `duplicate_id` | Identificador de proyecto repetido. |
| `inconsistent_category` | Categoría escrita distinto (mayúsculas o espacios) que otra ya usada. |
| `too_many_categories` | Más de 12 categorías distintas. |
| `unknown_anchor` | Botón que apunta a una sección que no existirá con estos datos; `expected` lista las disponibles. |
| `invalid_value` | Valor no válido por otra razón. |

## Registro de cambios

### 1.1

- Nuevo campo opcional `analytics` en la raíz, con `ga4Id` (Google Analytics 4) y `metaPixelId` (Meta Pixel), cada uno opcional. Con alguno, la web muestra un aviso de cookies y no carga nada de Google ni de Meta hasta que el visitante acepta. Vacío equivale a ausente.
- Nuevo código de error `invalid_analytics_id`. Los datos del contrato 1.0 siguen siendo válidos y la web no cambia.

### 1.0

- Contrato propio del template portfolio, derivado del contrato 2.3 de template-landing (mismas reglas de validación, idioma, moneda, límites de listas y rechazo de campos no previstos).
- Se quitan `services`, `testimonials`, `sections.services` y `sections.testimonials`: un dato que los traiga se rechaza con `unrecognized_field`. Se quitan también los íconos (`unknown_icon`) y las valoraciones (`invalid_rating`).
- Nuevo campo obligatorio `profession` en la raíz: la profesión que se muestra junto al nombre (máximo 80 caracteres, una línea).
- Nuevo campo opcional `hero.image`: foto o logo del Hero (URL http/https). Sin él, el Hero no muestra imagen.
- Nuevo campo opcional `cv` en la raíz: URL http/https del PDF del CV. No se comprueba que termine en `.pdf`. Sin él no hay botón de CV.
- La galería de proyectos es `products`. Nuevo campo opcional `products[].link` (URL http/https): con enlace el botón dice "Ver más" y lo abre; sin enlace dice "Consultar" (o `productGridConfig.ctaLabel`) y abre WhatsApp.
- `productGridConfig.showPrice` vale `false` por defecto (a diferencia de template-landing): sin el campo no se muestra ni se exige el precio.
- Anclas de sección: `#inicio`, `#sobre-mi` y `#contacto` siempre; `#proyectos` solo con proyectos. Desaparecen `#nosotros`, `#servicios`, `#productos` y `#testimonios`.
- Títulos neutros por defecto: la sección de `products` se llama "Proyectos" ("Projects", "Projetos"); `catalog.cta` pasa a "Consultar" ("Inquire", "Consultar").
