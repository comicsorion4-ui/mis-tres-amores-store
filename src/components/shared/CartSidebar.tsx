'use client'

import { useState, useEffect } from 'react' // 1. Importamos useEffect
import Link from 'next/link'
import { useCartStore } from '@/features/cart/store'

export function CartSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const { items, removeItem, updateQuantity, getTotal } = useCartStore()

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

  // ==========================================
  // LÓGICA PARA EL BOTÓN "ATRÁS"
  // ==========================================
  useEffect(() => {
    const handleBack = () => {
      if (isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      // Cuando se abre, añadimos un estado ficticio al historial
      window.history.pushState({ drawerOpen: true }, '');
      // Escuchamos el botón de atrás
      window.addEventListener('popstate', handleBack);
    } else {
      // Si se cierra manualmente (botón X), limpiamos el evento
      window.removeEventListener('popstate', handleBack);
    }

    return () => window.removeEventListener('popstate', handleBack);
  }, [isOpen]);

  // Función para cerrar manualmente y limpiar el historial
  const closeSidebar = () => {
    if (isOpen) {
      setIsOpen(false);
      // Si el usuario cierra con la "X", quitamos el estado extra del historial
      if (window.history.state?.drawerOpen) {
        window.history.back();
      }
    }
  };

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return
    let message = "Hola *Mis tres amores* ✧, me encantaría realizar el siguiente pedido:\n\n"
    items.forEach((item) => {
      message += `▪️ ${item.quantity}x ${item.title} - $${(item.price * item.quantity).toFixed(2)}\n`
    })
    message += `\n*Total a pagar:* $${getTotal().toFixed(2)}\n\n`
    message += "Quedo atenta/o a los detalles para el pago y el envío. ¡Muchas gracias! ✨"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <>
      {/* BOTÓN DEL HEADER */}
      <button onClick={() => setIsOpen(true)} className="relative p-2 text-[var(--brand-black)]">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        {totalItems > 0 && <span className="absolute top-0 right-0 px-1.5 py-0.5 text-[8px] font-bold text-white bg-[var(--accent-rose)] rounded-full">{totalItems}</span>}
      </button>

      {/* Actualizamos el onClick para usar closeSidebar */}
      {isOpen && <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60]" onClick={closeSidebar} />}

      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-[70] transform transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--accent-champagne)]">
          <h2 className="text-lg font-serif italic tracking-wide">Tu Bolsa</h2>
          {/* Actualizamos el onClick para usar closeSidebar */}
          <button onClick={closeSidebar} className="text-gray-400 text-2xl">×</button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-[#fafafa]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-40">
              <p className="text-[10px] uppercase tracking-widest">Bolsa vacía</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-6 border-b border-[var(--accent-champagne)] last:border-0">
                <div className="w-20 h-24 bg-white border border-gray-100 p-1">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                
                <div className="flex flex-col flex-grow justify-between">
                  <div className="flex justify-between items-start">
                    <h3 className="text-[10px] font-bold uppercase tracking-wide line-clamp-1">{item.title}</h3>
                    <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-200 bg-white">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-gray-400 hover:text-black">-</button>
                      <span className="px-2 text-[10px] font-bold min-w-[1.5rem] text-center">{item.quantity}</span>
                      <button 
                        disabled={item.quantity >= item.stock}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className={`px-2 py-1 transition-colors ${item.quantity >= item.stock ? 'opacity-20 cursor-not-allowed' : 'text-gray-400 hover:text-black'}`}
                      >
                        +
                      </button>
                    </div>
                    <p className="text-xs font-bold">Bs. {(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[var(--accent-champagne)] bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total</span>
              <span className="text-lg font-bold">Bs. {getTotal().toFixed(2)}</span>
            </div>
            <button 
              onClick={handleWhatsAppCheckout}
              className="w-full flex justify-center items-center gap-3 py-4 bg-[var(--brand-black)] text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#25D366] transition-all shadow-lg group"
            >
              <span>Pedir por WhatsApp</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="transform group-hover:scale-110 transition-transform">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326z"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </>
  )
}