import { getDashboardStats } from '@/features/products/queries'

export default async function DashboardPage() {
  const stats = await getDashboardStats()

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Resumen de la Tienda</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-gray-500 text-sm font-medium uppercase tracking-wide">Total Productos</h2>
          <p className="text-4xl font-bold text-gray-900 mt-2">{stats.totalProducts}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-gray-500 text-sm font-medium uppercase tracking-wide">Total Categorías</h2>
          <p className="text-4xl font-bold text-gray-900 mt-2">{stats.totalCategories}</p>
        </div>
      </div>
    </div>
  )
}