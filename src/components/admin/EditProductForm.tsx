'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { updateProductAction } from '@/features/products/actions' 

export default function EditProductForm({ product }: { product: any }) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // ESTADOS PARA LAS IMÁGENES
  const [existingImages, setExistingImages] = useState(product.product_images || [])
  const [deletedImageIds, setDeletedImageIds] = useState<string[]>([])
  const [newImageFiles, setNewImageFiles] = useState<File[]>([])
  const [newImagePreviews, setNewImagePreviews] = useState<string[]>([])

  // Marcar imagen antigua para borrar
  const handleDeleteExisting = (imageId: string) => {
    setDeletedImageIds([...deletedImageIds, imageId])
    setExistingImages(existingImages.filter((img: any) => img.id !== imageId))
  }

  // Manejar selección de nuevas imágenes
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      setNewImageFiles(prev => [...prev, ...filesArray])
      
      const previews = filesArray.map(file => URL.createObjectURL(file))
      setNewImagePreviews(prev => [...prev, ...previews])
    }
  }

  // Quitar imagen nueva de la previsualización
  const handleRemoveNewImage = (index: number) => {
    setNewImageFiles(prev => prev.filter((_, i) => i !== index))
    setNewImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  // Enviar el formulario a la Server Action
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    
    // Adjuntamos IDs de imágenes a borrar
    formData.append('deleted_images', deletedImageIds.join(','))
    
    // Adjuntamos los archivos nuevos
    newImageFiles.forEach((file) => {
      formData.append('new_images', file)
    })

    try {
      await updateProductAction(formData)
      router.push('/dashboard/productos')
      router.refresh()
    } catch (error) {
      alert('Hubo un error al actualizar la pieza.')
      console.error(error)
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">
      
      {/* COLUMNA IZQUIERDA: GALERÍA DE IMÁGENES */}
      <div className="w-full md:w-5/12 lg:w-1/2 space-y-6">
        <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] border-b border-[var(--accent-champagne)] pb-2">
          Galería Fotográfica
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          
          {/* Imágenes Existentes */}
          {existingImages.map((img: any) => (
            <div key={img.id} className="relative aspect-[4/5] bg-white border border-[var(--accent-champagne)] group">
              <img 
                src={img.cloudinary_url} 
                alt="Product image" 
                className="w-full h-full object-contain mix-blend-multiply p-2"
              />
              <button
                type="button"
                onClick={() => handleDeleteExisting(img.id)}
                className="absolute top-2 right-2 bg-red-50 text-red-600 border border-red-200 w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                title="Eliminar imagen"
              >
                ×
              </button>
            </div>
          ))}

          {/* Previsualizaciones Nuevas */}
          {newImagePreviews.map((preview, idx) => (
            <div key={idx} className="relative aspect-[4/5] bg-white border border-[var(--brand-black)] shadow-sm group">
              <span className="absolute top-2 left-2 bg-[var(--brand-black)] text-white text-[8px] uppercase tracking-widest px-2 py-0.5 z-10">Nuevo</span>
              <img 
                src={preview} 
                alt="New preview" 
                className="w-full h-full object-contain mix-blend-multiply p-2"
              />
              <button
                type="button"
                onClick={() => handleRemoveNewImage(idx)}
                className="absolute top-2 right-2 bg-black/50 text-white w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ×
              </button>
            </div>
          ))}

          {/* Botón Subir */}
          <label className="aspect-[4/5] border border-dashed border-[var(--accent-champagne)] hover:border-[var(--brand-black)] flex flex-col items-center justify-center cursor-pointer transition-colors bg-white/50 hover:bg-white group">
            <span className="text-2xl text-[var(--accent-champagne)] group-hover:text-[var(--brand-black)] transition-colors">+</span>
            <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--foreground)]/40 group-hover:text-[var(--brand-black)] mt-2">Añadir foto</span>
            <input 
              type="file" 
              accept="image/*" 
              multiple 
              className="hidden" 
              onChange={handleFileSelect}
            />
          </label>
        </div>
      </div>

      {/* COLUMNA DERECHA: INFORMACIÓN DEL PRODUCTO */}
      <div className="w-full md:w-7/12 lg:w-1/2 flex flex-col space-y-8 bg-white p-6 md:p-8 border border-[var(--accent-champagne)] shadow-sm">
        
        <input type="hidden" name="id" value={product.id} />

        <div>
          <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">
            Nombre de la Pieza
          </label>
          <input 
            name="title" 
            defaultValue={product.title} 
            required
            className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors" 
          />
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">
              Precio (Bs.)
            </label>
            <input 
              name="price" 
              type="number" 
              step="0.01" 
              defaultValue={product.price} 
              required
              className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors" 
            />
          </div>
          <div>
            <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">
              Unidades en Stock
            </label>
            <input 
              name="stock" 
              type="number" 
              defaultValue={product.stock} 
              required
              className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors" 
            />
          </div>
        </div>

        <div>
          <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">
            Descripción Detallada
          </label>
          <textarea 
            name="description" 
            rows={5} 
            defaultValue={product.description || ''} 
            className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors resize-none" 
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full mt-4 bg-[var(--brand-black)] text-white py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Actualizando Catálogo...' : 'Guardar Cambios'}
        </button>
      </div>

    </form>
  )
}