'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
// Ajusta esta ruta según dónde guardaste el archivo del Paso 1
import { getLiveSearchResults } from '@/features/products/search'

interface SearchBarProps {
  onSearch?: () => void
}

interface ProductSuggestion {
  id: string
  title: string
  price: number
  slug: string
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState<ProductSuggestion[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Efecto mágico que busca en tu base de datos real
  useEffect(() => {
    // Si borran el texto, limpiamos todo
    if (searchQuery.trim() === '') {
      setResults([])
      setIsOpen(false)
      return
    }

    // Retraso inteligente para no hacer 100 consultas mientras escriben
    const delayDebounceFn = setTimeout(async () => {
      setIsLoading(true)
      try {
        const data = await getLiveSearchResults(searchQuery)
        setResults(data || [])
        setIsOpen(true)
      } catch (error) {
        console.error("Error buscando:", error)
      } finally {
        setIsLoading(false)
      }
    }, 300) // Espera 300ms después de que dejan de teclear

    return () => clearTimeout(delayDebounceFn)
  }, [searchQuery])

  // Cierra el menú si hacen clic afuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Al presionar Enter (lleva a la página del catálogo general)
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/productos?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setIsOpen(false)
      if (onSearch) onSearch()
    }
  }

  // Al hacer clic en una de las sugerencias (lleva al detalle del producto)
  const handleSelectOption = (slug: string) => {
    // Redirige al producto usando el SLUG de tu base de datos
    router.push(`/productos/${slug}`) 
    setSearchQuery('')
    setIsOpen(false)
    if (onSearch) onSearch()
  }

  return (
    <div ref={wrapperRef} className="relative w-full group flex items-center">
      
      {/* LA CAJA CLÁSICA DE BÚSQUEDA */}
      <form onSubmit={handleSearchSubmit} className="relative w-full flex items-center">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="BUSCAR PIEZAS..." 
          className="w-full bg-white border border-[var(--accent-champagne)] rounded-none outline-none py-2.5 md:py-3 pl-4 pr-10 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] placeholder:text-[var(--foreground)]/40 focus:border-[var(--brand-black)] focus:shadow-sm transition-all"
        />
        
        <button 
          type="submit" 
          className="absolute right-3 text-[var(--foreground)]/40 group-focus-within:text-[var(--brand-black)] hover:text-[var(--accent-rose)] transition-colors"
          aria-label="Buscar"
        >
          {isLoading ? (
            // Spinner de carga chiquito y elegante
            <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-[var(--accent-champagne)] border-t-[var(--accent-rose)] rounded-full animate-spin"></div>
          ) : (
            // Lupa clásica
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 md:w-5 md:h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          )}
        </button>
      </form>

      {/* EL MENÚ DESPLEGABLE CON LAS SUGERENCIAS REALES */}
      {isOpen && (
        <div className="absolute top-[105%] left-0 right-0 bg-white border border-[var(--brand-black)] shadow-2xl z-[100] max-h-[350px] overflow-y-auto animate-in fade-in slide-in-from-top-2">
          
          {results.length > 0 ? (
            <ul className="flex flex-col">
              <li className="px-4 pt-4 pb-2 text-[8px] font-bold text-[var(--foreground)]/40 uppercase tracking-[0.3em]">
                Sugerencias
              </li>
              
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectOption(product.slug)}
                    className="w-full text-left px-4 py-3.5 hover:bg-[var(--accent-champagne)]/20 border-b border-[var(--accent-champagne)]/30 transition-colors flex justify-between items-center group/item"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] group-hover/item:text-[var(--accent-rose)] transition-colors line-clamp-1 pr-4">
                      {product.title}
                    </span>
                    {/* Validamos que el precio exista para no romper el código */}
                    {product.price !== undefined && product.price !== null && (
                      <span className="text-[11px] font-serif italic text-[var(--foreground)]/60 whitespace-nowrap">
                        ${Number(product.price).toFixed(2)}
                      </span>
                    )}
                  </button>
                </li>
              ))}
              
              <li className="p-2 mt-auto sticky bottom-0 bg-white border-t border-[var(--accent-champagne)]">
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="w-full text-center py-3 bg-[var(--brand-black)] text-white text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-colors"
                >
                  Ver todos los resultados
                </button>
              </li>
            </ul>
          ) : (
            <div className="p-6 text-center">
              <span className="text-[var(--accent-rose)] text-lg mb-2 block">✧</span>
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--brand-black)]">
                No encontramos piezas para "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}