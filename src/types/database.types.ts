export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          created_at?: string
        }
        Relationships: []
      }

      products: {
        Row: {
          id: string
          category_id: string | null
          title: string
          slug: string
          description: string | null
          price: number
          stock: number | null
          is_featured: boolean | null
          created_at: string
        }
        Insert: {
          id?: string
          category_id?: string | null
          title: string
          slug: string
          description?: string | null
          price: number
          stock?: number | null
          is_featured?: boolean | null
          created_at?: string
        }
        Update: {
          id?: string
          category_id?: string | null
          title?: string
          slug?: string
          description?: string | null
          price?: number
          stock?: number | null
          is_featured?: boolean | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            referencedRelation: "categories"
            referencedColumns: ["id"]
          }
        ]
      }

      product_images: {
        Row: {
          id: string
          product_id: string
          cloudinary_url: string
          cloudinary_public_id: string
          is_primary: boolean | null
        }
        Insert: {
          id?: string
          product_id: string
          cloudinary_url: string
          cloudinary_public_id: string
          is_primary?: boolean | null
        }
        Update: {
          id?: string
          product_id?: string
          cloudinary_url?: string
          cloudinary_public_id?: string
          is_primary?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            referencedRelation: "products"
            referencedColumns: ["id"]
          }
        ]
      }

      hero_images: {
        Row: {
          id: string
          cloudinary_url: string
          cloudinary_public_id: string
          title_overlay: string | null
          is_active: boolean | null
          sort_order: number | null
        }
        Insert: {
          id?: string
          cloudinary_url: string
          cloudinary_public_id: string
          title_overlay?: string | null
          is_active?: boolean | null
          sort_order?: number | null
        }
        Update: {
          id?: string
          cloudinary_url?: string
          cloudinary_public_id?: string
          title_overlay?: string | null
          is_active?: boolean | null
          sort_order?: number | null
        }
        Relationships: []
      }
    }

    Views: {}
    Functions: {}
    Enums: {}
    CompositeTypes: {}
  }
}