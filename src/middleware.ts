import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Inicializamos la respuesta estándar
  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // Creamos el cliente de Supabase para el Middleware
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Obtenemos el usuario actual
  const { data: { user } } = await supabase.auth.getUser()

  const isLoginPage = request.nextUrl.pathname.startsWith('/login')
  const isDashboardPage = request.nextUrl.pathname.startsWith('/dashboard')

  // REGLA 1: Si YA está logueado y quiere entrar al /login, lo pateamos al /dashboard
  if (user && isLoginPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // REGLA 2: Si NO está logueado y quiere entrar al /dashboard, lo mandamos a /login
  if (!user && isDashboardPage) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Si todo está en orden, lo dejamos pasar
  return supabaseResponse
}

// Configuramos en qué rutas debe actuar este guardia de seguridad
export const config = {
  matcher: [
    /*
     * Aplica a las rutas de dashboard y login.
     * Ignora archivos estáticos, imágenes, etc.
     */
    '/dashboard/:path*',
    '/login',
  ],
}