# ODD portfolio
Estado: hecho · Rama: master (commit ce1c5e9) · Entrega: ask-on-risk
Siguiente paso: la persona revisa capturas; push/remoto solo si lo pide.

## Specs
> Palabras exactas de la persona entre comillas.
- S1: "Clona el proyecto template-landing como base para un nuevo template: Portfolio". El clon construye y pasa los tests igual que landing antes de adaptarlo. Check: `npm run test:schema`, `npm run build`.
- S2: Contrato propio del portfolio, versión 1.0 (decisión de la persona: «opcion A»). Parte del contrato 2.3 de landing: quita `services` y `testimonials`; añade profesión, foto/logo y CV. Datos inválidos siguen rechazándose con la lista completa de errores. Check: `npm run test:schema`, `npm run validate`.
- S3: "Páginas: 1 (one page)". Secciones, en este orden: "Hero (nombre, profesión, foto/logo)" · "Galería de proyectos (grid de imágenes con hover/detalle)" · "Sobre mí" · "Contacto + WhatsApp" · "Descarga de CV en PDF (botón)". Sin Servicios ni Testimonios; el menú solo enlaza secciones que existen. Check: build + `node scripts/check-dist.mjs` + Chrome a 375 y 1280 px.
- S4: "ProductGrid: se reutiliza como "galería de proyectos" — mismo componente, pero sin precio visible (se oculta el campo `price` vía config) y el botón cambia a "Ver más" o "Consultar"." Conducta (la persona eligió «opcion A»): cada proyecto tiene un enlace opcional (http/https: Behance, web, Drive…). Con enlace, el botón dice «Ver más» y abre el enlace en otra pestaña; sin enlace, dice «Consultar» y abre WhatsApp con el mensaje del proyecto. Sin JS de cliente. Por defecto no se muestra precio. Hover: la imagen muestra un velo con el nombre del proyecto.
- S5: CV: botón de descarga de un PDF indicado en los datos (URL http/https); sin CV no se muestra el botón. Check: build con fixture con y sin CV.
- S6: Público: "freelancers, artistas, diseñadores, fotógrafos. Plan Esencial o Catalogo." Datos de demo y textos neutros acordes a ese público, en es, en y pt.

