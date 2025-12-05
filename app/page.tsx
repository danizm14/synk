import ResearchCard from '@/components/ResearchCard'
import QuestionCard from '@/components/QuestionCard'
import CategoryFilter from '@/components/CategoryFilter'
import { getFeaturedResearches, mockQuestions, categories } from '@/lib/mockData'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Home({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const featuredResearches = getFeaturedResearches()
  const filteredQuestions = searchParams.category
    ? mockQuestions.filter(q => q.category === searchParams.category)
    : mockQuestions.slice(0, 3) // Mostrar solo las primeras 3 preguntas en la página principal

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal mb-2">
          Investigaciones Científicas con IA
        </h1>
        <p className="text-charcoal-600">
          Explora investigaciones propuestas por nuestro equipo y comenta con evidencia científica verificada
        </p>
      </div>

      {/* Sección de Investigaciones Destacadas */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold text-charcoal">Investigaciones Destacadas</h2>
          </div>
          <Link 
            href="/research"
            className="flex items-center gap-1 text-primary hover:text-primary-600 transition text-sm font-medium"
          >
            Ver todas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="space-y-4">
          {featuredResearches.length === 0 ? (
            <div className="bg-cream rounded-lg border border-sage-200 p-8 text-center">
              <p className="text-charcoal-500">No hay investigaciones destacadas aún.</p>
            </div>
          ) : (
            featuredResearches.map(research => (
              <ResearchCard key={research.id} research={research} featured={true} />
            ))
          )}
        </div>
      </div>

      {/* Sección de Preguntas de la Comunidad */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-charcoal">Preguntas de la Comunidad</h2>
          <Link 
            href="/questions"
            className="flex items-center gap-1 text-primary hover:text-primary-600 transition text-sm font-medium"
          >
            Ver todas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <CategoryFilter />
          </div>
          
          <div className="lg:col-span-3 space-y-4">
            {filteredQuestions.length === 0 ? (
              <div className="bg-cream rounded-lg border border-sage-200 p-8 text-center">
                <p className="text-charcoal-500">No hay preguntas en esta categoría aún.</p>
              </div>
            ) : (
              filteredQuestions.map(question => (
                <QuestionCard key={question.id} question={question} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}


