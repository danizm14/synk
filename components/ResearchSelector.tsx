'use client'

import { useState } from 'react'
import { Research } from '@/types'
import { X, Search, Sparkles } from 'lucide-react'

interface ResearchSelectorProps {
  researches: Research[]
  selectedIds: string[]
  onSelectionChange: (ids: string[]) => void
}

export default function ResearchSelector({ 
  researches, 
  selectedIds, 
  onSelectionChange 
}: ResearchSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const selectedResearches = researches.filter(r => selectedIds.includes(r.id))
  const filteredResearches = researches.filter(r => 
    !selectedIds.includes(r.id) &&
    (r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     r.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const toggleResearch = (researchId: string) => {
    if (selectedIds.includes(researchId)) {
      onSelectionChange(selectedIds.filter(id => id !== researchId))
    } else {
      onSelectionChange([...selectedIds, researchId])
    }
  }

  const removeResearch = (researchId: string) => {
    onSelectionChange(selectedIds.filter(id => id !== researchId))
  }

  return (
    <div className="space-y-3">
      {/* Investigaciones seleccionadas */}
      {selectedResearches.length > 0 && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-charcoal-700">
            Investigaciones Referenciadas ({selectedResearches.length})
          </label>
          <div className="space-y-2">
            {selectedResearches.map(research => (
              <div 
                key={research.id}
                className="flex items-start justify-between bg-primary-50 rounded-lg p-3 border border-primary-200"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {research.featured && (
                      <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
                    )}
                    <h4 className="font-medium text-charcoal text-sm line-clamp-1">
                      {research.title}
                    </h4>
                  </div>
                  <p className="text-xs text-charcoal-600 line-clamp-1">
                    {research.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeResearch(research.id)}
                  className="ml-2 text-primary hover:text-primary-600 flex-shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Botón para abrir selector */}
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-sage-300 rounded-lg hover:bg-sage-50 transition text-sm font-medium text-charcoal-700"
        >
          <Sparkles className="h-4 w-4" />
          {selectedIds.length > 0 
            ? `Agregar más investigaciones (${selectedIds.length} seleccionadas)`
            : 'Referenciar Investigaciones'
          }
        </button>
      </div>

      {/* Panel de selección */}
      {isOpen && (
        <div className="bg-cream rounded-lg border border-sage-200 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-charcoal-500" />
            <input
              type="text"
              placeholder="Buscar investigaciones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-3 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-cream text-charcoal text-sm"
            />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 text-sm text-charcoal-600 hover:text-charcoal"
            >
              Cerrar
            </button>
          </div>

          {filteredResearches.length === 0 ? (
            <p className="text-sm text-charcoal-500 text-center py-4">
              {searchTerm 
                ? 'No se encontraron investigaciones con ese término'
                : 'Todas las investigaciones ya están seleccionadas'
              }
            </p>
          ) : (
            <div className="max-h-60 overflow-y-auto space-y-2">
              {filteredResearches.map(research => (
                <button
                  key={research.id}
                  type="button"
                  onClick={() => {
                    toggleResearch(research.id)
                    setSearchTerm('')
                  }}
                  className="w-full text-left p-3 rounded-lg border border-sage-200 hover:bg-sage-50 hover:border-primary-300 transition"
                >
                  <div className="flex items-start gap-2">
                    {research.featured && (
                      <Sparkles className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-charcoal text-sm mb-1 line-clamp-1">
                        {research.title}
                      </h4>
                      <p className="text-xs text-charcoal-600 line-clamp-2">
                        {research.description}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-sage-100 text-sage-700 text-xs rounded">
                        {research.category}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}




