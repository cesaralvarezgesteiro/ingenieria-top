# Estado del Proyecto — `ingenieria.top`

Última actualización: 2027-01-01

## Infraestructura y Despliegue
- **Ruta local:** `C:\Users\Papi\ingenieria-top`
- **Repositorio GitHub:** `https://github.com/cesaralvarezgesteiro/ingenieria-top` (rama `main`)
- **Hosting:** Cloudflare Pages (`ingenieria-top.pages.dev` → dominio activo `https://ingenieria.top`)
- **Stack:** Astro 5 + Tailwind CSS v4 + `@astrojs/sitemap` + KaTeX (0 € de hosting)
- **Diseño:** Ancho fluido `w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10` con rejillas de **4 columnas (`xl:grid-cols-4`)** en escritorio.
- **Build:** `npm run build` → carpeta `dist/` (**66 páginas** + `sitemap-index.xml`)
- **SEO:** `public/robots.txt`, `404.astro`, canonical, OpenGraph/Twitter Cards (`og:image`), `Organization`, `WebSite` (`SearchAction`), `Article`, `FAQPage`, `BreadcrumbList` Schema y barra de progreso de lectura.

## Contenido Actual (66 páginas)
- **Home (`/`):** Hero con banner, buscador instantáneo (sin tildes), chips rápidos, barra de métricas, bloque "Qué estudiar según tu curso", ramas, exámenes recientes, cursos destacados, tira de universidades, formularios/calculadoras, blog (4 destacados), CTA de contacto y FAQs.
- **Imágenes propias (`public/images/`):** 7 ilustraciones **`.webp`** optimizadas (~288 KB total, -92,5 % respecto a los `.jpg` originales).
- **Ramas de exámenes (7):** `tronco-comun`, `informatica`, `industrial-mecanica`, `electrica-electronica`, `civil`, `quimica-materiales`, `telecomunicaciones` (todas con `CategorySeoBlock.astro`).
- **Exámenes resueltos en KaTeX (5):** Cálculo I (UPM 2025), Termodinámica (UPC 2024), Circuitos (UC3M 2024), Estructuras de Datos (2025), Señales y Sistemas (2025).
- **Cursos gratis (3):** Python para Ingeniería, Cálculo Diferencial e Integral, Resistencia de Materiales.
- **Universidades (15 hubs + directorio `/universidades/`):** `uvigo-teleco` (EET UVigo, hijo del usuario) + `upm`, `upc`, `upv`, `uc3m`, `us-sevilla`, `uma-malaga`, `ugr-granada`, `uz-zaragoza`, `unam`, `ipn`, `uba`, `utn`, `puc`, `uni`.
- **Calculadoras en URLs propias (6 + hub `/herramientas/`):** `conversor-presion`, `calculadora-ley-de-ohm`, `divisor-de-tension`, `calculadora-determinantes`, `frecuencia-nyquist`, `conversor-energia-potencia`.
- **Formularios (`/formularios/`):** 6 tarjetas imprimibles en PDF (Derivadas/Integrales, Laplace, Fourier/Señales, Termodinámica, Circuitos y Constantes Físicas SI).
- **Blog (20 artículos publicados):** Calendario de 14 días **14/14 ✅** + 2 artículos de cola larga sobre IA (ChatGPT, Gemini, Claude, OpenCode).
- **Directorio y legal:** `/carreras/` (12 ingenierías), `/contacto/`, `/privacidad/`, `/404`.

## Preferencias del Usuario y Rutina
- **Horario:** Se acuesta sobre las 03:00 y se levanta entre las 10:30 y 11:00.
- **Recordatorio diario:** Programado a las **11:30** (`30 11 * * *`).
- **Siguiente paso sugerido:** Activar **Cloudflare Web Analytics** en 1 clic desde el panel de Cloudflare Pages, añadir ejercicios tipo reales de **EET UVigo (Teleco)** y revisar Search Console a los 30 días.
