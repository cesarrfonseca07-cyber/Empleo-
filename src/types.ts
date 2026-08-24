export type FichaType = 'vacante' | 'candidato';
export type ModalityType = 'Presencial' | 'Híbrido' | 'Remoto (Colombia)' | 'Remoto (Internacional)';
export type ContractType =
  | 'Término Indefinido'
  | 'Término Fijo'
  | 'Obra o Labor'
  | 'Prestación de Servicios'
  | 'Aprendizaje SENA'
  | 'Pasantía / Prácticas';

export type EducationLevel =
  | 'Bachiller'
  | 'Técnico Laboral / Profesional'
  | 'Tecnólogo'
  | 'Profesional Universitario'
  | 'Especialización / Maestría'
  | 'No requiere título formal';

export interface Ficha {
  id: string;
  type: FichaType;
  title: string;
  cnoCode?: string;
  company: string;
  isConfidential?: boolean;
  location: string;
  city: string;
  localityBogota?: string;
  modality: ModalityType;
  contractType: ContractType;
  salary: string;
  salaryMin?: number;
  salaryMax?: number;
  includesTransportAllowance?: boolean;
  educationLevel: EducationLevel;
  experience: string;
  description: string;
  requirements: string;
  benefits?: string;
  contactUrl: string;
  targetPlatform?: 'SPE' | 'Bogotá Trabaja' | 'LinkedIn' | 'General';
  createdAt: string;
  updatedAt: string;
  tags?: string[];
  // AI Generated / Optimized outputs
  optimizedSummary?: string;
  atsKeywords?: string[];
  cnoCodeSuggestion?: string;
  whatsAppFormatted?: string;
  linkedInFormatted?: string;
  speFormatted?: string;
  improvementTips?: string[];
}

export interface PortalGuide {
  id: string;
  name: string;
  tagline: string;
  url: string;
  badge: string;
  badgeColor: string;
  description: string;
  keyFeatures: string[];
  officialRecommendations: string[];
  actionLabel: string;
  secondaryAction?: {
    label: string;
    url: string;
    iconName?: string;
  };
}

export interface CnoItem {
  code: string;
  name: string;
  category: string;
  typicalRoles: string[];
}
