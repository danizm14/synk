export interface Study {
  id: string
  title: string
  authors: string[]
  journal: string
  year: number
  doi?: string
  url?: string
  abstract?: string
}

export interface Answer {
  id: string
  questionId: string
  author: string
  authorRole: string
  content: string
  studies: Study[]
  upvotes: number
  downvotes: number
  createdAt: string
  verified: boolean
}

export interface Question {
  id: string
  title: string
  content: string
  author: string
  category: string
  tags: string[]
  upvotes: number
  downvotes: number
  answerCount: number
  createdAt: string
  answers: Answer[]
  views: number
  referencedResearches?: string[] // IDs de investigaciones referenciadas
}

export interface Category {
  id: string
  name: string
  description: string
  color: string
}

export interface Research {
  id: string
  title: string
  description: string
  abstract?: string
  category: string
  tags: string[]
  author: string
  authorRole: string
  studies: Study[]
  upvotes: number
  downvotes: number
  commentCount: number
  createdAt: string
  views: number
  featured: boolean // Investigaciones destacadas de administración
  comments: Answer[] // Comentarios de la comunidad sobre la investigación
}


