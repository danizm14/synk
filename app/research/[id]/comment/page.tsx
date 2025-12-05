'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { getResearchById } from '@/lib/mockData'
import { ArrowLeft, Plus, X, FileText } from 'lucide-react'
import Link from 'next/link'

interface Study {
  title: string
  authors: string
  journal: string
  year: string
  doi: string
}

export default function CommentPage() {
  const router = useRouter()
  const params = useParams()
  const research = getResearchById(params.id as string)

  const [formData, setFormData] = useState({
    content: '',
    author: '',
    authorRole: '',
  })
  const [studies, setStudies] = useState<Study[]>([])

  const [newStudy, setNewStudy] = useState<Study>({
    title: '',
    authors: '',
    journal: '',
    year: '',
    doi: '',
  })

  const [showStudyForm, setShowStudyForm] = useState(false)

  const addStudy = () => {
    if (newStudy.title && newStudy.authors && newStudy.journal && newStudy.year) {
      setStudies([...studies, newStudy])
      setNewStudy({ title: '', authors: '', journal: '', year: '', doi: '' })
      setShowStudyForm(false)
    }
  }

  const removeStudy = (index: number) => {
    setStudies(studies.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para crear el comentario
    router.push(`/research/${params.id}`)
  }

  if (!research) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p>Investigación no encontrada</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link 
        href={`/research/${params.id}`}
        className="text-primary hover:text-primary-600 mb-6 inline-flex items-center space-x-2"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Volver a la investigación</span>
      </Link>

      <div className="bg-cream rounded-lg border border-sage-200 p-8 mb-6">
        <h2 className="text-xl font-semibold text-charcoal mb-2">{research.title}</h2>
        <p className="text-charcoal-600">{research.description}</p>
      </div>

      <div className="bg-cream rounded-lg border border-sage-200 p-8">
        <h1 className="text-3xl font-bold text-charcoal mb-2">Comentar sobre esta Investigación</h1>
        <p className="text-charcoal-600 mb-8">
          Comparte tu opinión, evidencia adicional o comentarios sobre esta investigación respaldados por estudios científicos verificados.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="author" className="block text-sm font-medium text-charcoal-700 mb-2">
              Tu Nombre *
            </label>
            <input
              type="text"
              id="author"
              required
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-4 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal"
              placeholder="Ej: Dr. María González"
            />
          </div>

          <div>
            <label htmlFor="authorRole" className="block text-sm font-medium text-charcoal-700 mb-2">
              Tu Rol/Especialidad *
            </label>
            <input
              type="text"
              id="authorRole"
              required
              value={formData.authorRole}
              onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
              className="w-full px-4 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal"
              placeholder="Ej: Investigador en IA Médica"
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium text-charcoal-700 mb-2">
              Tu Comentario *
            </label>
            <textarea
              id="content"
              required
              rows={8}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal"
              placeholder="Escribe tu comentario aquí. Puedes compartir evidencia adicional, experiencias relacionadas, o puntos de vista sobre la investigación..."
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="block text-sm font-medium text-charcoal-700">
                Estudios Científicos Adicionales ({studies.length})
              </label>
              {!showStudyForm && (
                <button
                  type="button"
                  onClick={() => setShowStudyForm(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary-50 text-primary rounded-lg hover:bg-primary-100 transition"
                >
                  <Plus className="h-4 w-4" />
                  <span>Agregar Estudio</span>
                </button>
              )}
            </div>

            {showStudyForm && (
              <div className="bg-sage-50 rounded-lg p-4 mb-4 border border-sage-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">Título del Estudio *</label>
                    <input
                      type="text"
                      value={newStudy.title}
                      onChange={(e) => setNewStudy({ ...newStudy, title: e.target.value })}
                      className="w-full px-3 py-2 border border-sage-300 rounded-lg text-sm bg-cream text-charcoal"
                      placeholder="Título completo del estudio"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">Autores *</label>
                    <input
                      type="text"
                      value={newStudy.authors}
                      onChange={(e) => setNewStudy({ ...newStudy, authors: e.target.value })}
                      className="w-full px-3 py-2 border border-sage-300 rounded-lg text-sm bg-cream text-charcoal"
                      placeholder="Ej: Smith, J., Doe, A., et al."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">Revista/Journal *</label>
                    <input
                      type="text"
                      value={newStudy.journal}
                      onChange={(e) => setNewStudy({ ...newStudy, journal: e.target.value })}
                      className="w-full px-3 py-2 border border-sage-300 rounded-lg text-sm bg-cream text-charcoal"
                      placeholder="Nombre de la revista"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">Año *</label>
                    <input
                      type="text"
                      value={newStudy.year}
                      onChange={(e) => setNewStudy({ ...newStudy, year: e.target.value })}
                      className="w-full px-3 py-2 border border-sage-300 rounded-lg text-sm bg-cream text-charcoal"
                      placeholder="2024"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">DOI (opcional)</label>
                    <input
                      type="text"
                      value={newStudy.doi}
                      onChange={(e) => setNewStudy({ ...newStudy, doi: e.target.value })}
                      className="w-full px-3 py-2 border border-sage-300 rounded-lg text-sm bg-cream text-charcoal"
                      placeholder="10.1234/example.doi"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={addStudy}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition text-sm"
                  >
                    Agregar Estudio
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowStudyForm(false)
                      setNewStudy({ title: '', authors: '', journal: '', year: '', doi: '' })
                    }}
                    className="px-4 py-2 bg-sage-200 text-charcoal-700 rounded-lg hover:bg-sage-300 transition text-sm"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            {studies.length > 0 && (
              <div className="space-y-3">
                {studies.map((study, index) => (
                  <div key={index} className="bg-cream rounded-lg p-4 border border-sage-200 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <FileText className="h-4 w-4 text-primary" />
                        <h4 className="font-medium text-charcoal">{study.title}</h4>
                      </div>
                      <p className="text-sm text-charcoal-600">
                        {study.authors} - {study.journal} ({study.year})
                      </p>
                      {study.doi && (
                        <p className="text-sm text-primary mt-1">DOI: {study.doi}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeStudy(index)}
                      className="ml-4 text-sage-600 hover:text-sage-700"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-sage-200">
            <p className="text-sm text-charcoal-500">
              * Campos obligatorios. Los comentarios con estudios verificados tienen mayor visibilidad.
            </p>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-600 transition font-medium"
            >
              Publicar Comentario
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}




