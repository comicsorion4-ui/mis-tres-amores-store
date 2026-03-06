import { Sidebar } from '@/components/admin/Sidebar'
import { AutoLogout } from '@/components/admin/AutoLogout'

export const dynamic = 'force-dynamic'; // 👈 ESTA LÍNEA ES LA SALVACIÓN
export const revalidate = 0;


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    /* flex-col para móvil (apilado), md:flex-row para compu (lado a lado) */
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      
      <AutoLogout />
      <Sidebar />
      
      {/* p-4 en celular, md:p-8 en compu para que respire bien según la pantalla */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        {children}
      </main>
      
    </div>
  )
}