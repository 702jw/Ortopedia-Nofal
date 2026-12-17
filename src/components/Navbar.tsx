import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../utils/assessment';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#especialidades', label: 'Especialidades' },
    { href: '#como-funciona', label: 'Cómo Funciona' },
    { href: '#pre-valoracion', label: 'Pre-Valoración' },
    { href: '#ubicacion', label: 'Ubicación' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-150 ${
        scrolled
          ? 'border-slate-200 bg-white/95 shadow-xs'
          : 'border-slate-200/80 bg-[#F7F8FA]/90'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Marca */}
        <a
          href="#inicio"
          className="font-display text-xl font-semibold tracking-tight text-[#0F2438] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E]"
        >
          {CLINIC_INFO.name}
        </a>

        {/* Enlaces principales */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F2438] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Acción principal y menú móvil */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#pre-valoracion"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0F2438] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#0D6E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
          >
            Agendar Valoración
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F2438] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F2438]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pre-valoracion"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F2438] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D6E6E]"
            >
              Agendar Valoración
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
