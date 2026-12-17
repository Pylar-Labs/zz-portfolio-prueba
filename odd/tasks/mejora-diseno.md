# ODD mejora-diseno
Estado: HECHA y commiteada (sin push) · Rama: feature/mejora-diseno · Entrega: ask-on-risk
Commits: 0ebfe71 (T1 + tokens de fuente/escala en theme.css) · 05448df (T3 + fix S9) · 3981f6a (T2) · 2c7421a (T4–T7, T2b, `<title>` con eslogan, «Cerrar menú») · d535cad (docs).
Siguiente paso: la persona decide push/PR/merge. Sin probar en Chrome: cambio de aria-label del menú; pregunta abierta: qué hacer con `tagline` (ya no se muestra); T2 espera la decisión de carga de fuentes (A archivos en repo / B Fontsource / C Google Fonts).

## Specs
> Dirección A «Galería limpia», definida en `docs/design.md`. Solo el QUÉ.
- S1: Cuando se valida una paleta, el sistema debe fallar si algún par de la regla de contraste de `docs/design.md` queda por debajo de 4.5:1 (texto) o 3:1 (iconos). Ejemplo: `primary-foreground` blanco sobre `#248F62` (4.05:1) → fallo con el par y el valor. Check: `npm run test:schema` (o el script que se acuerde en T1) en rojo con la paleta antigua y en verde con la nueva.
- S2: Los textos y botones de la paleta por defecto deben tener contraste ≥ 4.5:1 (botones con `primary-foreground`, cifras de «Sobre mí» con `secondary`). Check: el script de S1 sobre `theme.css`.
- S3: El botón flotante de WhatsApp y la tarjeta de WhatsApp de Contacto deben tener contraste ≥ 4.5:1 en texto y ≥ 3:1 en el icono. Check: el script de S1 más inspección en Chrome.
- S4: Los contenedores de imagen de la galería deben tener tono y borde propios y tamaño o proporción explícitos, de modo que una imagen casi blanca o aún sin cargar no parezca un recuadro blanco vacío. Check: Chrome a 375 y 1280 px con las imágenes demo y con la carga lenta (`emulate` Slow 3G).
- S5: La cabecera debe ser opaca (sin transparencia ni `backdrop-blur`) con borde inferior. Check: `rg "backdrop-blur" src` sin resultados en `index.astro`; Chrome al hacer scroll sin ver el contenido pasar por detrás.
- S6: La galería no debe mostrar velo sobre la foto; el nombre del proyecto aparece solo una vez, debajo de la imagen. Check: `rg "bg-foreground/65" src` sin resultados; Chrome a 375 px.
- S7: El hero debe mostrar un solo CTA principal; el CV es un enlace secundario; el tagline y el headline no compiten (un texto menos antes del botón). Check: Chrome a 375 y 1280 px; `node scripts/check-dist.mjs` con los fixtures mínimo y máximo.
- S8: Cuando falta la foto del hero o el CV, el hero debe mostrarse sin huecos ni botones vacíos. Check: build con `SITE_DATA=scripts/fixtures/site.min.json` + `check-dist.mjs` + Chrome.
- S9: El sitio debe cargar Bricolage Grotesque (títulos) e Instrument Sans (cuerpo) con la escala de `docs/design.md`; ningún texto cae en la fuente del sistema. Check: Chrome, fuentes computadas. La forma de carga queda por decidir con la persona.
- S10: La interfaz debe usar un solo radio (`--radius`) y dejar de usar colores o radios escritos a mano fuera de `theme.css`, salvo la marca de WhatsApp. Check: `rg "rounded-(lg|xl|2xl|3xl)|#25D366|rgba\(var" src` sin resultados fuera de lo permitido.
- S11: El degradado decorativo del hero, el radial inválido, el chevron que rebota y los cuadrados detrás de las cifras no deben existir. Check: `rg "animate-bounce|bg-gradient|rgba\(var" src` sin resultados.
- S12: El movimiento debe limitarse a la entrada del hero (≤ 250 ms, `ease-out`) y a hovers bajo `@media (hover: hover)`, sin `transition-all` ni `scale-110`; con `prefers-reduced-motion` solo hay opacidad, incluido el botón de WhatsApp. Check: `rg "transition-all|scale-110" src` sin resultados; Chrome con `emulate prefersReducedMotion`.
- S13: El botón del menú móvil debe tener `aria-expanded`, `aria-controls`, foco visible y cerrarse con Escape; los botones y enlaces táctiles deben medir ≥ 44 px (incluido el botón de tarjeta y los iconos del pie). Check: Chrome a 375 px con teclado; medición de alturas.
- S14: El foco con teclado debe ser visible en todo elemento interactivo. Check: Chrome, pulsar Tab por toda la página.
- S15: No debe haber desborde horizontal a 375, 768, 1024 ni 1280 px, y la cabecera con nombre largo (≥ 24 caracteres) y los fixtures de en/pt deben seguir bien. Check: Chrome a las cuatro anchuras; builds con los fixtures + `check-dist.mjs`.
- S16: La consola no debe mostrar errores. Check: `list_console_messages` en Chrome.

