import { notFound } from 'next/navigation'
import { getResearchById } from '@/lib/mockData'
import ResearchCard from '@/components/ResearchCard'
import AnswerCard from '@/components/AnswerCard'
import VoteButton from '@/components/VoteButton'
import { MessageCircle, Eye, Clock, FileText, Sparkles } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import Link from 'next/link'

export default function ResearchPage({
  params,
}: {
  params: { id: string }
}) {
  const research = getResearchById(params.id)

  if (!research) {
    notFound()
  }

  const timeAgo = formatDistanceToNow(new Date(research.createdAt), { 
    addSuffix: true,
    locale: es 
  })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link 
        href="/research"
        className="text-primary hover:text-primary-600 mb-6 inline-block"
      >
        ← Volver a investigaciones
      </Link>

      <div className={`rounded-lg border p-8 mb-6 ${
        research.featured 
          ? 'bg-gradient-to-br from-primary-50 to-sage-50 border-primary-300 border-2' 
          : 'bg-cream border-sage-200'
      }`}>
        <div className="flex gap-6">
          <div className="flex-shrink-0">
            <VoteButton 
              upvotes={research.upvotes} 
              downvotes={research.downvotes}
              compact
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {research.featured && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-primary text-white rounded-full text-sm font-medium">
                      <Sparkles className="h-4 w-4" />
                      Investigación Destacada
                    </span>
                  )}
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(research.category)}`}>
                    {research.category}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-charcoal mb-2">{research.title}</h1>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-charcoal-700 text-lg mb-4">{research.description}</p>
              {research.abstract && (
                <div className="bg-cream/70 rounded-lg p-4 border border-sage-200 mb-4">
                  <h3 className="font-semibold text-charcoal mb-2">Resumen</h3>
                  <p className="text-charcoal-600 whitespace-pre-wrap">{research.abstract}</p>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {research.tags.map(tag => (
                <span 
                  key={tag} 
                  className="px-3 py-1 bg-sage-100 text-charcoal-700 text-sm rounded-md"
                >
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-sm text-charcoal-500 border-t border-sage-200 pt-4">
              <div className="flex items-center space-x-4">
                <span className="font-medium text-charcoal-700">{research.author}</span>
                <span className="text-xs text-charcoal-400">{research.authorRole}</span>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{timeAgo}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <MessageCircle className="h-4 w-4" />
                  <span>{research.commentCount} comentarios</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4" />
                  <span>{research.views} vistas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Estudios Referenciados */}
      {research.studies.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-charcoal mb-4 flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <span>Estudios Científicos Referenciados ({research.studies.length})</span>
          </h2>
          <div className="space-y-3">
            {research.studies.map(study => (
              <div 
                key={study.id} 
                className="bg-sage-50 rounded-lg p-4 border border-sage-200"
              >
                <h5 className="font-medium text-charcoal mb-1">{study.title}</h5>
                <p className="text-sm text-charcoal-600 mb-2">
                  {study.authors.join(', ')} - {study.journal} ({study.year})
                </p>
                {study.doi && (
                  <a 
                    href={`https://doi.org/${study.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:text-primary-600 flex items-center space-x-1"
                  >
                    <span>DOI: {study.doi}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comentarios */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-charcoal mb-4 flex items-center space-x-2">
          <MessageCircle className="h-6 w-6" />
          <span>Comentarios de la Comunidad ({research.comments.length})</span>
        </h2>
        
        {research.comments.length === 0 ? (
          <div className="bg-cream rounded-lg border border-sage-200 p-8 text-center">
            <p className="text-charcoal-500 mb-4">Aún no hay comentarios sobre esta investigación.</p>
            <Link 
              href={`/research/${research.id}/comment`}
              className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition"
            >
              Sé el primero en comentar
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {research.comments.map(comment => (
              <AnswerCard key={comment.id} answer={comment} />
            ))}
          </div>
        )}
      </div>

      <div className="bg-cream rounded-lg border border-sage-200 p-6">
        <h3 className="font-semibold text-charcoal mb-4">¿Tienes un comentario o evidencia adicional?</h3>
        <Link 
          href={`/research/${research.id}/comment`}
          className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-600 transition font-medium"
        >
          Agregar Comentario con Evidencia
        </Link>
      </div>
    </div>
  )
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Medicina': 'bg-sage-100 text-sage-700',
    'Psicología': 'bg-primary-100 text-primary-700',
    'Biología': 'bg-sage-200 text-sage-800',
    'Física': 'bg-primary-200 text-primary-800',
    'Nutrición': 'bg-sage-300 text-sage-900',
  }
  return colors[category] || 'bg-sage-100 text-charcoal-700'
}




