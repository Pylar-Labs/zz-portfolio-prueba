// Comprueba la regla de contraste de docs/design.md sobre los tokens HSL de src/styles/theme.css (WCAG 2.x).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// [primer plano, fondo, mínimo, etiqueta opcional]: 4.5 texto, 3 icono/gráfico
const PAIRS = [
  ["foreground", "background", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["secondary-foreground", "secondary", 4.5],
  ["accent-foreground", "accent", 4.5],
  ["card-foreground", "card", 4.5],
  ["primary", "background", 4.5],
  ["secondary", "background", 4.5],
  ["whatsapp-foreground", "whatsapp", 4.5],
  ["whatsapp-foreground", "whatsapp", 3, "icono"],
];

export function parseTheme(css) {
  const tokens = {};
  for (const [, name, value] of css.matchAll(/--([a-z-]+):\s*([\d.]+\s+[\d.]+%\s+[\d.]+%)\s*;/g)) {
    tokens[name] = value;
  }
  return tokens;
}

function luminance(hsl) {
  const [h, s, l] = hsl.match(/[\d.]+/g).map(Number);
  const [sn, ln] = [s / 100, l / 100];
  const a = sn * Math.min(ln, 1 - ln);
  const f = (n) => ln - a * Math.max(-1, Math.min((n + h / 30) % 12 - 3, 9 - ((n + h / 30) % 12), 1));
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(f(0)) + 0.7152 * lin(f(8)) + 0.0722 * lin(f(4));
}

export function checkContrast(tokens) {
  const fails = [];
  for (const [fg, bg, min, label] of PAIRS) {
    if (!tokens[fg] || !tokens[bg]) {
      fails.push(`${fg}/${bg}: falta el token`);
      continue;
    }
    const [a, b] = [luminance(tokens[fg]), luminance(tokens[bg])];
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (ratio < min) fails.push(`${fg}/${bg}${label ? ` (${label})` : ""}: ${ratio.toFixed(2)}:1 (mín ${min}:1)`);
  }
  return fails;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const css = readFileSync(new URL("../src/styles/theme.css", import.meta.url), "utf8");
  const fails = checkContrast(parseTheme(css));
  if (fails.length) {
    console.error(`Contraste insuficiente:\n${fails.map((f) => `  - ${f}`).join("\n")}`);
    process.exit(1);
  }
  console.log("Contraste OK: todos los pares cumplen la regla.");
}
