export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  creditScore: number;
  preApprovedLimit: number;
  salary?: number;
}

export interface LoanApplication {
  customerId: string;
  loanAmount: number;
  tenure: number; // in months
  interestRate: number;
  emi: number;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'agent' | 'system';
  content: string;
  timestamp: Date;
  agentType?: 'master' | 'sales' | 'verification' | 'underwriting' | 'sanction';
}

export interface ConversationState {
  stage: 'greeting' | 'needs-assessment' | 'sales' | 'verification' | 'underwriting' | 'sanction' | 'complete' | 'rejected';
  customer: Customer | null;
  loanApplication: LoanApplication | null;
  verificationComplete: boolean;
  underwritingComplete: boolean;
  requiresSalarySlip: boolean;
  salarySlipUploaded: boolean;
}
