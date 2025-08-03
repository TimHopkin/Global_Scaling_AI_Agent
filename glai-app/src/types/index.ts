export interface Company {
  id: string;
  name: string;
  registrationNumber: string;
  incorporatedDate: string;
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  industry: string;
  businessType: string;
  description: string;
  website?: string;
  employees?: string;
  revenue?: string;
  strengths?: string[];
  globalExpansionReadiness?: {
    score: number;
    factors: string[];
  };
}

export interface CompanyPickerData {
  registrationNumber: string;
  website: string;
  linkedinUrl?: string;
}

export interface Country {
  id: string;
  name: string;
  code: string;
  region: string;
  capital: string;
  currency: string;
  language: string;
  population: number;
  gdp: number;
  easeOfBusinessScore: number;
  easeOfBusinessRank: number;
  coordinates: [number, number];
  marketFit?: {
    score: number;
    reasons: string[];
  };
  expansionRequirements: {
    entityTypes: string[];
    visaRequired: boolean;
    corporateTaxRate: number;
    timeToSetup: string;
    minimumCapital?: string;
  };
}

export interface WorkflowPhase {
  id: string;
  name: string;
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  tasks: Task[];
  estimatedDuration: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  assignedTo?: 'ai' | 'human';
  priority: 'low' | 'medium' | 'high';
  dependencies?: string[];
  completedAt?: string;
  estimatedDuration?: string;
}

export interface ExpansionPlan {
  id: string;
  companyId: string;
  countryId: string;
  createdAt: string;
  status: 'draft' | 'active' | 'completed';
  phases: WorkflowPhase[];
  totalEstimatedCost?: string;
  totalEstimatedTime?: string;
}