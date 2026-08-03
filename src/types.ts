export type ViewMode =
  | 'dashboard'
  | 'leads'
  | 'customers'
  | 'statements'
  | 'statement_detail'
  | 'analysis'
  | 'reports'
  | 'lender_master'
  | 'user_management'
  | 'audit_logs'
  | 'workspace_settings'
  | 'signin';

export type LeadStatus = 'New' | 'In Progress' | 'Qualified' | 'Rejected';

export interface Lead {
  id: string;
  leadId: string;
  name: string;
  phone: string;
  email: string;
  appliedAmount: number;
  monthlySalary: number;
  employer: string;
  riskScore: number;
  status: LeadStatus;
  assignedTo: string;
  dateCreated: string;
  panNumber: string;
  bankName: string;
  accountNumber: string;
  fovrPercentage: number;
}

export interface ActiveLoan {
  id: string;
  lenderName: string;
  loanType: string;
  sanctionedAmount: number;
  outstandingBalance: number;
  monthlyEmi: number;
  tenureMonths: number;
  remainingEmis: number;
  dpd30PlusCount: number;
  status: 'Active' | 'Closed' | 'Settled';
}

export interface CustomerDocument {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
  verified: boolean;
  fileUrl?: string;
}

export interface Customer {
  id: string;
  customerId: string;
  name: string;
  phone: string;
  email: string;
  panNumber: string;
  aadhaarMasked: string;
  riskScore: number;
  riskCategory: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'Active' | 'Under Review' | 'Flagged' | 'Archived';
  activeLoansCount: number;
  totalMonthlyEmi: number;
  monthlySalary: number;
  employerName: string;
  employerType: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  upiIds: string[];
  phoneNumbers: string[];
  activeLoans: ActiveLoan[];
  documents: CustomerDocument[];
}

export type StatementStatus = 'Processed' | 'Analyzing' | 'Pending' | 'Flagged';

export interface BankStatement {
  id: string;
  statementId: string;
  customerName: string;
  customerId: string;
  fileName: string;
  uploadDate: string;
  bankName: string;
  accountNumber: string;
  period: string;
  totalTransactions: number;
  status: StatementStatus;
  riskCategory: 'LOW' | 'MODERATE' | 'HIGH';
  detectedSalary: number;
  detectedEmployer: string;
  detectedEmiTotal: number;
  bouncesCount: number;
  circularTransfersCount: number;
  cashWithdrawalRatio: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: 'Salary' | 'EMI Payment' | 'UPI Transfer' | 'Cash Withdrawal' | 'Utility' | 'Investments' | 'Interest' | 'Other';
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  balanceAfter: number;
  isSalary?: boolean;
  isEmi?: boolean;
  isSuspicious?: boolean;
  flagReason?: string;
}

export interface AuditFinding {
  id: string;
  category: 'Salary Stability' | 'Circular Transactions' | 'EMI Obligations' | 'Cash Velocity' | 'Account Integrity';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  title: string;
  description: string;
  evidence: string;
}

export interface LenderMaster {
  id: string;
  lenderCode: string;
  name: string;
  category: 'NBFC' | 'Private Bank' | 'Fintech' | 'PSU Bank';
  priorityBadge: 'Preferred' | 'Secondary' | 'Restricted' | 'Blacklisted';
  keywords: string[];
  activeStatus: boolean;
  maxTenureMonths: number;
  interestRateRange: string;
  minCibilScore: number;
  logoBg: string;
}

export interface UserPersona {
  id: string;
  name: string;
  role: 'Senior Credit Officer' | 'Underwriting Manager' | 'Compliance Auditor' | 'System Admin';
  email: string;
  avatar: string;
  department: string;
}

export interface SystemAuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  category: 'Statement Audit' | 'Risk Override' | 'Lead Qualification' | 'System Setting' | 'Export Generated';
  details: string;
  ipAddress: string;
  status: 'SUCCESS' | 'WARNING' | 'FAILED';
}

export interface GeneratedReport {
  id: string;
  reportName: string;
  type: 'Lead Performance' | 'Bank Statement Forensic' | 'Salary Stability' | 'Risk Compliance';
  generatedBy: string;
  date: string;
  format: 'PDF' | 'XLSX' | 'CSV';
  fileSize: string;
  status: 'Ready' | 'Processing';
}
