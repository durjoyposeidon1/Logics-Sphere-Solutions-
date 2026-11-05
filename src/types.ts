export type ServiceId = 
  | 'digital-marketing'
  | 'google-ads'
  | 'meta-ads'
  | 'lead-generation'
  | 'social-media'
  | 'seo'
  | 'web-development'
  | 'software-development'
  | 'other';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  tagline: string;
  description: string;
  badge: string;
  deliverables: string[];
  metrics: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  duration: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  tailoredSolutions: string[];
}

export interface GoalItem {
  id: string;
  title: string;
  description: string;
  recommendedService: ServiceId;
  impactMetrics: string;
}

export interface ContactFormData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  service: ServiceId;
  message: string;
}
