import { notFound } from 'next/navigation'
import { getQuestionById, getResearchById } from '@/lib/mockData'
import QuestionCard from '@/components/QuestionCard'
import AnswerCard from '@/components/AnswerCard'
import VoteButton from '@/components/VoteButton'
import { MessageCircle, Eye, Clock, FileText, Sparkles, ExternalLink } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import Link from 'next/link'

export default function QuestionPage({
  params,
}: {
  params: { id: string }
}) {
  const question = getQuestionById(params.id)

  if (!question) {
    notFound()
  }

  const timeAgo = formatDistanceToNow(new Date(question.createdAt), { 
    addSuffix: true,
    locale: es 
  })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link 
        href="/"
        className="text-primary hover:text-primary-600 mb-6 inline-block"
      >
        ← Volver al inicio
      </Link>

      <div className="bg-cream rounded-lg border border-sage-200 p-8 mb-6">
        <div className="flex gap-6">
          <div className="flex-shrink-0">
            <VoteButton 
              upvotes={question.upvotes} 
              downvotes={question.downvotes}
              compact
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-3xl font-bold text-charcoal">{question.title}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(question.category)}`}>
                {question.category}
              </span>
            </div>
            
            <p className="text-charcoal-700 text-lg mb-6 whitespace-pre-wrap">{question.content}</p>
            
            {/* Investigaciones referenciadas */}
            {question.referencedResearches && question.referencedResearches.length > 0 && (
              <div className="mb-6 p-4 bg-primary-50 rounded-lg border border-primary-200">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-charcoal">
                    Investigaciones Relacionadas ({question.referencedResearches.length})
                  </h3>
                </div>
                <div className="space-y-3">
                  {question.referencedResearches.map(researchId => {
                    const research = getResearchById(researchId)
                    if (!research) return null
                    return (
                      <Link
                        key={researchId}
                        href={`/research/${researchId}`}
                        className="block p-3 bg-cream rounded-lg border border-primary-200 hover:border-primary-300 hover:shadow-md transition"
                      >
                        <div className="flex items-start gap-3">
                          {research.featured && (
                            <Sparkles className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-charcoal mb-1 line-clamp-1">
                              {research.title}
                            </h4>
                            <p className="text-sm text-charcoal-600 line-clamp-2 mb-2">
                              {research.description}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs px-2 py-0.5 bg-sage-100 text-sage-700 rounded">
                                {research.category}
                              </span>
                              <span className="text-xs text-charcoal-500">
                                {research.commentCount} comentarios
                              </span>
                            </div>
                          </div>
                          <ExternalLink className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
            
            <div className="flex flex-wrap gap-2 mb-6">
              {question.tags.map(tag => (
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
                <span className="font-medium text-charcoal-700">@{question.author}</span>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{timeAgo}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <MessageCircle className="h-4 w-4" />
                  <span>{question.answerCount} respuestas</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4" />
                  <span>{question.views} vistas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-charcoal mb-4 flex items-center space-x-2">
          <FileText className="h-6 w-6" />
          <span>Respuestas Científicas ({question.answers.length})</span>
        </h2>
        
        {question.answers.length === 0 ? (
          <div className="bg-cream rounded-lg border border-sage-200 p-8 text-center">
            <p className="text-charcoal-500 mb-4">Aún no hay respuestas científicas para esta pregunta.</p>
            <Link 
              href={`/question/${question.id}/answer`}
              className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition"
            >
              Sé el primero en responder
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {question.answers.map(answer => (
              <AnswerCard key={answer.id} answer={answer} />
            ))}
          </div>
        )}
      </div>

      <div className="bg-cream rounded-lg border border-sage-200 p-6">
        <h3 className="font-semibold text-charcoal mb-4">¿Tienes una respuesta basada en evidencia?</h3>
        <Link 
          href={`/question/${question.id}/answer`}
          className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-600 transition font-medium"
        >
          Responder con Estudios Científicos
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


