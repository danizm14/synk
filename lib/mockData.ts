import { Question, Category, Research } from '@/types'

export const categories: Category[] = [
  { id: '1', name: 'Medicina', description: 'Preguntas sobre medicina y salud', color: 'bg-sage-100 text-sage-700' },
  { id: '2', name: 'Psicología', description: 'Preguntas sobre comportamiento y mente', color: 'bg-primary-100 text-primary-700' },
  { id: '3', name: 'Biología', description: 'Preguntas sobre ciencias de la vida', color: 'bg-sage-200 text-sage-800' },
  { id: '4', name: 'Física', description: 'Preguntas sobre física y química', color: 'bg-primary-200 text-primary-800' },
  { id: '5', name: 'Nutrición', description: 'Preguntas sobre alimentación y nutrición', color: 'bg-sage-300 text-sage-900' },
]

export const mockQuestions: Question[] = [
  {
    id: '1',
    title: '¿El ayuno intermitente realmente ayuda a perder peso?',
    content: 'He leído varios artículos sobre el ayuno intermitente pero quiero saber qué dice la ciencia real al respecto. ¿Hay estudios que demuestren su efectividad?',
    author: 'Usuario123',
    category: 'Nutrición',
    tags: ['ayuno', 'pérdida de peso', 'metabolismo'],
    upvotes: 245,
    downvotes: 12,
    answerCount: 8,
    createdAt: '2024-01-15T10:30:00Z',
    views: 1234,
    answers: [
      {
        id: 'a1',
        questionId: '1',
        author: 'Dr. María González',
        authorRole: 'Nutricionista Certificada',
        content: 'Sí, existen múltiples estudios que demuestran la efectividad del ayuno intermitente para la pérdida de peso. Los estudios más recientes muestran que puede ser tan efectivo como la restricción calórica continua.',
        studies: [
          {
            id: 's1',
            title: 'Effects of intermittent fasting on health, aging, and disease',
            authors: ['de Cabo, R.', 'Mattson, M.P.'],
            journal: 'New England Journal of Medicine',
            year: 2019,
            doi: '10.1056/NEJMra1905136',
          },
          {
            id: 's2',
            title: 'Intermittent fasting: the science of going without',
            authors: ['Longo, V.D.', 'Mattson, M.P.'],
            journal: 'Cell Metabolism',
            year: 2014,
            doi: '10.1016/j.cmet.2014.02.013',
          },
        ],
        upvotes: 89,
        downvotes: 3,
        createdAt: '2024-01-15T14:20:00Z',
        verified: true,
      },
    ],
  },
  {
    id: '2',
    title: '¿La meditación tiene efectos medibles en el cerebro?',
    content: 'Me interesa saber si hay evidencia científica de cambios estructurales o funcionales en el cerebro debido a la meditación regular.',
    author: 'CuriosoCientífico',
    category: 'Psicología',
    tags: ['meditación', 'neurociencia', 'bienestar'],
    upvotes: 189,
    downvotes: 5,
    answerCount: 5,
    createdAt: '2024-01-14T09:15:00Z',
    views: 987,
    answers: [
      {
        id: 'a2',
        questionId: '2',
        author: 'Dr. Carlos Ruiz',
        authorRole: 'Neurocientífico',
        content: 'Absolutamente. Los estudios de neuroimagen han demostrado cambios estructurales y funcionales en el cerebro de meditadores regulares, incluyendo aumento en el grosor cortical y cambios en la conectividad funcional.',
        studies: [
          {
            id: 's3',
            title: 'Mindfulness practice leads to increases in regional brain gray matter density',
            authors: ['Hölzel, B.K.', 'Carmody, J.', 'Vangel, M.', 'et al.'],
            journal: 'Psychiatry Research: Neuroimaging',
            year: 2011,
            doi: '10.1016/j.pscychresns.2010.08.006',
          },
        ],
        upvotes: 67,
        downvotes: 1,
        createdAt: '2024-01-14T16:45:00Z',
        verified: true,
      },
    ],
  },
  {
    id: '3',
    title: '¿El ejercicio puede mejorar la función cognitiva en adultos mayores?',
    content: 'He escuchado que el ejercicio ayuda al cerebro, pero ¿hay evidencia sólida de esto en personas mayores?',
    author: 'FitnessEnthusiast',
    category: 'Medicina',
    tags: ['ejercicio', 'cognición', 'envejecimiento'],
    upvotes: 312,
    downvotes: 8,
    answerCount: 12,
    createdAt: '2024-01-13T11:00:00Z',
    views: 2156,
    referencedResearches: ['r1'], // Referencia a investigación sobre IA en diagnóstico médico
    answers: [],
  },
  {
    id: '4',
    title: '¿Qué dice la ciencia sobre los efectos del café en la salud cardiovascular?',
    content: 'Siempre hay información contradictoria sobre el café. ¿Es bueno o malo para el corazón según los estudios?',
    author: 'CoffeeLover',
    category: 'Medicina',
    tags: ['café', 'cardiología', 'salud cardiovascular'],
    upvotes: 178,
    downvotes: 15,
    answerCount: 6,
    createdAt: '2024-01-12T08:30:00Z',
    views: 1456,
    referencedResearches: ['r1', 'r3'], // Referencias a investigaciones relacionadas
    answers: [],
  },
]

