# Estado del Proyecto — `ingenieria.top`

Última actualización: 2026-12-27

## Infraestructura y Despliegue
- **Ruta local:** `C:\Users\Papi\ingenieria-top`
- **Repositorio GitHub:** `https://github.com/cesaralvarezgesteiro/ingenieria-top` (rama `main`)
- **Hosting:** Cloudflare Pages (`ingenieria-top.pages.dev` → dominio activo `https://ingenieria.top`)
- **Stack:** Astro 5 + Tailwind CSS v4 + `@astrojs/sitemap` + KaTeX (0 € de hosting)
- **Build:** `npm run build` → carpeta `dist/` (**48 páginas** + `sitemap-index.xml`)
- **SEO:** `public/robots.txt`, `404.astro`, canonical, OpenGraph/Twitter Cards (`og:image`), `FAQPage` y `BreadcrumbList` Schema.

## Contenido Actual (48 páginas publicadas)
- **Home (`/`):** Hero con banner, buscador instantáneo (sin tildes), chips rápidos, barra de métricas, bloque "Qué estudiar según tu curso", ramas, exámenes recientes, cursos destacados, tira de universidades, formularios/calculadoras, blog, CTA de contacto y FAQs.
- **Imágenes propias (`public/images/`):** 7 ilustraciones (`hero-ingenieria.jpg`, `curso-calculo.jpg`, `curso-python.jpg`, `curso-resistencia.jpg`, `blog-salidas-2026.jpg`, `examen-circuitos.jpg`, `uvigo-teleco.jpg`).
- **Ramas de exámenes (7):** `tronco-comun`, `informatica`, `industrial-mecanica`, `electrica-electronica`, `civil`, `quimica-materiales`, `telecomunicaciones` (todas con `CategorySeoBlock.astro`).
- **Exámenes resueltos en KaTeX (5):** Cálculo I (UPM 2025), Termodinámica (UPC 2024), Circuitos (UC3M 2024), Estructuras de Datos (2025), Señales y Sistemas (2025).
- **Cursos gratis (3):** Python para Ingeniería, Cálculo Diferencial e Integral, Resistencia de Materiales.
- **Universidades (15 hubs + directorio `/universidades/`):** `uvigo-teleco` (EET UVigo, hijo del usuario) + `upm`, `upc`, `upv`, `uc3m`, `us-sevilla`, `uma-malaga`, `ugr-granada`, `uz-zaragoza`, `unam`, `ipn`, `uba`, `utn`, `puc`, `uni` (gestionadas en `src/data/universidades.ts`).
- **Calculadoras en URLs propias (4 + hub `/herramientas/`):** `conversor-presion`, `calculadora-ley-de-ohm`, `divisor-de-tension`, `calculadora-determinantes`.
- **Blog (4 artículos publicados):** `matlab-vs-python-ingenieria`, `especialidades-ingenieria-mejor-pagadas-2026`, `preparar-examen-calculo-7-dias`, `autocad-vs-solidworks-vs-fusion360`.
- **Directorio y legal:** `/carreras/` (12 ingenierías), `/formularios/`, `/contacto/`, `/privacidad/`, `/404`.

## Preferencias del Usuario y Rutina
- **Horario:** Se acuesta sobre las 03:00 y se levanta entre las 10:30 y 11:00.
- **Recordatorio diario:** Programado a las **11:30** (`30 11 * * *`) revisando `CALENDARIO_BLOG.md`.
- **Próximo artículo pendiente:** Día 1 de `CALENDARIO_BLOG.md` (*"Las 10 integrales que más caen en exámenes de ingeniería (resueltas)"*).
- **Prioridades siguientes:**
  1. Publicar artículos diarios según `CALENDARIO_BLOG.md` (y marcarlos como hechos).
  2. Añadir ejercicios tipo reales de **EET UVigo (Teleco)** que aporte su hijo (enunciados adaptados/propios + soluciones originales).
  3. Ampliar formularios imprimibles PDF (Laplace, Fourier, constantes físicas).
  4. Revisar Search Console a los 30 días para optimizar `<title>` de páginas con muchas impresiones y pocos clics.
