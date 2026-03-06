import { getPublicProducts, getCategories } from "@/features/products/queries";
import { ProductCard } from "@/components/shared/ProductCard";
import { FiltersPanel } from "@/components/shared/FiltersPanel";
import Link from "next/link";

export const dynamic = 'force-dynamic'; // 👈 ESTA LÍNEA ES LA SALVACIÓN
export const revalidate = 0;


// Definimos cuántos productos queremos por página
const ITEMS_PER_PAGE = 20;

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q;
  const category = params.category;

  // Convertimos el parámetro 'page' a número, por defecto es 1
  const currentPage = Number(params.page) || 1;

  const [productos, categorias] = await Promise.all([
    getPublicProducts({ q, category }),
    getCategories(),
  ]);

  const activeCategoryName = categorias?.find((c) => c.slug === category)?.name;

  // LÓGICA DE PAGINACIÓN
  const totalItems = productos?.length || 0;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  // Cortamos el array de productos para mostrar solo los de la página actual
  const paginatedProducts = productos?.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-10">
        {/* TÍTULO COMPACTO */}
        <div className="mb-8 border-b border-gray-100 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div className="space-y-0.5">
            <h1 className="text-2xl md:text-3xl font-serif italic text-[var(--brand-black)] tracking-tight">
              {activeCategoryName || "Catálogo General"}
            </h1>
            <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--foreground)]/40 font-bold">
              Total: {totalItems} Piezas — Página {currentPage} de{" "}
              {totalPages || 1}
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 lg:gap-8">
          <aside className="w-full md:w-52 flex-shrink-0">
            <FiltersPanel categorias={categorias} currentCategory={category} />
          </aside>

          <main className="flex-1">
            {paginatedProducts && paginatedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-10">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* SECCIÓN DE PAGINACIÓN REDISEÑADA */}
                {totalPages > 1 && (
                  <nav className="mt-20 flex flex-col items-center gap-6 border-t border-[var(--accent-champagne)] pt-10">
                    <div className="flex items-center gap-2">
                      {/* Botón Flecha Izquierda */}
                      <Link
                        href={`/productos?${category ? `category=${category}&` : ""}${q ? `q=${q}&` : ""}page=${currentPage - 1}`}
                        className={`w-10 h-10 flex items-center justify-center border border-[var(--accent-champagne)] transition-all ${
                          currentPage <= 1
                            ? "opacity-20 pointer-events-none"
                            : "hover:border-[var(--brand-black)] text-[var(--brand-black)]"
                        }`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-3 h-3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 19.5L8.25 12l7.5-7.5"
                          />
                        </svg>
                      </Link>

                      {/* Números de Página */}
                      <div className="flex items-center gap-1 mx-2">
                        {Array.from(
                          { length: totalPages },
                          (_, i) => i + 1,
                        ).map((pageNum) => {
                          const isActive = pageNum === currentPage;
                          return (
                            <Link
                              key={pageNum}
                              href={`/productos?${category ? `category=${category}&` : ""}${q ? `q=${q}&` : ""}page=${pageNum}`}
                              className={`w-10 h-10 flex items-center justify-center text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                                isActive
                                  ? "bg-[var(--brand-black)] text-white shadow-lg scale-110"
                                  : "text-[var(--foreground)]/40 hover:text-[var(--brand-black)] hover:bg-[var(--accent-champagne)]/20"
                              }`}
                            >
                              {pageNum.toString().padStart(2, "0")}
                            </Link>
                          );
                        })}
                      </div>

                      {/* Botón Flecha Derecha */}
                      <Link
                        href={`/productos?${category ? `category=${category}&` : ""}${q ? `q=${q}&` : ""}page=${currentPage + 1}`}
                        className={`w-10 h-10 flex items-center justify-center border border-[var(--accent-champagne)] transition-all ${
                          currentPage >= totalPages
                            ? "opacity-20 pointer-events-none"
                            : "hover:border-[var(--brand-black)] text-[var(--brand-black)]"
                        }`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-3 h-3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8.25 4.5l7.5 7.5-7.5 7.5"
                          />
                        </svg>
                      </Link>
                    </div>

                    {/* Indicador de Texto Inferior */}
                    <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-[var(--foreground)]/30">
                      Mostrando página {currentPage} de {totalPages}
                    </p>
                  </nav>
                )}
              </>
            ) : (
              <div className="py-16 text-center border border-dashed border-[var(--accent-champagne)]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                  Sin piezas disponibles
                </p>
                <Link
                  href="/productos"
                  className="inline-block mt-4 text-[10px] font-bold border-b border-black pb-1"
                >
                  Ver Todo
                </Link>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
