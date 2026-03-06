import { getHeroImages, getPublicFeaturedProducts } from '@/features/products/queries'
import { ProductCard } from '@/components/shared/ProductCard'
import { HeroCarousel } from '@/components/shared/HeroCarousel' // <-- ASEGÚRATE DE QUE ESTA RUTA SEA CORRECTA
import Link from 'next/link'

export const dynamic = 'force-dynamic'; // 👈 ESTA LÍNEA ES LA SALVACIÓN
export const revalidate = 0;


export default async function HomePage() {
  const [heroImages, featuredProducts] = await Promise.all([
    getHeroImages(),
    getPublicFeaturedProducts()
  ])

  return (
    <div className="bg-[var(--background)]">
      
      {/* 1. HERO SECTION: Carrusel Editorial Cinematográfico */}
      <HeroCarousel images={heroImages || []} />

      {/* 2. SECCIÓN DE DESTACADOS: Padding reducido drásticamente (py-12 md:py-20) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Cabecera compacta */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-serif italic text-[var(--brand-black)] tracking-wide mb-4">
            Nuestros Destacados
          </h2>
          <div className="w-12 h-0.5 bg-[var(--accent-rose)] mx-auto"></div>
        </div>

        {/* 3. GRID RESPONSIVO */}
        {featuredProducts && featuredProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* BOTÓN AL FINAL DEL GRID: Atrae la atención después de ver las fotos */}
            <div className="mt-12 md:mt-16 flex justify-center">
              <Link 
                href="/productos" 
                className="inline-block border border-[var(--brand-black)] px-8 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] hover:bg-[var(--brand-black)] hover:text-white transition-all duration-300"
              >
                Ver Catálogo Completo
              </Link>
            </div>
          </>
        ) : (
          <div className="py-12 text-center">
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--foreground)]/40">
              Próximamente nueva colección.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}