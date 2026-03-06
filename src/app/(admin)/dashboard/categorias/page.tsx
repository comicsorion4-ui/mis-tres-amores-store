import { getCategories } from '@/features/products/queries'
import { createCategory, deleteCategory } from '@/features/products/actions'

export default async function CategoriasPage() {
  const categorias = await getCategories()

  return (
    <div className="w-full max-w-6xl mx-auto pb-12 px-4 md:px-0">
      
      {/* CABECERA EDITORIAL */}
      <div className="mb-10 border-b border-[var(--accent-champagne)] pb-4">
        <h1 className="text-3xl md:text-4xl font-serif italic text-[var(--brand-black)] tracking-wide">
          Colecciones
        </h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40 mt-2">
          Gestión de Categorías ({categorias?.length || 0})
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
        
        {/* ========================= */}
        {/* FORMULARIO CREAR CATEGORÍA (Estilo Minimalista) */}
        {/* ========================= */}
        <div className="lg:col-span-1 sticky top-6">
          <div className="bg-white p-6 md:p-8 border border-[var(--accent-champagne)] shadow-sm">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-6 border-b border-[var(--accent-champagne)] pb-2">
              Nueva Colección
            </h2>

            <form action={createCategory} className="flex flex-col gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brand-black)] mb-2"
                >
                  Nombre de la Colección
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Ej: Lencería de Autor"
                  className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] font-light transition-colors placeholder:text-[var(--foreground)]/30"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[var(--brand-black)] text-white py-3.5 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-colors duration-300 shadow-sm"
              >
                Crear Colección
              </button>
            </form>
          </div>
        </div>

        {/* ========================= */}
        {/* LISTADO DE CATEGORÍAS (Estilo Tabla Elegante) */}
        {/* ========================= */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-[var(--accent-champagne)] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[var(--accent-champagne)]">
                
                <thead className="bg-[var(--background)]">
                  <tr>
                    <th className="px-6 py-4 text-left text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">
                      Nombre
                    </th>
                    <th className="px-6 py-4 text-left text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50 hidden sm:table-cell">
                      Identificador (Slug)
                    </th>
                    <th className="px-6 py-4 text-right text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/50">
                      Acciones
                    </th>
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-[var(--accent-champagne)]/50">
                  {categorias?.map((cat) => (
                    <tr key={cat.id} className="hover:bg-[var(--accent-champagne)]/10 transition-colors group">
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-[var(--brand-black)] tracking-wide group-hover:text-[var(--accent-rose)] transition-colors">
                          {cat.name}
                        </span>
                      </td>

                      {/* Ocultamos el slug en móviles muy pequeños para ahorrar espacio */}
                      <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                        <span className="text-[10px] font-light tracking-widest text-[var(--foreground)]/50">
                          /{cat.slug}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <form action={deleteCategory}>
                          <input
                            type="hidden"
                            name="id"
                            value={cat.id}
                          />
                          <button
                            type="submit"
                            className="text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--foreground)]/40 hover:text-red-600 transition-colors border-b border-transparent hover:border-red-600 pb-0.5"
                          >
                            Eliminar
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))}

                  {/* ESTADO VACÍO ELEGANTE */}
                  {(!categorias || categorias.length === 0) && (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-6 py-16 text-center text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/40"
                      >
                        El catálogo de colecciones está vacío.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  )
}