export function getQuestionById(id: string): Question | undefined {
  return mockQuestions.find(q => q.id === id)
}

export function getQuestionsByCategory(category: string): Question[] {
  return mockQuestions.filter(q => q.category === category)
}

export const mockResearches: Research[] = [
  {
    id: 'r1',
    title: 'Impacto de la Inteligencia Artificial en el Diagnóstico Médico Temprano',
    description: 'Investigación sobre cómo los modelos de IA pueden mejorar la precisión y velocidad del diagnóstico médico, especialmente en enfermedades oncológicas y cardiovasculares.',
    abstract: 'Esta investigación analiza múltiples estudios que demuestran cómo los algoritmos de aprendizaje profundo pueden identificar patrones en imágenes médicas con una precisión comparable o superior a la de radiólogos experimentados.',
    category: 'Medicina',
    tags: ['IA', 'diagnóstico', 'medicina', 'aprendizaje profundo'],
    author: 'Equipo de Investigación Synk',
    authorRole: 'Administración',
    studies: [
      {
        id: 's1',
        title: 'Deep learning for medical image analysis: A comprehensive review',
        authors: ['Litjens, G.', 'Kooi, T.', 'Babenko, B.', 'et al.'],
        journal: 'Medical Image Analysis',
        year: 2017,
        doi: '10.1016/j.media.2017.07.005',
      },
      {
        id: 's2',
        title: 'Artificial intelligence in radiology',
        authors: ['Hosny, A.', 'Parmar, C.', 'Quackenbush, J.', 'et al.'],
        journal: 'Nature Reviews Cancer',
        year: 2018,
        doi: '10.1038/s41568-018-0016-5',
      },
    ],
    upvotes: 456,
    downvotes: 8,
    commentCount: 23,
    createdAt: '2024-01-20T09:00:00Z',
    views: 3456,
    featured: true,
    comments: [
      {
        id: 'c1',
        questionId: 'r1',
        author: 'Dr. Ana Martínez',
        authorRole: 'Radióloga',
        content: 'Excelente investigación. En mi experiencia clínica, he observado que los sistemas de IA pueden reducir significativamente el tiempo de diagnóstico, especialmente en casos complejos.',
        studies: [],
        upvotes: 45,
        downvotes: 1,
        createdAt: '2024-01-20T14:30:00Z',
        verified: true,
      },
    ],
  },
  {
    id: 'r2',
    title: 'Aplicación de Redes Neuronales en la Predicción de Comportamiento Humano',
    description: 'Estudio sobre cómo los modelos de IA pueden predecir patrones de comportamiento humano basándose en datos de interacciones sociales y actividad digital.',
    abstract: 'Esta investigación explora las capacidades y limitaciones éticas de usar IA para predecir comportamientos humanos, analizando estudios recientes sobre modelos predictivos.',
    category: 'Psicología',
    tags: ['IA', 'psicología', 'comportamiento', 'redes neuronales'],
    author: 'Equipo de Investigación Synk',
    authorRole: 'Administración',
    studies: [
      {
        id: 's3',
        title: 'Predicting human behavior: The next frontiers',
        authors: ['Kosinski, M.', 'Stillwell, D.', 'Graepel, T.'],
        journal: 'Proceedings of the National Academy of Sciences',
        year: 2013,
        doi: '10.1073/pnas.1218772110',
      },
    ],
    upvotes: 312,
    downvotes: 15,
    commentCount: 18,
    createdAt: '2024-01-19T10:15:00Z',
    views: 2890,
    featured: true,
    comments: [],
  },
  {
    id: 'r3',
    title: 'IA Generativa en la Creación de Fármacos Personalizados',
    description: 'Investigación sobre cómo la IA generativa está revolucionando el descubrimiento de fármacos, permitiendo el diseño de medicamentos personalizados basados en perfiles genéticos individuales.',
    abstract: 'Análisis de cómo los modelos generativos de IA pueden acelerar el proceso de descubrimiento de fármacos, reduciendo costos y tiempo de desarrollo.',
    category: 'Medicina',
    tags: ['IA generativa', 'fármacos', 'medicina personalizada', 'genética'],
    author: 'Equipo de Investigación Synk',
    authorRole: 'Administración',
    studies: [
      {
        id: 's4',
        title: 'Deep learning for drug discovery',
        authors: ['Vamathevan, J.', 'Clark, D.', 'Czodrowski, P.', 'et al.'],
        journal: 'Nature Reviews Drug Discovery',
        year: 2019,
        doi: '10.1038/s41573-019-0024-5',
      },
    ],
    upvotes: 289,
    downvotes: 5,
    commentCount: 15,
    createdAt: '2024-01-18T08:45:00Z',
    views: 2234,
    featured: true,
    comments: [],
  },
]

export function getResearchById(id: string): Research | undefined {
  return mockResearches.find(r => r.id === id)
}

export function getFeaturedResearches(): Research[] {
  return mockResearches.filter(r => r.featured)
}


