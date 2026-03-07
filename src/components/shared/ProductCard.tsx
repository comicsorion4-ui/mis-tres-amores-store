'use client'

import Link from 'next/link'
import { AddToCartButton } from './AddToCartButton'

interface ProductCardProps {
  product: any 
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.product_images?.[0]?.cloudinary_url || '/placeholder.png'
  const categoryName = product.categories?.name || 'Catálogo'
  const description = product.description || 'Una pieza exclusiva diseñada para resaltar tu elegancia.'

  return (
    <div className="group flex flex-col h-full text-left bg-white border border-gray-100 hover:border-[var(--accent-nude)] hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
      
      {/* 1. IMAGEN CUADRADA */}
      <Link 
        href={`/productos/${product.slug}`} 
        className="relative aspect-square overflow-hidden bg-[var(--background)] border-b border-gray-100 block"
      >
        <img
          src={imageUrl}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-contain p-0 transition-transform duration-700 group-hover:scale-[1.03] mix-blend-multiply" 
        />
        
        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm border border-gray-100 text-[var(--brand-black)] text-[8px] uppercase tracking-[0.2em] font-bold px-2 py-1 shadow-sm">
          {categoryName}
        </div>

        {product.stock === 0 && (
          <div className="absolute top-2 right-2 bg-[var(--accent-rose)] text-white text-[8px] uppercase tracking-[0.2em] font-bold px-2 py-1 shadow-sm">
            Sold Out
          </div>
        )}
      </Link>

      {/* 2. INFORMACIÓN APRETADITA */}
      <div className="flex-grow flex flex-col p-3">
        <Link href={`/productos/${product.slug}`}>
          <h3 className="text-sm font-serif italic text-[var(--brand-black)] tracking-wide hover:text-[var(--accent-rose)] transition-colors line-clamp-1 mb-0.5">
            {product.title}
          </h3>
        </Link>
        
        <p className="text-[13px] font-bold text-[var(--brand-black)] mb-1.5">
          Bs. {Number(product.price).toFixed(2)}
        </p>

        <p className="text-[10px] text-[var(--foreground)]/60 leading-relaxed line-clamp-2 mb-3">
          {description}
        </p>

        {/* 3. BOTONES: GRID DE 2 COLUMNAS */}
        <div className="mt-auto grid grid-cols-2 gap-2">
          <Link 
            href={`/productos/${product.slug}`}
            className="flex items-center justify-center py-2 text-[8px] sm:text-[9px] uppercase tracking-[0.1em] font-bold text-[var(--brand-black)] border border-[var(--accent-champagne)] hover:border-[var(--brand-black)] hover:bg-[var(--brand-black)] hover:text-white transition-all duration-300"
          >
            Detalles
          </Link>
          
          {/* USAMOS LA VARIANTE COMPACTA AQUÍ */}
          <AddToCartButton 
            variant="compact"
            product={{
              id: product.id,
              title: product.title,
              price: product.price,
              image: imageUrl,
              stock: product.stock
            }}
          />
        </div>
      </div>
    </div>
  )
}