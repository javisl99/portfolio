# Visual QA — Sistema de marca

## Evidencia

- Referencia visual seleccionada: `/Users/javi/.codex/generated_images/01a0a9c2-d908-7c60-b3a3-eb7df25a35bf/exec-504de973-6933-40aa-b91f-dd3d5967ad4a.png` — 1487 × 1058 px.
- Implementación: `http://localhost:3004/es/brand`.
- Captura desktop: `/Users/javi/projects/portfolio/output/playwright/brand-desktop/brand-prod-desktop.png` — viewport 1440 × 1024 px, densidad 1.
- Captura mobile: `/Users/javi/projects/portfolio/output/playwright/brand-desktop/brand-prod-mobile.png` — viewport 390 × 844 px, densidad 1.
- Menú mobile abierto: `/Users/javi/projects/portfolio/output/playwright/brand-desktop/brand-prod-mobile-menu.png`.
- Comparación de referencia e implementación: `/Users/javi/projects/portfolio/output/playwright/brand-qa/source-vs-implementation.png`.

## Estado revisado

- Ruta española en build de producción, posición inicial del documento.
- Menú responsive abierto y cerrado en 390 × 844 px.
- Ruta inglesa generada por el build (`/en/brand`).
- El lockup y el símbolo usan los assets existentes del proyecto: `/Users/javi/projects/portfolio/public/logo.svg` y `/Users/javi/projects/portfolio/public/favicon.svg`.

## Comparación

La referencia es un tablero de identidad y la implementación es su traducción a una guía web; no se busca una reproducción raster 1:1. La revisión de pantalla completa confirma la misma jerarquía visual: base casi negra, superficies navy, grid sutil, índigo/cian como acentos, Space Grotesk para titulares, IBM Plex Mono para metadatos y el logo existente como firma principal.

La región crítica —hero y lockup— mantiene la presencia del logo, el contraste y el espacio de protección. El layout responsive conserva la jerarquía en móvil y el menú mantiene las rutas y acciones principales accesibles.

## Hallazgos e historial

1. Se corrigió la muestra de tamaños del símbolo para que las etiquetas 64 × 64, 32 × 32 y 16 × 16 correspondan a las dimensiones renderizadas.
2. Se validó que el lockup de la página no sea un rediseño: apunta al SVG público existente.
3. La compilación, lint, typecheck y comprobación de espacios en blanco pasan.
4. La consola de producción muestra un 404 local de `/_vercel/insights/script.js` por la integración de analítica de Vercel fuera de un despliegue Vercel; no afecta al render de la guía ni a su interacción.

## Resultado

passed
