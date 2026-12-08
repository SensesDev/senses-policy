import { Printer, Search, X } from 'lucide-react';
import { POLICY_META } from '../data/privacyData';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function Navbar({ searchQuery, onSearchChange }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#dde3e8] bg-[#fafbf6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <img
            src="/images/senses-logo.png"
            alt={POLICY_META.company}
            className="h-10 w-auto object-contain transition-transform group-hover:scale-[1.02] sm:h-11"
          />
          <div className="hidden border-l border-[#d7dfe6] pl-3 sm:block">
            <span className="block text-xs font-semibold tracking-tight text-[#00223d]">
              Centro de Privacidad
            </span>
            <span className="block text-[11px] font-medium text-[#5c6d7d]">
              Versión {POLICY_META.version} · Ley N.° 29733
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#2c3e50] lg:flex">
          <a
            href="#objeto-alcance"
            className="transition-colors hover:text-[#00223d]"
          >
            Alcance
          </a>
          <a
            href="#datos-recopilados"
            className="transition-colors hover:text-[#00223d]"
          >
            Datos
          </a>
          <a
            href="#terceros"
            className="transition-colors hover:text-[#00223d]"
          >
            Terceros
          </a>
          <a
            href="#seguridad"
            className="transition-colors hover:text-[#00223d]"
          >
            Seguridad
          </a>
          <a
            href="#derechos-arco"
            className="transition-colors hover:text-[#00223d]"
          >
            Derechos ARCO
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5c6d7d]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar tema (ej. cookies, ARCO)..."
              aria-label="Buscar secciones en la política de privacidad"
              className="w-52 rounded-full border border-[#cfd9e2] bg-white py-1.5 pr-8 pl-9 text-sm text-[#142230] placeholder-[#7d8d9c] transition-all focus:w-64 focus:border-[#00223d] focus:ring-2 focus:ring-[#00223d]/15 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-[#5c6d7d] hover:bg-[#eef3f8] hover:text-[#00223d]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#cfd9e2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#00223d] shadow-2xs transition-colors hover:bg-[#eef3f8] sm:text-sm"
          >
            <Printer className="h-4 w-4" />
            <span className="hidden md:inline">Imprimir / PDF</span>
          </button>

          <a
            href="#derechos-arco"
            className="inline-flex items-center rounded-full bg-[#88a450] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#789343] sm:text-sm"
          >
            Ejercer ARCO
          </a>
        </div>
      </div>
    </header>
  );
}
