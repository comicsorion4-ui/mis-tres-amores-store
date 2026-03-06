'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/features/cart/store'

export function CartSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const { items, removeItem, updateQuantity, getTotal } = useCartStore()

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)

  // ==========================================
  // LA MAGIA DE WHATSAPP AÑADIDA AQUÍ
  // ==========================================
  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return

    // Reemplaza con el número de la tienda (Código 591 para Bolivia)
    const phoneNumber = "59170000000" 
    
    // Armamos el mensaje
    let message = "Hola *Mis tres amores* ✧, me encantaría realizar el siguiente pedido:\n\n"
    
    items.forEach((item) => {
      message += `▪️ ${item.quantity}x ${item.title} - $${(item.price * item.quantity).toFixed(2)}\n`
    })

    // Usamos tu función getTotal() que ya funciona perfecto
    message += `\n*Total a pagar:* $${getTotal().toFixed(2)}\n\n`
    message += "Quedo atenta/o a los detalles para el pago y el envío. ¡Muchas gracias! ✨"

    // Convertimos el texto para que la URL lo entienda
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    
    // Abre WhatsApp en una pestaña nueva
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

      {isOpen && <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60]" onClick={() => setIsOpen(false)} />}

      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-[70] transform transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--accent-champagne)]">
          <h2 className="text-lg font-serif italic tracking-wide">Tu Bolsa</h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-400">×</button>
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
                      {/* REDUCIR CANTIDAD */}
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 text-gray-400 hover:text-black"
                      >
                        -
                      </button>
                      
                      <span className="px-2 text-[10px] font-bold min-w-[1.5rem] text-center">
                        {item.quantity}
                      </span>

                      {/* AUMENTAR CANTIDAD CON VALIDACIÓN DE STOCK */}
                      <button 
                        disabled={item.quantity >= item.stock}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className={`px-2 py-1 transition-colors ${
                          item.quantity >= item.stock 
                            ? 'opacity-20 cursor-not-allowed' 
                            : 'text-gray-400 hover:text-black'
                        }`}
                        title={item.quantity >= item.stock ? "Stock máximo alcanzado" : ""}
                      >
                        +
                      </button>
                    </div>
                    <p className="text-xs font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  {/* Aviso pequeño de stock si llega al límite */}
                  {item.quantity >= item.stock && (
                    <p className="text-[8px] text-[var(--accent-rose)] font-bold uppercase tracking-tighter mt-1">
                      Máximo stock disponible
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER (Subtotal y Pago) */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[var(--accent-champagne)] bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total</span>
              <span className="text-lg font-bold">${getTotal().toFixed(2)}</span>
            </div>
            
            {/* EL BOTÓN NUEVO DE WHATSAPP (Mantiene tu diseño base pero le suma el ícono y el hover verde) */}
            <button 
              onClick={handleWhatsAppCheckout}
              className="w-full flex justify-center items-center gap-3 py-4 bg-[var(--brand-black)] text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#25D366] transition-all shadow-lg group"
            >
              <span>Pedir por WhatsApp</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="transform group-hover:scale-110 transition-transform">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </>
  )
}