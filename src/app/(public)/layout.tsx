import { Header } from '@/components/shared/Header'
import { Footer } from '@/components/shared/Footer'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden">
      
      <Header />

      <main className="flex-grow">
        {children}
      </main>

      <Footer />
      
    </div>
  )
}