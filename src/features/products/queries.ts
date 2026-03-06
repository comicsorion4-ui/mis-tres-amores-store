import { createClient } from '@/lib/supabase/server'

// Obtener todas las categorías
export async function getCategories() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error('Error al cargar categorías: ' + error.message)
  return data
}

// Obtener todos los productos con sus categorías e imagen principal
export async function getAdminProducts() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (name),
      product_images (cloudinary_url)
    `)
    .order('created_at', { ascending: false })

  if (error) throw new Error('Error al cargar productos: ' + error.message)
  return data
}

// Obtener estadísticas rápidas para el Dashboard
export async function getDashboardStats() {
  const supabase = await createClient()
  
  const [productsRes, categoriesRes] = await Promise.all([
    supabase.from('products').select('id', { count: 'exact', head: true }),
    supabase.from('categories').select('id', { count: 'exact', head: true })
  ])

  return {
    totalProducts: productsRes.count || 0,
    totalCategories: categoriesRes.count || 0
  }
}

// =============================
// HERO IMAGES
// =============================
export async function getHeroImages() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('hero_images')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw new Error('Error al cargar imágenes del hero: ' + error.message)
  return data
}


// =============================
// CONSULTAS PÚBLICAS (STOREFRONT)
// =============================

export async function getPublicFeaturedProducts() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (name),
      product_images (cloudinary_url)
    `)
    .eq('is_featured', true) // Solo los destacados
    .order('created_at', { ascending: false })
    .limit(8) // Máximo 8 para no saturar el inicio

  if (error) throw new Error('Error al cargar productos destacados: ' + error.message)
  return data
}

// =============================
// CATÁLOGO Y DETALLE (STOREFRONT)
// =============================

export async function getPublicProducts(searchParams?: { q?: string; category?: string }) {
  const supabase = await createClient()
  
  // Empezamos la consulta base
  let query = supabase
    .from('products')
    .select(`
      *,
      categories!inner (name, slug),
      product_images (cloudinary_url)
    `)
    .order('created_at', { ascending: false })

  // Si el usuario buscó algo en la barra de búsqueda
  if (searchParams?.q) {
    query = query.ilike('title', `%${searchParams?.q}%`)
  }
  
  // Si el usuario hizo clic en un filtro de categoría
  if (searchParams?.category) {
    query = query.eq('categories.slug', searchParams?.category)
  }

  const { data, error } = await query
  if (error) throw new Error('Error al cargar productos: ' + error.message)
  return data
}

export async function getProductBySlug(slug: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (name, slug),
      product_images (cloudinary_url, is_primary)
    `)
    .eq('slug', slug)
    .single()

  if (error) return null // Retornamos null si no existe para mostrar un 404
  return data
}