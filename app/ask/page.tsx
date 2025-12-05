'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { categories, mockResearches } from '@/lib/mockData'
import { ArrowLeft, Send } from 'lucide-react'
import Link from 'next/link'
import ResearchSelector from '@/components/ResearchSelector'

export default function AskPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    tags: '',
  })
  const [selectedResearches, setSelectedResearches] = useState<string[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para crear la pregunta
    // Por ahora, redirigimos al inicio
    router.push('/')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link 
        href="/"
        className="text-primary hover:text-primary-600 mb-6 inline-flex items-center space-x-2"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Volver al inicio</span>
      </Link>

      <div className="bg-cream rounded-lg border border-sage-200 p-8">
        <h1 className="text-3xl font-bold text-charcoal mb-2">Hacer una Pregunta Científica</h1>
        <p className="text-charcoal-600 mb-8">
          Formula tu pregunta y la comunidad científica responderá con estudios y evidencia verificada.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-charcoal-700 mb-2">
              Título de la Pregunta *
            </label>
            <input
              type="text"
              id="title"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal"
              placeholder="Ej: ¿El ayuno intermitente realmente ayuda a perder peso?"
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium text-charcoal-700 mb-2">
              Descripción Detallada *
            </label>
            <textarea
              id="content"
              required
              rows={6}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal"
              placeholder="Describe tu pregunta en detalle. Menciona qué información específica buscas y qué tipo de evidencia científica te interesa..."
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-charcoal-700 mb-2">
              Categoría *
            </label>
            <select
              id="category"
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal"
            >
              <option value="">Selecciona una categoría</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-charcoal-700 mb-2">
              Etiquetas (separadas por comas)
            </label>
            <input
              type="text"
              id="tags"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-4 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal"
              placeholder="Ej: ayuno, pérdida de peso, metabolismo"
            />
            <p className="mt-1 text-sm text-charcoal-500">
              Ayuda a otros a encontrar tu pregunta usando etiquetas relevantes
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-2">
              Referenciar Investigaciones (opcional)
            </label>
            <p className="text-xs text-charcoal-500 mb-3">
              Vincula tu pregunta con investigaciones relacionadas propuestas por nuestro equipo
            </p>
            <ResearchSelector
              researches={mockResearches}
              selectedIds={selectedResearches}
              onSelectionChange={setSelectedResearches}
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-sage-200">
            <p className="text-sm text-charcoal-500">
              * Campos obligatorios
            </p>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-600 transition font-medium"
            >
              <Send className="h-4 w-4" />
              <span>Publicar Pregunta</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


