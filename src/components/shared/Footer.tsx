export function Footer() {
  return (
    <footer className="bg-[var(--brand-black)] text-[var(--brand-white)] py-12 md:py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center space-y-6 md:space-y-8">
        <img 
          src="/logob.png" 
          alt="Mis tres amores" 
          className="h-12 md:h-16 w-auto object-contain opacity-90" 
        />
        <p className="text-[var(--accent-champagne)] text-[10px] md:text-xs font-light tracking-[0.1em] uppercase px-4">
          © {new Date().getFullYear()} Mis tres amores. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}