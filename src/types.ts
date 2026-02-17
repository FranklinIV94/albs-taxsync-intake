// Service types offered by ALBS
export type ServiceType = 
  | 'Bookkeeping'
  | '1040 Tax Prep'
  | '1040 Tax Prep + Schedule C'
  | '1120s / 1065'
  | '1120 / 1041'
  | '941 + 940 Payroll'
  | 'State Tax Forms'
  | 'AI as a Service (AIIO)';

// AI/AIIO specific details
export interface AIDetails {
  aiServiceTypes: string[];
  currentSoftware: string;
  automationTools: string;
  painPoints: string[];
  budgetRange: string;
  timeline: string;
  businessDescription: string;
  primaryAutomationGoal: string;
}

// File metadata for document uploads
export interface FileMetadata {
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
}

// Main client data structure
export interface ClientData {
  // Contact Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  businessName?: string;
  
  // Service Selection
  servicePath: 'Tax' | 'AI' | 'Both' | null;
  services: ServiceType[];
  
  // Tax-specific
  filingStatus?: string;
  dependents?: number;
  estimatedIncome?: string;
  
  // Business info
  entityType?: string;
  stateOfFormation?: string;
  einNumber?: string;
  
  // AI/AIIO specific
  aiDetails?: AIDetails;
  
  // Documents
  uploadedFiles: FileMetadata[];
  
  // Additional
  notes?: string;
  referralSource?: string;
  
  // Consent
  consentGiven: boolean;
}
