export interface AsignaturaLink {
  nombre: string;
  detalle: string;
  href: string;
}

export interface UniversidadData {
  slug: string;
  siglas: string;
  nombre: string;
  ciudad: string;
  pais: 'España' | 'Latinoamérica';
  escuela: string;
  descripcion: string;
  image: string;
  badgeColor: string;
  enlaces: {
    primero: AsignaturaLink[];
    segundo: AsignaturaLink[];
    especialidad: AsignaturaLink[];
  };
  seoTitle: string;
  seoText: string;
  faqs: { q: string; a: string }[];
}

export const universidades: UniversidadData[] = [
  {
    slug: 'upm',
    siglas: 'UPM',
    nombre: 'Universidad Politécnica de Madrid',
    ciudad: 'Madrid',
    pais: 'España',
    escuela: 'ETSII · ETSIT · ETSIINF · ETSICCP',
    descripcion: 'Ejercicios tipo, exámenes resueltos paso a paso, cursos gratis y formularios pensados para estudiantes de la UPM en Madrid.',
    image: '/images/curso-calculo.jpg',
    badgeColor: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo I y II', detalle: 'Límites, L’Hôpital, Taylor e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Álgebra Lineal', detalle: 'Matrices, subespacios y diagonalización', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'Fundamentos de Programación', detalle: 'Python y cálculo numérico', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Termodinámica Técnica', detalle: 'Primer principio, entropía y ciclos', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Teoría de Circuitos', detalle: 'Nodal, mallas, Thévenin y fasores', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Resistencia de Materiales', detalle: 'Hooke, Navier y vigas', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'Señales y Sistemas', detalle: 'Fourier, Laplace y Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad Big-O y árboles BST', href: '/examenes/informatica/estructuras-datos-2025' },
      ],
    },
    seoTitle: 'Recursos para preparar parciales y finales en la UPM',
    seoText: 'Las escuelas técnicas de la Universidad Politécnica de Madrid destacan por el nivel de sus asignaturas filtro de 1.º y 2.º. Practicar con ejercicios paso a paso en KaTeX y dominar los formularios acelera tu preparación.',
    faqs: [
      { q: '¿Qué asignaturas son más difíciles en 1.º de la UPM?', a: 'Cálculo I, Álgebra Lineal y Física suelen concentrar la mayor tasa de suspensos; repasar con exámenes cronometrados es clave.' },
      { q: '¿Esta página es oficial de la UPM?', a: 'No, ingenieria.top es una plataforma educativa independiente con recursos gratuitos y enunciados propios o adaptados.' },
    ],
  },
  {
    slug: 'upc',
    siglas: 'UPC',
    nombre: 'Universitat Politècnica de Catalunya',
    ciudad: 'Barcelona',
    pais: 'España',
    escuela: 'ETSEIB · ETSETB · FIB · ETSECCPB',
    descripcion: 'Solucionarios paso a paso, cursos gratis y calculadoras técnicas para estudiantes de ingeniería de la UPC.',
    image: '/images/curso-resistencia.jpg',
    badgeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo y Ecuaciones', detalle: 'Límites, derivadas e integración por partes', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Informática / Python', detalle: 'NumPy, Matplotlib y sistemas lineales', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Termodinámica', detalle: 'Gas ideal, Primer Principio y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Resistencia de Materiales', detalle: 'Esfuerzos, flexión pura y vigas', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos (FIB)', detalle: 'Big-O, árboles y recursividad', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Señales y Sistemas (ETSETB)', detalle: 'Nyquist y estabilidad LTI', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Prepárate para los parciales de la UPC (Barcelona)',
    seoText: 'En la UPC (ETSEIB, FIB, ETSETB y Caminos) las asignaturas de base combinan rigor teórico con problemas aplicados. Usa nuestras calculadoras de presión y Ohm para verificar tus resultados.',
    faqs: [
      { q: '¿Sirven estos ejercicios para ETSEIB y FIB?', a: 'Sí, cubrimos tanto el bloque común de Termodinámica y Cálculo como Estructuras de Datos y Señales.' },
      { q: '¿Puedo descargar formularios para repasar?', a: 'Sí, en la sección de Formularios tienes resúmenes de Cálculo y Termodinámica listos para imprimir en PDF.' },
    ],
  },
  {
    slug: 'upv',
    siglas: 'UPV',
    nombre: 'Universitat Politècnica de València',
    ciudad: 'Valencia',
    pais: 'España',
    escuela: 'ETSIAMN · ETSID · ETSII · ETSINF · ETSIT',
    descripcion: 'Guía de asignaturas filtro, exámenes resueltos paso a paso y formularios para estudiantes de la UPV.',
    image: '/images/uvigo-teleco.jpg',
    badgeColor: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    enlaces: {
      primero: [
        { nombre: 'Matemáticas I (Cálculo)', detalle: 'Derivadas, integrales y Taylor', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Programación e Informática', detalle: 'Python aplicado a ingeniería', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Señales y Sistemas', detalle: 'Fourier, Laplace y muestreo de Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'Teoría de Circuitos', detalle: 'Thévenin, mallas y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Termodinámica Técnica', detalle: 'Ciclos de potencia y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Estructuras y Resistencia', detalle: 'Ley de Hooke y fórmula de Navier', href: '/cursos/resistencia-de-materiales' },
      ],
    },
    seoTitle: 'Exámenes y guías de estudio para la UPV (Valencia)',
    seoText: 'Tanto en ETSIT como en ETSII o ETSINF, dominar los fundamentos matemáticos, de circuitos y de programación te ahorrará semanas de estudio en convocatorias.',
    faqs: [
      { q: '¿Qué recursos son más útiles antes de parciales en la UPV?', a: 'Nuestro plan de 7 días para Cálculo I, el examen de Señales y Sistemas y la calculadora de Ley de Ohm.' },
      { q: '¿Es contenido gratuito?', a: 'Sí, el acceso a todos los cursos, exámenes y formularios es 100% gratuito.' },
    ],
  },
  {
    slug: 'uc3m',
    siglas: 'UC3M',
    nombre: 'Universidad Carlos III de Madrid',
    ciudad: 'Leganés / Getafe',
    pais: 'España',
    escuela: 'Escuela Politécnica Superior (EPS)',
    descripcion: 'Recursos y solucionarios para grados de ingeniería en la Escuela Politécnica Superior de la UC3M.',
    image: '/images/examen-circuitos.jpg',
    badgeColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo I', detalle: 'Límites, derivadas e integración', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Programación (Python)', detalle: 'Scripts numéricos y gráficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Teoría de Circuitos', detalle: 'Thévenin, Norton y máxima potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Señales y Sistemas', detalle: 'Estabilidad LTI y teorema de Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Big-O y árboles binarios de búsqueda', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Termodinámica', detalle: 'Sistemas cerrados y rendimiento térmico', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
    },
    seoTitle: 'Prepárate para la EPS de la Carlos III (UC3M)',
    seoText: 'En la EPS de Leganés (UC3M), la evaluación continua exige llevar al día los problemas semanales de Circuitos, Cálculo y Programación.',
    faqs: [
      { q: '¿Cómo comprobar rápido problemas de Circuitos?', a: 'Usa nuestra calculadora interactiva de Ley de Ohm y repasa el parcial resuelto de Thévenin y máxima transferencia.' },
      { q: '¿Incluye guías de software?', a: 'Sí, revisa nuestras comparativas MATLAB vs Python y AutoCAD vs SolidWorks.' },
    ],
  },
  {
    slug: 'us-sevilla',
    siglas: 'US',
    nombre: 'Universidad de Sevilla',
    ciudad: 'Sevilla',
    pais: 'España',
    escuela: 'ETSI Sevilla · ETSII Informática',
    descripcion: 'Ejercicios resueltos, formularios y cursos gratis para estudiantes de ingeniería de la Universidad de Sevilla.',
    image: '/images/hero-ingenieria.jpg',
    badgeColor: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo I y Álgebra', detalle: 'Bases de primer curso paso a paso', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'Examen Cálculo I', detalle: 'L’Hôpital e integración por partes', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
      ],
      segundo: [
        { nombre: 'Termodinámica', detalle: 'Primer principio y ciclo de Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Resistencia de Materiales', detalle: 'Tensión normal y flexión de vigas', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'Circuitos y Electrónica', detalle: 'Equivalentes Thévenin y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Estructuras de Datos', detalle: 'Análisis asintótico y árboles', href: '/examenes/informatica/estructuras-datos-2025' },
      ],
    },
    seoTitle: 'Guías de estudio para la ETSI de Sevilla (US)',
    seoText: 'Prepara las asignaturas troncales de Industrial, Aeroespacial, Teleco, Química e Informática de la Universidad de Sevilla con soluciones claras y sin relleno.',
    faqs: [
      { q: '¿Qué asignaturas cubren para la ETSI?', a: 'Cálculo, Termodinámica, Circuitos, Resistencia de Materiales y Señales y Sistemas.' },
      { q: '¿Puedo pedir un tema concreto?', a: 'Sí, envíanos tu propuesta desde la página de contacto.' },
    ],
  },
  {
    slug: 'uma-malaga',
    siglas: 'UMA',
    nombre: 'Universidad de Málaga',
    ciudad: 'Málaga',
    pais: 'España',
    escuela: 'ETSI Telecomunicación · ETSII Informática · EII',
    descripcion: 'Recursos abiertos para estudiantes de Telecomunicaciones, Informática e Industriales en la Universidad de Málaga.',
    image: '/images/uvigo-teleco.jpg',
    badgeColor: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo y Métodos Numéricos', detalle: 'Límites, derivadas e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Python para Ingeniería', detalle: 'NumPy, matrices y gráficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Señales y Sistemas', detalle: 'Muestreo de Nyquist y Laplace', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'Teoría de Circuitos', detalle: 'Análisis nodal y Thévenin', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad Big-O y BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'CAD 2D/3D (Industriales)', detalle: 'AutoCAD vs SolidWorks vs Fusion 360', href: '/blog/autocad-vs-solidworks-vs-fusion360' },
      ],
    },
    seoTitle: 'Recursos de ingeniería para la UMA (Málaga)',
    seoText: 'Con un polo tecnológico fuerte en Málaga, combinar el aprobado en Teleco/Informática con dominio real de Python te da ventaja desde el primer curso.',
    faqs: [
      { q: '¿Incluye material para Teleco e Informática de la UMA?', a: 'Sí, ambas ramas cuentan con exámenes resueltos y guías de estudio directas.' },
      { q: '¿Necesito registrarme?', a: 'No, todo el contenido es abierto y gratuito.' },
    ],
  },
  {
    slug: 'ugr-granada',
    siglas: 'UGR',
    nombre: 'Universidad de Granada',
    ciudad: 'Granada',
    pais: 'España',
    escuela: 'ETSIIT · ETSICCP Granada',
    descripcion: 'Exámenes resueltos, formularios y cursos gratis para Informática, Telecomunicaciones e Ingeniería Civil en la UGR.',
    image: '/images/curso-python.jpg',
    badgeColor: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo Diferencial e Integral', detalle: 'Curso y examen paso a paso', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'Programación en Python', detalle: 'Prácticas y cálculo numérico', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Estructuras de Datos (ETSIIT)', detalle: 'Búsqueda binaria y árboles BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Resistencia de Materiales (Caminos)', detalle: 'Ley de Hooke y flexión pura', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'Señales y Sistemas', detalle: 'Nyquist y estabilidad de sistemas', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'Guía de salidas 2026', detalle: 'Especialidades mejor pagadas', href: '/blog/especialidades-ingenieria-mejor-pagadas-2026' },
      ],
    },
    seoTitle: 'Prepárate para ETSIIT y Caminos en la UGR',
    seoText: 'Tanto en la ETSIIT como en la ETSICCP de Granada, la clave está en entrenar ejercicios de examen con tiempo real y reforzar la base de cálculo y algoritmia.',
    faqs: [
      { q: '¿Qué recursos sirven para ETSIIT Granada?', a: 'Estructuras de Datos, Cálculo I, Señales y Sistemas y nuestro curso de Python.' },
      { q: '¿Qué sirve para Ingeniería Civil (Caminos)?', a: 'Resistencia de Materiales, AutoCAD vs SolidWorks y formularios PDF.' },
    ],
  },
  {
    slug: 'uz-zaragoza',
    siglas: 'UZ',
    nombre: 'Universidad de Zaragoza',
    ciudad: 'Zaragoza',
    pais: 'España',
    escuela: 'EINA (Escuela de Ingeniería y Arquitectura)',
    descripcion: 'Apuntes resumidos, exámenes paso a paso y herramientas para estudiantes de la EINA (Universidad de Zaragoza).',
    image: '/images/curso-resistencia.jpg',
    badgeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo I', detalle: 'Límites, derivadas e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Python y Cálculo Numérico', detalle: 'Resolución rápida de sistemas Ax=b', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Termodinámica', detalle: 'Expansión isotérmica y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Teoría de Circuitos', detalle: 'Thévenin y potencia máxima', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Resistencia de Materiales', detalle: 'Fórmula de Navier y vigas', href: '/cursos/resistencia-de-materiales' },
        { nombre: 'Conversor de Presión y Ohm', detalle: 'Calculadoras web instantáneas', href: '/herramientas' },
      ],
    },
    seoTitle: 'Recursos de apoyo para la EINA (Unizar)',
    seoText: 'En la EINA de Zaragoza se cursan ingenierías muy demandadas (Industrial, Mecánica, Eléctrica, Informática, Teleco y Química). Aquí tienes el núcleo común en un solo sitio.',
    faqs: [
      { q: '¿Incluye calculadoras útiles para prácticas?', a: 'Sí, conversor de presión (Pa, bar, atm, psi) y calculadora de Ley de Ohm.' },
      { q: '¿Se actualiza con nuevos exámenes?', a: 'Sí, ampliamos solucionarios cada semana según las peticiones recibidas.' },
    ],
  },
  {
    slug: 'unam',
    siglas: 'UNAM',
    nombre: 'Universidad Nacional Autónoma de México',
    ciudad: 'Ciudad de México',
    pais: 'Latinoamérica',
    escuela: 'Facultad de Ingeniería (CU) · FES',
    descripcion: 'Exámenes tipo, cursos gratis y formularios en español para estudiantes de la Facultad de Ingeniería de la UNAM.',
    image: '/images/curso-calculo.jpg',
    badgeColor: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo y Geometría Analítica', detalle: 'Límites, derivadas e integración por partes', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Fundamentos de Programación', detalle: 'Python numérico desde cero', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Termodinámica', detalle: 'Leyes, gases ideales y ciclos', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Circuitos Eléctricos', detalle: 'Thévenin, Norton y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad Big-O y árboles BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Señales y Sistemas', detalle: 'Transformada de Laplace y Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Prepárate para los finales y extras de la FI UNAM',
    seoText: 'El tronco común de la Facultad de Ingeniería de la UNAM es exigente en cálculo, termodinámica y circuitos. Repasa con ejemplos paso a paso y formularios claros.',
    faqs: [
      { q: '¿Sirven estos ejercicios para extraordinarios en la UNAM?', a: 'Sí, el enfoque paso a paso está pensado justo para repasar rápido antes de parciales, finales o extras.' },
      { q: '¿Tiene algún costo?', a: 'Ninguno, todo el sitio es gratis y sin registro.' },
    ],
  },
  {
    slug: 'ipn',
    siglas: 'IPN',
    nombre: 'Instituto Politécnico Nacional',
    ciudad: 'Ciudad de México',
    pais: 'Latinoamérica',
    escuela: 'ESIME · ESCOM · ESIA · ESIQIE',
    descripcion: 'Recursos prácticos, solucionarios y herramientas web para estudiantes del Poli (ESIME, ESCOM, ESIA y ESIQIE).',
    image: '/images/examen-circuitos.jpg',
    badgeColor: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo Diferencial e Integral', detalle: 'Curso base y ejercicios tipo', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'Python para Ingeniería', detalle: 'Matrices y gráficas científicas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Circuitos (ESIME)', detalle: 'Thévenin, análisis nodal y Ohm', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Termodinámica (ESIQIE/ESIME)', detalle: 'Primer principio y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos (ESCOM)', detalle: 'Big-O y recorridos de árboles', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Señales y Sistemas', detalle: 'Nyquist y polos en el plano s', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Guías de estudio para ESIME, ESCOM, ESIA y ESIQIE (IPN)',
    seoText: 'Reunimos los pilares de las escuelas de ingeniería del IPN con explicaciones directas, fórmulas en KaTeX y calculadoras de apoyo.',
    faqs: [
      { q: '¿Qué herramientas sirven para prácticas en ESIME?', a: 'La calculadora de Ley de Ohm y el examen resuelto de máxima transferencia de potencia.' },
      { q: '¿Hay formularios imprimibles?', a: 'Sí, en la sección Formularios puedes imprimir o guardar en PDF las fórmulas esenciales.' },
    ],
  },
  {
    slug: 'uba',
    siglas: 'UBA',
    nombre: 'Universidad de Buenos Aires',
    ciudad: 'Buenos Aires',
    pais: 'Latinoamérica',
    escuela: 'FIUBA · CBC Ingeniería',
    descripcion: 'Material gratuito, ejercicios resueltos y cursos para el CBC y las carreras de grado en FIUBA (UBA).',
    image: '/images/hero-ingenieria.jpg',
    badgeColor: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    enlaces: {
      primero: [
        { nombre: 'Análisis Matemático (Cálculo I)', detalle: 'Límites, L’Hôpital e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Curso Cálculo desde Cero', detalle: 'Ideal para CBC y 1.º año', href: '/cursos/calculo-diferencial-integral' },
      ],
      segundo: [
        { nombre: 'Estabilidad / Resistencia', detalle: 'Tensión normal, Hooke y Navier', href: '/cursos/resistencia-de-materiales' },
        { nombre: 'Termodinámica', detalle: 'Gas ideal y rendimiento de Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
      especialidad: [
        { nombre: 'Algoritmos y Estructuras', detalle: 'Búsqueda binaria, Big-O y BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Señales y Sistemas', detalle: 'Nyquist y estabilidad BIBO', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Recursos para el CBC y FIUBA (Universidad de Buenos Aires)',
    seoText: 'Desde Análisis Matemático hasta Estabilidad, Termodinámica y Algoritmos, accede a soluciones paso a paso claras y rápidas desde el móvil.',
    faqs: [
      { q: '¿Sirve para Análisis Matemático del CBC?', a: 'Sí, el curso de Cálculo y el examen resuelto de límites e integrales cubren los temas base.' },
      { q: '¿Puedo usar la calculadora de presión?', a: 'Sí, convierte al instante entre Pa, bar, atm y psi.' },
    ],
  },
  {
    slug: 'utn',
    siglas: 'UTN',
    nombre: 'Universidad Tecnológica Nacional',
    ciudad: 'Argentina (Regionales)',
    pais: 'Latinoamérica',
    escuela: 'FRBA · FRC · FRR · Regionales UTN',
    descripcion: 'Exámenes tipo, cursos gratis y calculadoras técnicas para estudiantes de ingeniería de la UTN en Argentina.',
    image: '/images/curso-resistencia.jpg',
    badgeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    enlaces: {
      primero: [
        { nombre: 'Análisis Matemático I', detalle: 'Derivadas, integrales y Taylor', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Programación con Python', detalle: 'Cálculo numérico y gráficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Termodinámica', detalle: 'Primer principio y ciclo de Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Estabilidad / Resistencia', detalle: 'Flexión pura y fórmula de Navier', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'Teoría de Circuitos', detalle: 'Thévenin y potencia máxima', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Algoritmos y Estructuras', detalle: 'Big-O y árboles binarios', href: '/examenes/informatica/estructuras-datos-2025' },
      ],
    },
    seoTitle: 'Material de apoyo para regionales de la UTN',
    seoText: 'Tanto si cursas Sistemas, Mecánica, Eléctrica, Civil o Industrial en FRBA, Córdoba o cualquier regional, aquí tienes guías directas para preparar tus parciales.',
    faqs: [
      { q: '¿Sirve para todas las regionales de la UTN?', a: 'Sí, las materias básicas (Análisis, Física, Termodinámica, Circuitos, Estabilidad) comparten el mismo núcleo.' },
      { q: '¿Es gratis?', a: 'Completamente gratis y sin necesidad de crear cuenta.' },
    ],
  },
  {
    slug: 'puc',
    siglas: 'PUC',
    nombre: 'Pontificia Universidad Católica de Chile',
    ciudad: 'Santiago de Chile',
    pais: 'Latinoamérica',
    escuela: 'Escuela de Ingeniería UC',
    descripcion: 'Recursos abiertos, ejercicios resueltos y guías de software para estudiantes de Ingeniería en la UC (Chile).',
    image: '/images/blog-salidas-2026.jpg',
    badgeColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo I y II', detalle: 'Límites, derivadas e integración', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Introducción a Python', detalle: 'NumPy, Matplotlib y sistemas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Termodinámica', detalle: 'Expansión isotérmica y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Circuitos Eléctricos', detalle: 'Thévenin, Norton y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad algorítmica y BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Señales y Sistemas', detalle: 'Nyquist y estabilidad LTI', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Apoyo rápido para ramos de Ingeniería UC',
    seoText: 'Prepara tus interrogaciones y exámenes con ejercicios paso a paso, formularios resumidos y comparativas de software técnico.',
    faqs: [
      { q: '¿Qué ramos están cubiertos primero?', a: 'Cálculo, Python, Termodinámica, Circuitos, Estructuras de Datos y Señales y Sistemas.' },
      { q: '¿Cómo sugiero un nuevo ejercicio?', a: 'Desde la página de contacto puedes enviarnos el tema que estés preparando.' },
    ],
  },
  {
    slug: 'uni',
    siglas: 'UNI',
    nombre: 'Universidad Nacional de Ingeniería',
    ciudad: 'Lima',
    pais: 'Latinoamérica',
    escuela: 'FIEE · FIM · FIC · FIIS · FIQT',
    descripcion: 'Solucionarios paso a paso, formularios y cursos gratis para estudiantes de ingeniería de la UNI en Perú.',
    image: '/images/curso-calculo.jpg',
    badgeColor: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    enlaces: {
      primero: [
        { nombre: 'Cálculo Diferencial e Integral', detalle: 'Curso y examen resuelto', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Programación Numérica (Python)', detalle: 'Matrices y gráficas científicas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Circuitos (FIEE)', detalle: 'Thévenin, Norton y máxima potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Termodinámica (FIM/FIQT)', detalle: 'Primer principio y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
      especialidad: [
        { nombre: 'Resistencia de Materiales (FIC)', detalle: 'Ley de Hooke y fórmula de Navier', href: '/cursos/resistencia-de-materiales' },
        { nombre: 'Señales y Sistemas (FIEE)', detalle: 'Nyquist y Laplace', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Prepárate para prácticas calificadas y finales en la UNI',
    seoText: 'Con soluciones limpias en KaTeX y herramientas interactivas, repasa los temas que más peso tienen en FIEE, FIM, FIC, FIIS y FIQT.',
    faqs: [
      { q: '¿Incluye ejercicios de Resistencia y Circuitos?', a: 'Sí, ambas áreas tienen curso/examen resuelto enlazados directamente aquí.' },
      { q: '¿Tiene coste?', a: 'Es completamente gratuito y accesible desde móvil o PC.' },
    ],
  },
];
