export const POLICY_META = {
  company: 'SensesPsicólogos S.A.C.',
  shortName: 'Senses',
  platform: 'Senses-BackEnd',
  lastUpdated: '7 de diciembre de 2026',
  version: '1.0',
  legalFramework: 'Ley N.° 29733 y su Reglamento (Perú)',
  officialEmailPlaceholder: '(completar correo oficial)',
  // Reemplazar con el correo oficial cuando esté definido, ej. 'privacidad@sensespsicologos.pe'
  configuredEmail: '',
};

export interface TocSection {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  keywords: string;
}

export const TOC_SECTIONS: TocSection[] = [
  {
    id: 'objeto-alcance',
    number: '01',
    title: 'Objeto y alcance',
    shortTitle: 'Objeto y alcance',
    keywords:
      'objeto alcance pacientes personal colaboradores clientes pagadores proveedores buzon ley 29733 historias clinicas Senses-BackEnd',
  },
  {
    id: 'datos-recopilados',
    number: '02',
    title: 'Datos personales que recopilamos',
    shortTitle: 'Datos recopilados',
    keywords:
      'pacientes representantes dni ficha admision historia clinica pruebas appointment consentimiento MARKETING PERSONAL_DATA personal bcrypt googleSub csp roles asistencia facturacion yape plin egresos auditoria mensajeria whatsapp sms E.164 buzon anonimo contactConsent jwt refreshToken googleLoginNonce PasswordReset Socket.IO',
  },
  {
    id: 'finalidades',
    number: '03',
    title: 'Finalidades del tratamiento',
    shortTitle: 'Finalidades',
    keywords:
      'prestacion servicios psicologicos citas sms whatsapp /c/:token facturacion comprobantes comisiones recursos humanos seguridad rate limiting marketing',
  },
  {
    id: 'terceros',
    number: '04',
    title: 'Encargados del tratamiento y servicios de terceros',
    shortTitle: 'Terceros y proveedores',
    keywords:
      'Google Sign in Cloud Storage Drive Meta WhatsApp Cloud API SMSGate Brevo Gmail SMTP PostgreSQL Docker Render Vercel sin diagnosticos',
  },
  {
    id: 'cookies',
    number: '05',
    title: 'Cookies y almacenamiento en el navegador',
    shortTitle: 'Cookies técnicas',
    keywords:
      'cookies rastreo publicitario analitica refreshToken HttpOnly Secure SameSite 7 dias googleLoginNonce 10 minutos /auth/google',
  },
  {
    id: 'seguridad',
    number: '06',
    title: 'Medidas técnicas y organizativas de seguridad',
    shortTitle: 'Seguridad',
    keywords:
      'bcrypt costo 10 RBAC ADMIN ADMISSION PSYCHOLOGIST INTERNAL CASHIER HR /c/:token tokenHash HSTS CSP no-referrer nosniff noindex no-store CSRF rate limit suggestions workSchedules CORS URLs firmadas',
  },
  {
    id: 'conservacion',
    number: '07',
    title: 'Plazos de conservación y eliminación de datos',
    shortTitle: 'Conservación y plazos',
    keywords:
      'Notification 2 meses PasswordReset 30 minutos AuthToken un solo uso usedAt confirmacion citas expiresAt refreshToken 7 dias googleLoginNonce 10 minutos historias clinicas isActive false Restrict',
  },
  {
    id: 'derechos-arco',
    number: '08',
    title: 'Derechos de los titulares (Derechos ARCO)',
    shortTitle: 'Derechos ARCO',
    keywords:
      'acceso rectificacion cancelacion supresion oposicion revocacion marketing dni sede atencion solicitud',
  },
  {
    id: 'menores-edad',
    number: '09',
    title: 'Menores de edad',
    shortTitle: 'Menores de edad',
    keywords:
      'menor edad padre madre apoderado representante legal parentFullName parentDni parentPhoneNumber guardianName guardianPhone PERSONAL_DATA MARKETING',
  },
  {
    id: 'cambios-politica',
    number: '10',
    title: 'Cambios a esta Política de Privacidad',
    shortTitle: 'Cambios y vigencia',
    keywords:
      'actualizaciones cambios version fecha policyVersion reaceptacion consentimiento',
  },
];

export interface ThirdPartyProcessor {
  provider: string;
  purpose: string;
  dataProcessed: string;
  badge?: string;
}

