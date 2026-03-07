import { getProductBySlug } from '@/features/products/queries'
import { notFound } from 'next/navigation'
import { AddToCartButton } from '@/components/shared/AddToCartButton'
import { ProductGallery } from '@/components/shared/ProductGallery'

export const dynamic = 'force-dynamic'; // 👈 ESTA LÍNEA ES LA SALVACIÓN
export const revalidate = 0;


interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductDetailPage({ params }: PageProps) {
  // 1. Resolvemos los parámetros para Next.js 15
  const resolvedParams = await params
  const { slug } = resolvedParams

  // 2. Traemos el producto con tu función personalizada
  const product = await getProductBySlug(slug)

  // 3. Validamos que exista
  if (!product) {
    notFound()
  }

  // 4. Manejamos los valores nulos (TypeScript happy)
  const currentStock = product.stock ?? 0
  const currentPrice = product.price ?? 0
  const mainImageForCart = product.product_images?.[0]?.cloudinary_url || '/placeholder.png'

  return (
    <div className="bg-[var(--background)] min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">
          
          {/* 1. GALERÍA DE IMÁGENES (Más controlada en tamaño) */}
          <div className="w-full md:w-5/12 lg:w-1/2">
            <ProductGallery 
              images={product.product_images || []} 
              title={product.title} 
              stock={currentStock}
            />
          </div>

          {/* 2. INFORMACIÓN DEL PRODUCTO */}
          <div className="w-full md:w-7/12 lg:w-1/2 flex flex-col justify-center py-4 md:py-8">
            
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50 mb-4">
              {product.categories?.name || 'Colección Exclusiva'}
            </p>
            
            <h1 className="text-4xl lg:text-5xl font-serif italic text-[var(--brand-black)] tracking-wide mb-6 leading-tight">
              {product.title}
            </h1>
            
            <p className="text-2xl font-light text-[var(--brand-black)] mb-8">
              Bs. {currentPrice.toFixed(2)}
            </p>

            <div className="w-12 h-px bg-[var(--accent-rose)] mb-8"></div>

            <div className="prose prose-sm text-[var(--foreground)]/70 font-light leading-relaxed mb-12">
              <p>{product.description || 'Una pieza exclusiva diseñada para resaltar tu elegancia y confort en todo momento.'}</p>
            </div>

            {/* 3. ÁREA DE COMPRA */}
            <div className="space-y-6 max-w-sm">
              <AddToCartButton 
                product={{
                  id: product.id,
                  title: product.title,
                  price: currentPrice,
                  image: mainImageForCart,
                  stock: currentStock 
                }} 
              />
              
              <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--foreground)]/40 font-medium text-center">
                {currentStock > 0 
                  ? `Disponible: ${currentStock} unidades en stock` 
                  : 'Agotado temporalmente'}
              </p>
            </div>

            {/* Beneficios */}
            <div className="mt-12 pt-8 border-t border-[var(--accent-champagne)] grid grid-cols-2 gap-4 max-w-sm">
              <div className="text-[9px] uppercase tracking-[0.1em] text-[var(--foreground)]/60">
                <span className="block font-bold text-[var(--brand-black)] mb-1">Envíos Seguros</span>
                A nivel nacional
              </div>
              <div className="text-[9px] uppercase tracking-[0.1em] text-[var(--foreground)]/60">
                <span className="block font-bold text-[var(--brand-black)] mb-1">Calidad Premium</span>
                Diseño exclusivo
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}