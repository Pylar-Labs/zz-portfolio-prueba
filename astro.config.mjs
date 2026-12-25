// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// Dominio del despliegue (lo pone Vercel, sin `https://`). Sin él, `Astro.site` queda sin definir.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : undefined,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  }
});