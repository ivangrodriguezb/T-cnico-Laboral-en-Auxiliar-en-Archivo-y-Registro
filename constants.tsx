
import { Module, Question } from './types';

export const ACADEMIC_PATH: Module[] = [
  {
    id: 's1-c1-1',
    semester: 1,
    ciclo: 1,
    title: 'Fundamentos de Administración',
    description: 'Principios básicos de la organización y estructura empresarial aplicados a la gestión de archivos.',
    icon: 'Briefcase',
    content: ['Teoría de sistemas', 'Estructura lineal y funcional', 'Cultura organizacional']
  },
  {
    id: 's1-c1-2',
    semester: 1,
    ciclo: 1,
    title: 'Legislación Archivística',
    description: 'Estudio profundo de la Ley 594 de 2000 y normatividad del Archivo General de la Nación.',
    icon: 'Gavel',
    content: ['Ley 594/2000', 'Acuerdo 060 de 2001', 'Ley 1712 de 2014']
  },
  {
    id: 's1-c1-3',
    semester: 1,
    ciclo: 1,
    title: 'Ofimática Aplicada',
    description: 'Automatización de inventarios y bases de datos documentales.',
    icon: 'Monitor',
    content: ['Excel para archivos', 'Bases de datos relacionales', 'Seguridad digital']
  },
  {
    id: 's1-c2-1',
    semester: 1,
    ciclo: 2,
    title: 'Gestión Documental',
    description: 'Ciclo vital del documento y procesos técnicos de producción y recepción.',
    icon: 'FolderTree',
    content: ['PINAR', 'PGD', 'Ventanilla Única']
  },
  {
    id: 's2-c1-1',
    semester: 2,
    ciclo: 1,
    title: 'Gestión de Documentos Electrónicos',
    description: 'Preservación a largo plazo y SGDEA.',
    icon: 'Database',
    content: ['Metadatos de preservación', 'Modelo OAIS', 'Firmas biométricas']
  },
  {
    id: 's2-c2-1',
    semester: 2,
    ciclo: 2,
    title: 'Organización Documental',
    description: 'Metodología para la creación de CCD y TRD.',
    icon: 'Layers',
    content: ['Identificación de Series', 'Valoración Primaria', 'Codificación']
  },
  {
    id: 's3-c2-1',
    semester: 3,
    ciclo: 2,
    title: 'Transferencias y Eliminación',
    description: 'Gestión de archivos históricos y depuración técnica.',
    icon: 'MoveRight',
    content: ['Transferencia Primaria/Secundaria', 'Actas de eliminación', 'Valores secundarios']
  }
];

