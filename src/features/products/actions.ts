'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { 
  uploadImageToCloudinary, 
  deleteProductFolderFromCloudinary,
  deleteImageFromCloudinary // <-- Importación añadida para borrar imágenes sueltas
} from '../cloudinary/services'

// =============================
// CATEGORÍAS
// =============================

export async function createCategory(formData: FormData) {
  const name = formData.get('name') as string

  if (!name) {
    throw new Error('El nombre es obligatorio')
  }

  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

  const supabase = await createClient()

  const { error } = await supabase
    .from('categories')
    .insert([{ name, slug }])

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/dashboard/categorias')
}

export async function deleteCategory(formData: FormData) {
  const id = formData.get('id') as string

  if (!id) {
    throw new Error('ID inválido')
  }

  const supabase = await createClient()

  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/dashboard/categorias')
}

// =============================
// PRODUCTOS
// =============================

export async function createProduct(formData: FormData) {
  const supabase = await createClient()

  const title = formData.get('title') as string
  const category_id = formData.get('category_id') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const stock = parseInt(formData.get('stock') as string)
  const is_featured = formData.get('is_featured') === 'true'

  if (!title) {
    throw new Error('El título es obligatorio')
  }

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

  const { data: product, error: productError } = await supabase
    .from('products')
    .insert([
      {
        title,
        slug,
        category_id,
        description,
        price,
        stock,
        is_featured,
      },
    ])
    .select()
    .single()

  if (productError) {
    throw new Error(productError.message)
  }

  const imageFiles = formData.getAll('images') as File[]

  if (imageFiles.length > 0 && imageFiles[0].size > 0) {
    try {
      for (let i = 0; i < imageFiles.length; i++) {
        const uploadResult = await uploadImageToCloudinary(
          imageFiles[i],
          slug
        )

        await supabase.from('product_images').insert([
          {
            product_id: product.id,
            cloudinary_url: uploadResult.secure_url,
            cloudinary_public_id: uploadResult.public_id,
            is_primary: i === 0,
          },
        ])
      }
    } catch (error) {
      throw new Error(
        'El producto se creó, pero hubo un error subiendo las imágenes.'
      )
    }
  }

  revalidatePath('/dashboard/productos')
}

// NUEVA FUNCIÓN: Actualizar Producto e Imágenes
export async function updateProductAction(formData: FormData) {
  const supabase = await createClient()

  // 1. Extraemos los datos básicos
  const id = formData.get('id') as string
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const stock = parseInt(formData.get('stock') as string)

  if (!id || !title) {
    throw new Error('Faltan datos obligatorios')
  }

  // 2. Actualizamos la info en Supabase y recuperamos el slug
  const { data: product, error: updateError } = await supabase
    .from('products')
    .update({ title, description, price, stock })
    .eq('id', id)
    .select('slug')
    .single()

  if (updateError) {
    throw new Error(`Error al actualizar producto: ${updateError.message}`)
  }

  const slug = product.slug

  // 3. MANEJO DE IMÁGENES ELIMINADAS
  const deletedImagesStr = formData.get('deleted_images') as string
  if (deletedImagesStr) {
    const deletedIds = deletedImagesStr.split(',').filter(Boolean)

    if (deletedIds.length > 0) {
      // Buscamos los public_id en Supabase
      const { data: imagesToDelete } = await supabase
        .from('product_images')
        .select('id, cloudinary_public_id')
        .in('id', deletedIds)

      if (imagesToDelete && imagesToDelete.length > 0) {
        // Borramos físicamente de Cloudinary
        for (const img of imagesToDelete) {
          if (img.cloudinary_public_id) {
            try {
              await deleteImageFromCloudinary(img.cloudinary_public_id)
            } catch (error) {
              console.error('No se pudo borrar la imagen de Cloudinary:', error)
            }
          }
        }
        // Borramos de Supabase
        await supabase.from('product_images').delete().in('id', deletedIds)
      }
    }
  }

  // 4. MANEJO DE IMÁGENES NUEVAS
  const newImages = formData.getAll('new_images') as File[]
  
  if (newImages.length > 0 && newImages[0].size > 0) {
    for (let i = 0; i < newImages.length; i++) {
      try {
        const uploadResult = await uploadImageToCloudinary(newImages[i], slug)

        await supabase.from('product_images').insert([
          {
            product_id: id,
            cloudinary_url: uploadResult.secure_url,
            cloudinary_public_id: uploadResult.public_id,
            is_primary: false, 
          },
        ])
      } catch (error) {
        console.error('Error subiendo nueva imagen al editar:', error)
      }
    }
  }

  // 5. Refrescamos caché
  revalidatePath('/dashboard/productos')
  revalidatePath(`/productos/${slug}`)
}

export async function deleteProduct(formData: FormData) {
  const id = formData.get('id') as string
  const slug = formData.get('slug') as string

  if (!id || !slug) {
    throw new Error('Datos inválidos')
  }

  const supabase = await createClient()

  try {
    await deleteProductFolderFromCloudinary(slug)
  } catch (error) {
    console.error('Error limpiando Cloudinary:', error)
  }

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/dashboard/productos')
}

// =============================
// HERO IMAGES
// =============================

export async function createHeroImage(formData: FormData) {
  const title_overlay = formData.get('title_overlay') as string
  const imageFile = formData.get('image') as File

  if (!imageFile || imageFile.size === 0) {
    throw new Error('La imagen es obligatoria')
  }

  const supabase = await createClient()

  try {
    const uploadResult = await uploadImageToCloudinary(imageFile, 'hero')

    const { error } = await supabase.from('hero_images').insert([{
      cloudinary_url: uploadResult.secure_url,
      cloudinary_public_id: uploadResult.public_id,
      title_overlay,
      is_active: true
    }])

    if (error) throw new Error(error.message)

  } catch (error: any) {
    throw new Error('Error subiendo la imagen: ' + error.message)
  }

  revalidatePath('/dashboard/hero')
}

export async function deleteHeroImage(formData: FormData) {
  const id = formData.get('id') as string
  const public_id = formData.get('public_id') as string

  if (!id || !public_id) throw new Error('Datos inválidos')

  const supabase = await createClient()

  try {
    const { deleteImageFromCloudinary } = await import('../cloudinary/services')
    await deleteImageFromCloudinary(public_id)
  } catch (error) {
    console.error('Error limpiando imagen individual de Cloudinary:', error)
  }

  const { error } = await supabase.from('hero_images').delete().eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/dashboard/hero')
}