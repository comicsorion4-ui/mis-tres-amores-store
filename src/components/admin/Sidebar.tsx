'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

const NAV_ITEMS = [
  { name: 'Resumen', path: '/dashboard', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  )},
  { name: 'Productos', path: '/dashboard/productos', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  )},
  { name: 'Categorías', path: '/dashboard/categorias', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
    </svg>
  )},
  { name: 'Hero Banner', path: '/dashboard/hero', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  )},
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  
  // Estado para controlar el menú en móviles
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <>
      {/* 1. HEADER MÓVIL (Solo visible en pantallas pequeñas) */}
      <div className="md:hidden flex items-center justify-between bg-white border-b border-[var(--accent-champagne)] p-4 sticky top-0 z-40 shadow-sm">
        <h2 className="text-xl font-serif italic text-[var(--brand-black)]">Mis tres amores</h2>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-[var(--brand-black)] p-1 focus:outline-none"
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* 2. OVERLAY OSCURO (Para cuando el menú está abierto en móvil) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 3. BARRA LATERAL (Deslizable en móvil, estática en PC) */}
      <aside className={`
        fixed md:sticky top-0 left-0 h-screen z-50 
        w-56 bg-white border-r border-[var(--accent-champagne)] p-4 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'} 
        md:translate-x-0 md:shadow-none
      `}>
        
        {/* LOGO (Solo visible en PC, porque en móvil ya está en el header) */}
        <div className="hidden md:block mb-10 text-center pt-4">
          <h2 className="text-2xl font-serif italic text-[var(--brand-black)] tracking-wide">
            Mis tres amores
          </h2>
          <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-[var(--foreground)]/40 mt-1">
            Admin Panel
          </p>
        </div>

        {/* LOGO MÓVIL (Dentro del menú deslizable) */}
        <div className="md:hidden mb-8 mt-2 pl-2">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--foreground)]/40">
            Menú Principal
          </p>
        </div>

        {/* NAVEGACIÓN PRINCIPAL */}
        <nav className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = item.path === '/dashboard' 
              ? pathname === '/dashboard' 
              : pathname.startsWith(item.path)

            return (
              <Link 
                key={item.path}
                href={item.path} 
                onClick={() => setIsOpen(false)} // Cierra el menú al hacer clic en celular
                className={`flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                  isActive 
                    ? 'bg-[var(--brand-black)] text-white shadow-md' 
                    : 'text-[var(--foreground)]/60 hover:bg-[var(--accent-champagne)]/30 hover:text-[var(--brand-black)]'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* ACCIONES AL FINAL */}
        <div className="mt-auto flex flex-col gap-2 border-t border-[var(--accent-champagne)] pt-6 pb-4">
          
          <Link 
            href="/" 
            target="_blank"
            className="flex items-center justify-center gap-2 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--brand-black)] border border-[var(--brand-black)] hover:bg-[var(--brand-black)] hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
            Ver Tienda Viva
          </Link>
          
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-red-700 bg-red-50 hover:bg-red-100 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
            Cerrar Sesión
          </button>

        </div>
      </aside>
    </>
  )
}