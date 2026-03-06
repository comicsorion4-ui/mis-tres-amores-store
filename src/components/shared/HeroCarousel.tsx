'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface HeroImage {
  id: string
  cloudinary_url: string
  title_overlay: string | null
  is_active: boolean | null
}

export function HeroCarousel({ images }: { images: HeroImage[] }) {
  const activeImages = images.filter(img => img.is_active)
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (activeImages.length <= 1) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeImages.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [activeImages.length])

  if (activeImages.length === 0) {
    return (
      <div className="h-[40vh] w-full bg-[var(--background)] flex flex-col items-center justify-center text-center">
        <span className="text-[var(--accent-rose)] text-xl mb-3">✧</span>
        <h1 className="text-2xl font-serif italic text-[var(--brand-black)]">Colección Exclusiva</h1>
      </div>
    )
  }

  return (
    // Agregamos un poco de padding vertical para que no esté pegado al borde y respire
    <div className="w-full bg-[var(--background)] py-6 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contenedor relativo para el solapamiento */}
        <div className="relative h-[65vh] min-h-[550px] lg:h-[75vh] w-full flex items-center">
          
          {/* ======================================= */}
          {/* LA IMAGEN: Ocupa el 75% derecho */}
          {/* ======================================= */}
          <div className="absolute right-0 top-0 h-full w-full md:w-[80%] lg:w-[75%] overflow-hidden bg-[var(--accent-champagne)]/10">
            {activeImages.map((img, index) => (
              <img
                key={`img-${img.id}`}
                src={img.cloudinary_url}
                alt={img.title_overlay || 'Hero Banner'}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1500ms] ease-in-out ${
                  index === currentIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'
                }`}
              />
            ))}
            {/* Pequeño velo solo en móvil para que se lea el texto */}
            <div className="absolute inset-0 bg-black/20 md:hidden z-10"></div>
          </div>

          {/* ======================================= */}
          {/* LA CAJA EDITORIAL: Rompe la línea solapándose */}
          {/* ======================================= */}
          <div className="relative z-20 w-[95%] sm:w-[85%] md:w-[50%] lg:w-[45%] bg-white p-8 md:p-12 lg:p-16 shadow-2xl shadow-[var(--brand-black)]/5 border border-[var(--accent-champagne)] -mt-16 md:mt-0">
            
            {/* Detalle sutil: línea negra superior */}
            <div className="absolute top-0 left-0 w-full h-1 bg-[var(--brand-black)]"></div>

            {activeImages.map((img, index) => (
              <div
                key={`text-${img.id}`}
                className={`transition-all duration-700 ease-in-out ${
                  index === currentIndex ? 'opacity-100 translate-y-0 relative' : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent-rose)] mb-6 block">
                  Colección {new Date().getFullYear()}
                </span>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-[var(--brand-black)] leading-[1.1] mb-6">
                  {img.title_overlay || 'La elegancia que mereces'}
                </h1>
                
                {/* Texto descriptivo para llenar el espacio blanco con propósito */}
                <p className="text-[13px] font-light text-[var(--foreground)]/60 mb-10 leading-relaxed max-w-sm hidden md:block">
                  Piezas exclusivas de lencería y corsetería diseñadas para resaltar tu esencia con el máximo confort y sofisticación.
                </p>
                
                {/* Botón con línea extendida (Efecto de lujo) */}
                <Link 
                  href="/productos" 
                  className="group inline-flex items-center gap-4 bg-[var(--brand-black)] text-white px-8 py-4 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-all duration-300"
                >
                  <span>Ver Catálogo</span>
                  <span className="w-6 h-[1px] bg-white group-hover:w-10 transition-all duration-300"></span>
                </Link>
              </div>
            ))}

            {/* Controles del carrusel integrados dentro de la caja */}
            {activeImages.length > 1 && (
              <div className="mt-8 md:mt-12 pt-6 border-t border-[var(--accent-champagne)] flex items-center justify-between">
                <div className="flex gap-2">
                  {activeImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-[2px] transition-all duration-300 ${
                        idx === currentIndex ? 'w-8 bg-[var(--brand-black)]' : 'w-4 bg-[var(--accent-champagne)] hover:bg-[var(--brand-black)]/50'
                      }`}
                      aria-label={`Ir a la foto ${idx + 1}`}
                    />
                  ))}
                </div>
                {/* Numeración estilo revista (01 / 03) */}
                <span className="text-[10px] font-bold text-[var(--brand-black)]/40 tracking-widest">
                  0{currentIndex + 1} / 0{activeImages.length}
                </span>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  )
}