export const EVALUATION_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Según el Acuerdo 060 de 2001, ¿cuál es el requisito obligatorio para la radicación de comunicaciones oficiales?",
    options: ["Firma del representante legal", "Asignación de un número consecutivo único y fecha", "Uso exclusivo de papel membreteado", "Sello de caucho de la oficina productora"],
    correctAnswer: 1,
    explanation: "El Acuerdo 060 establece que la radicación debe asignar un número consecutivo y fecha sin saltos ni repeticiones."
  },
  {
    id: 2,
    text: "En un proceso de valoración documental, ¿qué criterio define la 'Conservación Permanente' de una serie?",
    options: ["Su utilidad administrativa actual", "La existencia de duplicados en otras áreas", "Sus valores secundarios (Científicos, Históricos, Culturales)", "El cumplimiento de los 10 años de ley"],
    correctAnswer: 2,
    explanation: "Los valores secundarios determinan si un documento debe conservarse indefinidamente por su importancia para la sociedad."
  },
  {
    id: 3,
    text: "¿Cuál es el instrumento archivístico que define los tiempos de retención y la disposición final de los documentos?",
    options: ["Cuadro de Clasificación Documental (CCD)", "Tablas de Retención Documental (TRD)", "Plan Institucional de Archivos (PINAR)", "Formato Único de Inventario Documental (FUID)"],
    correctAnswer: 1,
    explanation: "Las TRD son el listado de series con sus correspondientes tipos documentales a las cuales se les asigna el tiempo de permanencia en cada fase del ciclo vital."
  },
  {
    id: 4,
    text: "El Principio de Procedencia dicta que:",
    options: ["Los documentos deben estar en orden cronológico", "Los documentos deben agruparse por su fecha de creación", "Los documentos de cada entidad no deben mezclarse con los de otras", "Los documentos deben foliarse por el anverso"],
    correctAnswer: 2,
    explanation: "Este principio fundamental protege la integridad de los fondos documentales según su origen administrativo."
  },
  {
    id: 5,
    text: "En la gestión de documentos electrónicos, ¿qué garantiza el esquema de metadatos según el AGN?",
    options: ["Que el documento se vea bonito", "La autenticidad, integridad, fiabilidad y disponibilidad del documento", "Que el documento ocupe menos espacio en el servidor", "La traducción automática a otros idiomas"],
    correctAnswer: 1,
    explanation: "Los metadatos son esenciales para la gestión y preservación de documentos electrónicos auténticos."
  },
  {
    id: 6,
    text: "¿Cuál es la norma que regula el Modelo de Gestión de Documentos y Administración de Archivos para la Transparencia y el Acceso a la Información?",
    options: ["Ley 1712 de 2014", "Ley 80 de 1993", "Acuerdo 042 de 2002", "ISO 9001"],
    correctAnswer: 0,
    explanation: "La Ley 1712 es la Ley de Transparencia y Acceso a la Información Pública Nacional."
  },
  {
    id: 7,
    text: "Durante una transferencia primaria, ¿cuál es el documento técnico obligatorio que debe acompañar la entrega?",
    options: ["Carta de presentación", "Formato Único de Inventario Documental (FUID)", "Copia de la cédula del jefe", "Listado de asistencia"],
    correctAnswer: 1,
    explanation: "El FUID es el inventario detallado de los expedientes que se transfieren entre archivos."
  },
  {
    id: 8,
    text: "¿A qué se refiere el término 'Expediente Híbrido'?",
    options: ["Un expediente de dos empresas diferentes", "Un expediente con documentos en soporte papel y soporte electrónico", "Un expediente que tiene fotos y videos", "Un expediente que se perdió y se recuperó"],
    correctAnswer: 1,
    explanation: "Un expediente híbrido combina documentos físicos y digitales bajo una misma unidad de conservación."
  },
  {
    id: 9,
    text: "¿Cuál es el objetivo de las Tablas de Valoración Documental (TVD)?",
    options: ["Organizar archivos vigentes", "Organizar y valorar los Fondos Acumulados de una entidad", "Comprar estanterías nuevas", "Sustituir a las TRD"],
    correctAnswer: 1,
    explanation: "Las TVD se aplican específicamente a la documentación producida en periodos institucionales anteriores."
  },
  {
    id: 10,
    text: "En el ciclo vital, ¿cuál es la fase intermedia donde reposan documentos de consulta esporádica?",
    options: ["Archivo de Gestión", "Archivo Central", "Archivo Histórico", "Archivo Satélite"],
    correctAnswer: 1,
    explanation: "El Archivo Central recibe las transferencias primarias y custodia documentos con valores primarios vigentes pero de baja consulta."
  },
  {
    id: 11,
    text: "¿Cuál es la técnica correcta de foliación según el AGN?",
    options: ["Numerar en la parte inferior izquierda", "Numerar en la parte superior derecha de la cara recta del folio", "Numerar con lápiz rojo", "Numerar solo las páginas impares"],
    correctAnswer: 1,
    explanation: "Se debe usar lápiz de mina negra, numerando de forma consecutiva en la parte superior derecha."
  },
  {
    id: 12,
    text: "El Acuerdo 002 de 2014 se refiere a:",
    options: ["Criterios técnicos para la microfilmación", "Criterios para la creación, organización y uso de los archivos de gestión", "Eliminación de documentos", "Contratación de personal"],
    correctAnswer: 1,
    explanation: "Este acuerdo dicta las pautas obligatorias para el manejo de archivos en las oficinas productoras."
  },
  {
    id: 13,
    text: "¿Qué es un 'Cuadro de Clasificación Documental' (CCD)?",
    options: ["Una lista de precios de estantería", "Un esquema que refleja la estructura jerárquica y funcional de la entidad", "Un mapa de la oficina", "Un calendario de transferencias"],
    correctAnswer: 1,
    explanation: "El CCD es la estructura lógica que jerarquiza la producción documental de una entidad."
  },
  {
    id: 14,
    text: "Según la Ley 594 de 2000, los archivos son importantes porque:",
    options: ["Ocupan mucho espacio", "Son patrimonio cultural y sirven para la gestión administrativa y ciudadana", "Son solo para los historiadores", "Son obligatorios para no tener multas"],
    correctAnswer: 1,
    explanation: "Los archivos son fundamentales para la administración, la investigación, la cultura y la transparencia."
  },
  {
    id: 15,
    text: "¿Qué es la 'Ordenación Documental'?",
    options: ["Limpiar las carpetas", "Disposición física de los documentos dentro de las series siguiendo una secuencia", "Tirar los papeles viejos", "Poner sellos a todo"],
    correctAnswer: 1,
    explanation: "La ordenación aplica sistemas (alfabéticos, numéricos, mixtos) para organizar los documentos dentro de las carpetas."
  },
  {
    id: 16,
    text: "¿Cuál es el valor que tienen los documentos para el ejercicio de la justicia?",
    options: ["Valor Fiscal", "Valor Legal", "Valor Contable", "Valor Recreativo"],
    correctAnswer: 1,
    explanation: "El valor legal es el que tienen los documentos para servir de prueba ante la ley."
  },
  {
    id: 17,
    text: "¿Qué proceso consiste en retirar documentos duplicados y folletos sin valor?",
    options: ["Foliación", "Depuración", "Digitalización", "Radicación"],
    correctAnswer: 1,
    explanation: "La depuración limpia el expediente de elementos que no aportan valor administrativo o histórico."
  },
  {
    id: 18,
    text: "En un SGDEA, ¿qué significa la 'Firma Electrónica'?",
    options: ["Escaneo de la firma a mano", "Método que permite identificar al autor y asegurar la integridad del mensaje", "Una contraseña de Windows", "Un sello digital"],
    correctAnswer: 1,
    explanation: "La firma electrónica vincula al firmante con el documento de forma técnica y legal."
  },
  {
    id: 19,
    text: "¿Qué norma de la ISO trata específicamente sobre la Gestión de Documentos?",
    options: ["ISO 9001", "ISO 15489", "ISO 14001", "ISO 27001"],
    correctAnswer: 1,
    explanation: "La norma ISO 15489 es el estándar internacional para la gestión de documentos de archivo."
  },
  {
    id: 20,
    text: "¿Cuál es el plazo para responder peticiones de documentos o información?",
    options: ["5 días hábiles", "10 días hábiles", "15 días hábiles", "30 días hábiles"],
    correctAnswer: 1,
    explanation: "Según el CPACA y la Ley 1712, el plazo estándar es de 10 días hábiles."
  }
];
