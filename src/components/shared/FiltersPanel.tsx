'use client'

import { useState } from 'react'
import Link from 'next/link'

export function FiltersPanel({ categorias, currentCategory }: { categorias: any[] | null, currentCategory?: string }) {
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  return (
    <div className="bg-white md:bg-transparent border md:border-0 border-gray-200 p-4 md:p-0">
      {/* BOTÓN MÓVIL */}
      <button 
        onClick={() => setShowMobileFilters(!showMobileFilters)}
        className="md:hidden w-full flex items-center justify-between text-xs font-bold uppercase tracking-widest py-2"
      >
        <span>Filtrar Por</span>
        <span>{showMobileFilters ? '−' : '+'}</span>
      </button>

      {/* LISTADO DE CATEGORÍAS */}
      <div className={`${showMobileFilters ? 'block' : 'hidden'} md:block mt-4 md:mt-0`}>
        <h3 className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-900 mb-6 border-b border-gray-100 pb-2">
          Colecciones
        </h3>
        <ul className="space-y-4">
          <li>
            <Link 
              href="/productos" 
              onClick={() => setShowMobileFilters(false)}
              className={`text-sm block transition-colors ${
                !currentCategory ? 'font-bold text-black border-l-2 border-black pl-3' : 'text-gray-500 hover:text-black pl-3 border-l-2 border-transparent'
              }`}
            >
              Todas las prendas
            </Link>
          </li>
          
          {categorias?.map((cat) => (
            <li key={cat.id}>
              <Link 
                href={`/productos?category=${cat.slug}`} 
                onClick={() => setShowMobileFilters(false)}
                className={`text-sm block transition-colors ${
                  currentCategory === cat.slug 
                    ? 'font-bold text-black border-l-2 border-black pl-3' 
                    : 'text-gray-500 hover:text-black pl-3 border-l-2 border-transparent'
                }`}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}