export const THIRD_PARTY_PROCESSORS: ThirdPartyProcessor[] = [
  {
    provider: 'Google LLC (Sign in with Google)',
    purpose:
      'Autenticación de usuarios autorizados (cuentas Gmail o dominios institucionales .edu.pe permitidos).',
    dataProcessed:
      'Correo electrónico verificado, identificador de sujeto (googleSub), dominio institucional (hd) y nonce de sesión.',
    badge: 'Autenticación',
  },
  {
    provider: 'Google Cloud Storage',
    purpose:
      'Almacenamiento de documentos, imágenes, evidencias y respaldos en producción mediante acceso HMAC/S3 o credenciales de servicio.',
    dataProcessed:
      'Archivos cargados por usuarios, documentos clínicos/administrativos e imágenes asociadas.',
    badge: 'Almacenamiento',
  },
  {
    provider: 'Google Drive (opcional)',
    purpose:
      'Almacenamiento alternativo de archivos si se habilita mediante variables de entorno (USE_GOOGLE_DRIVE_FOR_INVENTORY / carpetas configuradas).',
    dataProcessed: 'Archivos e imágenes cargados en las carpetas designadas.',
    badge: 'Opcional',
  },
  {
    provider: 'Meta Platforms, Inc. (WhatsApp Cloud API)',
    purpose:
      'Envío de recordatorios de cita con plantillas UTILITY aprobadas y recepción de estados de entrega vía webhook (/webhooks/whatsapp).',
    dataProcessed:
      'Número telefónico E.164, fecha/hora de cita, token de enlace de confirmación y estado de entrega.',
    badge: 'Mensajería',
  },
  {
    provider: 'SMSGate (u operador SMS configurado)',
    purpose:
      'Envío de recordatorios de citas por SMS y consulta de estado de entrega.',
    dataProcessed:
      'Número telefónico E.164, fecha/hora de la cita y enlace de confirmación.',
    badge: 'Mensajería',
  },
  {
    provider: 'Brevo (API HTTPS) / Gmail SMTP',
    purpose:
      'Envío de correos transaccionales de activación de cuenta y recuperación de contraseña.',
    dataProcessed:
      'Nombre completo, correo electrónico del usuario y enlace temporal de activación/restablecimiento.',
    badge: 'Correo transaccional',
  },
  {
    provider: 'Infraestructura de base de datos y hosting',
    purpose:
      'Alojamiento de base de datos PostgreSQL y ejecución del servidor API (p. ej. contenedores Docker, Render, Vercel para frontend).',
    dataProcessed:
      'Todos los registros estructurados necesarios para la operación del sistema.',
    badge: 'Infraestructura',
  },
];

export interface RetentionItem {
  label: string;
  duration: string;
  detail: string;
  modelTag: string;
}

export const RETENTION_ITEMS: RetentionItem[] = [
  {
    label: 'Nonce de inicio con Google',
    duration: '10 minutos',
    detail:
      'Cookie temporal restringida a /auth/google para validar la unicidad de la solicitud.',
    modelTag: 'googleLoginNonce',
  },
  {
    label: 'Tokens de recuperación de contraseña',
    duration: '30 minutos',
    detail:
      'Expiran a los 30 minutos de su emisión y quedan invalidados tras su uso o ante una nueva solicitud.',
    modelTag: 'PasswordReset',
  },
  {
    label: 'Tokens de activación de cuenta',
    duration: 'Un solo uso',
    detail:
      'Son de un solo uso y quedan marcados inmediatamente con su fecha de utilización (usedAt).',
    modelTag: 'AuthToken',
  },
  {
    label: 'Enlaces de confirmación de citas',
    duration: 'Inicio de cita',
    detail:
      'Caducan a la fecha/hora de inicio (expiresAt), se revocan si la cita cambia o se cancela y admiten una única decisión.',
    modelTag: '/c/:token',
  },
  {
    label: 'Cookie de sesión activa',
    duration: '7 días',
    detail:
      'Caduca a los 7 días de su emisión o de forma inmediata al cerrar sesión (/auth/logout).',
    modelTag: 'refreshToken',
  },
  {
    label: 'Notificaciones internas',
    duration: '2 meses',
    detail:
      'Un proceso programado diario elimina automáticamente las notificaciones con más de 2 meses de antigüedad.',
    modelTag: 'Notification',
  },
  {
    label: 'Historias clínicas, pacientes y contabilidad',
    duration: 'Plazos legales',
    detail:
      'Se conservan mientras exista relación asistencial y durante los plazos sanitarios, contables y tributarios obligatorios. Prioriza borrado lógico (isActive = false) e integridad (Restrict).',
    modelTag: 'Historial & Auditoría',
  },
];

export interface ArcoRight {
  key: 'Acceso' | 'Rectificación' | 'Cancelación' | 'Oposición';
  letter: string;
  title: string;
  summary: string;
  templateAction: string;
}

export const ARCO_RIGHTS: ArcoRight[] = [
  {
    key: 'Acceso',
    letter: 'A',
    title: 'Acceso',
    summary:
      'Conocer qué datos personales suyos trata Senses y obtener información clara sobre su origen, almacenamiento y uso.',
    templateAction:
      'Solicito el acceso y detalle completo de los datos personales que SensesPsicólogos S.A.C. mantiene sobre mi persona en su plataforma.',
  },
  {
    key: 'Rectificación',
    letter: 'R',
    title: 'Rectificación',
    summary:
      'Solicitar la actualización o corrección de datos personales inexactos, incompletos o desactualizados.',
    templateAction:
      'Solicito la rectificación/actualización de los siguientes datos personales que figuran de forma inexacta o desactualizada:',
  },
  {
    key: 'Cancelación',
    letter: 'C',
    title: 'Cancelación (Supresión)',
    summary:
      'Solicitar la eliminación de sus datos cuando hayan dejado de ser necesarios para la finalidad que motivó su recopilación, salvo obligación legal o contractual de conservación (como historias clínicas o comprobantes tributarios).',
    templateAction:
      'Solicito la cancelación/supresión de mis datos personales respecto de los cuales no exista obligación legal de conservación.',
  },
  {
    key: 'Oposición',
    letter: 'O',
    title: 'Oposición y Revocación',
    summary:
      'Oponerse al tratamiento para finalidades no esenciales o revocar su consentimiento (por ejemplo, para el envío de contenido psicológico y promociones MARKETING).',
    templateAction:
      'Solicito ejercer mi derecho de oposición y/o revocar mi consentimiento para finalidades no esenciales (incluyendo el envío de comunicaciones MARKETING).',
  },
];

