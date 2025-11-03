import { Customer, LoanApplication } from '../types/loan';

export const generateSanctionLetter = (
  customer: Customer,
  loan: LoanApplication
): string => {
  const date = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return `
LOAN SANCTION LETTER

Date: ${date}
Sanction Letter No: SL${Date.now()}

To,
${customer.name}
${customer.address}

Dear ${customer.name.split(' ')[0]},

Subject: Sanction of Personal Loan

We are pleased to inform you that your application for a Personal Loan has been approved by our Credit Committee, subject to the terms and conditions mentioned below:

LOAN DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Loan Amount Sanctioned    : ₹${loan.loanAmount.toLocaleString('en-IN')}
Rate of Interest          : ${loan.interestRate}% per annum
Tenure                    : ${loan.tenure} months
EMI Amount                : ₹${loan.emi.toLocaleString('en-IN')}
Total Interest Payable    : ₹${((loan.emi * loan.tenure) - loan.loanAmount).toLocaleString('en-IN')}
Total Amount Payable      : ₹${(loan.emi * loan.tenure).toLocaleString('en-IN')}

TERMS AND CONDITIONS:
1. The loan is subject to the execution of loan documents.
2. EMI will be auto-debited from your registered bank account.
3. Pre-payment charges: 2% of outstanding principal (if prepaid within 12 months).
4. Late payment charges: 2% per month on overdue amount.
5. Loan disbursal will be completed within 3-5 working days.

NEXT STEPS:
1. Sign and return the loan agreement documents.
2. Submit post-dated cheques (PDCs) for EMI payments.
3. Provide bank account details for loan disbursal.

This sanction letter is valid for 30 days from the date of issue.

For any queries, please contact us at:
Email: loans@nbfcfinance.com
Phone: 1800-123-4567

We look forward to serving you.

Yours sincerely,

Authorized Signatory
NBFC Finance Ltd.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is a computer-generated document and does not require a physical signature.
Generated on: ${new Date().toLocaleString('en-IN')}
  `.trim();
};

export const downloadSanctionLetter = (content: string, customerName: string) => {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Sanction_Letter_${customerName.replace(/\s+/g, '_')}_${Date.now()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
