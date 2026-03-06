import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/**
 * 1. Función para subir y OPTIMIZAR imágenes automáticamente.
 * Convierte a WebP y reduce el peso en la subida.
 */
export async function uploadImageToCloudinary(file: File, folderName: string) {
  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `ecommerce_ropa/productos/${folderName}`,
        // FORZAMOS EL FORMATO WEBP (Más ligero que JPG/PNG)
        format: 'webp',
        // TRANSFORMACIONES EN LA SUBIDA
        transformation: [
          { quality: "auto" }, // Optimización de peso automática
          { width: 1600, crop: "limit" } // Evita fotos exageradamente grandes
        ]
      },
      (error, result) => {
        if (error) reject(error)
        else resolve(result)
      }
    )
    uploadStream.end(buffer)
  }) as Promise<any>
}

/**
 * 2. Función para borrar una imagen individual
 */
export async function deleteImageFromCloudinary(publicId: string) {
  try {
    const result = await cloudinary.uploader.destroy(publicId)
    return result
  } catch (error) {
    console.error("Error borrando imagen de Cloudinary:", error)
    throw error
  }
}

/**
 * 3. Función para borrar la carpeta entera (cuando eliminamos un producto)
 */
export async function deleteProductFolderFromCloudinary(folderName: string) {
  const folderPath = `ecommerce_ropa/productos/${folderName}`
  try {
    // Primero hay que borrar todos los archivos dentro de la carpeta
    await cloudinary.api.delete_resources_by_prefix(`${folderPath}/`)
    // Luego se puede borrar la carpeta vacía
    await cloudinary.api.delete_folder(folderPath)
    return true
  } catch (error) {
    console.error("Error borrando carpeta de Cloudinary:", error)
    throw error
  }
}