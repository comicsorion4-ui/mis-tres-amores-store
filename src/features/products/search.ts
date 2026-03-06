'use server'

import { createClient } from '@/lib/supabase/server'

export async function getLiveSearchResults(searchTerm: string) {
  if (!searchTerm) return []
  
  const supabase = await createClient()
  
  // Buscamos productos que coincidan con lo que el usuario escribe
  const { data, error } = await supabase
    .from('products')
    // Traemos solo lo necesario para que sea ultra rápido
    .select('id, title, price, slug') 
    .ilike('title', `%${searchTerm}%`)
    .limit(5) // Solo mostramos los mejores 5 resultados en el desplegable

  if (error) {
    console.error('Error en búsqueda en vivo:', error)
    return []
  }
  
  return data
}