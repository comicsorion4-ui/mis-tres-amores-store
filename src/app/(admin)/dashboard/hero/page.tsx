import { getHeroImages } from '@/features/products/queries'
import { deleteHeroImage } from '@/features/products/actions'
import { HeroForm } from '@/components/admin/HeroForm'

export default async function HeroPage() {
  const heroImages = await getHeroImages()

  return (
    <div className="w-full max-w-6xl mx-auto pb-12 px-4 md:px-0">
      
      {/* CABECERA EDITORIAL */}
      <div className="mb-10 border-b border-[var(--accent-champagne)] pb-4">
        <h1 className="text-3xl md:text-4xl font-serif italic text-[var(--brand-black)] tracking-wide">
          Hero Banner
        </h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 mt-2">
          Gestión de Portadas Principales
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
        
        {/* COLUMNA IZQUIERDA: FORMULARIO */}
        <div className="lg:col-span-1 sticky top-6">
          <div className="bg-white p-6 md:p-8 border border-[var(--accent-champagne)] shadow-sm">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-6 border-b border-[var(--accent-champagne)] pb-2">
              Nueva Portada
            </h2>
            
            <HeroForm />

          </div>
        </div>

        {/* COLUMNA DERECHA: GALERÍA DE PORTADAS */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-[var(--accent-champagne)] shadow-sm p-6 md:p-8">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-6 border-b border-[var(--accent-champagne)] pb-2">
              Portadas Activas
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {heroImages?.map((img) => (
                <div key={img.id} className="relative group bg-[var(--background)] border border-[var(--accent-champagne)] aspect-video overflow-hidden">
                  <img 
                    src={img.cloudinary_url} 
                    alt={img.title_overlay || 'Hero Image'} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {img.title_overlay && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
                      <h3 className="text-white font-serif italic text-lg md:text-xl text-center px-4 leading-tight drop-shadow-md">
                        {img.title_overlay}
                      </h3>
                    </div>
                  )}
                  
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                    <form action={deleteHeroImage}>
                      <input type="hidden" name="id" value={img.id} />
                      <input type="hidden" name="public_id" value={img.cloudinary_public_id} />
                      <button 
                        type="submit"
                        className="bg-white/90 hover:bg-[var(--accent-rose)] text-[var(--brand-black)] hover:text-white p-2.5 shadow-xl transition-colors border border-[var(--accent-champagne)]"
                        title="Eliminar portada"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </form>
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <span className="text-[7px] font-bold uppercase tracking-[0.2em] bg-white/90 text-[var(--brand-black)] px-2 py-1 border border-[var(--accent-champagne)]">
                      Activa
                    </span>
                  </div>
                </div>
              ))}
              
              {(!heroImages || heroImages.length === 0) && (
                <div className="col-span-full py-16 text-center border border-dashed border-[var(--accent-champagne)] bg-[var(--background)]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/40">
                    Tu escaparate principal está vacío.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}