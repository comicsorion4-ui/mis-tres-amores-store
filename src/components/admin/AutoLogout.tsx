'use client'

import { useEffect, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client' // Asegúrate de usar tu cliente de frontend

export function AutoLogout() {
  const router = useRouter()
  const supabase = createClient()
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // 15 minutos en milisegundos (15 * 60 * 1000)
  const INACTIVITY_TIME = 900000 

  const logout = useCallback(async () => {
    // Cerramos la sesión en Supabase
    await supabase.auth.signOut()
    // Lo mandamos al login con un mensaje
    router.push('/login?expired=true')
  }, [router, supabase])

  const resetTimer = useCallback(() => {
    // Si ya había un temporizador, lo borramos
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    // Iniciamos la cuenta regresiva de nuevo a 15 minutos
    timeoutRef.current = setTimeout(logout, INACTIVITY_TIME)
  }, [logout])

  useEffect(() => {
    // Eventos que significan que el usuario "está vivo"
    const events = ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart']

    // Cada vez que haga uno de estos eventos, reiniciamos el temporizador
    events.forEach((event) => {
      window.addEventListener(event, resetTimer)
    })

    // Iniciamos el temporizador por primera vez
    resetTimer()

    // Limpieza cuando el componente se desmonta
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer)
      })
    }
  }, [resetTimer])

  // Este componente no renderiza nada visualmente
  return null 
}