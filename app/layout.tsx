import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'
import Image from 'next/image'
import { Home, PlusCircle, Search, Sparkles, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Synk - Ciencia Basada en Evidencia',
  description: 'Plataforma para preguntas científicas con estudios y respuestas basadas en evidencia',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-cream">
        <nav className="bg-cream border-b border-sage-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2">
                <Image 
                  src="/logo.svg"
                  alt="Synk Logo"
                  width={60}
                  height={32}
                  className="h-8 w-auto"
                  priority
                />
                <span className="text-xl font-bold text-charcoal">Synk</span>
              </Link>
              
              <div className="flex items-center space-x-4">
                <Link 
                  href="/" 
                  className="flex items-center space-x-1 text-charcoal-700 hover:text-primary transition"
                >
                  <Home className="h-5 w-5" />
                  <span>Inicio</span>
                </Link>
                <Link 
                  href="/research" 
                  className="flex items-center space-x-1 text-charcoal-700 hover:text-primary transition"
                >
                  <Sparkles className="h-5 w-5" />
                  <span>Investigaciones</span>
                </Link>
                <Link 
                  href="/questions" 
                  className="flex items-center space-x-1 text-charcoal-700 hover:text-primary transition"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Preguntas</span>
                </Link>
                <Link 
                  href="/ask" 
                  className="flex items-center space-x-1 text-charcoal-700 hover:text-primary transition"
                >
                  <PlusCircle className="h-5 w-5" />
                  <span>Preguntar</span>
                </Link>
                <div className="flex items-center space-x-2 bg-sage-100 rounded-lg px-3 py-2">
                  <Search className="h-4 w-4 text-charcoal-500" />
                  <input 
                    type="text" 
                    placeholder="Buscar..." 
                    className="bg-transparent border-none outline-none text-sm text-charcoal"
                  />
                </div>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}