## Tasks
> Etapas: tokens → componentes base → secciones. Archivos disjuntos entre tareas.
- [x] T1 (S1, S2, S3, S10) riesgo:high ruta:inline {archivos: src/styles/theme.css, src/styles/global.css, scripts/check-contrast.mjs, scripts/check-contrast.test.mjs, package.json} commit: — (sin commitear; reviewer APROBADO; verifier: test:contrast 4/0, build con «Contraste OK», check-dist OK. S3 en componentes y S10 fuera de theme.css quedan para T3–T7)
- [x] T2 (S9, S12) riesgo:medium ruta:inline {archivos: public/fonts/, src/styles/fonts.css, src/styles/global.css, src/styles/theme.css (--font-*), src/pages/index.astro (head)} commit: — (sin commitear; woff2 latin autoalojados de fonts.gstatic + OFL, @font-face swap, preload ×2, h1–h4 en Bricolage 600; typecheck 14/0, builds demo/max.en/max.pt + check-dist OK. La escala NO se aplicó: exige tocar componentes → T2b)
- [x] T2b (S9: escala 14/16/20/28/48–72 y fuente de títulos en elementos que no son h1–h4) riesgo:medium ruta:inline {archivos: src/components/sections/*.astro, src/pages/index.astro (body), global.css (font: inherit), theme.css (--text-title)} commit: — (sin commitear; bold/extrabold → semibold/medium por pesos cargados; max-w-prose; typecheck 14/0, builds demo/min/max + check-dist OK; reportó test:contrast «14 pass» (eran 4): repetir en T8. Chrome → T8)
- [x] T3 (S10, S12, S13, S14) riesgo:medium ruta:inline {archivos: src/components/ui/button.tsx, src/components/ui/card.tsx} commit: — (sin commitear; radio `rounded-[var(--radius)]`, h-11 en default/sm/icon, sin sombras en botones, card con sombra solo al hover; typecheck 14/0, build + check-dist OK. Medición en Chrome pendiente → T8)
- [x] T4 (S5, S13, S14, S15) riesgo:medium ruta:inline {archivos: src/pages/index.astro} commit: — (sin commitear; cabecera opaca con borde, aria-expanded/controls + Escape, foco y 44 px en menú/pie/CTA; typecheck 14/0, builds demo/max/min + check-dist OK. Etiqueta «Abrir menú» no cambia a «Cerrar» (falta clave en ui-text.ts, fuera de alcance). Chrome → T8)
- [x] T5 (S3, S7, S8, S11, S12) riesgo:medium ruta:inline {archivos: src/components/sections/Hero.astro, src/components/sections/WhatsAppFloat.astro} commit: — (sin commitear; WhatsApp con tokens, sin degradado/radial/chevron, CV y ctaSecondary como enlaces, entrada 250 ms ease-out; typecheck 14/0, builds demo/min/max + check-dist OK. Abierto: `tagline` ya no se muestra en ninguna parte → decisión de la persona. Chrome → T8)
- [x] T6 (S4, S6, S13) riesgo:medium ruta:inline {archivos: src/components/sections/ProductGrid.astro} commit: — (sin commitear; contenedor `bg-accent aspect-[4/3] border-b`, img 800×600, sin velo ni zoom, botón min-h-11; typecheck 14/0, builds demo/min/max/price/max.en + check-dist OK. Decisión del implementer: `border-b` y no borde completo (la tarjeta ya lo tiene). Chrome + Slow 3G → T8)
- [x] T7 (S3, S11, S13) riesgo:medium ruta:inline {archivos: src/components/sections/About.astro, src/components/sections/Contact.astro} commit: — (sin commitear; sin cuadrados ni degradado en cifras, WhatsApp con tokens, inputs/email/tarjeta min-h-11 + foco ring, chips con --radius; test:contrast 4/0, typecheck 14/0, builds demo/min/max/en/pt + check-dist OK; grep global de restos en src/ vacío. Chrome (tarjeta de cifras a 4 anchos, chips text-primary sobre bg-primary/10) → T8)
- [x] T8 (S14, S15, S16) riesgo:passive ruta:inline {archivos: MEMORY.md, docs/constitution.md} commit: — (verifier: S1–S16 PASS tras corregir S9 (`button.tsx` sm `text-sm`; grep `text-xs` en src vacío, typecheck 14/0, build + check-dist OK). constitution.md sin tocar: propuesta pendiente) (revisión final en Chrome y actualización de memoria; la regla de UI de la constitución se propone, no se aplica sin aprobación)

## Verification
- `npm run validate`
- `npm run test:schema`
- `npm run test:typecheck`
- `node --test scripts/compare-builds.test.mjs`
- `npm run build` y `node scripts/check-dist.mjs`
- Builds con `SITE_DATA=scripts/fixtures/site.min.json`, `site.max.json` y los fixtures en en/pt; tras cada uno, `node scripts/check-dist.mjs` con la misma `SITE_DATA`.
- `npm run test:contrast` (comprobador de contraste de T1) en verde.
- Chrome DevTools MCP con `npm run dev`: secciones, enlaces `wa.me`, consola sin errores, foco con teclado, medir a 375 (`emulate 375x812x2,mobile,touch`), 768, 1024 y 1280 px (cabecera y tarjeta de cifras incluidas), Slow 3G para S4 y `prefersReducedMotion` para S12.

## Known environmental failures
- `npm run test:schema` a veces da 832/1: el test «para todo par de campos independientes…» (`scripts/site-errors.test.mjs:307`) tiene un límite fijo de 30 000 ms (línea 328) y en esta máquina tarda ~30 s. Repetirlo; si pasa 833/0, no es regresión. No correrlo en paralelo con otros comandos.

## Log
- L1: "/design revisar" · "quiero lo que recomienda el agente, impeccable, y si eso es la opcion a o algo mejor"
- L2: la persona eligió la dirección A «Galería limpia» (evolutiva), con la comprobación automática de contraste de la paleta. impeccable lo instalará la persona; no es dependencia del proyecto.
- L3: decisión del diseñador: el modo oscuro y las dependencias nuevas (fuentes) quedan fuera hasta que la persona decida; la forma de cargar fuentes se pregunta en T2.
- L4: el fallo del «recuadro blanco» sigue sin reproducirse; S4 y S5 son la mejora de diseño que lo cubre por si se confirma.
- L5: "ya esta impeccable instalado, apruebo las modificaciones" → documento aprobado; empieza T1.
- L10: "hace las 3 cosas que decis, la 4 me fijo el comando" → (1) `<title>` «Nombre · eslogan», (2) `closeMenu` en ui-text.ts (es/en/pt) + aria-label dinámico, (3) commits por unidad en la rama, sin push. El aviso de impeccable lo resuelve la persona.
- L9: T8 (verifier): S1–S8 y S10–S16 PASS; S9 FAIL por 12 px en botones de galería (`button.tsx:20` `sm` con `text-xs`) → corrección a `text-sm` (14 px, escalón de la escala; sin decisión humana). Todos los comandos en verde (test:schema 833/0, compare-builds 17/0, 16 builds + check-dist). Sin comprobar: Tab real, Slow 3G real (simulado), en/pt en Chrome, consola de preview. `docs/design.md` es el artefacto del /design previo (no de una T#).
- L8: T2 dejó sin aplicar la escala de S9 porque sus archivos no incluían componentes (fallo de planificación del padre). Se añade T2b sobre las secciones, en serie, sin ampliar el alcance de S9.
- L7: "ambas opciones A" → fuentes autoalojadas (woff2 en el repo, sin dependencias ni peticiones a terceros); `tagline` → meta-descripción. Hallazgo del padre: `<meta name="description">` ya usa `description` (index.astro:28), así que la opción A del tagline se replantea a la persona.
- L6: T1 revisada (reviewer: APROBADO, 0 altos). Tanda de corrección aceptada: encadenar el comprobador al build (S1 «el sistema debe fallar») y test con la paleta antigua por nombre de par + token ausente. Descartados por alcance: ruta por argv, quitar par de icono redundante (S3 lo pide), `.dark` futuro. design.md: ratios corregidos (muted-fg 6.5, WhatsApp ~8.7).
