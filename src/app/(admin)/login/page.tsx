import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function LoginPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ error?: string }> 
}) {
  const params = await searchParams
  const hasError = params.error === 'true'

  // Server Action
  const signIn = async (formData: FormData) => {
    'use server'
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    
    const supabase = await createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      redirect('/login?error=true')
    }
    
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)] px-4">
      
      {/* 1. HEADER DEL LOGIN */}
      <div className="mb-10 text-center">
        <Link href="/" className="inline-block mb-3 transition-transform hover:scale-105 duration-300">
          <h1 className="text-4xl md:text-5xl font-serif italic text-[var(--brand-black)] tracking-wide">
            Mis tres amores
          </h1>
        </Link>
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--foreground)]/40">
          Panel de Administración
        </p>
      </div>

      {/* 2. CAJA DEL FORMULARIO (Diseño Boutique) */}
      <div className="w-full max-w-sm bg-white p-8 md:p-10 border border-[var(--accent-champagne)] shadow-sm">
        
        {/* Mensaje de error refinado usando tu color Rose */}
        {hasError && (
          <div className="bg-[var(--accent-rose)]/10 border border-[var(--accent-rose)]/30 text-[var(--accent-rose)] p-3 text-[10px] uppercase tracking-[0.1em] mb-8 text-center font-bold">
            Credenciales incorrectas
          </div>
        )}

        <form action={signIn} className="space-y-8">
          
          {/* Input Email: Línea inferior sutil en vez de caja entera */}
          <div>
            <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] mb-2">
              Correo Electrónico
            </label>
            <input 
              name="email" 
              type="email" 
              required 
              placeholder="admin@mistresamores.com"
              className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] transition-colors placeholder:text-gray-300 font-light" 
            />
          </div>
          
          {/* Input Contraseña */}
          <div>
            <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--brand-black)] mb-2">
              Contraseña
            </label>
            <input 
              name="password" 
              type="password" 
              required 
              placeholder="••••••••"
              className="w-full bg-transparent border-b border-[var(--accent-champagne)] focus:border-[var(--brand-black)] outline-none py-2 text-sm text-[var(--brand-black)] transition-colors font-light tracking-widest" 
            />
          </div>
          
          {/* Botón de Acción Principal */}
          <button 
            type="submit" 
            className="w-full mt-4 bg-[var(--brand-black)] text-white py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--accent-rose)] transition-colors duration-300 active:scale-[0.98]"
          >
            Ingresar al Sistema
          </button>
        </form>
      </div>
      
      {/* 3. FOOTER DEL LOGIN */}
      <div className="mt-12 text-[9px] uppercase tracking-[0.2em] text-[var(--foreground)]/30">
        &copy; {new Date().getFullYear()} Acceso Restringido
      </div>
    </div>
  )
}