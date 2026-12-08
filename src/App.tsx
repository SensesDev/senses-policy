import { SearchX } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PolicySections } from './components/PolicySections';
import { TableOfContents } from './components/TableOfContents';
import { TOC_SECTIONS } from './data/privacyData';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(TOC_SECTIONS[0].id);

  const filteredSections = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    if (!q) return TOC_SECTIONS;

    return TOC_SECTIONS.filter((sec) => {
      const haystack = normalizeText(
        `${sec.number} ${sec.title} ${sec.shortTitle} ${sec.keywords}`
      );
      return haystack.includes(q);
    });
  }, [searchQuery]);

  const visibleSectionIds = useMemo(
    () => new Set(filteredSections.map((s) => s.id)),
    [filteredSections]
  );

  useEffect(() => {
    const elements = TOC_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredSections]);

  return (
    <div className="min-h-screen bg-[#fafbf6] text-[#142230]">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Hero />

      <main className="print-full mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-10 lg:px-8">
        <TableOfContents
          activeId={activeId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filteredSections={filteredSections}
        />

        <div>
          {filteredSections.length > 0 ? (
            <PolicySections visibleSectionIds={visibleSectionIds} />
          ) : (
            <div className="rounded-3xl border border-[#dce3ea] bg-white p-10 text-center shadow-2xs">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f0f7] text-[#00223d]">
                <SearchX className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#00223d]">
                Sin coincidencias para "{searchQuery}"
              </h2>
              <p className="mt-2 text-sm text-[#5c6d7d]">
                Intenta buscar términos como <code>cookies</code>,{' '}
                <code>WhatsApp</code>, <code>bcrypt</code>, <code>ARCO</code> o{' '}
                <code>menores</code>.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-5 rounded-full bg-[#88a450] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#789343]"
              >
                Mostrar todas las secciones
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
