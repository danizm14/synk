import Link from 'next/link'
import VoteButton from './VoteButton'
import { MessageCircle, Eye, Clock, Sparkles } from 'lucide-react'
import { Research } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

interface ResearchCardProps {
  research: Research
  featured?: boolean
}

export default function ResearchCard({ research, featured = false }: ResearchCardProps) {
  const timeAgo = formatDistanceToNow(new Date(research.createdAt), { 
    addSuffix: true,
    locale: es 
  })

  return (
    <Link href={`/research/${research.id}`} className="block">
      <div className={`rounded-lg border p-6 hover:shadow-lg transition-shadow cursor-pointer ${
        featured 
          ? 'bg-gradient-to-br from-primary-50 to-sage-50 border-primary-300 border-2' 
          : 'bg-cream border-sage-200'
      }`}>
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <VoteButton 
              upvotes={research.upvotes} 
              downvotes={research.downvotes}
              compact
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {featured && (
                    <span className="flex items-center gap-1 px-2 py-1 bg-primary text-white rounded-full text-xs font-medium">
                      <Sparkles className="h-3 w-3" />
                      Destacada
                    </span>
                  )}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(research.category)}`}>
                    {research.category}
                  </span>
                </div>
                <h2 className={`font-semibold hover:text-primary transition ${
                  featured ? 'text-xl text-charcoal' : 'text-lg text-charcoal'
                }`}>
                  {research.title}
                </h2>
              </div>
            </div>
            
            <p className="text-charcoal-600 mb-3 line-clamp-2">{research.description}</p>
            
            {research.abstract && (
              <div className="bg-cream/50 rounded-lg p-3 mb-3 border border-sage-200">
                <p className="text-sm text-charcoal-600 italic line-clamp-2">{research.abstract}</p>
              </div>
            )}
            
            <div className="flex flex-wrap gap-2 mb-4">
              {research.tags.map(tag => (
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

