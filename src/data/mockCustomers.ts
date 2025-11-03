import { Customer } from '../types/loan';

export const mockCustomers: Customer[] = [
  {
    id: 'CUST001',
    name: 'Rajesh Kumar',
    phone: '+91-9876543210',
    email: 'rajesh.kumar@email.com',
    address: '123 MG Road, Bangalore, Karnataka 560001',
    creditScore: 780,
    preApprovedLimit: 500000,
    salary: 120000
  },
  {
    id: 'CUST002',
    name: 'Priya Sharma',
    phone: '+91-9876543211',
    email: 'priya.sharma@email.com',
    address: '456 Park Street, Kolkata, West Bengal 700016',
    creditScore: 720,
    preApprovedLimit: 300000,
    salary: 80000
  },
  {
    id: 'CUST003',
    name: 'Amit Patel',
    phone: '+91-9876543212',
    email: 'amit.patel@email.com',
    address: '789 SG Highway, Ahmedabad, Gujarat 380015',
    creditScore: 650,
    preApprovedLimit: 200000,
    salary: 60000
  },
  {
    id: 'CUST004',
    name: 'Sneha Reddy',
    phone: '+91-9876543213',
    email: 'sneha.reddy@email.com',
    address: '321 Banjara Hills, Hyderabad, Telangana 500034',
    creditScore: 810,
    preApprovedLimit: 800000,
    salary: 180000
  },
  {
    id: 'CUST005',
    name: 'Vikram Singh',
    phone: '+91-9876543214',
    email: 'vikram.singh@email.com',
    address: '654 Connaught Place, New Delhi 110001',
    creditScore: 690,
    preApprovedLimit: 250000,
    salary: 70000
  },
  {
    id: 'CUST006',
    name: 'Ananya Iyer',
    phone: '+91-9876543215',
    email: 'ananya.iyer@email.com',
    address: '987 Anna Salai, Chennai, Tamil Nadu 600002',
    creditScore: 750,
    preApprovedLimit: 400000,
    salary: 100000
  },
  {
    id: 'CUST007',
    name: 'Rohit Mehta',
    phone: '+91-9876543216',
    email: 'rohit.mehta@email.com',
    address: '147 Marine Drive, Mumbai, Maharashtra 400002',
    creditScore: 820,
    preApprovedLimit: 1000000,
    salary: 250000
  },
  {
    id: 'CUST008',
    name: 'Kavya Nair',
    phone: '+91-9876543217',
    email: 'kavya.nair@email.com',
    address: '258 MG Road, Kochi, Kerala 682016',
    creditScore: 680,
    preApprovedLimit: 180000,
    salary: 55000
  },
  {
    id: 'CUST009',
    name: 'Arjun Desai',
    phone: '+91-9876543218',
    email: 'arjun.desai@email.com',
    address: '369 FC Road, Pune, Maharashtra 411004',
    creditScore: 620,
    preApprovedLimit: 150000,
    salary: 50000
  },
  {
    id: 'CUST010',
    name: 'Meera Gupta',
    phone: '+91-9876543219',
    email: 'meera.gupta@email.com',
    address: '741 Mall Road, Jaipur, Rajasthan 302001',
    creditScore: 790,
    preApprovedLimit: 600000,
    salary: 140000
  }
];

// Mock API to fetch customer by phone
export const fetchCustomerByPhone = (phone: string): Customer | null => {
  return mockCustomers.find(c => c.phone === phone) || null;
};

// Mock Credit Bureau API
export const fetchCreditScore = (customerId: string): number => {
  const customer = mockCustomers.find(c => c.id === customerId);
  return customer?.creditScore || 0;
};

// Mock CRM API for KYC verification
export const verifyKYC = (customerId: string, phone: string, address: string): boolean => {
  const customer = mockCustomers.find(c => c.id === customerId);
  if (!customer) return false;
  return customer.phone === phone && customer.address === address;
};
