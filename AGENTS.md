# Origen de la Bahía: renovación de la web

- `research/`: relevamiento técnico de la web actual de Pxsol (`research/README.md`). Los scripts de Playwright están en `research/scripts/`.
- `web/`: la home nueva en Astro.
  - Comandos: `npm run dev` (puerto 4321) y `npm run build` (genera `dist/`).
  - **Astro está fijado en 3.6.5**: en esta PC, AppLocker/WDAC bloquea el binario nativo de Rollup 4 (`@rollup/rollup-win32-x64-msvc`) que usa Astro 4 y versiones posteriores.
  - Los textos, las promos y las reseñas están en `web/src/data/hotel.js`. Los estilos están en `web/src/styles/home.css`, con la paleta de la web actual y del logo.
  - Paleta: #314874 (principal), #0F172A, #4A7FA0 (montañas del logo), #0B5634 (pinos del logo), #F8FAFC, #334155, #64748B, #E2E8F0. Fuentes: Pinyon Script y Google Sans. El logo se usa siempre en sus colores originales, sobre un fondo claro.
  - No se puede cambiar: el buscador hace `POST https://api-1-eb.pxsol.io/search/insert` y redirige a `returnUrl` (`/lp.html`). Si falla, usa el deep link `lp.html?pos=OrigendelaBahia&checkin=&checkout=&ProductID=3512`. El contenedor de GTM es `GTM-PRK999B6`.
