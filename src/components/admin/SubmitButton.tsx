'use client'

import { useFormStatus } from 'react-dom'

export function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button 
      type="submit"
      disabled={pending}
      className={`w-full py-3.5 text-[9px] font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-sm ${
        pending 
          ? 'bg-[var(--accent-champagne)] text-[var(--brand-black)] cursor-not-allowed animate-pulse' 
          : 'bg-[var(--brand-black)] text-white hover:bg-[var(--accent-rose)]'
      }`}
    >
      {pending ? 'Subiendo Portada...' : 'Publicar en Portada'}
    </button>
  )
}