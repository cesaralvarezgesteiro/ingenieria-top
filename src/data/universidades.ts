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
  pais: 'EspaÃ±a' | 'LatinoamÃ©rica';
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
    nombre: 'Universidad PolitÃ©cnica de Madrid',
    ciudad: 'Madrid',
    pais: 'EspaÃ±a',
    escuela: 'ETSII Â· ETSIT Â· ETSIINF Â· ETSICCP',
    descripcion: 'Ejercicios tipo, exÃ¡menes resueltos paso a paso, cursos gratis y formularios pensados para estudiantes de la UPM en Madrid.',
    image: '/images/curso-calculo.webp',
    badgeColor: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo I y II', detalle: 'LÃ­mites, Lâ€™HÃ´pital, Taylor e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Ãlgebra Lineal', detalle: 'Matrices, subespacios y diagonalizaciÃ³n', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'Fundamentos de ProgramaciÃ³n', detalle: 'Python y cÃ¡lculo numÃ©rico', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'TermodinÃ¡mica TÃ©cnica', detalle: 'Primer principio, entropÃ­a y ciclos', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'TeorÃ­a de Circuitos', detalle: 'Nodal, mallas, ThÃ©venin y fasores', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Resistencia de Materiales', detalle: 'Hooke, Navier y vigas', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Fourier, Laplace y Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad Big-O y Ã¡rboles BST', href: '/examenes/informatica/estructuras-datos-2025' },
      ],
    },
    seoTitle: 'Recursos para preparar parciales y finales en la UPM',
    seoText: 'Las escuelas tÃ©cnicas de la Universidad PolitÃ©cnica de Madrid destacan por el nivel de sus asignaturas filtro de 1.Âº y 2.Âº. Practicar con ejercicios paso a paso en KaTeX y dominar los formularios acelera tu preparaciÃ³n.',
    faqs: [
      { q: 'Â¿QuÃ© asignaturas son mÃ¡s difÃ­ciles en 1.Âº de la UPM?', a: 'CÃ¡lculo I, Ãlgebra Lineal y FÃ­sica suelen concentrar la mayor tasa de suspensos; repasar con exÃ¡menes cronometrados es clave.' },
      { q: 'Â¿Esta pÃ¡gina es oficial de la UPM?', a: 'No, ingenieria.top es una plataforma educativa independiente con recursos gratuitos y enunciados propios o adaptados.' },
    ],
  },
  {
    slug: 'upc',
    siglas: 'UPC',
    nombre: 'Universitat PolitÃ¨cnica de Catalunya',
    ciudad: 'Barcelona',
    pais: 'EspaÃ±a',
    escuela: 'ETSEIB Â· ETSETB Â· FIB Â· ETSECCPB',
    descripcion: 'Solucionarios paso a paso, cursos gratis y calculadoras tÃ©cnicas para estudiantes de ingenierÃ­a de la UPC.',
    image: '/images/curso-resistencia.webp',
    badgeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo y Ecuaciones', detalle: 'LÃ­mites, derivadas e integraciÃ³n por partes', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'InformÃ¡tica / Python', detalle: 'NumPy, Matplotlib y sistemas lineales', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'TermodinÃ¡mica', detalle: 'Gas ideal, Primer Principio y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Resistencia de Materiales', detalle: 'Esfuerzos, flexiÃ³n pura y vigas', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos (FIB)', detalle: 'Big-O, Ã¡rboles y recursividad', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'SeÃ±ales y Sistemas (ETSETB)', detalle: 'Nyquist y estabilidad LTI', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'PrepÃ¡rate para los parciales de la UPC (Barcelona)',
    seoText: 'En la UPC (ETSEIB, FIB, ETSETB y Caminos) las asignaturas de base combinan rigor teÃ³rico con problemas aplicados. Usa nuestras calculadoras de presiÃ³n y Ohm para verificar tus resultados.',
    faqs: [
      { q: 'Â¿Sirven estos ejercicios para ETSEIB y FIB?', a: 'SÃ­, cubrimos tanto el bloque comÃºn de TermodinÃ¡mica y CÃ¡lculo como Estructuras de Datos y SeÃ±ales.' },
      { q: 'Â¿Puedo descargar formularios para repasar?', a: 'SÃ­, en la secciÃ³n de Formularios tienes resÃºmenes de CÃ¡lculo y TermodinÃ¡mica listos para imprimir en PDF.' },
    ],
  },
  {
    slug: 'upv',
    siglas: 'UPV',
    nombre: 'Universitat PolitÃ¨cnica de ValÃ¨ncia',
    ciudad: 'Valencia',
    pais: 'EspaÃ±a',
    escuela: 'ETSIAMN Â· ETSID Â· ETSII Â· ETSINF Â· ETSIT',
    descripcion: 'GuÃ­a de asignaturas filtro, exÃ¡menes resueltos paso a paso y formularios para estudiantes de la UPV.',
    image: '/images/uvigo-teleco.webp',
    badgeColor: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    enlaces: {
      primero: [
        { nombre: 'MatemÃ¡ticas I (CÃ¡lculo)', detalle: 'Derivadas, integrales y Taylor', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'ProgramaciÃ³n e InformÃ¡tica', detalle: 'Python aplicado a ingenierÃ­a', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Fourier, Laplace y muestreo de Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'TeorÃ­a de Circuitos', detalle: 'ThÃ©venin, mallas y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'TermodinÃ¡mica TÃ©cnica', detalle: 'Ciclos de potencia y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Estructuras y Resistencia', detalle: 'Ley de Hooke y fÃ³rmula de Navier', href: '/cursos/resistencia-de-materiales' },
      ],
    },
    seoTitle: 'ExÃ¡menes y guÃ­as de estudio para la UPV (Valencia)',
    seoText: 'Tanto en ETSIT como en ETSII o ETSINF, dominar los fundamentos matemÃ¡ticos, de circuitos y de programaciÃ³n te ahorrarÃ¡ semanas de estudio en convocatorias.',
    faqs: [
      { q: 'Â¿QuÃ© recursos son mÃ¡s Ãºtiles antes de parciales en la UPV?', a: 'Nuestro plan de 7 dÃ­as para CÃ¡lculo I, el examen de SeÃ±ales y Sistemas y la calculadora de Ley de Ohm.' },
      { q: 'Â¿Es contenido gratuito?', a: 'SÃ­, el acceso a todos los cursos, exÃ¡menes y formularios es 100% gratuito.' },
    ],
  },
  {
    slug: 'uc3m',
    siglas: 'UC3M',
    nombre: 'Universidad Carlos III de Madrid',
    ciudad: 'LeganÃ©s / Getafe',
    pais: 'EspaÃ±a',
    escuela: 'Escuela PolitÃ©cnica Superior (EPS)',
    descripcion: 'Recursos y solucionarios para grados de ingenierÃ­a en la Escuela PolitÃ©cnica Superior de la UC3M.',
    image: '/images/examen-circuitos.webp',
    badgeColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo I', detalle: 'LÃ­mites, derivadas e integraciÃ³n', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'ProgramaciÃ³n (Python)', detalle: 'Scripts numÃ©ricos y grÃ¡ficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'TeorÃ­a de Circuitos', detalle: 'ThÃ©venin, Norton y mÃ¡xima potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Estabilidad LTI y teorema de Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Big-O y Ã¡rboles binarios de bÃºsqueda', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'TermodinÃ¡mica', detalle: 'Sistemas cerrados y rendimiento tÃ©rmico', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
    },
    seoTitle: 'PrepÃ¡rate para la EPS de la Carlos III (UC3M)',
    seoText: 'En la EPS de LeganÃ©s (UC3M), la evaluaciÃ³n continua exige llevar al dÃ­a los problemas semanales de Circuitos, CÃ¡lculo y ProgramaciÃ³n.',
    faqs: [
      { q: 'Â¿CÃ³mo comprobar rÃ¡pido problemas de Circuitos?', a: 'Usa nuestra calculadora interactiva de Ley de Ohm y repasa el parcial resuelto de ThÃ©venin y mÃ¡xima transferencia.' },
      { q: 'Â¿Incluye guÃ­as de software?', a: 'SÃ­, revisa nuestras comparativas MATLAB vs Python y AutoCAD vs SolidWorks.' },
    ],
  },
  {
    slug: 'us-sevilla',
    siglas: 'US',
    nombre: 'Universidad de Sevilla',
    ciudad: 'Sevilla',
    pais: 'EspaÃ±a',
    escuela: 'ETSI Sevilla Â· ETSII InformÃ¡tica',
    descripcion: 'Ejercicios resueltos, formularios y cursos gratis para estudiantes de ingenierÃ­a de la Universidad de Sevilla.',
    image: '/images/hero-ingenieria.webp',
    badgeColor: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo I y Ãlgebra', detalle: 'Bases de primer curso paso a paso', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'Examen CÃ¡lculo I', detalle: 'Lâ€™HÃ´pital e integraciÃ³n por partes', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
      ],
      segundo: [
        { nombre: 'TermodinÃ¡mica', detalle: 'Primer principio y ciclo de Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Resistencia de Materiales', detalle: 'TensiÃ³n normal y flexiÃ³n de vigas', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'Circuitos y ElectrÃ³nica', detalle: 'Equivalentes ThÃ©venin y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Estructuras de Datos', detalle: 'AnÃ¡lisis asintÃ³tico y Ã¡rboles', href: '/examenes/informatica/estructuras-datos-2025' },
      ],
    },
    seoTitle: 'GuÃ­as de estudio para la ETSI de Sevilla (US)',
    seoText: 'Prepara las asignaturas troncales de Industrial, Aeroespacial, Teleco, QuÃ­mica e InformÃ¡tica de la Universidad de Sevilla con soluciones claras y sin relleno.',
    faqs: [
      { q: 'Â¿QuÃ© asignaturas cubren para la ETSI?', a: 'CÃ¡lculo, TermodinÃ¡mica, Circuitos, Resistencia de Materiales y SeÃ±ales y Sistemas.' },
      { q: 'Â¿Puedo pedir un tema concreto?', a: 'SÃ­, envÃ­anos tu propuesta desde la pÃ¡gina de contacto.' },
    ],
  },
  {
    slug: 'uma-malaga',
    siglas: 'UMA',
    nombre: 'Universidad de MÃ¡laga',
    ciudad: 'MÃ¡laga',
    pais: 'EspaÃ±a',
    escuela: 'ETSI TelecomunicaciÃ³n Â· ETSII InformÃ¡tica Â· EII',
    descripcion: 'Recursos abiertos para estudiantes de Telecomunicaciones, InformÃ¡tica e Industriales en la Universidad de MÃ¡laga.',
    image: '/images/uvigo-teleco.webp',
    badgeColor: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo y MÃ©todos NumÃ©ricos', detalle: 'LÃ­mites, derivadas e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Python para IngenierÃ­a', detalle: 'NumPy, matrices y grÃ¡ficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Muestreo de Nyquist y Laplace', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'TeorÃ­a de Circuitos', detalle: 'AnÃ¡lisis nodal y ThÃ©venin', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad Big-O y BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'CAD 2D/3D (Industriales)', detalle: 'AutoCAD vs SolidWorks vs Fusion 360', href: '/blog/autocad-vs-solidworks-vs-fusion360' },
      ],
    },
    seoTitle: 'Recursos de ingenierÃ­a para la UMA (MÃ¡laga)',
    seoText: 'Con un polo tecnolÃ³gico fuerte en MÃ¡laga, combinar el aprobado en Teleco/InformÃ¡tica con dominio real de Python te da ventaja desde el primer curso.',
    faqs: [
      { q: 'Â¿Incluye material para Teleco e InformÃ¡tica de la UMA?', a: 'SÃ­, ambas ramas cuentan con exÃ¡menes resueltos y guÃ­as de estudio directas.' },
      { q: 'Â¿Necesito registrarme?', a: 'No, todo el contenido es abierto y gratuito.' },
    ],
  },
  {
    slug: 'ugr-granada',
    siglas: 'UGR',
    nombre: 'Universidad de Granada',
    ciudad: 'Granada',
    pais: 'EspaÃ±a',
    escuela: 'ETSIIT Â· ETSICCP Granada',
    descripcion: 'ExÃ¡menes resueltos, formularios y cursos gratis para InformÃ¡tica, Telecomunicaciones e IngenierÃ­a Civil en la UGR.',
    image: '/images/curso-python.webp',
    badgeColor: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo Diferencial e Integral', detalle: 'Curso y examen paso a paso', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'ProgramaciÃ³n en Python', detalle: 'PrÃ¡cticas y cÃ¡lculo numÃ©rico', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Estructuras de Datos (ETSIIT)', detalle: 'BÃºsqueda binaria y Ã¡rboles BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'Resistencia de Materiales (Caminos)', detalle: 'Ley de Hooke y flexiÃ³n pura', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Nyquist y estabilidad de sistemas', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
        { nombre: 'GuÃ­a de salidas 2026', detalle: 'Especialidades mejor pagadas', href: '/blog/especialidades-ingenieria-mejor-pagadas-2026' },
      ],
    },
    seoTitle: 'PrepÃ¡rate para ETSIIT y Caminos en la UGR',
    seoText: 'Tanto en la ETSIIT como en la ETSICCP de Granada, la clave estÃ¡ en entrenar ejercicios de examen con tiempo real y reforzar la base de cÃ¡lculo y algoritmia.',
    faqs: [
      { q: 'Â¿QuÃ© recursos sirven para ETSIIT Granada?', a: 'Estructuras de Datos, CÃ¡lculo I, SeÃ±ales y Sistemas y nuestro curso de Python.' },
      { q: 'Â¿QuÃ© sirve para IngenierÃ­a Civil (Caminos)?', a: 'Resistencia de Materiales, AutoCAD vs SolidWorks y formularios PDF.' },
    ],
  },
  {
    slug: 'uz-zaragoza',
    siglas: 'UZ',
    nombre: 'Universidad de Zaragoza',
    ciudad: 'Zaragoza',
    pais: 'EspaÃ±a',
    escuela: 'EINA (Escuela de IngenierÃ­a y Arquitectura)',
    descripcion: 'Apuntes resumidos, exÃ¡menes paso a paso y herramientas para estudiantes de la EINA (Universidad de Zaragoza).',
    image: '/images/curso-resistencia.webp',
    badgeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo I', detalle: 'LÃ­mites, derivadas e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Python y CÃ¡lculo NumÃ©rico', detalle: 'ResoluciÃ³n rÃ¡pida de sistemas Ax=b', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'TermodinÃ¡mica', detalle: 'ExpansiÃ³n isotÃ©rmica y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'TeorÃ­a de Circuitos', detalle: 'ThÃ©venin y potencia mÃ¡xima', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Resistencia de Materiales', detalle: 'FÃ³rmula de Navier y vigas', href: '/cursos/resistencia-de-materiales' },
        { nombre: 'Conversor de PresiÃ³n y Ohm', detalle: 'Calculadoras web instantÃ¡neas', href: '/herramientas' },
      ],
    },
    seoTitle: 'Recursos de apoyo para la EINA (Unizar)',
    seoText: 'En la EINA de Zaragoza se cursan ingenierÃ­as muy demandadas (Industrial, MecÃ¡nica, ElÃ©ctrica, InformÃ¡tica, Teleco y QuÃ­mica). AquÃ­ tienes el nÃºcleo comÃºn en un solo sitio.',
    faqs: [
      { q: 'Â¿Incluye calculadoras Ãºtiles para prÃ¡cticas?', a: 'SÃ­, conversor de presiÃ³n (Pa, bar, atm, psi) y calculadora de Ley de Ohm.' },
      { q: 'Â¿Se actualiza con nuevos exÃ¡menes?', a: 'SÃ­, ampliamos solucionarios cada semana segÃºn las peticiones recibidas.' },
    ],
  },
  {
    slug: 'unam',
    siglas: 'UNAM',
    nombre: 'Universidad Nacional AutÃ³noma de MÃ©xico',
    ciudad: 'Ciudad de MÃ©xico',
    pais: 'LatinoamÃ©rica',
    escuela: 'Facultad de IngenierÃ­a (CU) Â· FES',
    descripcion: 'ExÃ¡menes tipo, cursos gratis y formularios en espaÃ±ol para estudiantes de la Facultad de IngenierÃ­a de la UNAM.',
    image: '/images/curso-calculo.webp',
    badgeColor: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo y GeometrÃ­a AnalÃ­tica', detalle: 'LÃ­mites, derivadas e integraciÃ³n por partes', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Fundamentos de ProgramaciÃ³n', detalle: 'Python numÃ©rico desde cero', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'TermodinÃ¡mica', detalle: 'Leyes, gases ideales y ciclos', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Circuitos ElÃ©ctricos', detalle: 'ThÃ©venin, Norton y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad Big-O y Ã¡rboles BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Transformada de Laplace y Nyquist', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'PrepÃ¡rate para los finales y extras de la FI UNAM',
    seoText: 'El tronco comÃºn de la Facultad de IngenierÃ­a de la UNAM es exigente en cÃ¡lculo, termodinÃ¡mica y circuitos. Repasa con ejemplos paso a paso y formularios claros.',
    faqs: [
      { q: 'Â¿Sirven estos ejercicios para extraordinarios en la UNAM?', a: 'SÃ­, el enfoque paso a paso estÃ¡ pensado justo para repasar rÃ¡pido antes de parciales, finales o extras.' },
      { q: 'Â¿Tiene algÃºn costo?', a: 'Ninguno, todo el sitio es gratis y sin registro.' },
    ],
  },
  {
    slug: 'ipn',
    siglas: 'IPN',
    nombre: 'Instituto PolitÃ©cnico Nacional',
    ciudad: 'Ciudad de MÃ©xico',
    pais: 'LatinoamÃ©rica',
    escuela: 'ESIME Â· ESCOM Â· ESIA Â· ESIQIE',
    descripcion: 'Recursos prÃ¡cticos, solucionarios y herramientas web para estudiantes del Poli (ESIME, ESCOM, ESIA y ESIQIE).',
    image: '/images/examen-circuitos.webp',
    badgeColor: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo Diferencial e Integral', detalle: 'Curso base y ejercicios tipo', href: '/cursos/calculo-diferencial-integral' },
        { nombre: 'Python para IngenierÃ­a', detalle: 'Matrices y grÃ¡ficas cientÃ­ficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Circuitos (ESIME)', detalle: 'ThÃ©venin, anÃ¡lisis nodal y Ohm', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'TermodinÃ¡mica (ESIQIE/ESIME)', detalle: 'Primer principio y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos (ESCOM)', detalle: 'Big-O y recorridos de Ã¡rboles', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Nyquist y polos en el plano s', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'GuÃ­as de estudio para ESIME, ESCOM, ESIA y ESIQIE (IPN)',
    seoText: 'Reunimos los pilares de las escuelas de ingenierÃ­a del IPN con explicaciones directas, fÃ³rmulas en KaTeX y calculadoras de apoyo.',
    faqs: [
      { q: 'Â¿QuÃ© herramientas sirven para prÃ¡cticas en ESIME?', a: 'La calculadora de Ley de Ohm y el examen resuelto de mÃ¡xima transferencia de potencia.' },
      { q: 'Â¿Hay formularios imprimibles?', a: 'SÃ­, en la secciÃ³n Formularios puedes imprimir o guardar en PDF las fÃ³rmulas esenciales.' },
    ],
  },
  {
    slug: 'uba',
    siglas: 'UBA',
    nombre: 'Universidad de Buenos Aires',
    ciudad: 'Buenos Aires',
    pais: 'LatinoamÃ©rica',
    escuela: 'FIUBA Â· CBC IngenierÃ­a',
    descripcion: 'Material gratuito, ejercicios resueltos y cursos para el CBC y las carreras de grado en FIUBA (UBA).',
    image: '/images/hero-ingenieria.webp',
    badgeColor: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    enlaces: {
      primero: [
        { nombre: 'AnÃ¡lisis MatemÃ¡tico (CÃ¡lculo I)', detalle: 'LÃ­mites, Lâ€™HÃ´pital e integrales', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'Curso CÃ¡lculo desde Cero', detalle: 'Ideal para CBC y 1.Âº aÃ±o', href: '/cursos/calculo-diferencial-integral' },
      ],
      segundo: [
        { nombre: 'Estabilidad / Resistencia', detalle: 'TensiÃ³n normal, Hooke y Navier', href: '/cursos/resistencia-de-materiales' },
        { nombre: 'TermodinÃ¡mica', detalle: 'Gas ideal y rendimiento de Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
      especialidad: [
        { nombre: 'Algoritmos y Estructuras', detalle: 'BÃºsqueda binaria, Big-O y BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Nyquist y estabilidad BIBO', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Recursos para el CBC y FIUBA (Universidad de Buenos Aires)',
    seoText: 'Desde AnÃ¡lisis MatemÃ¡tico hasta Estabilidad, TermodinÃ¡mica y Algoritmos, accede a soluciones paso a paso claras y rÃ¡pidas desde el mÃ³vil.',
    faqs: [
      { q: 'Â¿Sirve para AnÃ¡lisis MatemÃ¡tico del CBC?', a: 'SÃ­, el curso de CÃ¡lculo y el examen resuelto de lÃ­mites e integrales cubren los temas base.' },
      { q: 'Â¿Puedo usar la calculadora de presiÃ³n?', a: 'SÃ­, convierte al instante entre Pa, bar, atm y psi.' },
    ],
  },
  {
    slug: 'utn',
    siglas: 'UTN',
    nombre: 'Universidad TecnolÃ³gica Nacional',
    ciudad: 'Argentina (Regionales)',
    pais: 'LatinoamÃ©rica',
    escuela: 'FRBA Â· FRC Â· FRR Â· Regionales UTN',
    descripcion: 'ExÃ¡menes tipo, cursos gratis y calculadoras tÃ©cnicas para estudiantes de ingenierÃ­a de la UTN en Argentina.',
    image: '/images/curso-resistencia.webp',
    badgeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    enlaces: {
      primero: [
        { nombre: 'AnÃ¡lisis MatemÃ¡tico I', detalle: 'Derivadas, integrales y Taylor', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'ProgramaciÃ³n con Python', detalle: 'CÃ¡lculo numÃ©rico y grÃ¡ficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'TermodinÃ¡mica', detalle: 'Primer principio y ciclo de Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Estabilidad / Resistencia', detalle: 'FlexiÃ³n pura y fÃ³rmula de Navier', href: '/cursos/resistencia-de-materiales' },
      ],
      especialidad: [
        { nombre: 'TeorÃ­a de Circuitos', detalle: 'ThÃ©venin y potencia mÃ¡xima', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'Algoritmos y Estructuras', detalle: 'Big-O y Ã¡rboles binarios', href: '/examenes/informatica/estructuras-datos-2025' },
      ],
    },
    seoTitle: 'Material de apoyo para regionales de la UTN',
    seoText: 'Tanto si cursas Sistemas, MecÃ¡nica, ElÃ©ctrica, Civil o Industrial en FRBA, CÃ³rdoba o cualquier regional, aquÃ­ tienes guÃ­as directas para preparar tus parciales.',
    faqs: [
      { q: 'Â¿Sirve para todas las regionales de la UTN?', a: 'SÃ­, las materias bÃ¡sicas (AnÃ¡lisis, FÃ­sica, TermodinÃ¡mica, Circuitos, Estabilidad) comparten el mismo nÃºcleo.' },
      { q: 'Â¿Es gratis?', a: 'Completamente gratis y sin necesidad de crear cuenta.' },
    ],
  },
  {
    slug: 'puc',
    siglas: 'PUC',
    nombre: 'Pontificia Universidad CatÃ³lica de Chile',
    ciudad: 'Santiago de Chile',
    pais: 'LatinoamÃ©rica',
    escuela: 'Escuela de IngenierÃ­a UC',
    descripcion: 'Recursos abiertos, ejercicios resueltos y guÃ­as de software para estudiantes de IngenierÃ­a en la UC (Chile).',
    image: '/images/blog-salidas-2026.webp',
    badgeColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo I y II', detalle: 'LÃ­mites, derivadas e integraciÃ³n', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'IntroducciÃ³n a Python', detalle: 'NumPy, Matplotlib y sistemas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'TermodinÃ¡mica', detalle: 'ExpansiÃ³n isotÃ©rmica y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
        { nombre: 'Circuitos ElÃ©ctricos', detalle: 'ThÃ©venin, Norton y potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
      ],
      especialidad: [
        { nombre: 'Estructuras de Datos', detalle: 'Complejidad algorÃ­tmica y BST', href: '/examenes/informatica/estructuras-datos-2025' },
        { nombre: 'SeÃ±ales y Sistemas', detalle: 'Nyquist y estabilidad LTI', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'Apoyo rÃ¡pido para ramos de IngenierÃ­a UC',
    seoText: 'Prepara tus interrogaciones y exÃ¡menes con ejercicios paso a paso, formularios resumidos y comparativas de software tÃ©cnico.',
    faqs: [
      { q: 'Â¿QuÃ© ramos estÃ¡n cubiertos primero?', a: 'CÃ¡lculo, Python, TermodinÃ¡mica, Circuitos, Estructuras de Datos y SeÃ±ales y Sistemas.' },
      { q: 'Â¿CÃ³mo sugiero un nuevo ejercicio?', a: 'Desde la pÃ¡gina de contacto puedes enviarnos el tema que estÃ©s preparando.' },
    ],
  },
  {
    slug: 'uni',
    siglas: 'UNI',
    nombre: 'Universidad Nacional de IngenierÃ­a',
    ciudad: 'Lima',
    pais: 'LatinoamÃ©rica',
    escuela: 'FIEE Â· FIM Â· FIC Â· FIIS Â· FIQT',
    descripcion: 'Solucionarios paso a paso, formularios y cursos gratis para estudiantes de ingenierÃ­a de la UNI en PerÃº.',
    image: '/images/curso-calculo.webp',
    badgeColor: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    enlaces: {
      primero: [
        { nombre: 'CÃ¡lculo Diferencial e Integral', detalle: 'Curso y examen resuelto', href: '/examenes/tronco-comun/calculo-1-upm-2025' },
        { nombre: 'ProgramaciÃ³n NumÃ©rica (Python)', detalle: 'Matrices y grÃ¡ficas cientÃ­ficas', href: '/cursos/python-para-ingenieria' },
      ],
      segundo: [
        { nombre: 'Circuitos (FIEE)', detalle: 'ThÃ©venin, Norton y mÃ¡xima potencia', href: '/examenes/electrica-electronica/circuitos-uc3m-2024' },
        { nombre: 'TermodinÃ¡mica (FIM/FIQT)', detalle: 'Primer principio y Carnot', href: '/examenes/industrial-mecanica/termodinamica-upc-2024' },
      ],
      especialidad: [
        { nombre: 'Resistencia de Materiales (FIC)', detalle: 'Ley de Hooke y fÃ³rmula de Navier', href: '/cursos/resistencia-de-materiales' },
        { nombre: 'SeÃ±ales y Sistemas (FIEE)', detalle: 'Nyquist y Laplace', href: '/examenes/telecomunicaciones/senales-sistemas-2025' },
      ],
    },
    seoTitle: 'PrepÃ¡rate para prÃ¡cticas calificadas y finales en la UNI',
    seoText: 'Con soluciones limpias en KaTeX y herramientas interactivas, repasa los temas que mÃ¡s peso tienen en FIEE, FIM, FIC, FIIS y FIQT.',
    faqs: [
      { q: 'Â¿Incluye ejercicios de Resistencia y Circuitos?', a: 'SÃ­, ambas Ã¡reas tienen curso/examen resuelto enlazados directamente aquÃ­.' },
      { q: 'Â¿Tiene coste?', a: 'Es completamente gratuito y accesible desde mÃ³vil o PC.' },
    ],
  },
];
