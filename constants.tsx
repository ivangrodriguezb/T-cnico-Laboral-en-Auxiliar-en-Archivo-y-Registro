
import { Module } from './types';

export const ACADEMIC_PATH: Module[] = [
  {
    id: 'mod-1',
    title: 'Módulo I: Marco Normativo y Ley 594 de 2000',
    description: 'Estudio exhaustivo de la legislación archivística colombiana y principios rectores.',
    subModules: [
      {
        id: 'm1-s1',
        title: 'La Ley General de Archivos y el Sistema Nacional',
        content: `La Ley 594 de 2000 no es simplemente un reglamento; es el eje transversal de la administración pública en Colombia. Establece que los archivos son un bien de interés cultural y una herramienta para la transparencia.

        Puntos Críticos de la Ley:
        1. Ámbito de Aplicación: Obligatoria para todas las entidades del Estado, organismos privados que cumplen funciones públicas y el patrimonio documental de la nación.
        2. El Archivo General de la Nación (AGN): Actúa como ente rector, dictando políticas, normas y directrices.
        3. Clasificación por Jurisdicción: Archivos de nivel nacional, departamental, distrital y municipal.

        Responsabilidades del Servidor Público:
        Todo funcionario es responsable de la integridad y conservación de los documentos a su cargo. La pérdida o alteración de estos conlleva sanciones administrativas y penales.`,
        imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200'
      },
      {
        id: 'm1-s2',
        title: 'Categorización y Acceso a la Información',
        content: `El acceso a los archivos es un derecho fundamental consagrado en la Constitución y reforzado por la Ley 1712 de Transparencia. Sin embargo, existen excepciones legales.

        Categorías de Reserva:
        - Documentos de Seguridad Nacional.
        - Datos personales sensibles.
        - Secretos comerciales o industriales.

        Modernización: La ley obliga a las entidades a implementar tecnologías que faciliten el acceso sin comprometer la conservación del soporte original.`,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      }
    ],
    quiz: [
      {
        question: "¿Cuál es el objetivo principal de la Ley 594 de 2000?",
        options: ["Vender libros de historia", "Categorizar archivos como patrimonio y regular su gestión", "Eliminar el papel", "Controlar la biblioteca nacional"],
        correctAnswer: 1
      },
      {
        question: "¿Quién es el ente rector de la política archivística en Colombia?",
        options: ["Ministerio de Educación", "Registraduría Nacional", "Archivo General de la Nación (AGN)", "Presidencia de la República"],
        correctAnswer: 2
      },
      {
        question: "¿A quiénes aplica obligatoriamente la Ley 594?",
        options: ["Solo a empresas privadas", "Solo a universidades", "A todas las entidades del Estado y privados con funciones públicas", "A nadie, es opcional"],
        correctAnswer: 2
      },
      {
        question: "¿Qué tipo de sanción puede tener un funcionario que altere documentos?",
        options: ["Un aplauso", "Sanciones administrativas y penales", "Ninguna", "Solo un llamado de atención verbal"],
        correctAnswer: 1
      },
      {
        question: "¿Qué ley complementa el acceso a la información y transparencia?",
        options: ["Ley 1712 de 2014", "Ley 100", "Ley de Tierras", "Ley del Deporte"],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 'mod-2',
    title: 'Módulo II: Gestión Documental y Ciclo Vital',
    description: 'Procesos técnicos de producción, trámite, organización y valoración.',
    subModules: [
      {
        id: 'm2-s1',
        title: 'Procesos de Gestión Documental',
        content: `La gestión documental comprende ocho procesos técnicos definidos por el AGN:
        1. Producción: Generación de documentos en razón de las funciones.
        2. Recepción: Ingreso de documentos a la entidad.
        3. Distribución: Flujo interno o externo de los documentos.
        4. Trámite: Curso del documento hasta el cumplimiento del asunto.
        5. Organización: Clasificación, ordenación y foliación.
        6. Consulta: Acceso a la información por usuarios internos/externos.
        7. Conservación: Medidas para evitar el deterioro.
        8. Disposición Final: Selección, eliminación o conservación permanente.`,
        imageUrl: 'https://images.unsplash.com/photo-1512418490979-92798ccc13b0?auto=format&fit=crop&q=80&w=1200'
      },
      {
        id: 'm2-s2',
        title: 'El Ciclo Vital: Teoría de las Tres Edades',
        content: `Los documentos pasan por tres fases críticas según su consulta y valor:
        
        1. Archivo de Gestión (Edad Activa): Documentos de uso frecuente en la oficina que los crea.
        2. Archivo Central (Edad Semiactiva): Documentos transferidos desde gestión, de consulta esporádica pero con valor administrativo o legal aún vigente.
        3. Archivo Histórico (Edad Inactiva): Documentos con valor secundario (cultural, científico, histórico) que deben conservarse permanentemente.`,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      }
    ],
    quiz: [
      {
        question: "¿Cuántos procesos técnicos componen la gestión documental según el AGN?",
        options: ["3 procesos", "12 procesos", "8 procesos", "5 procesos"],
        correctAnswer: 2
      },
      {
        question: "¿Qué es el trámite documental?",
        options: ["Guardar papeles", "El curso del documento hasta resolver un asunto", "Botar basura", "Escanear fotos"],
        correctAnswer: 1
      },
      {
        question: "¿Dónde se encuentran los documentos de uso frecuente?",
        options: ["Archivo Central", "Archivo de Gestión", "Archivo Histórico", "En la basura"],
        correctAnswer: 1
      },
      {
        question: "¿Cuándo un documento pasa al Archivo Central?",
        options: ["Cuando se moja", "Cuando pierde su valor", "Cuando su consulta es esporádica pero mantiene valor legal", "Apenas se crea"],
        correctAnswer: 2
      },
      {
        question: "¿Qué valor define la permanencia en el Archivo Histórico?",
        options: ["Valor Administrativo", "Valor de Mercado", "Valor Secundario (Histórico/Científico)", "Valor Sentimental"],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 'mod-3',
    title: 'Módulo III: Tablas de Retención Documental (TRD)',
    description: 'Instrumentos archivísticos de control y disposición final.',
    subModules: [
      {
        id: 'm3-s1',
        title: 'Estructura y Elaboración de las TRD',
        content: `Las TRD son el listado de series, con sus correspondientes tipos documentales, a las cuales se asigna el tiempo de permanencia en cada etapa del ciclo vital.
        
        Pasos para su elaboración:
        1. Investigación Preliminar: Conocimiento de la estructura orgánica.
        2. Análisis y Selección: Identificación de series y subseries.
        3. Valoración: Determinación de tiempos de retención.
        4. Aprobación: Por parte del Comité de Archivo de la entidad.`,
        imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200'
      },
      {
        id: 'm3-s2',
        title: 'Disposición Final y Transferencias',
        content: `Las TRD definen el destino del documento:
        - CT (Conservación Total): Para documentos con valor histórico.
        - E (Eliminación): Para documentos que perdieron todo valor y cumplieron su tiempo.
        - S (Selección): Muestreo técnico de un grupo documental.
        - D (Digitalización/Microfilmación): Soporte alterno para preservación.`,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      }
    ],
    quiz: [
      {
        question: "¿Qué significa la sigla TRD?",
        options: ["Tiempo de Respuesta Digital", "Tablas de Retención Documental", "Técnicas de Registro Diario", "Trámite Real Directo"],
        correctAnswer: 1
      },
      {
        question: "¿Quién debe aprobar las TRD en una entidad?",
        options: ["El mensajero", "El Comité de Archivo", "Cualquier empleado", "El banco"],
        correctAnswer: 1
      },
      {
        question: "¿Qué significa 'CT' en una tabla de retención?",
        options: ["Cambio Temporal", "Conservación Total", "Cierre Técnico", "Control Total"],
        correctAnswer: 1
      },
      {
        question: "¿Qué proceso permite pasar documentos de Gestión a Central?",
        options: ["Venta de papel", "Transferencia Primaria", "Transferencia Secundaria", "Eliminación"],
        correctAnswer: 1
      },
      {
        question: "¿Para qué sirve la valoración documental?",
        options: ["Para saber el precio", "Para determinar los tiempos de retención y disposición final", "Para decorar el archivo", "No sirve para nada"],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'mod-4',
    title: 'Módulo IV: Preservación y Archivo Electrónico',
    description: 'Nuevas tecnologías y conservación preventiva de documentos.',
    subModules: [
      {
        id: 'm4-s1',
        title: 'Conservación Preventiva',
        content: `La conservación preventiva busca minimizar el deterioro físico y químico de los documentos.
        Factores a Controlar:
        - Humedad y Temperatura: Rangos estables para evitar hongos.
        - Luz: Evitar radiación UV directa.
        - Unidades de Conservación: Uso de carpetas desacificadas y cajas tipo X200 o X300.
        - Limpieza: Aspirado puntual y control de plagas.`,
        imageUrl: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=1200'
      },
      {
        id: 'm4-s2',
        title: 'El Documento Electrónico de Archivo',
        content: `Un documento electrónico de archivo es información generada, enviada o recibida por medios electrónicos que debe ser tratada bajo los mismos principios archivísticos.
        
        Características:
        - Autenticidad: Garantía de que el documento es lo que dice ser.
        - Integridad: El documento está completo y no ha sido alterado.
        - Disponibilidad: Puede ser localizado y consultado cuando se requiera.
        - Metadatos: Datos que describen el contexto y contenido del documento.`,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      }
    ],
    quiz: [
      {
        question: "¿Qué tipo de cajas se recomiendan para archivo técnico?",
        options: ["Cajas de cartón de pizza", "Cajas tipo X200 o X300", "Bolsas de plástico", "Cajas metálicas oxidadas"],
        correctAnswer: 1
      },
      {
        question: "¿Cuál es un enemigo químico del papel?",
        options: ["La luz", "La acidez", "El polvo", "El viento"],
        correctAnswer: 1
      },
      {
        question: "¿Qué garantiza la autenticidad en un documento electrónico?",
        options: ["Que sea de colores", "Que el documento sea lo que dice ser y provenga del autor real", "Que tenga muchas fotos", "Que sea muy largo"],
        correctAnswer: 1
      },
      {
        question: "¿Qué son los metadatos?",
        options: ["Virus informáticos", "Datos que describen el contexto y contenido del documento", "Páginas web", "Correos basura"],
        correctAnswer: 1
      },
      {
        question: "¿La Ley 594 aplica para documentos electrónicos?",
        options: ["No, solo papel", "Sí, bajo los mismos principios archivísticos", "Solo si se imprimen", "Es opcional"],
        correctAnswer: 1
      }
    ]
  }
];
