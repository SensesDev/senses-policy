import { Check, Copy, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { ARCO_RIGHTS, POLICY_META, type ArcoRight } from '../data/privacyData';

export function ArcoHelper() {
  const [selectedRight, setSelectedRight] =
    useState<ArcoRight['key']>('Acceso');
  const [fullName, setFullName] = useState('');
  const [dni, setDni] = useState('');
  const [responseChannel, setResponseChannel] = useState('');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  const activeRightObj =
    ARCO_RIGHTS.find((r) => r.key === selectedRight) ?? ARCO_RIGHTS[0];

  const requestBody = [
    `Asunto: Solicitud de Derecho ARCO (${activeRightObj.title}) — Protección de Datos Personales`,
    '',
    `Estimado equipo de Protección de Datos de ${POLICY_META.company}:`,
    '',
    `Yo, ${fullName.trim() || '[Nombre completo]'}, identificado(a) con DNI N.° ${dni.trim() || '[Número de DNI de 8 dígitos]'}, en calidad de titular (o representante legal debidamente acreditado), presento formalmente una solicitud de derecho de ${activeRightObj.title.toUpperCase()} al amparo de la Ley N.° 29733 y su Reglamento.`,
    '',
    `Petición concreta:`,
    `${activeRightObj.templateAction}`,
    details.trim() ? `Detalle adicional: ${details.trim()}` : '',
    '',
    `Medio de respuesta preferido: ${responseChannel.trim() || '[Correo electrónico / Dirección / Presencial]'}`,
    '',
    'Atentamente,',
    fullName.trim() || '[Nombre completo]',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(requestBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = POLICY_META.configuredEmail
    ? `mailto:${POLICY_META.configuredEmail}?subject=${encodeURIComponent(
        `Solicitud Derechos ARCO - ${activeRightObj.title}`
      )}&body=${encodeURIComponent(requestBody)}`
    : undefined;

  return (
    <div className="no-print mt-6 rounded-2xl border border-[#cfdbec] bg-[#eef4fa] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00223d] px-2.5 py-0.5 text-[11px] font-semibold text-white">
            <Send className="h-3 w-3" />
            Asistente de solicitud ARCO
          </span>
          <h4 className="mt-2 text-base font-semibold text-[#00223d]">
            Prepara el texto de tu solicitud en segundos
          </h4>
          <p className="mt-0.5 text-xs text-[#3c4f61]">
            Esta herramienta genera la plantilla localmente en tu navegador; no
            envía ni almacena ningún dato en servidores externos.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {ARCO_RIGHTS.map((right) => {
          const isSelected = right.key === selectedRight;
          return (
            <button
              key={right.key}
              type="button"
              onClick={() => setSelectedRight(right.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? 'bg-[#00223d] text-white shadow-xs'
                  : 'border border-[#c9d6e4] bg-white text-[#2c3e50] hover:border-[#00223d]/50'
              }`}
            >
              {right.letter} · {right.title}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Nombre completo"
          aria-label="Nombre completo para la plantilla"
          className="rounded-xl border border-[#c9d6e4] bg-white px-3.5 py-2 text-xs text-[#142230] placeholder-[#7d8d9c] focus:border-[#00223d] focus:outline-none"
        />
        <input
          type="text"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
          placeholder="Número de DNI (8 dígitos)"
          aria-label="Número de DNI para la plantilla"
          className="rounded-xl border border-[#c9d6e4] bg-white px-3.5 py-2 text-xs text-[#142230] placeholder-[#7d8d9c] focus:border-[#00223d] focus:outline-none"
        />
        <input
          type="text"
          value={responseChannel}
          onChange={(e) => setResponseChannel(e.target.value)}
          placeholder="Medio de respuesta (correo o teléfono)"
          aria-label="Medio de respuesta para la plantilla"
          className="rounded-xl border border-[#c9d6e4] bg-white px-3.5 py-2 text-xs text-[#142230] placeholder-[#7d8d9c] focus:border-[#00223d] focus:outline-none"
        />
      </div>

      <textarea
        rows={2}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        placeholder="Petición concreta o detalle adicional (opcional)..."
        aria-label="Detalle de la petición ARCO"
        className="mt-3 w-full rounded-xl border border-[#c9d6e4] bg-white px-3.5 py-2 text-xs text-[#142230] placeholder-[#7d8d9c] focus:border-[#00223d] focus:outline-none"
      />

      <pre className="mt-3 max-h-48 overflow-y-auto rounded-xl border border-[#d6e0ea] bg-white p-3.5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#233445]">
        {requestBody}
      </pre>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#88a450] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#789343]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Texto copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar solicitud
              </>
            )}
          </button>

          {mailtoHref ? (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#00223d] bg-white px-4 py-2 text-xs font-semibold text-[#00223d] transition-colors hover:bg-[#e8f0f7]"
            >
              <Mail className="h-3.5 w-3.5" />
              Abrir en correo
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#b6c5d4] bg-white/80 px-3 py-1.5 text-[11px] font-medium text-[#35495c]">
              <Mail className="h-3.5 w-3.5 text-[#00223d]" />
              Canal electrónico pendiente: {POLICY_META.officialEmailPlaceholder}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
