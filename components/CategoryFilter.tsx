'use client'

import { categories } from '@/lib/mockData'
import { useRouter, usePathname } from 'next/navigation'

export default function CategoryFilter() {
  const router = useRouter()
  const pathname = usePathname()

  // Determinar la ruta base según la página actual
  const getBasePath = () => {
    if (pathname?.startsWith('/research')) return '/research'
    if (pathname?.startsWith('/questions')) return '/questions'
    return '/questions' // Por defecto para preguntas
  }

  const basePath = getBasePath()

  return (
    <div className="bg-cream rounded-lg border border-sage-200 p-4">
      <h3 className="font-semibold text-charcoal mb-3">Categorías</h3>
      <div className="space-y-2">
        <button
          onClick={() => router.push(basePath)}
          className="w-full text-left px-3 py-2 rounded-lg transition hover:bg-sage-50 bg-sage-100 text-charcoal-700"
        >
          <div className="font-medium">Todas</div>
          <div className="text-xs opacity-75">Ver todas las categorías</div>
        </button>
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => router.push(`${basePath}?category=${category.name}`)}
            className={`w-full text-left px-3 py-2 rounded-lg transition hover:bg-sage-50 ${category.color}`}
          >
            <div className="font-medium">{category.name}</div>
            <div className="text-xs opacity-75">{category.description}</div>
          </button>
        ))}
      </div>
    </div>
  )
}


