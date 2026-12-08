import { Mail, Search, X } from 'lucide-react';
import { TOC_SECTIONS, type TocSection } from '../data/privacyData';

interface TableOfContentsProps {
  activeId: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filteredSections: TocSection[];
}

export function TableOfContents({
  activeId,
  searchQuery,
  onSearchChange,
  filteredSections,
}: TableOfContentsProps) {
  return (
    <>
      {/* Mobile / Tablet Quick Bar */}
      <div className="no-print mb-6 space-y-3 lg:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5c6d7d]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filtrar secciones (ej. WhatsApp, bcrypt, menores)..."
            aria-label="Filtrar secciones de la política"
            className="w-full rounded-xl border border-[#cfd9e2] bg-white py-2.5 pr-9 pl-10 text-sm text-[#142230] placeholder-[#7d8d9c] shadow-2xs focus:border-[#00223d] focus:ring-2 focus:ring-[#00223d]/15 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#5c6d7d] hover:bg-[#eef3f8]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {filteredSections.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-[#00223d] bg-[#00223d] text-white'
                    : 'border-[#cfd9e2] bg-white text-[#2c3e50] hover:border-[#00223d]/40'
                }`}
              >
                {sec.number}. {sec.shortTitle}
              </a>
            );
          })}
        </div>
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="no-print hidden lg:block">
        <div className="sticky top-24 space-y-5">
          <div className="rounded-2xl border border-[#dce3ea] bg-white p-5 shadow-2xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold tracking-wider text-[#5c6d7d] uppercase">
                Contenido del documento
              </h2>
              {searchQuery && (
                <span className="rounded-full bg-[#eef3f8] px-2 py-0.5 text-[11px] font-semibold text-[#00223d]">
                  {filteredSections.length}/{TOC_SECTIONS.length}
                </span>
              )}
            </div>

            <nav aria-label="Índice de secciones" className="space-y-1">
              {filteredSections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm transition-all ${
                      isActive
                        ? 'bg-[#e8f0f7] font-semibold text-[#00223d]'
                        : 'text-[#3c4f61] hover:bg-[#f2f6fa] hover:text-[#00223d]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-xs ${
                        isActive ? 'text-[#00223d]' : 'text-[#7d8d9c]'
                      }`}
                    >
                      {section.number}
                    </span>
                    <span className="leading-snug">{section.shortTitle}</span>
                  </a>
                );
              })}

              {filteredSections.length === 0 && (
                <p className="px-3 py-4 text-xs text-[#5c6d7d]">
                  No se encontraron secciones para "{searchQuery}".
                </p>
              )}
            </nav>
          </div>

          <div className="rounded-2xl border border-[#cfdbec] bg-[#eef4fa] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#00223d]">
              <Mail className="h-4 w-4" />
              <span>¿Necesitas ejercer tus derechos?</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#35495c]">
              Puedes solicitar Acceso, Rectificación, Cancelación u Oposición de
              tus datos personales en cualquier momento.
            </p>
            <a
              href="#derechos-arco"
              className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-[#88a450] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#789343]"
            >
              Preparar solicitud ARCO
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
