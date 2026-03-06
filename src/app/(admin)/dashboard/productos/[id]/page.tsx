import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import EditProductForm from '@/components/admin/EditProductForm'

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const id = resolvedParams.id
  const supabase = await createClient()

  // Buscamos el producto y todas sus imágenes relacionadas
  const { data: product } = await supabase
    .from('products')
    .select('*, product_images(*)') 
    .eq('id', id)
    .single()

  if (!product) redirect('/dashboard/productos')

  return (
    <div className="w-full max-w-5xl mx-auto pb-12 px-4 md:px-0">
      
      {/* CABECERA */}
      <div className="mb-10">
        <Link 
          href="/dashboard/productos" 
          className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 hover:text-[var(--brand-black)] transition-colors flex items-center gap-2 mb-6"
        >
          <span>←</span> Volver al Catálogo
        </Link>
        <h1 className="text-3xl md:text-4xl font-serif italic text-[var(--brand-black)] tracking-wide">
          Editar Pieza
        </h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 mt-2">
          ID: <span className="font-mono font-normal tracking-normal">{product.id.split('-')[0]}</span>
        </p>
      </div>

      {/* FORMULARIO INTERACTIVO (Client Component) */}
      <EditProductForm product={product} />

    </div>
  )
}