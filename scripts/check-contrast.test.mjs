import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkContrast, parseTheme } from "./check-contrast.mjs";

const theme = parseTheme(readFileSync(new URL("../src/styles/theme.css", import.meta.url), "utf8"));

// Paleta antigua (a2a356b), sin tokens de WhatsApp.
const oldPalette = {
  background: "0 0% 100%", foreground: "210 11% 15%",
  primary: "155 60% 35%", "primary-foreground": "0 0% 100%",
  secondary: "36 80% 50%", "secondary-foreground": "0 0% 100%",
  accent: "155 40% 92%", "accent-foreground": "155 60% 25%",
  muted: "210 20% 96%", "muted-foreground": "210 10% 45%",
  card: "0 0% 100%", "card-foreground": "210 11% 15%",
};

test("la paleta real de theme.css cumple la regla de contraste", () => {
  assert.deepEqual(checkContrast(theme), []);
});

test("la paleta antigua falla por nombre y con su valor", () => {
  const fails = checkContrast({ ...oldPalette, ...Object.fromEntries(Object.entries(theme).filter(([k]) => k.startsWith("whatsapp"))) });
  const expected = {
    "muted-foreground/muted": "4.44",
    "primary-foreground/primary": "4.06",
    "secondary-foreground/secondary": "2.44",
    "primary/background": "4.06",
    "secondary/background": "2.44",
  };
  for (const [pair, ratio] of Object.entries(expected)) {
    assert.ok(fails.some((f) => f.startsWith(`${pair}: ${ratio}:1`)), `${pair} ${ratio} en ${fails.join(" | ")}`);
  }
});

test("icono de WhatsApp por debajo de 3:1 falla", () => {
  const fails = checkContrast({ ...theme, "whatsapp-foreground": "0 0% 100%" });
  assert.ok(fails.some((f) => /whatsapp-foreground\/whatsapp \(icono\)/.test(f) && /mín 3:1/.test(f)));
});

test("un token ausente falla y no da falso verde", () => {
  const { primary, ...sinPrimary } = theme;
  const fails = checkContrast(sinPrimary);
  assert.ok(fails.some((f) => /primary-foreground\/primary: falta el token/.test(f)));
});
