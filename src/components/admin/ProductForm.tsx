'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createProduct } from '@/features/products/actions'

interface ProductFormProps {
  categories: any[]
}

export function ProductForm({ categories }: ProductFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // ESTADOS PARA LAS IMÁGENES
  const [imageFiles, setImageFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      setImageFiles(prev => [...prev, ...filesArray])
      
      const newPreviews = filesArray.map(file => URL.createObjectURL(file))
      setPreviews(prev => [...prev, ...newPreviews])
    }
  }

  const removeImage = (index: number) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index))
    setPreviews(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    
    // Limpiamos las imágenes previas del formData si existieran y añadimos las del estado
    formData.delete('images') 
    imageFiles.forEach((file) => {
      formData.append('images', file)
    })

    try {
      await createProduct(formData)
      router.push('/dashboard/productos')
      router.refresh()
    } catch (error) {
      alert('Error al crear la pieza.')
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
      
      {/* COLUMNA IZQUIERDA: GESTIÓN DE FOTOS */}
      <div className="w-full lg:w-1/2 space-y-6">
        <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] border-b border-[var(--accent-champagne)] pb-2">
          Galería de la Pieza
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
          {/* Previsualizaciones */}
          {previews.map((url, idx) => (
            <div key={idx} className="relative aspect-[4/5] bg-white border border-[var(--accent-champagne)] group">
              <img src={url} alt="Vista previa" className="w-full h-full object-contain mix-blend-multiply p-2" />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-2 right-2 bg-black text-white w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs"
              >
                ×
              </button>
              {idx === 0 && (
                <span className="absolute bottom-2 left-2 bg-[var(--brand-black)] text-white text-[7px] uppercase tracking-widest px-2 py-0.5">Principal</span>
              )}
            </div>
          ))}

          {/* Botón de Carga */}
          <label className="aspect-[4/5] border border-dashed border-[var(--accent-champagne)] hover:border-[var(--brand-black)] flex flex-col items-center justify-center cursor-pointer transition-all bg-white/50 hover:bg-white group">
            <span className="text-2xl text-[var(--accent-champagne)] group-hover:text-[var(--brand-black)]">+</span>
            <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--foreground)]/40 group-hover:text-[var(--brand-black)] mt-2">Cargar Fotos</span>
            <input type="file" name="images" multiple accept="image/*" className="hidden" onChange={handleFileSelect} />
          </label>
        </div>
        <p className="text-[9px] text-[var(--foreground)]/40 italic">* La primera imagen será la portada del producto.</p>
      </div>

      {/* COLUMNA DERECHA: CAMPOS DE TEXTO */}
      <div className="w-full lg:w-1/2 flex flex-col space-y-8 bg-white p-6 md:p-10 border border-[var(--accent-champagne)] shadow-sm">
        
        {/* Título */}
        <div>
          <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">Nombre del Producto</label>
          <input 
            name="title" 
            required 
            placeholder="Ej: Conjunto Seda 'Aura'"
            className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors" 
          />
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">Colección / Categoría</label>
          <select 
            name="category_id" 
            required
            className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors cursor-pointer"
          >
            <option value="">Seleccionar colección...</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Precio y Stock */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">Precio (Bs.)</label>
            <input 
              name="price" 
              type="number" 
              step="0.01" 
              required
              className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors" 
            />
          </div>
          <div>
            <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">Stock Inicial</label>
            <input 
              name="stock" 
              type="number" 
              required
              className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors" 
            />
          </div>
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">Descripción de la Pieza</label>
          <textarea 
            name="description" 
            rows={4} 
            className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors resize-none" 
          />
        </div>

        {/* Botón de Envío */}
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full mt-4 bg-[var(--brand-black)] text-white py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-all duration-300 disabled:opacity-50"
        >
          {isSubmitting ? 'Registrando en Inventario...' : 'Publicar Producto'}
        </button>
      </div>

    </form>
  )
}