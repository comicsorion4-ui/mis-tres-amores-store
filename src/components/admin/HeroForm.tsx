'use client'

import { useState } from 'react'
import { createHeroImage } from '@/features/products/actions'

export function HeroForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      setImageFile(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const removeImage = () => {
    setImageFile(null)
    setPreview(null)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // 1. Guardamos el formulario en una variable antes de que React lo borre
    const form = e.currentTarget
    const formData = new FormData(form)
    
    // 2. Inyectamos la imagen manualmente
    if (imageFile) {
      formData.delete('image')
      formData.append('image', imageFile)
    }

    try {
      await createHeroImage(formData)
      // 3. Usamos la variable guardada para limpiar el formulario
      form.reset()
      removeImage()
    } catch (error) {
      alert('Error al subir la portada.')
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      
      {/* Texto Superpuesto */}
      <div>
        <label htmlFor="title_overlay" className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2">
          Título de Campaña (Opcional)
        </label>
        <input
          type="text"
          id="title_overlay"
          name="title_overlay"
          placeholder="Ej: Elegancia en cada detalle"
          className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors placeholder:text-[var(--foreground)]/30"
        />
      </div>
      
      {/* Selector de Imagen con Previsualización */}
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-3">
          Imagen de Fondo
        </label>
        
        {preview ? (
          <div className="relative aspect-video bg-[var(--background)] border border-[var(--accent-champagne)] group">
            <img src={preview} alt="Vista previa" className="w-full h-full object-cover mix-blend-multiply p-1" />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 bg-black text-white w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs shadow-lg"
            >
              ×
            </button>
            <span className="absolute bottom-2 left-2 bg-[var(--brand-black)] text-white text-[7px] uppercase tracking-widest px-2 py-0.5">
              Lista para subir
            </span>
          </div>
        ) : (
          <label className="aspect-video border border-dashed border-[var(--accent-champagne)] hover:border-[var(--brand-black)] flex flex-col items-center justify-center cursor-pointer transition-all bg-[var(--background)]/50 hover:bg-white group">
            <span className="text-2xl text-[var(--accent-champagne)] group-hover:text-[var(--brand-black)] transition-colors">+</span>
            <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--foreground)]/40 group-hover:text-[var(--brand-black)] mt-2">
              Seleccionar Archivo
            </span>
            <input 
              type="file" 
              name="image" 
              accept="image/*" 
              required
              className="hidden" 
              onChange={handleFileSelect} 
            />
          </label>
        )}
      </div>

      {/* Botón de Envío */}
      <button 
        type="submit" 
        disabled={isSubmitting || !imageFile}
        className="w-full bg-[var(--brand-black)] text-white py-3.5 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
      >
        {isSubmitting ? 'Subiendo Portada...' : 'Publicar en Portada'}
      </button>
      
    </form>
  )
}