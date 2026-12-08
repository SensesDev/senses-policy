import {
  Baby,
  Bell,
  Building2,
  CheckCircle2,
  Clock,
  Cookie,
  CreditCard,
  Database,
  FileText,
  History,
  Info,
  KeyRound,
  Lock,
  MessageCircle,
  RefreshCw,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import {
  ARCO_RIGHTS,
  POLICY_META,
  RETENTION_ITEMS,
  THIRD_PARTY_PROCESSORS,
} from '../data/privacyData';
import { ArcoHelper } from './ArcoHelper';

interface PolicySectionsProps {
  visibleSectionIds: Set<string>;
}

interface SectionShellProps {
  id: string;
  number: string;
  title: string;
  icon: ReactNode;
  visible: boolean;
  children: ReactNode;
}

function SectionShell({
  id,
  number,
  title,
  icon,
  visible,
  children,
}: SectionShellProps) {
  if (!visible) return null;

  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-3xl border border-[#dce3ea] bg-white p-6 shadow-2xs sm:p-8 lg:p-10"
    >
      <div className="mb-6 flex items-start gap-3.5 border-b border-[#e8eef3] pb-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e8f0f7] text-[#00223d]">
          {icon}
        </div>
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#5c6d7d] uppercase">
            Sección {number}
          </span>
          <h2 className="mt-0.5 font-serif text-2xl font-semibold tracking-tight text-[#00223d] sm:text-[1.65rem]">
            {number.replace(/^0/, '')}. {title}
          </h2>
        </div>
      </div>

      <div className="space-y-5 text-[15px] leading-relaxed text-[#2c3e50]">
        {children}
      </div>
    </section>
  );
}

type DataCategoryKey =
  | 'all'
  | '2.1'
  | '2.2'
  | '2.3'
  | '2.4'
  | '2.5'
  | '2.6';

const DATA_TABS: { key: DataCategoryKey; label: string }[] = [
  { key: 'all', label: 'Ver todas' },
  { key: '2.1', label: '2.1 Pacientes' },
  { key: '2.2', label: '2.2 Personal' },
  { key: '2.3', label: '2.3 Contabilidad' },
  { key: '2.4', label: '2.4 Mensajería' },
  { key: '2.5', label: '2.5 Buzón' },
  { key: '2.6', label: '2.6 Técnicos' },
];

export function PolicySections({ visibleSectionIds }: PolicySectionsProps) {
  const [dataCategory, setDataCategory] = useState<DataCategoryKey>('all');

  const showSub = (key: Exclude<DataCategoryKey, 'all'>) =>
    dataCategory === 'all' || dataCategory === key;

  return (
    <div className="space-y-7">
      {/* 1. Objeto y alcance */}
      <SectionShell
        id="objeto-alcance"
        number="01"
        title="Objeto y alcance"
        icon={<Scale className="h-5 w-5" />}
        visible={visibleSectionIds.has('objeto-alcance')}
      >
        <p>
          La presente Política de Privacidad describe cómo{' '}
          <strong className="font-semibold text-[#00223d]">
            {POLICY_META.company}
          </strong>{' '}
          (en adelante,{' '}
          <strong className="font-semibold text-[#00223d]">"Senses"</strong>)
          recopila, almacena, utiliza, protege y, en su caso, comparte los datos
          personales tratados a través de su plataforma tecnológica de gestión
          psicológica, administrativa y asistencial (backend{' '}
          <code>{POLICY_META.platform}</code> y sus aplicaciones conectadas).
        </p>

        <div className="rounded-2xl border border-[#dce4ec] bg-[#f7f9fc] p-5">
          <h3 className="text-sm font-semibold text-[#00223d]">
            Esta política aplica a todas las personas cuyos datos son tratados
            en el sistema:
          </h3>
          <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#e2e9f0] bg-white p-3.5">
              <p className="text-sm font-semibold text-[#00223d]">Pacientes</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5c6d]">
                Mayores de edad y menores representados por padre, madre o
                apoderado.
              </p>
            </div>
            <div className="rounded-xl border border-[#e2e9f0] bg-white p-3.5">
              <p className="text-sm font-semibold text-[#00223d]">
                Personal y colaboradores
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5c6d]">
                Psicólogos, psicólogos en formación/internos, personal de
                admisión, caja, recursos humanos y administradores.
              </p>
            </div>
            <div className="rounded-xl border border-[#e2e9f0] bg-white p-3.5">
              <p className="text-sm font-semibold text-[#00223d]">
                Clientes/pagadores y proveedores
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5c6d]">
                Vinculados a comprobantes de ingreso o egreso.
              </p>
            </div>
            <div className="rounded-xl border border-[#e2e9f0] bg-white p-3.5">
              <p className="text-sm font-semibold text-[#00223d]">
                Remitentes del buzón de sugerencias y observaciones
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5c6d]">
                Envíos realizados con o sin identificación.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#cfdbec] bg-[#eef4fa] p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-[#1a334a]">
            El tratamiento se realiza en concordancia con los principios de{' '}
            <strong>
              legalidad, consentimiento, finalidad, proporcionalidad, calidad,
              seguridad y disposición de recurso
            </strong>{' '}
            previstos en la normativa aplicable de protección de datos
            personales en el Perú (<strong>Ley N.° 29733</strong> y su
            Reglamento) y la normativa sectorial aplicable a historias clínicas.
          </p>
        </div>
      </SectionShell>

      {/* 2. Datos personales que recopilamos */}
      <SectionShell
        id="datos-recopilados"
        number="02"
        title="Datos personales que recopilamos"
        icon={<Database className="h-5 w-5" />}
        visible={visibleSectionIds.has('datos-recopilados')}
      >
        <p>
          De acuerdo con el modelo de datos y los flujos del sistema, Senses
          trata las siguientes categorías de datos:
        </p>

        {/* Filter pills */}
        <div
          className="no-print flex flex-wrap gap-2 pt-1"
          role="tablist"
          aria-label="Filtrar categorías de datos recopilados"
        >
          {DATA_TABS.map((tab) => {
            const active = dataCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDataCategory(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#00223d] text-white shadow-2xs'
                    : 'border border-[#cfd9e2] bg-[#f7f9fc] text-[#2c3e50] hover:border-[#00223d]/40'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          {/* 2.1 */}
          {showSub('2.1') && (
            <article className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <Users className="h-4.5 w-4.5 text-[#00223d]" />
                <h3 className="text-base font-semibold text-[#00223d]">
                  2.1. Pacientes y representantes legales
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                <li>
                  <strong>Datos de identificación y contacto:</strong> nombres,
                  apellidos, número de DNI (8 dígitos), fecha y lugar de
                  nacimiento, género, sexo, estado civil, dirección
                  domiciliaria, distrito, provincia, región, número telefónico,
                  correo electrónico y fotografía de perfil (
                  <code>imageUrl</code>).
                </li>
                <li>
                  <strong>Datos de padres, tutores o referentes:</strong> nombre
                  completo, DNI y teléfono del padre/madre o apoderado (
                  <code>parentFullName</code>, <code>parentDni</code>,{' '}
                  <code>parentPhoneNumber</code>, <code>guardianName</code>,{' '}
                  <code>guardianPhone</code>), así como datos de quien realizó
                  la referencia (<code>referredByName</code>,{' '}
                  <code>referredByRelation</code>, <code>referredByPhone</code>
                  ).
                </li>
                <li>
                  <strong>
                    Datos demográficos y socioeconómicos (ficha de admisión):
                  </strong>{' '}
                  nivel educativo, ocupación, centro/lugar de ocupación,
                  situación laboral, modalidad de trabajo, composición del hogar
                  (<code>livesWithText</code>), número de hijos, religión
                  (opcional), rango de ingresos (<code>IncomeRange</code>), cómo
                  conoció el centro (<code>ACQUISITION_SOURCE</code>),
                  modalidad, horario y medio de pago preferidos, y campos
                  adicionales de admisión (<code>extraData</code>).
                </li>
                <li>
                  <strong>
                    Datos sensibles de salud y atención psicológica:
                  </strong>
                  <ul className="mt-2 ml-4 list-disc space-y-1.5 text-[#3c4f61]">
                    <li>
                      Número e historial clínico (<code>ClinicalHistory</code>).
                    </li>
                    <li>
                      Motivo principal de consulta, duración de la situación,
                      antecedentes de terapia previa, uso de medicación
                      psiquiátrica, nivel de urgencia percibida y especialidad
                      requerida.
                    </li>
                    <li>
                      Evaluaciones, pruebas psicológicas (
                      <code>Evaluation</code>, <code>Test</code>,{' '}
                      <code>PatientTest</code>), respuestas a formularios
                      clínicos dinámicos (<code>FormTemplate</code>,{' '}
                      <code>FormSubmission</code>) y documentos clínicos
                      adjuntos (<code>CLINICAL_HISTORY</code>,{' '}
                      <code>EVALUATION_TEST</code>).
                    </li>
                    <li>
                      Registro de citas (<code>Appointment</code>): fecha, hora,
                      consultorio, modalidad/tipo (<code>PARTICULAR</code>,{' '}
                      <code>SOCIAL</code>, <code>AGREEMENT</code>), motivo de
                      cita, estado de atención y confirmaciones/inasistencias.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>
                    Registro de consentimientos (<code>PatientConsent</code>):
                  </strong>{' '}
                  aceptación o rechazo, versión de política (
                  <code>policyVersion</code>) y fecha/hora (
                  <code>acceptedAt</code>) para:
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#dce4ec] bg-white px-3 py-2 text-xs">
                      <code>PERSONAL_DATA</code>: Tratamiento de datos personales.
                    </div>
                    <div className="rounded-xl border border-[#dce4ec] bg-white px-3 py-2 text-xs">
                      <code>MARKETING</code>: Envío de contenido psicológico y
                      promociones.
                    </div>
                  </div>
                </li>
              </ul>
            </article>
          )}

          {/* 2.2 */}
          {showSub('2.2') && (
            <article className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <UserCheck className="h-4.5 w-4.5 text-[#00223d]" />
                <h3 className="text-base font-semibold text-[#00223d]">
                  2.2. Personal, profesionales de la salud y usuarios del sistema
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                <li>
                  <strong>Datos de identidad y cuenta:</strong> nombres,
                  apellidos, DNI (8 dígitos), correo electrónico, contraseña
                  almacenada mediante hash criptográfico (<code>bcrypt</code>),
                  identificador único de cuenta Google (<code>googleSub</code>,
                  en caso de autenticación con Google), número de colegiatura (
                  <code>csp</code>), rol(es) asignado(s) (<code>ADMIN</code>,{' '}
                  <code>ADMISSION</code>, <code>PSYCHOLOGIST</code>,{' '}
                  <code>INTERNAL</code>, <code>CASHIER</code>, <code>HR</code>)
                  y relación de supervisión entre psicólogo e interno.
                </li>
                <li>
                  <strong>Datos laborales y de asistencia:</strong> horarios de
                  trabajo y sedes (<code>WorkSchedule</code>,{' '}
                  <code>StaffSchedule</code>), solicitudes y resoluciones de
                  permisos o licencias (<code>EmployeeLeave</code> y documento
                  adjunto), registros de marcación de entrada/salida (
                  <code>AttendanceRecord</code> con fecha/hora, modalidad{' '}
                  <code>DNI_MANUAL</code>, <code>BARCODE</code>,{' '}
                  <code>BIOMETRIC</code> o <code>MANUAL_ENTRY</code>, estación,
                  identificador de dispositivo y operador) y consolidado diario
                  de asistencia (<code>AttendanceDay</code>).
                </li>
                <li>
                  <strong>Documentos de personal:</strong> archivos cargados
                  bajo la categoría <code>USER_DOCS</code>.
                </li>
              </ul>
            </article>
          )}

          {/* 2.3 */}
          {showSub('2.3') && (
            <article className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <CreditCard className="h-4.5 w-4.5 text-[#00223d]" />
                <h3 className="text-base font-semibold text-[#00223d]">
                  2.3. Datos económicos, facturación y contabilidad
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                <li>
                  <strong>Ingresos y comprobantes:</strong> nombre, documento y
                  teléfono del cliente/pagador, snapshot del paciente e historia
                  clínica en el comprobante emitido, método de pago (
                  <code>YAPE</code>, <code>PLIN</code>, <code>CASH</code>,{' '}
                  <code>BANK_TRANSFER</code>, <code>CARD</code>), importes,
                  impuestos, archivo PDF del comprobante, y solicitudes de
                  anulación, corrección o reembolso.
                </li>
                <li>
                  <strong>Egresos y proveedores:</strong> concepto, tipo de
                  gasto, nombre y documento del proveedor, tipo y número de
                  comprobante, evidencia adjunta (<code>evidenceUrl</code>) y
                  responsable.
                </li>
                <li>
                  <strong>Comisiones y auditoría contable:</strong> tasas y
                  liquidaciones de comisiones de psicólogos, y bitácora de
                  auditoría (<code>AccountingAuditLog</code>) que registra qué
                  usuario ejecutó cambios contables, la fecha/hora y los valores
                  anteriores y nuevos.
                </li>
              </ul>
            </article>
          )}

          {/* 2.4 */}
          {showSub('2.4') && (
            <article className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <MessageCircle className="h-4.5 w-4.5 text-[#00223d]" />
                <h3 className="text-base font-semibold text-[#00223d]">
                  2.4. Mensajería, recordatorios y confirmación de citas
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                <li>
                  Número de teléfono del paciente en formato internacional
                  (E.164), fecha/hora de la cita y nombre del consultorio para el
                  envío de recordatorios por SMS o WhatsApp.
                </li>
                <li>
                  Estado de envío y entrega reportado por la pasarela de
                  mensajería (<code>DELIVERED</code>, <code>UNDELIVERABLE</code>,
                  códigos de error técnicos) y marcas de confirmación o
                  declinación de asistencia realizadas por el paciente.
                </li>
              </ul>
            </article>
          )}

          {/* 2.5 */}
          {showSub('2.5') && (
            <article className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <Bell className="h-4.5 w-4.5 text-[#00223d]" />
                <h3 className="text-base font-semibold text-[#00223d]">
                  2.5. Buzón interno de sugerencias y observaciones
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                <li>
                  Tipo de registro (sugerencia, observación, reconocimiento,
                  oportunidad de mejora), área, categoría, mensaje, propuesta de
                  mejora, importancia percibida y tipo de participante.
                </li>
                <li>
                  <strong>Envío anónimo:</strong> cuando el remitente no otorga
                  consentimiento de contacto (<code>contactConsent = false</code>
                  ), el sistema marca <code>isAnonymous = true</code> y{' '}
                  <strong>no almacena</strong> el identificador de usuario (
                  <code>authorId</code>), nombre ni teléfono de contacto.
                </li>
                <li>
                  <strong>Envío con consentimiento de contacto:</strong> solo
                  cuando <code>contactConsent = true</code> se almacenan{' '}
                  <code>contactName</code>, <code>contactPhone</code>,{' '}
                  <code>contactConsentAt</code> y, en el canal interno del
                  sistema, el <code>authorId</code>.
                </li>
              </ul>
            </article>
          )}

          {/* 2.6 */}
          {showSub('2.6') && (
            <article className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <KeyRound className="h-4.5 w-4.5 text-[#00223d]" />
                <h3 className="text-base font-semibold text-[#00223d]">
                  2.6. Datos técnicos, sesiones y cookies
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                <li>
                  <strong>Tokens de sesión:</strong> token de acceso JWT (
                  <code>accessToken</code>, vigencia de 1 hora) y token de
                  actualización (<code>refreshToken</code>, vigencia de 7 días)
                  almacenado en una cookie HTTP-only.
                </li>
                <li>
                  <strong>
                    Prevención de fraude en inicio de sesión con Google:
                  </strong>{' '}
                  cookie temporal <code>googleLoginNonce</code> (vigencia de 10
                  minutos, ruta <code>/auth/google</code>) para validar la
                  unicidad de la solicitud (<code>nonce</code>).
                </li>
                <li>
                  <strong>Recuperación de contraseña:</strong> en solicitudes de
                  restablecimiento (<code>PasswordReset</code>), el sistema
                  registra el token de un solo uso, su fecha de expiración (30
                  minutos), la dirección IP (<code>ipAddress</code>) y el{' '}
                  <code>userAgent</code> del navegador o cliente desde el cual
                  se realizó la solicitud.
                </li>
                <li>
                  <strong>Conexiones en tiempo real:</strong> autenticación de
                  WebSockets (Socket.IO) mediante JWT para entregar
                  notificaciones en salas privadas por usuario (
                  <code>user_room_&lt;userId&gt;</code>).
                </li>
              </ul>
            </article>
          )}
        </div>
      </SectionShell>

      {/* 3. Finalidades del tratamiento */}
      <SectionShell
        id="finalidades"
        number="03"
        title="Finalidades del tratamiento"
        icon={<CheckCircle2 className="h-5 w-5" />}
        visible={visibleSectionIds.has('finalidades')}
      >
        <p>
          Los datos personales se tratan exclusivamente para las siguientes
          finalidades legítimas:
        </p>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <span className="font-mono text-xs font-semibold text-[#00223d]">
              01
            </span>
            <h3 className="mt-1 text-sm font-semibold text-[#00223d]">
              Prestación y gestión de servicios psicológicos
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Admisión de pacientes, asignación de psicólogos, gestión de citas
              y consultorios, elaboración de historias clínicas, aplicación de
              evaluaciones/pruebas psicológicas y seguimiento terapéutico.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <span className="font-mono text-xs font-semibold text-[#00223d]">
              02
            </span>
            <h3 className="mt-1 text-sm font-semibold text-[#00223d]">
              Comunicación operativa de citas
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Envío de recordatorios de citas programadas por SMS o WhatsApp y
              habilitación de enlaces seguros de confirmación o declinación de
              asistencia (<code>/c/:token</code>).
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <span className="font-mono text-xs font-semibold text-[#00223d]">
              03
            </span>
            <h3 className="mt-1 text-sm font-semibold text-[#00223d]">
              Gestión administrativa, contable y tributaria
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Emisión y control de comprobantes de pago, gestión de reembolsos,
              control de caja, registro de egresos, cálculo de comisiones
              profesionales, cierres mensuales y trazabilidad mediante auditoría
              contable.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <span className="font-mono text-xs font-semibold text-[#00223d]">
              04
            </span>
            <h3 className="mt-1 text-sm font-semibold text-[#00223d]">
              Gestión de recursos humanos y control interno
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Administración de cuentas y permisos por rol, control de
              asistencia del personal, programación de horarios, tramitación de
              permisos/licencias y seguimiento del buzón de mejoras y
              sugerencias.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <span className="font-mono text-xs font-semibold text-[#00223d]">
              05
            </span>
            <h3 className="mt-1 text-sm font-semibold text-[#00223d]">
              Seguridad de la plataforma y autenticación
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Activación de cuentas por correo electrónico, inicio de sesión con
              credenciales o Google, restablecimiento seguro de contraseñas,
              control de tasa de peticiones (<code>rate limiting</code>) y
              prevención de accesos no autorizados.
            </p>
          </div>

          <div className="rounded-2xl border border-[#cfdab5] bg-[#f3f7ea] p-4">
            <span className="font-mono text-xs font-semibold text-[#5a7030]">
              06 · OPCIONAL
            </span>
            <h3 className="mt-1 text-sm font-semibold text-[#00223d]">
              Comunicaciones informativas o promocionales
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#35495c]">
              Envío de contenido psicológico y promociones{' '}
              <strong>únicamente</strong> cuando el paciente haya otorgado su
              consentimiento expreso para la finalidad <code>MARKETING</code>.
            </p>
          </div>
        </div>
      </SectionShell>

      {/* 4. Encargados del tratamiento y servicios de terceros */}
      <SectionShell
        id="terceros"
        number="04"
        title="Encargados del tratamiento y servicios de terceros"
        icon={<Server className="h-5 w-5" />}
        visible={visibleSectionIds.has('terceros')}
      >
        <p>
          Para operar la plataforma, Senses puede integrar los siguientes
          proveedores tecnológicos (según la configuración activa del entorno de
          despliegue):
        </p>

        {/* Desktop table */}
        <div className="hidden overflow-hidden rounded-2xl border border-[#dce4ec] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#dce4ec] bg-[#eef4fa] text-xs font-semibold tracking-wide text-[#00223d] uppercase">
                <th className="px-4 py-3.5">Proveedor / Servicio</th>
                <th className="px-4 py-3.5">Finalidad</th>
                <th className="px-4 py-3.5">Datos tratados</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8eef3]">
              {THIRD_PARTY_PROCESSORS.map((item) => (
                <tr key={item.provider} className="align-top hover:bg-[#fafbfd]">
                  <td className="px-4 py-3.5 font-semibold text-[#00223d]">
                    <div>{item.provider}</div>
                    {item.badge && (
                      <span className="mt-1 inline-block rounded-full bg-[#e8f0f7] px-2 py-0.5 text-[11px] font-medium text-[#00223d]">
                        {item.badge}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-[#2c3e50]">
                    {item.purpose}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-[#3c4f61]">
                    {item.dataProcessed}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="space-y-3 md:hidden">
          {THIRD_PARTY_PROCESSORS.map((item) => (
            <div
              key={item.provider}
              className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#00223d]">
                  {item.provider}
                </h3>
                {item.badge && (
                  <span className="shrink-0 rounded-full bg-[#e8f0f7] px-2 py-0.5 text-[11px] font-medium text-[#00223d]">
                    {item.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-[#2c3e50]">
                <strong>Finalidad:</strong> {item.purpose}
              </p>
              <p className="mt-1.5 text-xs text-[#3c4f61]">
                <strong>Datos tratados:</strong> {item.dataProcessed}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[#cfdbec] bg-[#eef4fa] p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#00223d]" />
          <p className="text-xs leading-relaxed text-[#1a334a] sm:text-sm">
            Los proveedores de mensajería reciben exclusivamente los datos
            logísticos mínimos indispensables (número de teléfono, fecha/hora
            de la cita y enlace opaco de confirmación),{' '}
            <strong>
              sin incluir diagnósticos, motivos de consulta ni información
              clínica
            </strong>
            .
          </p>
        </div>
      </SectionShell>

      {/* 5. Cookies y almacenamiento en el navegador */}
      <SectionShell
        id="cookies"
        number="05"
        title="Cookies y almacenamiento en el navegador"
        icon={<Cookie className="h-5 w-5" />}
        visible={visibleSectionIds.has('cookies')}
      >
        <p>
          El backend{' '}
          <strong>
            no utiliza cookies de rastreo publicitario ni analítica de terceros
          </strong>
          . Únicamente emite cookies técnicas estrictamente necesarias para la
          autenticación y seguridad de la sesión:
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
            <div className="flex items-center justify-between gap-2">
              <code className="text-sm font-semibold">refreshToken</code>
              <span className="rounded-full bg-[#00223d] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                7 días o logout
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#2c3e50] sm:text-sm">
              Cookie <code>HttpOnly</code> (con atributo <code>Secure</code> y{' '}
              <code>SameSite=None</code> en producción; <code>Lax</code> en
              desarrollo) utilizada para renovar el token de acceso de la sesión
              iniciada. Expira a los <strong>7 días</strong> o al cerrar sesión (
              <code>/auth/logout</code>).
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-5">
            <div className="flex items-center justify-between gap-2">
              <code className="text-sm font-semibold">googleLoginNonce</code>
              <span className="rounded-full bg-[#88a450] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                10 minutos
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#2c3e50] sm:text-sm">
              Cookie <code>HttpOnly</code> de corta duración (
              <strong>10 minutos</strong>), restringida a la ruta{' '}
              <code>/auth/google</code>, empleada para verificar la integridad
              del inicio de sesión con Google.
            </p>
          </div>
        </div>
      </SectionShell>

      {/* 6. Medidas técnicas y organizativas de seguridad */}
      <SectionShell
        id="seguridad"
        number="06"
        title="Medidas técnicas y organizativas de seguridad"
        icon={<ShieldCheck className="h-5 w-5" />}
        visible={visibleSectionIds.has('seguridad')}
      >
        <p>
          El sistema implementa controles de seguridad alineados con la
          sensibilidad de los datos de salud y financieros:
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#00223d]">
              <Lock className="h-4 w-4" />
              Cifrado de credenciales
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Las contraseñas se almacenan irreversiblemente mediante{' '}
              <code>bcrypt</code> (factor de costo 10) y nunca se devuelven en
              las respuestas de la API.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#00223d]">
              <Users className="h-4 w-4" />
              Control de acceso basado en roles (RBAC)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Segregación estricta de permisos entre los roles{' '}
              <code>ADMIN</code>, <code>ADMISSION</code>,{' '}
              <code>PSYCHOLOGIST</code>, <code>INTERNAL</code>,{' '}
              <code>CASHIER</code> y <code>HR</code>.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4 sm:col-span-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#00223d]">
              <ShieldAlert className="h-4 w-4" />
              Protección de enlaces públicos de confirmación (
              <code>/c/:token</code>)
            </h3>
            <ul className="mt-2 ml-4 list-disc space-y-1.5 text-xs leading-relaxed text-[#3c4f61]">
              <li>
                Los tokens se almacenan en base de datos mediante su resumen
                criptográfico (<code>tokenHash</code>), nunca en texto plano.
              </li>
              <li>
                Aplicación aislada con cabeceras de seguridad (
                <code>Strict-Transport-Security</code>,{' '}
                <code>Content-Security-Policy</code>,{' '}
                <code>Referrer-Policy: no-referrer</code>,{' '}
                <code>X-Content-Type-Options: nosniff</code>,{' '}
                <code>X-Robots-Tag: noindex, nofollow, noarchive</code>,{' '}
                <code>Cache-Control: no-store</code>).
              </li>
              <li>
                Validación de origen (<code>Origin</code> /{' '}
                <code>Sec-Fetch-Site</code>) contra CSRF, requisito de HTTPS,
                limitación de peticiones (60 por cada 15 minutos), exclusión de
                datos clínicos en la vista HTML y supresión de errores
                detallados en logs globales.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <h3 className="text-sm font-semibold text-[#00223d]">
              Aislamiento de envíos anónimos
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              El módulo <code>/api/v1/suggestions</code> cuenta con parser y
              manejo de errores propios para evitar que el manejador global de
              errores registre en consola cargas útiles de envíos anónimos.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4">
            <h3 className="text-sm font-semibold text-[#00223d]">
              Minimización en horarios operativos
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              En las consultas de horarios laborales (<code>workSchedules</code>
              ), los permisos o licencias médicas se muestran bajo la etiqueta
              genérica <code>"Permiso / Licencia aprobada"</code>, ocultando
              diagnósticos o motivos sensibles.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4 sm:col-span-2">
            <h3 className="text-sm font-semibold text-[#00223d]">
              Protección de endpoints y transporte
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3c4f61]">
              Límite de tasa en autenticación con Google (60 peticiones / 15
              min), lista explícita de orígenes permitidos en CORS (prohibición
              de comodín <code>*</code>), URLs firmadas temporales en Cloud
              Storage (5 minutos para subida y 60 minutos para descarga) y
              ocultamiento de trazas técnicas internas en respuestas de error en
              producción.
            </p>
          </div>
        </div>
      </SectionShell>

      {/* 7. Plazos de conservación y eliminación de datos */}
      <SectionShell
        id="conservacion"
        number="07"
        title="Plazos de conservación y eliminación de datos"
        icon={<Clock className="h-5 w-5" />}
        visible={visibleSectionIds.has('conservacion')}
      >
        <p>
          Los distintos registros y credenciales temporales cuentan con plazos
          definidos de expiración, purga automática o resguardo legal:
        </p>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {RETENTION_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#00223d]">
                    {item.label}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#e8f0f7] px-2.5 py-0.5 text-xs font-semibold text-[#00223d]">
                    {item.duration}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#3c4f61]">
                  {item.detail}
                </p>
              </div>
              <div className="mt-3">
                <code className="text-[11px]">{item.modelTag}</code>
              </div>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* 8. Derechos de los titulares (Derechos ARCO) */}
      <SectionShell
        id="derechos-arco"
        number="08"
        title="Derechos de los titulares (Derechos ARCO)"
        icon={<FileText className="h-5 w-5" />}
        visible={visibleSectionIds.has('derechos-arco')}
      >
        <p>
          Todo titular de datos personales (o su representante legal debidamente
          acreditado) puede ejercer en cualquier momento sus derechos de:
        </p>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {ARCO_RIGHTS.map((right) => (
            <div
              key={right.key}
              className="rounded-2xl border border-[#dce4ec] bg-[#fafbfd] p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#00223d] font-serif text-sm font-bold text-white">
                  {right.letter}
                </span>
                <h3 className="text-sm font-semibold text-[#00223d]">
                  {right.title}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#3c4f61]">
                {right.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#cfdab5] bg-[#f3f7ea] p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#00223d]">
            <Building2 className="h-4 w-4 text-[#5a7030]" />
            Canal de atención oficial
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#2c3e50] sm:text-sm">
            Las solicitudes deberán dirigirse al correo electrónico oficial de
            protección de datos de <strong>{POLICY_META.company}</strong>{' '}
            <span className="font-semibold text-[#00223d]">
              {POLICY_META.configuredEmail ||
                POLICY_META.officialEmailPlaceholder}
            </span>{' '}
            o presentarse presencialmente en la sede de atención indicando{' '}
            <strong>nombre completo</strong>, <strong>número de DNI</strong>,{' '}
            <strong>petición concreta</strong> y{' '}
            <strong>medio de respuesta</strong>.
          </p>
        </div>

        <ArcoHelper />
      </SectionShell>

      {/* 9. Menores de edad */}
      <SectionShell
        id="menores-edad"
        number="09"
        title="Menores de edad"
        icon={<Baby className="h-5 w-5" />}
        visible={visibleSectionIds.has('menores-edad')}
      >
        <p>
          Cuando el paciente sea menor de edad, el registro y el otorgamiento de
          los consentimientos (<code>PERSONAL_DATA</code> y{' '}
          <code>MARKETING</code>) deberán ser realizados por su padre, madre o
          apoderado legalmente acreditado, registrándose sus datos de
          identificación (<code>parentFullName</code>, <code>parentDni</code>,{' '}
          <code>parentPhoneNumber</code> o <code>guardianName</code>,{' '}
          <code>guardianPhone</code>) exclusivamente para fines de
          representación, coordinación de citas y atención psicológica.
        </p>
      </SectionShell>

      {/* 10. Cambios a esta Política de Privacidad */}
      <SectionShell
        id="cambios-politica"
        number="10"
        title="Cambios a esta Política de Privacidad"
        icon={<RefreshCw className="h-5 w-5" />}
        visible={visibleSectionIds.has('cambios-politica')}
      >
        <p>
          Senses podrá actualizar esta Política de Privacidad para reflejar
          mejoras en el sistema, nuevos servicios o cambios normativos. Cada
          versión actualizada quedará identificada por su número de versión y
          fecha; cuando los cambios afecten el alcance del consentimiento de los
          pacientes, el sistema registrará nuevamente la aceptación
          correspondiente vinculada al campo <code>policyVersion</code>.
        </p>

        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#dce4ec] bg-[#f7f9fc] px-4 py-3 text-xs text-[#3c4f61]">
          <History className="h-4 w-4 text-[#00223d]" />
          <span>
            Versión vigente: <strong>{POLICY_META.version}</strong> · Fecha de
            publicación: <strong>{POLICY_META.lastUpdated}</strong>
          </span>
        </div>
      </SectionShell>
    </div>
  );
}
