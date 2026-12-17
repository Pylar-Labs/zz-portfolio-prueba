# Constitución — Template portfolio — Pylar Labs
Principios innegociables. Toda feature y tarea debe cumplirlos. (Máx. ~15 líneas; cortos y verificables.)

1. **Simplicidad primero**: Astro estático con el mínimo de dependencias; sin backend ni JS de cliente salvo necesidad.
2. **El alcance lo autoriza la persona**: no se amplía por iniciativa propia ni por un hallazgo. Si falta una decisión que es suya, se para y se pregunta.
3. **Datos separados de interfaz**: todo contenido vive en los datos del sitio y toda paleta en `theme.css`; los componentes no llevan texto fijo (vive en `ui-text.ts`, mismas claves en cada idioma).
4. **El build como puerta**: se prueba con `npm run test:schema` y `npm run build`. Prohibido avanzar con tests en rojo o el build roto.
5. **El contrato con el generador es sagrado**: no romper la forma de los datos sin aprobación; el template debe seguir siendo reemplazable solo con datos.
6. **Idioma**: código en inglés; documentación en español; interfaz en el idioma de los datos (español por defecto).
