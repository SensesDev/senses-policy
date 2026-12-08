import { ArrowUp } from 'lucide-react';
import { POLICY_META } from '../data/privacyData';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#001729] bg-[#00223d] text-[#d7e5f2]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <img
            src="/images/senses-emblem.webp"
            alt="Emblema SensesPsicólogos"
            className="hidden h-16 w-16 shrink-0 object-contain sm:block"
          />
          <div className="space-y-1.5">
            <span className="block font-serif text-lg font-semibold text-white">
              {POLICY_META.company}
            </span>
            <p className="text-xs text-[#b7cde0]">
              Documento de Política de Privacidad · Versión{' '}
              {POLICY_META.version} · Última actualización:{' '}
              {POLICY_META.lastUpdated}
            </p>
            <p className="text-xs text-[#91b1ce]">
              Tratamiento conforme a la {POLICY_META.legalFramework} y
              normativa sectorial de historias clínicas.
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-3">
          <a
            href="#derechos-arco"
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
          >
            Derechos ARCO
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#88a450] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#789343]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  );
}
