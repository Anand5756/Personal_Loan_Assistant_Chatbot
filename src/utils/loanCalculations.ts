export const calculateEMI = (
  principal: number,
  annualRate: number,
  tenureMonths: number
): number => {
  const monthlyRate = annualRate / 12 / 100;
  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  return Math.round(emi);
};

export const getInterestRate = (creditScore: number): number => {
  if (creditScore >= 800) return 10.5;
  if (creditScore >= 750) return 11.5;
  if (creditScore >= 700) return 12.5;
  if (creditScore >= 650) return 13.5;
  return 15.0;
};

export const validateLoanEligibility = (
  loanAmount: number,
  preApprovedLimit: number,
  creditScore: number,
  salary?: number
): { approved: boolean; reason?: string; requiresSalarySlip: boolean } => {
  // Credit score below 700 is rejected
  if (creditScore < 700) {
    return {
      approved: false,
      reason: 'Credit score below minimum requirement of 700',
      requiresSalarySlip: false
    };
  }

  // If loan amount is within pre-approved limit, approve instantly
  if (loanAmount <= preApprovedLimit) {
    return {
      approved: true,
      requiresSalarySlip: false
    };
  }

  // If loan amount is up to 2x pre-approved limit, may need salary slip
  if (loanAmount <= preApprovedLimit * 2) {
    return {
      approved: false,
      reason: 'Requires salary slip verification',
      requiresSalarySlip: true
    };
  }

  // If loan amount exceeds 2x pre-approved limit, reject
  return {
    approved: false,
    reason: 'Loan amount exceeds maximum eligible limit',
    requiresSalarySlip: false
  };
};

export const validateWithSalarySlip = (
  emi: number,
  salary: number
): { approved: boolean; reason?: string } => {
  const emiToSalaryRatio = emi / salary;
  
  if (emiToSalaryRatio <= 0.5) {
    return { approved: true };
  }
  
  return {
    approved: false,
    reason: 'EMI exceeds 50% of monthly salary'
  };
};