## Tasks
- [x] T1 (S1) riesgo:medium ruta:delegada(implementer) {archivos: copia de template-landing salvo excluidos; package.json name} commit: —
- [x] T2 (S2, S4, S5, S6) riesgo:high ruta:delegada(implementer) + reviewer — contrato 1.0, datos demo, fixtures, tests, docs generados; y lo MÍNIMO en componentes/index/check-dist para que build y check-dist sigan en verde (quitar Services/Testimonials, renombrar anclas) {archivos: src/content/*, scripts/*, scripts/fixtures/*, docs/site-schema.md, docs/site.schema.json, src/pages/index.astro, src/components/sections/*} commit: —
- [x] T3 (S3, S4, S5, S6) riesgo:medium ruta:delegada(implementer) + verifier UI — UI nueva: Hero con foto y profesión, galería con hover y botón Ver más/Consultar, botón de CV, orden de secciones + restos de la revisión de T2 (ver L8) {archivos: src/components/sections/*, src/pages/index.astro, src/content/ui-text.ts, src/content/site.schema.ts (solo too_few, comentarios, CHANGELOG), scripts/check-dist.mjs, scripts/fixtures/*, scripts/*.test.mjs, docs/site-schema.md, docs/site.schema.json} commit: —

## Verification
- `npm run test:schema`
- `npm run test:typecheck`
- `npm run build` y después `node scripts/check-dist.mjs`
- Builds con `SITE_DATA=scripts/fixtures/site.min.json` y `site.max.json` (y `.en`/`.pt`) + `node scripts/check-dist.mjs` tras cada uno.

## Known environmental failures
- (ninguno conocido todavía)

## Log
- L1: "Clona el proyecto template-landing como base para un nuevo template: Portfolio **Para quién:** freelancers, artistas, diseñadores, fotógrafos. Plan Esencial o Catalogo. **Páginas:** 1 (one page) **Secciones:** - Hero (nombre, profesión, foto/logo) - Galería de proyectos (grid de imágenes con hover/detalle) - Sobre mí - Contacto + WhatsApp - Descarga de CV en PDF (botón) **ProductGrid:** se reutiliza como "galería de proyectos" — mismo componente, pero sin precio visible (se oculta el campo `price` vía config) y el botón cambia a "Ver más" o "Consultar". Ajustá las secciones y el ProductGrid según corresponda a este tipo de negocio."
- L2: Setup completado (project-init); `check-setup.mjs` exit 0.
- L3: Persona elige contrato propio 1.0 («opcion A»).
- L5: T1 hecho (implementer). Excluidos: .git, node_modules, dist, specs, .astro, .adopt-backup y archivos ODD; .gitignore fusionado; solo `name` cambiado en package.json/lock. Evidencia: `npm ci` OK; check-setup exit 0; test:schema 856/0; compare-builds 17/0; build exit 0; check-dist sin problemas; test:typecheck 14/0. Comprobado por el padre: package.json name=template-portfolio, src/ y fixtures presentes, dist/index.html existe. Nota: verificación corrida con package*.json en LF; la versión final solo difiere en CRLF.
- L6: Persona elige «opcion A» para el botón: enlace opcional por proyecto (Ver más) o WhatsApp (Consultar). S4 reescrita. T2 amplía su alcance a lo mínimo de componentes para no dejar el build roto (quitar `services`/`testimonials` rompe index.astro).
- L7: T2 hecho (implementer). Evidencia: test:schema 833/0 (856 de landing menos íconos, rating, services, testimonials, removed_field); test:typecheck 14/0; validate «contrato 1.0»; build + check-dist OK con demo y min/max es/en/pt; RED observado contra el esquema 2.3 de landing. Borrados Services.astro, Testimonials.astro, icons.ts. Umbrales de site-errors bajados 50→40 hojas y 100→80 mutaciones (quedan 46/90).
- L8: Reviewer independiente: APROBADO sin bloqueos; repitió test:schema, typecheck, validate, builds y schema:export (docs sin cambios). Umbrales: legítimos. Pasan a T3: (1) check en check-dist del botón de galería (target/rel, nº de «Ver más»/«Consultar»); (3) quitar `too_few` muerto y el `min` de `list()` + schema:export; textos residuales (`message.product` «producto», OLD_FIXED_TEXTS, fixtures min «Quiénes somos», comentario schema:285, nota «antes true» en CHANGELOG). `whatsappNumber` → `unrecognized_field` (antes `removed_field`): se mantiene por ser contrato 1.0 sin historia; la persona puede revertirlo.
- L9: T3 implementado (implementer). Evidencia: test:schema 833/0 (una ejecución en paralelo con typecheck falló por tiempo en un test de pares de 37 s; repetido solo, verde); test:typecheck 14/0; build + check-dist OK con demo y min/max es/en/pt; RED de check-dist observado quitando `noreferrer` de «Ver más» y `target` del CV (exit 1) y GREEN al restaurar. Textos fijos en primera persona (voseo), `message.product` con «proyecto», clave nueva `cv`. `too_few` eliminado + schema:export. Sin comprobar aún: UI en navegador y fixtures price/stats con el nuevo `OLD_FIXED_TEXTS`. Verifier en curso.
- L10: Verifier: test:schema 833/0; build + check-dist OK con demo, min y los 9 fixtures price/stats («Quiénes somos» no falla: check-dist excluye los datos usados). Chrome 1280/375: orden, anclas, menú, sin scroll horizontal, Hero con foto y CV, Hero min sin foto ni CV, 3 «Ver más» + 3 «Consultar» con «proyecto», sin precio, velo en hover y foco, consola sin errores (solo aviso de autocomplete). Hallazgo: contraste del velo < 4.5:1 en fondos claros (mín. 4.31) → una tanda de corrección enviada al implementer. Bajos sin acción: el botón flotante de WhatsApp tapa a ratos un «Ver más» a 375; aviso de autocomplete del formulario (heredado de landing).
- L11: Corrección de contraste: velo `bg-foreground/60` → `/65` (implementer: 4.84:1 sobre blanco, peor caso; antes 4.14). build exit 0 + check-dist sin problemas. Padre: clase `foreground\/65` presente en dist/_astro/*.css; cálculo propio ≈5:1. No se repitió la captura del velo en Chrome tras el cambio (solo opacidad).
- L12: Persona pidió git init + primer commit («si»). Commit único ce1c5e9 en `master` (114 archivos) con T1–T3: el trabajo se hizo antes de existir git, no se pudo separar por unidad. Sin gitleaks instalado: sin escaneo de secretos (solo nombres de archivo). Sin push ni remoto.
- L4: Sin Engram en esta sesión: el estado vive en este archivo + MEMORY.md.
