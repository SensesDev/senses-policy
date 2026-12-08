import {
  ArrowDown,
  Calendar,
  Cookie,
  FileCheck2,
  Lock,
  MessageSquareOff,
  Scale,
  Shield,
} from 'lucide-react';
import { POLICY_META } from '../data/privacyData';

const TRUST_PILLARS = [
  {
    icon: Lock,
    title: 'Cifrado y RBAC clínico',
    description:
      'Contraseñas irreversibles con bcrypt, enlaces /c/:token con resumen criptográfico y control estricto por rol.',
  },
  {
    icon: Cookie,
    title: 'Cero rastreo publicitario',
    description:
      'Sin cookies de analítica ni publicidad de terceros; solo cookies técnicas HttpOnly indispensables.',
  },
  {
    icon: MessageSquareOff,
    title: 'Recordatorios sin datos clínicos',
    description:
      'WhatsApp y SMS reciben únicamente fecha, hora y enlace opaco, sin diagnósticos ni motivos de consulta.',
  },
  {
    icon: Shield,
    title: 'Buzón anónimo garantizado',
    description:
      'Sin consentimiento de contacto, el sistema omite authorId, nombre y teléfono y aísla los errores.',
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="hero-mesh relative overflow-hidden border-b border-[#001729] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2.5 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[#eef4f9] backdrop-blur-xs">
                <FileCheck2 className="h-3.5 w-3.5 text-[#b5cf7d]" />
                Versión {POLICY_META.version}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[#eef4f9] backdrop-blur-xs">
                <Calendar className="h-3.5 w-3.5 text-[#b5cf7d]" />
                Última actualización: {POLICY_META.lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#88a450]/45 bg-[#88a450]/20 px-3 py-1 text-[#e6f0cf]">
                <Scale className="h-3.5 w-3.5" />
                {POLICY_META.legalFramework}
              </span>
            </div>

            <h1 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              Política de Privacidad
              <span className="mt-1 block text-[#9fc5e8]">
                {POLICY_META.company}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#d7e5f2] sm:text-lg">
              La confidencialidad clínica y la transparencia digital son pilares
              de nuestro cuidado. Aquí explicamos de forma clara qué datos
              recopilamos, cómo operan nuestros sistemas (
              <code className="border-white/20 bg-white/12 text-[#e6f0cf]">
                {POLICY_META.platform}
              </code>{' '}
              y aplicaciones conectadas), cómo los protegemos y cómo puedes
              ejercer tus Derechos ARCO.
            </p>

            <div className="no-print mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#objeto-alcance"
                className="inline-flex items-center gap-2 rounded-full bg-[#88a450] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#789343]"
              >
                Leer política completa
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#derechos-arco"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Solicitar acceso o rectificación (ARCO)
              </a>
            </div>
          </div>

          {/* Emblem showcase matching Senses login portal aesthetic */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative flex items-center justify-center rounded-3xl border border-white/12 bg-[#001a30]/65 p-6 shadow-2xl backdrop-blur-xs">
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-radial from-[#1b5a8a]/30 via-transparent to-transparent" />
              <img
                src="/images/senses-emblem.webp"
                alt="Emblema oficial de SensesPsicólogos S.A.C."
                className="relative z-10 h-52 w-52 object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] sm:h-64 sm:w-64"
              />
            </div>
            <p className="mt-3 text-center text-xs font-medium tracking-wide text-[#9fc5e8]">
              Cuidado integral · Confidencialidad clínica
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/14 bg-white/7 p-5 backdrop-blur-xs transition-colors hover:bg-white/11"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#88a450]/25 text-[#cde0a3]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-sm font-semibold text-white">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#cde0ef]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
