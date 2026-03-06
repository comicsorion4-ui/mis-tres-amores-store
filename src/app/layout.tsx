import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  icons: {
    icon: '/icon.png', // Usa tu logo que ya existe en la carpeta public
    apple: '/icon.png', // Para cuando tus clientas lo guarden como app en su iPhone
  },
  title: 'Mis tres amores | Boutique de Lencería y Corsetería',
  description: 'Tu tienda de ropa online',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-white text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  )
}