import { CartItem } from './store'

// ⚠️ REEMPLAZA ESTE NÚMERO (Código de país + número, sin el +)
const ADMIN_PHONE_NUMBER = '59100000000' 

export function generateWhatsAppLink(items: CartItem[], total: number) {
  let message = '👋 ¡Hola! Me gustaría realizar el siguiente pedido:\n\n'
  
  items.forEach((item) => {
    message += `▪️ ${item.quantity}x ${item.title} - $${(item.price * item.quantity).toFixed(2)}\n`
  })
  
  message += `\n💰 *Total estimado: $${total.toFixed(2)}*\n\n`
  message += 'Por favor, confírmame la disponibilidad. ¡Gracias!'

  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${ADMIN_PHONE_NUMBER}?text=${encodedMessage}`
}