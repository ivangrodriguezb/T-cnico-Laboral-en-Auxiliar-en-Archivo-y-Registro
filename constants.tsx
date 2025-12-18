
import { Module } from './types';

export const ACADEMIC_PATH: Module[] = [
  {
    id: 'mod-1',
    title: 'Fundamentos y Normatividad (Ley 594)',
    description: 'Introducción legal y teórica a la archivística en Colombia.',
    subModules: [
      {
        id: 'm1-s1',
        title: 'La Ley General de Archivos',
        content: `La Ley 594 de 2000 es la piedra angular del sistema archivístico colombiano. Su objetivo primordial es categorizar los archivos como patrimonio cultural y herramienta de gestión administrativa transparente. 

        Principios Fundamentales:
        1. Institucionalidad y Responsabilidad: El Estado es responsable de la gestión de sus documentos.
        2. Dirección y Coordinación: El Archivo General de la Nación (AGN) dicta las pautas.
        3. Administración y Acceso: Los ciudadanos tienen derecho a consultar la información pública.
        
        Categorización de Archivos según Jurisdicción:
        - Archivos de Entidades Territoriales.
        - Archivos de Entidades Nacionales.
        - Archivos de Entidades Privadas con funciones públicas.`,
        imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'm1-s2',
        title: 'El Ciclo Vital del Documento',
        content: `El documento de archivo no es estático; atraviesa fases desde su creación hasta su disposición final. 
        
        Fases:
        - Archivo de Gestión: Documentación activa, de consulta frecuente en la oficina productora.
        - Archivo Central: Documentación semiactiva, transferida tras cumplir su tiempo en gestión.
        - Archivo Histórico: Documentación con valor permanente (cultural, científico o histórico).`,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      }
    ],
    quiz: [
      {
        question: "¿Cuál es la ley principal de archivos en Colombia?",
        options: ["Ley 100 de 1993", "Ley 594 de 2000", "Ley 80 de 1993", "Ley 1712 de 2014"],
        correctAnswer: 1
      },
      {
        question: "¿Cuál es el ente rector de la política archivística?",
        options: ["Ministerio de Cultura", "Archivo General de la Nación", "Registraduría Nacional", "DANE"],
        correctAnswer: 1
      },
      {
        question: "La fase donde el documento es de consulta frecuente se llama:",
        options: ["Archivo Histórico", "Archivo Satélite", "Archivo de Gestión", "Archivo de Pared"],
        correctAnswer: 2
      },
      {
        question: "¿Qué valor define que un documento pase al Archivo Histórico?",
        options: ["Valor Primario", "Valor Contable", "Valor Secundario", "Valor Administrativo"],
        correctAnswer: 2
      },
      {
        question: "El patrimonio documental del país se protege por:",
        options: ["Interés particular", "Interés social y cultural", "Mandato de la ONU", "Capricho del jefe"],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'mod-2',
    title: 'Organización Documental y Tablas de Retención (TRD)',
    description: 'Técnicas de clasificación, ordenación y valoración técnica.',
    subModules: [
      {
        id: 'm2-s1',
        title: 'Clasificación y Ordenación',
        content: `Clasificar es identificar las series y subseries según la estructura orgánico-funcional. 
        Sistemas de Ordenación:
        - Alfabéticos (Onomásticos, Toponímicos).
        - Numéricos (Cronológicos, Ordinales).
        - Mixtos (Alfanuméricos).
        
        La foliación es un paso crítico: se numera en el extremo superior derecho, con lápiz de mina negra, siguiendo el orden de llegada.`,
        imageUrl: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'm2-s2',
        title: 'Las TRD: El corazón del archivo',
        content: `Las Tablas de Retención Documental (TRD) son el listado de series y subseries con sus correspondientes tipos documentales, a las cuales se les asigna el tiempo de permanencia en cada fase del ciclo vital. 
        
        Disposición Final en TRD:
        - Conservación Total (CT).
        - Eliminación (E).
        - Digitalización (D).
        - Selección (S).`,
        imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800'
      }
    ],
    quiz: [
      {
        question: "¿Qué significan las siglas TRD?",
        options: ["Tablas de Registro Digital", "Tablas de Retención Documental", "Técnicas de Revisión Diaria", "Tiempos de Respuesta Directa"],
        correctAnswer: 1
      },
      {
        question: "¿Cómo se debe foliar un expediente?",
        options: ["Con esfero rojo", "En el centro", "En el extremo superior derecho con lápiz", "Al reverso"],
        correctAnswer: 2
      },
      {
        question: "El Cuadro de Clasificación Documental (CCD) se basa en:",
        options: ["El color de las carpetas", "La estructura orgánico-funcional", "El tamaño de las hojas", "El orden alfabético"],
        correctAnswer: 1
      },
      {
        question: "La disposición final 'CT' significa:",
        options: ["Cierre Temporal", "Cambio Total", "Conservación Total", "Cero Trámites"],
        correctAnswer: 2
      },
      {
        question: "¿Qué sistema de ordenación usa nombres de personas?",
        options: ["Toponímico", "Cronológico", "Onomástico", "Decimal"],
        correctAnswer: 2
      }
    ]
  }
];
