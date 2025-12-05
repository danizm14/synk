import ResearchCard from '@/components/ResearchCard'
import CategoryFilter from '@/components/CategoryFilter'
import { mockResearches, categories } from '@/lib/mockData'

export default function ResearchPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const filteredResearches = searchParams.category
    ? mockResearches.filter(r => r.category === searchParams.category)
    : mockResearches

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal mb-2">
          Investigaciones Científicas con IA
        </h1>
        <p className="text-charcoal-600">
          Investigaciones propuestas por nuestro equipo sobre aplicaciones de IA en diferentes campos científicos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <CategoryFilter />
        </div>
        
        <div className="lg:col-span-3 space-y-4">
          {filteredResearches.length === 0 ? (
            <div className="bg-cream rounded-lg border border-sage-200 p-8 text-center">
              <p className="text-charcoal-500">No hay investigaciones en esta categoría aún.</p>
            </div>
          ) : (
            filteredResearches.map(research => (
              <ResearchCard 
                key={research.id} 
                research={research} 
                featured={research.featured}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}




