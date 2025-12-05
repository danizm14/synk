'use client'

import Link from 'next/link'
import VoteButton from './VoteButton'
import { MessageCircle, Eye, Clock, Sparkles, ExternalLink } from 'lucide-react'
import { Question } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import { getResearchById } from '@/lib/mockData'

interface QuestionCardProps {
  question: Question
}

export default function QuestionCard({ question }: QuestionCardProps) {
  const timeAgo = formatDistanceToNow(new Date(question.createdAt), { 
    addSuffix: true,
    locale: es 
  })

  return (
    <Link href={`/question/${question.id}`} className="block">
      <div className="bg-cream rounded-lg border border-sage-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <VoteButton 
              upvotes={question.upvotes} 
              downvotes={question.downvotes}
              compact
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h2 className="text-xl font-semibold text-charcoal hover:text-primary transition">
                {question.title}
              </h2>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(question.category)}`}>
                {question.category}
              </span>
            </div>
            
            <p className="text-charcoal-600 mb-4 line-clamp-2">{question.content}</p>
            
            {/* Referencias a investigaciones */}
            {question.referencedResearches && question.referencedResearches.length > 0 && (
              <div className="mb-3 p-2 bg-primary-50 rounded-lg border border-primary-200">
                <div className="flex items-center gap-1 mb-1">
                  <Sparkles className="h-3 w-3 text-primary" />
                  <span className="text-xs font-medium text-primary-700">
                    Investigaciones Relacionadas ({question.referencedResearches.length})
                  </span>
                </div>
                <div className="space-y-1">
                  {question.referencedResearches.slice(0, 2).map(researchId => {
                    const research = getResearchById(researchId)
                    if (!research) return null
                    return (
                      <Link
                        key={researchId}
                        href={`/research/${researchId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="block text-xs text-primary hover:text-primary-600 line-clamp-1 flex items-center gap-1"
                      >
                        {research.title}
                        <ExternalLink className="h-3 w-3 flex-shrink-0" />
                      </Link>
                    )
                  })}
                  {question.referencedResearches.length > 2 && (
                    <span className="text-xs text-charcoal-500">
                      +{question.referencedResearches.length - 2} más investigaciones
                    </span>
                  )}
                </div>
              </div>
            )}
            
            <div className="flex flex-wrap gap-2 mb-4">
              {question.tags.map(tag => (
                <span 
                  key={tag} 
                  className="px-2 py-1 bg-sage-100 text-charcoal-700 text-xs rounded-md"
                >
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-sm text-charcoal-500">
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
    </Link>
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


