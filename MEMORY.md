# MEMORY.md — Template portfolio — Pylar Labs
Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual
- Feature `odd/tasks/portfolio.md` HECHA (T1 clon, T2 contrato 1.0, T3 UI). test:schema 833/0, test:typecheck 14/0, build + check-dist OK con demo y todos los fixtures; revisada en Chrome a 375 y 1280 px.
- Página: Hero (nombre, profesión, foto opcional, botón CV opcional) → Proyectos (#proyectos, ProductGrid) → Sobre mí (#sobre-mi) → Contacto (#contacto) + WhatsApp flotante.
- Git en `master`, primer commit ce1c5e9 (todo T1–T3); sin remoto. Sin Engram. Demo: Valeria Núñez (fotógrafa ficticia, placehold.co).

## Decisiones (y por qué)
- Setup derivado de template-landing (mismo stack y comandos).
- Contrato propio 1.0 («opcion A»): sin `services`/`testimonials`; `profession` obligatorio; `hero.image`, `cv`, `products[].link` opcionales (http/https; cv sin exigir .pdf porque Drive no lo lleva). Sin historia previa: `removed_field`, `too_few`, íconos y rating eliminados; `whatsappNumber` da `unrecognized_field`.
- Botón de galería («opcion A»): con `link` → «Ver más» en pestaña nueva (`rel="noopener noreferrer"`); sin `link` → «Consultar» por WhatsApp. `showPrice` false por defecto. Sin JS de cliente.
- Velo hover de la galería `bg-foreground/65`: mínimo que da AA (4.84:1) con texto blanco sobre imagen blanca.
- Textos fijos en primera persona del singular con voseo (como la demo).
- El clon excluye `specs/` de landing y no pisa los archivos ODD.

## Aprendizajes y errores a evitar
- GateGuard («Fact-Forcing Gate») bloquea el primer Write/Edit de cada archivo: presentar los hechos y reintentar.
- landing usa CRLF en package*.json y fuentes: conservar saltos de línea al copiar.
- `check-dist.mjs` lee `SITE_DATA`: ponerla también al ejecutarlo, no solo en el build (si no, falsos errores).
- `test:schema` tiene un test de pares de ~37 s: no correrlo en paralelo con typecheck (falla por tiempo).

## Próximos pasos
- Commit e3ae751 (master): arreglos menores — footer `pb-24` para que el WhatsApp flotante no tape el final, fixtures «Sobre mí/About me/Sobre mim», borrado icon.tsx, `autocomplete` en Contact. Verde: test:schema 833/0, typecheck 14/0, builds + check-dist (demo, min, max, price, stats). Sin escaneo gitleaks (aún no estaba en PATH).
- Remoto: github.com/Pylar-Labs/template-portfolio (privado), `master` con tracking. Commit 58d69ed: quitado `lucide-react` (sin uso; components.json conserva `iconLibrary: lucide`). gitleaks 8.30.1 está en la carpeta de WinGet, no en PATH: 0 fugas.
- Abierto: «recuadro blanco que aparece y se va al scrollear» (persona). Verifier no lo reprodujo (dev y preview, 1280/375). Candidatos: cabecera `bg-background/80 backdrop-blur-md` (index.astro:35) o fondo `bg-muted` casi blanco de imágenes lazy (ProductGrid.astro:59). Se preguntó a la persona cuál era; color = `/design`.
- Commit a2a356b (subido): astro 7.5.2, @astrojs/react 7.1.10, @tailwindcss/vite 4.3.5 (vite 8.4.4), sin cambios de código; todo en verde. `npm install` avisa de 4 vulnerabilidades moderadas: sin revisar (no se hizo `npm audit fix`).
- Diseño: persona eligió dirección A «Galería limpia» (/design revisar). `docs/design.md` escrito; feature `odd/tasks/mejora-diseno.md` planificada (16 S#, 8 T#), sin empezar. Fuentes Bricolage Grotesque + Instrument Sans: forma de carga a preguntar en T2. impeccable: la persona añadió el marketplace; falta instalar y `npx impeccable telemetry off`.
- mejora-diseno: rama `feature/mejora-diseno` (sin commits aún). HECHA, 5 commits sin push (0ebfe71, 05448df, 3981f6a, 2c7421a, d535cad); gitleaks 0 fugas; test:schema 833/0. Eslogan en `<title>`, `aria.closeMenu` en ui-text (site-i18n.test fija 31 textos). Resumen: paleta + `npm run test:contrast` (en `prebuild`), radio `rounded-[var(--radius)]`, 44 px, foco ring, cabecera opaca, galería sin velo, fuentes woff2 autoalojadas (public/fonts, decisión persona), escala 14/16/20/28/48–72 (`text-title` = 28 px). Abierto: `tagline` sin uso (meta description ya usa `description`; propuesto `<title>` «Nombre · eslogan»), «Cerrar menú» (clave nueva en ui-text), commits, aviso impeccable `overused-font` Instrument Sans (intencional). Subagentes a veces editan vía scripts de Node: pedirles Edit/Write.
- `test:schema` flaky: site-errors.test.mjs:328 límite fijo 30 s; repetir si da 832/1.
- Pendiente: revisar `npm audit` (4 moderadas).
- guard.mjs bloquea `git add` y `git commit` en la misma llamada: separarlos.
- La persona tiene `CONTEXT7_API_KEY` puesta y gitleaks instalándose (dic-2026).
