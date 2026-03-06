import Link from 'next/link'
import { getCategories } from '@/features/products/queries'
import { ProductForm } from '@/components/admin/ProductForm'

export default async function CrearProductoPage() {
  const categories = await getCategories()

  return (
    <div className="w-full max-w-5xl mx-auto pb-12 px-4 md:px-0">
      
      {/* CABECERA EDITORIAL */}
      <div className="mb-10">
        <Link 
          href="/dashboard/productos" 
          className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 hover:text-[var(--brand-black)] transition-colors flex items-center gap-2 mb-6"
        >
          <span>←</span> Regresar al Inventario
        </Link>
        <h1 className="text-3xl md:text-4xl font-serif italic text-[var(--brand-black)] tracking-wide">
          Añadir Nueva Pieza
        </h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 mt-2">
          Ingreso de mercadería al catálogo
        </p>
      </div>

      {/* VALIDACIÓN DE CATEGORÍAS CON ESTILO BOUTIQUE */}
      {categories && categories.length > 0 ? (
        <ProductForm categories={categories} />
      ) : (
        <div className="bg-white border border-[var(--accent-champagne)] p-10 md:p-16 text-center shadow-sm">
          <div className="w-12 h-px bg-[var(--accent-rose)] mx-auto mb-8"></div>
          <h3 className="text-xl font-serif italic text-[var(--brand-black)] mb-4">Prerrequisito Necesario</h3>
          <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--foreground)]/60 max-w-xs mx-auto leading-relaxed">
            Antes de dar vida a un nuevo producto, debemos asignar su lugar en nuestras colecciones.
          </p>
          <Link 
            href="/dashboard/categorias" 
            className="inline-block mt-10 px-8 py-3 bg-[var(--brand-black)] text-white text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-colors duration-300"
          >
            Configurar Categorías
          </Link>
        </div>
      )}
    </div>
  )
}