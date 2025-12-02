export interface FormData {
  // Step 1: Company Profile
  legalName: string;
  orgType: string;
  taxId: string;
  incorporationYear: string;

  // Step 2: Financial Health
  annualRevenue: string;
  hasReferenceLetter: boolean; // Mock for file upload existence
  debtObligations: string;

  // Step 3: Operations
  marketArea: string;
  showroomAddress: string;
  showroomSize: string;
  warehouseAddress: string;

  // Step 4: Compliance
  agreedToTerms: boolean;
  complianceChecked: boolean;
}

export const initialFormData: FormData = {
  legalName: '',
  orgType: '',
  taxId: '',
  incorporationYear: '',
  annualRevenue: '',
  hasReferenceLetter: false,
  debtObligations: '',
  marketArea: '',
  showroomAddress: '',
  showroomSize: '',
  warehouseAddress: '',
  agreedToTerms: false,
  complianceChecked: false,
};

export type AppView = 'landing' | 'wizard';