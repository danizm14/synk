import VoteButton from './VoteButton'
import { CheckCircle2, ExternalLink, FileText } from 'lucide-react'
import { Answer } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

interface AnswerCardProps {
  answer: Answer
}

export default function AnswerCard({ answer }: AnswerCardProps) {
  const timeAgo = formatDistanceToNow(new Date(answer.createdAt), { 
    addSuffix: true,
    locale: es 
  })

  return (
    <div className="bg-cream rounded-lg border border-sage-200 p-6">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <VoteButton 
            upvotes={answer.upvotes} 
            downvotes={answer.downvotes}
            compact
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-charcoal">{answer.author}</span>
              {answer.verified && (
                <CheckCircle2 className="h-4 w-4 text-primary" title="Verificado" />
              )}
              <span className="text-sm text-charcoal-500">• {answer.authorRole}</span>
            </div>
            <span className="text-sm text-charcoal-500">{timeAgo}</span>
          </div>
          
          <p className="text-charcoal-700 mb-4 whitespace-pre-wrap">{answer.content}</p>
          
          {answer.studies.length > 0 && (
            <div className="border-t border-sage-200 pt-4 mt-4">
              <h4 className="font-semibold text-charcoal mb-3 flex items-center space-x-2">
                <FileText className="h-5 w-5 text-primary" />
                <span>Estudios Científicos Referenciados ({answer.studies.length})</span>
              </h4>
              <div className="space-y-3">
                {answer.studies.map(study => (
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
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


