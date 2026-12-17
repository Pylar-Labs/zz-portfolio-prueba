# Diseño — Template portfolio — Pylar Labs
Dirección elegida: **A, «Galería limpia»** (evolutiva). Fuente de verdad visual: nada de colores, fuentes ni animaciones fuera de este archivo. Estado objetivo; entre corchetes, lo que cambia respecto a lo actual.

## Concepto y audiencia
Portfolio de una página para freelancers, artistas, diseñadores y fotógrafos. Lo visitan clientes potenciales, sobre todo en móvil, para ver trabajos y contactar. La obra manda: la interfaz se aparta.

## Dirección estética
- Hacer: foto protagonista; un solo CTA fuerte por pantalla; superficies planas con borde fino; mucho aire.
- Evitar: degradado decorativo del hero, chevron que rebota, cuadrados detrás de las cifras, pill de profesión, velo oscuro sobre la foto, hover-lift en todas las tarjetas.
- Cambia: se quitan el degradado, el radial (hoy inválido), el rebote y el velo de la galería.

## Qué es fijo y qué parametriza el generador
- **Parametrizable (por cliente)**: solo los 10 tokens HSL de `src/styles/theme.css`, más datos y foto.
- **Fijo en el template**: familias tipográficas, escala, radio, sombras, espaciado y movimiento.
- **Regla de contraste (toda paleta)**: texto normal ≥ 4.5:1 y gráficos/iconos ≥ 3:1 en estos pares: `foreground/background`, `muted-foreground/background`, `muted-foreground/muted`, `primary-foreground/primary`, `secondary-foreground/secondary`, `accent-foreground/accent`, `card-foreground/card`, `primary/background` y `secondary/background` cuando se usan como texto. Un test debe fallar si alguno baja: `npm run test:contrast` (`scripts/check-contrast.mjs`).

## Paleta por defecto (demo; el generador la reemplaza)
| Token | Hex | Uso | Contraste |
|---|---|---|---|
| background | `#FAF8F5` | fondo | texto `#1C1B1A`: 16:1 |
| foreground | `#1C1B1A` | texto | — |
| primary | `#1D724F` | botones, enlaces | blanco encima: 5.9:1 [antes `#248F62`, 4.05:1] |
| secondary (texto) | `#9A5B00` | cifras, acentos | sobre fondo: 5.1:1 [antes ámbar `#E6941A`, 2.4:1] |
| muted-foreground | `#5C5A52` | texto secundario | sobre fondo: 6.5:1 |
| border | `#E3DED6` | bordes | decorativo |
- WhatsApp: marca propia fuera de la paleta; texto/icono oscuro (`#0B1F14`, ~8.7:1; elegido en T1, tokens `--whatsapp*` de `theme.css`) o verde `#075E54` con blanco (~7.5:1) [antes blanco sobre `#25D366`, ~2.0:1].
- Solo modo claro. Modo oscuro descartado por ahora.

## Tipografía
- Títulos: **Bricolage Grotesque** (600). Cuerpo: **Instrument Sans** (400/500). [antes: system-ui, sin fuente propia].
- Escala: 14 / 16 / 20 / 28 / 48–72 px. Línea de lectura < 70 caracteres.
- Carga de las fuentes: **autoalojadas** (`woff2` en el repo, `@font-face` con `font-display: swap`), sin dependencias npm ni peticiones a terceros (decisión de la persona, T2).

## Espaciado y forma
- Base 8 px. Secciones con ritmo `py-20` / `py-28` alternados [antes `py-24` en todas].
- Un solo radio, `--radius` (0.5rem), usado de verdad [antes: 6 radios escritos a mano y `--radius` sin uso].
- Sombra solo en tarjetas al hover; el resto, borde de 1 px.
- Contenedor de imagen: tono propio (`accent`), borde interior fino y tamaño/proporción explícitos, para que una foto casi blanca no parezca un recuadro vacío.

## Movimiento
- Un momento orquestado: entrada del hero (opacidad + translateY 8 px, 250 ms, `ease-out`).
- Hover solo bajo `@media (hover: hover)`; nada de `transition-all`; solo `transform` y `opacity`.
- `prefers-reduced-motion`: solo opacidad, sin desplazamiento. Aplica también al botón de WhatsApp.
- Se eliminan el `animate-bounce` y el `hover:scale-110`.

## Componentes clave y estados
- Cabecera: opaca (`bg-background`) con borde inferior; sin transparencia ni `backdrop-blur` [antes translúcida].
- Hero: un CTA principal; CV como enlace secundario; un texto menos entre nombre y botón (tagline y headline no compiten).
- Galería: sin velo; el nombre solo debajo de la foto; botón de tarjeta ≥ 44 px de alto.
- Menú móvil: `aria-expanded`, `aria-controls`, foco visible, se cierra con Escape.
- Sin foto o sin CV: el hero y los botones se ajustan sin dejar huecos (ya cubierto; a revisar).

## Accesibilidad mínima
Foco visible en todo lo interactivo; áreas táctiles ≥ 44 px; contraste según la regla de arriba; elementos decorativos con `aria-hidden`; nada depende solo del hover.

## Decisiones descartadas
- B «Editorial de estudio»: obliga a rehacer galería y hero sin pruebas con fotos y paletas ajenas.
- C «Parche de accesibilidad»: no resuelve el aspecto genérico.
- impeccable y otras herramientas: quedan fuera de las dependencias del proyecto.
