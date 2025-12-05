import QuestionCard from '@/components/QuestionCard'
import CategoryFilter from '@/components/CategoryFilter'
import { mockQuestions, categories } from '@/lib/mockData'

export default function QuestionsPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const filteredQuestions = searchParams.category
    ? mockQuestions.filter(q => q.category === searchParams.category)
    : mockQuestions

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal mb-2">
          Preguntas de la Comunidad
        </h1>
        <p className="text-charcoal-600">
          Preguntas científicas de la comunidad con respuestas basadas en evidencia verificada
        </p>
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
  )
}




