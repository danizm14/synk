import Link from 'next/link'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <h1 className="text-6xl font-bold text-charcoal mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-charcoal-700 mb-4">
        Pregunta no encontrada
      </h2>
      <p className="text-charcoal-600 mb-8">
        La pregunta que buscas no existe o ha sido eliminada.
      </p>
      <Link
        href="/"
        className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-600 transition"
      >
        <Home className="h-5 w-5" />
        <span>Volver al inicio</span>
      </Link>
    </div>
  )
}


