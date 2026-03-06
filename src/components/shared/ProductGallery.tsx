'use client'

import { useState } from 'react'

interface ProductGalleryProps {
  images: any[]
  title: string
  stock: number
}

export function ProductGallery({ images, title, stock }: ProductGalleryProps) {
  // Manejo de Cloudinary para optimización
  const validImages = images && images.length > 0
    ? images.map(img => img.cloudinary_url ? img.cloudinary_url.replace('/upload/', '/upload/f_auto,q_auto,w_800/') : img)
    : ['/placeholder.png']

  // Estado para la imagen principal
  const [mainImg, setMainImg] = useState(validImages[0])

  return (
    <div className="flex flex-col gap-5 w-full max-w-lg mx-auto md:max-w-none">
      
      {/* IMAGEN PRINCIPAL: Altura máxima controlada para no verse "gigante" */}
      <div className="relative aspect-[4/5] max-h-[500px] w-full bg-white border border-gray-100 flex items-center justify-center p-8 lg:p-12 shadow-sm transition-all duration-300">
        <img
          src={mainImg}
          alt={title}
          /* object-contain respeta las proporciones originales. mix-blend-multiply es esencial para eliminar fondos blancos cuadrados */
          className="w-full h-full object-contain mix-blend-multiply"
        />
        
        {/* Etiqueta de Agotado elegante */}
        {stock === 0 && (
          <div className="absolute top-4 right-4 bg-[var(--accent-rose)] text-white text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 shadow-sm">
            Sold Out
          </div>
        )}
      </div>

      {/* MINIATURAS (Fila de Fotos): Solo aparece si hay más de 1 imagen */}
      {validImages.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 justify-center md:justify-start scrollbar-hide">
          {validImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setMainImg(img)}
              className={`relative w-16 h-20 md:w-20 md:h-24 flex-shrink-0 border transition-all duration-300 bg-white p-2 flex items-center justify-center cursor-pointer ${
                mainImg === img 
                  ? 'border-[var(--brand-black)] opacity-100 scale-105' 
                  : 'border-gray-100 opacity-50 hover:opacity-100 hover:border-[var(--accent-champagne)]'
              }`}
            >
              <img
                src={img}
                alt={`${title} vista ${idx + 1}`}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}