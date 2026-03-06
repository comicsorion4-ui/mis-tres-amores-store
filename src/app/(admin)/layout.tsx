export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Aquí más adelante agregaremos el Sidebar de navegación del panel */}
      <main >
        {children}
      </main>
    </div>
  )
}