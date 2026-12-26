export type ProjectWantType = 'Website' | 'Mobile App' | 'Both';

export type InquiryStatus = 'new' | 'contacted' | 'quoted' | 'archived';

export interface AgencyConfig {
  agencyName: string;
  businessEmail: string;
  whatsappNumber: string;
  githubUrl: string;
  linkedinUrl: string;
  xUrl: string;
  instagramUrl: string;
  smtpConfigured: boolean;
  adminPasscodeConfigured: boolean;
}

export interface ProjectInquiryPayload {
  fullName: string;
  email: string;
  whatsappNumber: string;
  projectType: ProjectWantType;
  businessName: string;
  projectDescription: string;
  budget: string;
  deadline: string;
  selectedService?: string;
  selectedPackage?: string;
}

export interface InquiryRecord extends ProjectInquiryPayload {
  id: number;
  referenceCode: string;
  status: InquiryStatus;
  emailStatus: 'sent' | 'saved_no_smtp' | 'failed' | 'pending';
  emailNote: string;
  ownerNotes?: string;
  createdAt: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  defaultProjectType: ProjectWantType;
  iconName:
    | 'Building2'
    | 'ShoppingBag'
    | 'Briefcase'
    | 'Rocket'
    | 'Smartphone'
    | 'Layers'
    | 'RefreshCw'
    | 'Cpu';
}

export interface WhyUsItem {
  number: string;
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Websites' | 'Mobile Apps' | 'Custom & AI';
  clientLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  stack: string;
  highlights: string[];
  projectType: ProjectWantType;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  idealFor: string;
  priceLabel: string;
  featured?: boolean;
  defaultProjectType: ProjectWantType;
  features: string[];
}

export interface SampleTestimonial {
  id: string;
  quote: string;
  placeholderRole: string;
  projectScope: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
