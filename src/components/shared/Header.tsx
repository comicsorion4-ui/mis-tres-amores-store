'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CartSidebar } from '@/components/shared/CartSidebar'
import { SearchBar } from '@/components/shared/SearchBar'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[var(--background)] border-b border-[var(--accent-champagne)] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24"> 
          
          {/* 1. IZQUIERDA: Botón Móvil o Logo Desktop */}
          <div className="flex-1 flex items-center justify-start">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-[var(--brand-black)] p-1 active:scale-95 transition-transform"
              aria-label="Menú principal"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>

            <Link href="/" className="hidden md:flex flex-shrink-0">
              <img 
                src="/logo.png" 
                alt="Mis tres amores" 
                className="h-16 w-auto object-contain mix-blend-multiply" 
              />
            </Link>
          </div>
          
          {/* 2. CENTRO: Logo Celular o Buscador Desktop */}
          <div className="flex-[2] flex justify-center px-4">
            
            <Link href="/" className="md:hidden flex-shrink-0">
              <img 
                src="/logo.png" 
                alt="Mis tres amores" 
                className="h-10 w-auto object-contain mix-blend-multiply" 
              />
            </Link>

            {/* AQUÍ ESTÁ EL CAMBIO: Pasamos de max-w-[280px] a max-w-[380px] para que sea más ancho y elegante */}
            <div className="hidden md:flex w-full max-w-[380px]">
              <SearchBar />
            </div>
          </div>

          {/* 3. DERECHA: Navegación y Carrito */}
          <div className="flex-1 flex items-center justify-end gap-6 md:gap-8">
            <nav className="hidden md:flex gap-6 lg:gap-8 items-center">
              <Link href="/" className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] hover:text-[var(--accent-rose)] transition-colors duration-300">
                Inicio
              </Link>
              <Link href="/productos" className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] hover:text-[var(--accent-rose)] transition-colors duration-300">
                Catálogo
              </Link>
            </nav>

            <CartSidebar />
          </div>
        </div>
      </div>

      {/* MENÚ DESPLEGABLE MÓVIL */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[var(--accent-champagne)] shadow-xl absolute w-full left-0 z-40 animate-in slide-in-from-top-2">
          <div className="flex flex-col px-6 py-8 space-y-8">
            
            <SearchBar onSearch={() => setIsMobileMenuOpen(false)} />

            <div className="flex flex-col space-y-6 text-center pt-4 border-t border-[var(--accent-champagne)]/30">
              <Link 
                href="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] hover:text-[var(--accent-rose)] transition-colors"
              >
                Inicio
              </Link>
              <Link 
                href="/productos" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] hover:text-[var(--accent-rose)] transition-colors"
              >
                Catálogo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}