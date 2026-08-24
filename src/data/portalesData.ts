import { PortalGuide } from '../types';

export const PORTALES_PRINCIPALES: PortalGuide[] = [
  {
    id: 'spe',
    name: 'Servicio Público de Empleo (SPE)',
    tagline: 'Plataforma oficial del Gobierno Nacional con empresas y vacantes 100% verificadas.',
    url: 'https://www.serviciodeempleo.gov.co/',
    badge: 'Oficial Gobierno de Colombia',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description: 'Es el sistema oficial del Ministerio del Trabajo en Colombia que conecta a buscadores de empleo con empleadores registrados y verificados. En esta plataforma se publican convocatorias especiales y programas exclusivos como "Talento Capital".',
    keyFeatures: [
      'Empresas y ofertas laborales 100% auditadas y verificadas sin riesgo de estafas.',
      'Acceso a programas exclusivos como "Talento Capital" y convocatorias públicas.',
      'Red de prestadores autorizados (Cajas de Compensación: Compensar, Cafam, Colsubsidio, Comfandi, Comfenalco).',
      'Normalización de hojas de vida mediante la Clasificación Nacional de Ocupaciones (CNO).'
    ],
    officialRecommendations: [
      'Mantén tu Hoja de Vida al 100% en el Sistema de Información del SPE (SISE).',
      'Selecciona hasta 3 cargos u ocupaciones CNO específicas para que los algoritmos de las agencias te postulen automáticamente.',
      'Revisa las vacantes de "Talento Capital" los días lunes y miércoles temprano.'
    ],
    actionLabel: 'Ingresar a serviciodeempleo.gov.co',
    secondaryAction: {
      label: 'Consultar Prestadores Autorizados',
      url: 'https://www.serviciodeempleo.gov.co/busca-empleo/puntos-de-atencion'
    }
  },
  {
    id: 'bogota-trabaja',
    name: 'Bogotá Trabaja (Agencia Distrital de Empleo)',
    tagline: 'Fuente #1 para empleo en Bogotá D.C. coordinada por la Secretaría Distrital de Desarrollo Económico.',
    url: 'https://bogotatrabaja.gov.co/',
    badge: 'Alcaldía Mayor de Bogotá',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    description: 'La Agencia Pública de Empleo de la capital colombiana. Es la fuente obligatoria si vives en Bogotá o sus municipios aledaños (Soacha, Chía, Mosquera, Funza, Cota). Ofrece vacantes semanales, ferias masivas, unidades móviles y canal directo.',
    keyFeatures: [
      'Boletines semanales de vacantes masivas en las 20 localidades de Bogotá.',
      'Ferias presenciales de empleo y microrruedas de contratación inmediata.',
      'Unidades móviles de empleo que visitan barrios y localidades (Suba, Kennedy, Bosa, Fontibón, etc.).',
      'Canal oficial y alertas de WhatsApp ("Empleo en Bogotá") con notificación directa de vacantes nuevas.'
    ],
    officialRecommendations: [
      'Únete al canal oficial de WhatsApp "Empleo en Bogotá" para recibir ofertas en tiempo real.',
      'Asiste a las ferias distritales llevando tu documento de identidad y varias copias de tu Hoja de Vida impresa.',
      'Filtra por tu localidad de residencia para minimizar tiempos y costos de transporte en TransMilenio/SITP.'
    ],
    actionLabel: 'Ingresar a bogotatrabaja.gov.co',
    secondaryAction: {
      label: 'Canal WhatsApp "Empleo en Bogotá"',
      url: 'https://whatsapp.com/channel/0029VaF5hLw5Ejy2eA7L9X39',
      iconName: 'MessageSquare'
    }
  },
  {
    id: 'linkedin-colombia',
    name: 'LinkedIn Colombia (Estrategia 24 Horas)',
    tagline: 'Red profesional líder con filtros avanzados para postulación de alto impacto.',
    url: 'https://www.linkedin.com/jobs/search/?f_TPR=r86400&geoId=100876405&location=Colombia',
    badge: 'Filtros Avanzados & Red Profesional',
    badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
    description: 'La plataforma con mayor concentración de vacantes profesionales, bilingües y de mandos medios/altos en Colombia. La regla de oro es aplicar velozmente a vacantes publicadas en las últimas 24 horas antes de que alcancen más de 100 postulaciones.',
    keyFeatures: [
      'Filtro de temporalidad crítica: "Publicado en las últimas 24 horas" (f_TPR=r86400).',
      'Filtro de baja competencia: "Menos de 10 solicitudes" para maximizar la tasa de lectura de tu perfil.',
      'Postulación directa con "Solicitud Sencilla" (Easy Apply) o a través del sitio web de la compañía.',
      'Conexión directa con reclutadores (HR Business Partners, Talent Acquisition Specialists en Bogotá y Colombia).'
    ],
    officialRecommendations: [
      'Estrategia de Velocidad: Si una vacante supera 100 postulaciones en pocas horas, los reclutadores rara vez abren los perfiles restantes. Aplica en las primeras horas.',
      'Adapta las palabras clave de tu titular de LinkedIn al cargo exacto que busca la empresa.',
      'Escribe un mensaje breve y profesional al reclutador que publicó la oferta.'
    ],
    actionLabel: 'Abrir LinkedIn (Filtro 24h Colombia)',
    secondaryAction: {
      label: 'Generador de Búsqueda Avanzada',
      url: '#generador-linkedin'
    }
  }
];

export const LOCALIDADES_BOGOTA = [
  'Usaquén (01)',
  'Chapinero (02)',
  'Santa Fe (03)',
  'San Cristóbal (04)',
  'Usme (05)',
  'Tunjuelito (06)',
  'Bosa (07)',
  'Kennedy (08)',
  'Fontibón (09)',
  'Engativá (10)',
  'Suba (11)',
  'Barrios Unidos (12)',
  'Teusaquillo (13)',
  'Los Mártires (14)',
  'Antonio Nariño (15)',
  'Puente Aranda (16)',
  'La Candelaria (17)',
  'Rafael Uribe Uribe (18)',
  'Ciudad Bolívar (19)',
  'Sumapaz (20)',
  'Municipios Aledaños (Soacha, Chía, Funza, Mosquera)',
  'Remoto (Toda Colombia)'
];
