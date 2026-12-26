# Arquitectura de Contenidos y SEO — `ingenieria.top`

## 1. Estructura de URLs (Orientada a SEO)

Una estructura plana, semántica y predecible ayuda tanto a Google como a los estudiantes:

```text
ingenieria.top/
├── /cursos/
│   ├── /tronco-comun/
│   │   ├── /calculo-diferencial/
│   │   ├── /algebra-lineal/
│   │   ├── /fisica-mecanica/
│   │   └── /estadistica-y-probabilidad/
│   ├── /informatica/
│   ├── /industrial/
│   ├── /civil/
│   ├── /mecanica/
│   └── /electrica-electronica/
│
├── /examenes/
│   ├── /{rama}/ (ej: /examenes/industrial/)
│   ├── /{rama}/{asignatura}/ (ej: /examenes/industrial/termodinamica/)
│   └── /{rama}/{asignatura}/{universidad}-{anio}-{tipo}/
│       (ej: /examenes/comun/calculo-1/upm-2025-final-resuelto/)
│
├── /formularios/ (Cheat Sheets PDF)
│   ├── /derivadas-e-integrales/
│   ├── /transformadas-laplace/
│   └── /tablas-termodinamica/
│
├── /herramientas/ (Calculadoras interactivas)
│   ├── /conversor-unidades/
│   ├── /calculadora-matrices/
│   └── /ley-de-ohm/
│
└── /blog/
    ├── /salidas-profesionales/
    ├── /guias-software/ (MATLAB, Python, AutoCAD, SolidWorks)
    └── /consejos-estudio/
```

## 2. Taxonomía de Contenido

| Sección | Objetivo SEO | Palabras clave objetivo (Ejemplo) |
| :--- | :--- | :--- |
| **Cursos** | Tráfico informacional y retención | *"curso cálculo diferencial gratis"*, *"aprender álgebra lineal ingeniería"* |
| **Exámenes** | Tráfico transaccional de alta intención | *"examen resuelto termodinámica upm"*, *"parcial cálculo 1 resuelto pdf"* |
| **Formularios** | Enlaces entrantes (backlinks) y descargas | *"formulario integrales pdf"*, *"chuleta transformada de laplace"* |
| **Herramientas** | Tráfico recurrente y marca | *"calculadora de matrices paso a paso"*, *"conversor unidades ingeniería"* |
| **Blog** | Autoridad de dominio y captación temprana | *"qué ingeniería estudiar"*, *"salidas ingeniería industrial"* |

## 3. Reglas de SEO On-Page por Página
1. **Exámenes resueltos:**
   - **Title:** `Examen Resuelto [Asignatura] ([Universidad] [Año]) — Paso a Paso | ingenieria.top`
   - **Schema.org:** Usar `Quiz` o `LearningResource` + `BreadcrumbList`.
   - **Contenido mínimo:** Enunciado completo en texto (no solo imagen, para que Google lo indexe), solución paso a paso con KaTeX, y enlaces a 2-3 exámenes similares.
2. **Cursos:**
   - **Title:** `Curso Gratis de [Asignatura] para Ingeniería | ingenieria.top`
   - **Estructura:** Índice lateral fijo, tiempo estimado de lectura, y botón de "Siguiente lección".
