'use client'

import { useState, useRef } from 'react'

interface ImageUploaderProps {
  onImagesChange: (files: File[]) => void
}

export function ImageUploader({ onImagesChange }: ImageUploaderProps) {
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    // Generar URLs temporales para previsualización
    const newPreviewUrls = files.map(file => URL.createObjectURL(file))
    setPreviewUrls(newPreviewUrls)
    
    // Enviar los archivos reales al componente padre
    onImagesChange(files)
  }

  const handleClear = () => {
    setPreviewUrls([])
    onImagesChange([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">Imágenes del Producto</label>
      
      <div className="flex items-center justify-center w-full">
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-500">
            <span className="font-semibold mb-1">Haz clic para subir imágenes</span>
            <span className="text-xs">PNG, JPG o WEBP (Máx. recomendación: 800x800px)</span>
          </div>
          <input 
            ref={fileInputRef}
            type="file" 
            name="images" 
            multiple 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileChange}
            required
          />
        </label>
      </div>

      {/* Grid de Previsualización */}
      {previewUrls.length > 0 && (
        <div className="bg-white p-4 border rounded-lg shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-gray-700">Imágenes seleccionadas ({previewUrls.length})</span>
            <button 
              type="button" 
              onClick={handleClear}
              className="text-xs text-red-600 hover:text-red-800 font-semibold"
            >
              Limpiar selección
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {previewUrls.map((url, index) => (
              <div key={index} className="relative aspect-square rounded-md overflow-hidden border border-gray-200">
                <img src={url} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                {index === 0 && (
                  <div className="absolute top-0 left-0 bg-black text-white text-[10px] px-2 py-1 uppercase font-bold w-full text-center bg-opacity-70">
                    Principal
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}