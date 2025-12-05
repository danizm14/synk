'use client'

import { ChevronUp, ChevronDown, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface VoteButtonProps {
  upvotes: number
  downvotes: number
  userVote?: 'up' | 'down' | null
  onVote?: (type: 'up' | 'down') => void
  compact?: boolean
}

export default function VoteButton({ 
  upvotes, 
  downvotes, 
  userVote = null,
  onVote,
  compact = false 
}: VoteButtonProps) {
  const [localUpvotes, setLocalUpvotes] = useState(upvotes)
  const [localDownvotes, setLocalDownvotes] = useState(downvotes)
  const [localUserVote, setLocalUserVote] = useState(userVote)
  const [isAnimating, setIsAnimating] = useState(false)
  const [sparks, setSparks] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleVote = (type: 'up' | 'down') => {
    if (localUserVote === type) {
      // Deshacer voto
      if (type === 'up') {
        setLocalUpvotes(localUpvotes - 1)
      } else {
        setLocalDownvotes(localDownvotes - 1)
      }
      setLocalUserVote(null)
    } else {
      // Nuevo voto o cambio de voto
      if (localUserVote === 'up') {
        setLocalUpvotes(localUpvotes - 1)
      } else if (localUserVote === 'down') {
        setLocalDownvotes(localDownvotes - 1)
      }

      if (type === 'up') {
        setLocalUpvotes(localUpvotes + 1)
        // Animación para voto positivo
        setIsAnimating(true)
        // Crear chispas
        const newSparks = Array.from({ length: 8 }, (_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 100,
          y: Math.random() * 100,
        }))
        setSparks(newSparks)
        setTimeout(() => {
          setIsAnimating(false)
          setTimeout(() => setSparks([]), 500)
        }, 600)
      } else {
        setLocalDownvotes(localDownvotes + 1)
      }
      setLocalUserVote(type)
    }
    onVote?.(type)
  }

  const netVotes = localUpvotes - localDownvotes

  if (compact) {
    return (
      <div className="flex flex-col items-center relative">
        <button
          onClick={() => handleVote('up')}
          className={`p-1 rounded hover:bg-sage-100 transition relative ${
            localUserVote === 'up' ? 'text-primary' : 'text-charcoal-500'
          }`}
        >
          <ChevronUp className="h-5 w-5" />
        </button>
        <span 
          className={`text-sm font-semibold transition-all duration-300 relative inline-block ${
            isAnimating 
              ? 'text-primary bg-primary-200 px-2 py-1 rounded-lg scale-110 animate-pulse-glow' 
              : localUserVote === 'up'
              ? 'text-primary'
              : 'text-charcoal-700'
          }`}
        >
          {netVotes}
          {isAnimating && sparks.length > 0 && (
            <span className="absolute -inset-2 pointer-events-none overflow-visible">
              {sparks.map((spark, index) => {
                const angle = (index * 45) * (Math.PI / 180)
                const distance = 30
                const x = 50 + Math.cos(angle) * distance
                const y = 50 + Math.sin(angle) * distance
                return (
                  <Sparkles
                    key={spark.id}
                    className="absolute text-primary animate-sparkle"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      animationDelay: `${index * 50}ms`,
                    }}
                    size={14}
                  />
                )
              })}
            </span>
          )}
        </span>
        <button
          onClick={() => handleVote('down')}
          className={`p-1 rounded hover:bg-sage-100 transition ${
            localUserVote === 'down' ? 'text-sage-600' : 'text-charcoal-500'
          }`}
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleVote('up')}
        className={`flex items-center space-x-1 px-3 py-1 rounded-lg hover:bg-sage-100 transition relative ${
          localUserVote === 'up' ? 'bg-primary-50 text-primary' : 'text-charcoal-600'
        }`}
      >
        <ChevronUp className="h-4 w-4" />
        <span 
          className={`text-sm font-medium transition-all duration-300 relative inline-block ${
            isAnimating 
              ? 'bg-primary-200 px-2 py-0.5 rounded scale-110 text-primary font-bold animate-pulse-glow' 
              : ''
          }`}
        >
          {localUpvotes}
          {isAnimating && sparks.length > 0 && (
            <span className="absolute -inset-2 pointer-events-none overflow-visible">
              {sparks.map((spark, index) => {
                const angle = (index * 45) * (Math.PI / 180)
                const distance = 25
                const x = 50 + Math.cos(angle) * distance
                const y = 50 + Math.sin(angle) * distance
                return (
                  <Sparkles
                    key={spark.id}
                    className="absolute text-primary animate-sparkle"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      animationDelay: `${index * 50}ms`,
                    }}
                    size={12}
                  />
                )
              })}
            </span>
          )}
        </span>
      </button>
      <button
        onClick={() => handleVote('down')}
        className={`flex items-center space-x-1 px-3 py-1 rounded-lg hover:bg-sage-100 transition ${
          localUserVote === 'down' ? 'bg-sage-50 text-sage-600' : 'text-charcoal-600'
        }`}
      >
        <ChevronDown className="h-4 w-4" />
        <span className="text-sm font-medium">{localDownvotes}</span>
      </button>
    </div>
  )
}


