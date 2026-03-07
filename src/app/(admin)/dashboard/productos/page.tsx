'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { deleteProduct } from '@/features/products/actions' 
import Link from 'next/link'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function loadProducts() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select(`
            *,
            categories(name),
            product_images(cloudinary_url)
          `)
          .order('created_at', { ascending: false })

        if (error) throw error
        setProducts(data || [])
      } catch (error) {
        console.error("Error:", error)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [supabase])

  const handleDelete = async (id: string, slug: string) => {
    if (!confirm('¿Estás segura de que deseas eliminar esta pieza del catálogo?')) return
    const formData = new FormData()
    formData.append('id', id)
    formData.append('slug', slug)

    try {
      await deleteProduct(formData)
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch (error) {
      alert('Error al eliminar el producto')
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-[var(--brand-black)]">
        <div className="w-8 h-8 border-t-2 border-b-2 border-[var(--brand-black)] rounded-full animate-spin mb-4"></div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">
          Sincronizando catálogo...
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto pb-12">
      
      {/* CABECERA */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-5 border-b border-[var(--accent-champagne)] pb-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif italic text-[var(--brand-black)] tracking-wide">
            Inventario
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 mt-1">
            Gestión de Catálogo ({products.length})
          </p>
        </div>
        <Link 
          href="/dashboard/productos/crear" 
          className="bg-[var(--brand-black)] text-white px-6 py-3.5 sm:py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-colors duration-300 w-full sm:w-auto text-center shadow-md sm:shadow-none"
        >
          + Nueva Pieza
        </Link>
      </div>

      {products.length === 0 && !loading && (
        <div className="text-center py-20 border border-[var(--accent-champagne)] bg-white">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/40">
            Tu catálogo está vacío.
          </p>
        </div>
      )}

      {/* =========================================
          VISTA 1: MÓVIL (Tarjetas apiladas)
          ========================================= */}
      <div className="md:hidden flex flex-col gap-4">
        {products.map((product) => {
          const thumbUrl = product.product_images?.[0]?.cloudinary_url
            ? product.product_images[0].cloudinary_url.replace('/upload/', '/upload/c_thumb,w_150,g_face/')
            : '/placeholder.png'

          return (
            <div key={product.id} className="bg-white border border-[var(--accent-champagne)] p-4 flex gap-4 shadow-sm relative">
              
              {/* Etiqueta flotante de Agotado en celular */}
              {product.stock === 0 && (
                <div className="absolute top-2 left-2 bg-[var(--accent-rose)] text-white text-[8px] font-bold uppercase tracking-[0.2em] px-2 py-0.5 z-10">
                  Agotado
                </div>
              )}

              {/* Imagen del producto */}
              <div className="w-20 h-24 bg-[var(--background)] border border-gray-100 p-1 flex-shrink-0 flex items-center justify-center">
                <img src={thumbUrl} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
              </div>

              {/* Info y Acciones */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 mb-1 line-clamp-1">
                    {product.categories?.name || '---'}
                  </p>
                  <h3 className="text-sm font-medium text-[var(--brand-black)] leading-tight line-clamp-2">
                    {product.title}
                  </h3>
                </div>

                <div className="flex justify-between items-end mt-3">
                  <div>
                    <p className="text-sm font-light text-[var(--brand-black)]">Bs.{product.price?.toFixed(2)}</p>
                    {product.stock > 0 && (
                      <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--foreground)]/50 mt-0.5">
                        Stock: {product.stock}
                      </p>
                    )}
                  </div>

                  {/* Botones de acción (Celular) */}
                  <div className="flex gap-3">
                    <Link 
                      href={`/dashboard/productos/${product.id}`} 
                      className="text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] border border-[var(--brand-black)] px-3 py-1.5 hover:bg-[var(--brand-black)] hover:text-white transition-colors"
                    >
                      Editar
                    </Link>
                    <button 
                      onClick={() => handleDelete(product.id, product.slug)} 
                      className="text-[9px] font-bold uppercase tracking-[0.15em] text-red-600 border border-red-200 bg-red-50 px-3 py-1.5"
                    >
                      Borrar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* =========================================
          VISTA 2: COMPUTADORA (Tabla Elegante)
          ========================================= */}
      <div className="hidden md:block bg-white border border-[var(--accent-champagne)] shadow-sm">
        <table className="min-w-full divide-y divide-[var(--accent-champagne)]">
          <thead className="bg-[var(--background)]">
            <tr>
              <th className="px-6 py-4 text-left text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">Producto</th>
              <th className="px-6 py-4 text-left text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">Categoría</th>
              <th className="px-6 py-4 text-left text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">Precio</th>
              <th className="px-6 py-4 text-left text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">Stock</th>
              <th className="px-6 py-4 text-right text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[var(--accent-champagne)]/50">
            {products.map((product) => {
              const thumbUrl = product.product_images?.[0]?.cloudinary_url
                ? product.product_images[0].cloudinary_url.replace('/upload/', '/upload/c_thumb,w_100,g_face/')
                : '/placeholder.png';

              return (
                <tr key={product.id} className="hover:bg-[var(--accent-champagne)]/10 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-14 bg-white border border-gray-100 p-1 flex items-center justify-center flex-shrink-0">
                        <img src={thumbUrl} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
                      </div>
                      <span className="text-sm font-medium text-[var(--brand-black)] tracking-wide group-hover:text-[var(--accent-rose)] transition-colors">
                        {product.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--foreground)]/50">
                      {product.categories?.name || '---'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-light text-[var(--brand-black)]">
                    Bs.{product.price?.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {product.stock > 0 ? (
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--brand-black)]">
                        {product.stock} UNI.
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--accent-rose)] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-rose)]"></span> Agotado
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-4 items-center">
                      <Link 
                        href={`/dashboard/productos/${product.id}`} 
                        className="text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] hover:text-[var(--accent-rose)] transition-colors border-b border-transparent hover:border-[var(--accent-rose)] pb-0.5"
                      >
                        Editar
                      </Link>
                      <span className="text-[var(--accent-champagne)]">|</span>
                      <button 
                        onClick={() => handleDelete(product.id, product.slug)} 
                        className="text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--foreground)]/40 hover:text-red-600 transition-colors border-b border-transparent hover:border-red-600 pb-0.5"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}