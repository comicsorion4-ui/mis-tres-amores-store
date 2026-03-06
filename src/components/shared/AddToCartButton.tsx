'use client'

import { useCartStore } from '@/features/cart/store'

interface AddToCartProps {
  product: {
    id: string
    title: string
    price: number
    image: string
    stock: number
  }
  variant?: 'default' | 'compact'
}

export function AddToCartButton({ product, variant = 'default' }: AddToCartProps) {
  const { items, addItem, removeItem } = useCartStore()
  
  // Verificamos si ya está en la bolsa
  const isInCart = items.some((item) => item.id === product.id)

  const handleAction = (e: React.MouseEvent) => {
    e.preventDefault() // Evita que el Link de la Card se active
    if (isInCart) {
      removeItem(product.id)
    } else {
      addItem({ ...product, quantity: 1 })
    }
  }

  // Estilos dinámicos según variante
  const styles = {
    compact: "py-2 text-[8px] sm:text-[9px] tracking-[0.1em]", // Para la Card
    default: "py-4 px-8 text-[10px] sm:text-[11px] tracking-[0.2em]" // Para el Detalle
  }

  const colors = product.stock === 0
    ? "bg-transparent text-[var(--foreground)]/30 border border-[var(--foreground)]/20 cursor-not-allowed"
    : isInCart
      ? "bg-[var(--accent-rose)] text-white border border-[var(--accent-rose)]"
      : "bg-[var(--brand-black)] text-white border border-[var(--brand-black)] hover:bg-[var(--accent-rose)] hover:border-[var(--accent-rose)]"

  return (
    <button 
      onClick={handleAction}
      disabled={product.stock === 0}
      className={`w-full flex items-center justify-center uppercase font-bold transition-all duration-300 active:scale-[0.97] ${styles[variant]} ${colors}`}
    >
      {product.stock === 0 
        ? 'Agotado' 
        : isInCart 
          ? (variant === 'compact' ? 'Quitar' : 'Quitar de la bolsa') 
          : (variant === 'compact' ? 'Añadir' : 'Añadir a la bolsa')
      }
    </button>
  )
}