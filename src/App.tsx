import React, { useState } from 'react';
import {
  ViewMode,
  UserPersona,
  Lead,
  Customer,
  BankStatement,
  Transaction,
  AuditFinding,
  LenderMaster,
  SystemAuditLog,
  GeneratedReport,
  LeadStatus,
} from './types';
import {
  mockUserPersonas,
  mockLeads,
  mockCustomers,
  mockBankStatements,
  mockTransactions,
  mockAuditFindings,
  mockLenderMaster,
  mockSystemAuditLogs,
  mockGeneratedReports,
} from './data/mockData';

import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { LeadsView } from './components/LeadsView';
import { CustomersView } from './components/CustomersView';
import { StatementUploadView } from './components/StatementUploadView';
import { StatementDetailView } from './components/StatementDetailView';
import { FinancialAnalysisView } from './components/FinancialAnalysisView';
import { ReportsView } from './components/ReportsView';
import { LenderMasterView } from './components/LenderMasterView';
import { UserManagementView } from './components/UserManagementView';
import { AuditLogsView } from './components/AuditLogsView';
import { WorkspaceSettingsView } from './components/WorkspaceSettingsView';
import { SignInView } from './components/SignInView';

import { NewLeadModal } from './components/NewLeadModal';
import { AIAnalysisModal } from './components/AIAnalysisModal';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Core App Data State
  const [personas] = useState<UserPersona[]>(mockUserPersonas);
  const [currentPersona, setCurrentPersona] = useState<UserPersona>(mockUserPersonas[0]);

  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(mockCustomers[0]);

  const [bankStatements, setBankStatements] = useState<BankStatement[]>(mockBankStatements);
  const [selectedStatement, setSelectedStatement] = useState<BankStatement>(mockBankStatements[0]);

  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [findings, setFindings] = useState<AuditFinding[]>(mockAuditFindings);
  const [lenders, setLenders] = useState<LenderMaster[]>(mockLenderMaster);
  const [auditLogs, setAuditLogs] = useState<SystemAuditLog[]>(mockSystemAuditLogs);
  const [reports, setReports] = useState<GeneratedReport[]>(mockGeneratedReports);

  // Modals & AI State
  const [isNewLeadOpen, setIsNewLeadOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiModalData, setAiModalData] = useState<any>(null);
  const [aiModalTitle, setAiModalTitle] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Navigation Helper
  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Lead Actions
  const handleAddLead = (newLead: Lead) => {
    setLeads([newLead, ...leads]);

    // Create corresponding customer profile
    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      customerId: `CUST-${Math.floor(10000 + Math.random() * 90000)}`,
      name: newLead.name,
      phone: newLead.phone,
      email: newLead.email,
      panNumber: newLead.panNumber,
      aadhaarMasked: 'XXXX-XXXX-9912',
      riskScore: newLead.riskScore,
      riskCategory: newLead.riskScore >= 750 ? 'LOW' : newLead.riskScore >= 600 ? 'MEDIUM' : 'HIGH',
      status: 'Active',
      activeLoansCount: 1,
      totalMonthlyEmi: Math.floor(newLead.monthlySalary * 0.3),
      monthlySalary: newLead.monthlySalary,
      employerName: newLead.employer,
      employerType: 'Corporate Entity',
      accountNumber: newLead.accountNumber,
      bankName: newLead.bankName,
      ifscCode: 'HDFC0000128',
      upiIds: [`${newLead.name.toLowerCase().replace(/\s+/g, '')}@okaxis`],
      phoneNumbers: [newLead.phone],
      activeLoans: [
        {
          id: `ln-${Date.now()}`,
          lenderName: newLead.bankName,
          loanType: 'Personal Loan',
          sanctionedAmount: newLead.appliedAmount,
          outstandingBalance: newLead.appliedAmount * 0.9,
          monthlyEmi: Math.floor(newLead.monthlySalary * 0.3),
          tenureMonths: 36,
          remainingEmis: 32,
          dpd30PlusCount: 0,
          status: 'Active',
        },
      ],
      documents: [
        {
          id: `doc-${Date.now()}`,
          name: `${newLead.name.replace(/\s+/g, '_')}_Bank_Statement.pdf`,
          type: 'Bank Statement',
          uploadDate: newLead.dateCreated,
          size: '3.8 MB',
          verified: true,
        },
      ],
    };

    setCustomers([newCust, ...customers]);
    setSelectedCustomer(newCust);

    // Log Activity
    addAuditLog('Lead Created & Scored', 'Lead Qualification', `Added lead ${newLead.leadId} for ${newLead.name}. Estimated score: ${newLead.riskScore}`);
  };

  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status } : l))
    );
    addAuditLog('Lead Status Updated', 'Lead Qualification', `Updated lead ID ${leadId} status to ${status}.`);
  };

  // AI Underwrite Lead
  const handleRunAiUnderwrite = async (lead: Lead) => {
    try {
      const response = await fetch('/api/ai/lead-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadData: lead }),
      });

      if (response.ok) {
        const json = await response.json();
        setAiModalData(json.assessment);
      } else {
        // Fallback mock
        setAiModalData({
          score: lead.riskScore,
          grade: 'Grade A1',
          approvalStatus: lead.status === 'Qualified' ? 'QUALIFIED FOR SANCTION' : 'NEEDS UNDERWRITER REVIEW',
          maxRecommendedSanction: lead.appliedAmount,
          fovrPercentage: lead.fovrPercentage,
          summaryNote: `Borrower ${lead.name} has clean salary credits from ${lead.employer} with low debt obligation.`,
          positiveIndicators: [
            'Verified monthly salary credit of ₹' + lead.monthlySalary.toLocaleString('en-IN'),
            'Zero NACH/ACH debit bounces detected in 6M audit window',
            'FOVR debt servicing capacity within safe 40% threshold',
          ],
          redFlags: lead.riskScore < 650 ? ['Occasional high cash withdrawal ratio'] : ['No critical red flags detected'],
        });
      }

      setAiModalTitle(`Gemini AI Underwriting Assessment: ${lead.name}`);
      setIsAiModalOpen(true);
      addAuditLog('AI Underwrite Executed', 'Statement Audit', `Ran Gemini AI underwriting credit model for ${lead.name}.`);
    } catch (err) {
      console.error('Error running AI underwrite:', err);
    }
  };

  // Statement Upload & Analysis
  const handleUploadNewStatement = async (file: File, pdfPassword?: string) => {
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      if (pdfPassword) formData.append('pdfPassword', pdfPassword);
      formData.append(
        'prompt',
        'Perform forensic bank statement audit. Detect monthly salary, EMI obligations, circular transfers, cash velocity, and bounce penalties.'
      );

      const response = await fetch('/api/ai/analyze-statement', {
        method: 'POST',
        body: formData,
      });

      let parsedResult: any = null;
      if (response.ok) {
        const json = await response.json();
        parsedResult = json.data;
      }

      // Construct new statement record
      const newStmt: BankStatement = {
        id: `stmt-${Date.now()}`,
        statementId: `STMT-2025-${Math.floor(100 + Math.random() * 900)}`,
        customerName: file.name.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
        customerId: `CUST-${Math.floor(80000 + Math.random() * 10000)}`,
        fileName: file.name,
        uploadDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
        bankName: file.name.toUpperCase().includes('HDFC') ? 'HDFC Bank Ltd' : file.name.toUpperCase().includes('ICICI') ? 'ICICI Bank' : 'Axis Bank',
        accountNumber: `${Math.floor(100000000000 + Math.random() * 900000000000)}`,
        period: 'Aug 2024 - Jan 2025 (6 Months)',
        totalTransactions: 240,
        status: 'Processed',
        riskCategory: parsedResult?.riskScore >= 750 ? 'LOW' : 'MODERATE',
        detectedSalary: parsedResult?.salaryAnalysis?.monthlyIncome || 185000,
        detectedEmployer: parsedResult?.salaryAnalysis?.detectedEmployer || 'Enterprise Corporate',
        detectedEmiTotal: parsedResult?.totalEmiObligation || 42500,
        bouncesCount: parsedResult?.bouncesAndPenalties?.inwardBounces || 0,
        circularTransfersCount: parsedResult?.circularTransactionRisk?.detected ? 1 : 0,
        cashWithdrawalRatio: 3.5,
      };

      setBankStatements([newStmt, ...bankStatements]);
      setSelectedStatement(newStmt);

      if (parsedResult) {
        setAiModalData(parsedResult);
        setAiModalTitle(`AI Statement Audit Extraction: ${file.name}`);
        setIsAiModalOpen(true);
      }

      addAuditLog('Statement Parsed & Audited', 'Statement Audit', `Successfully uploaded and extracted ${file.name}. Statement ID: ${newStmt.statementId}`);
    } catch (err) {
      console.error('Upload Error:', err);
    } finally {
      setIsUploading(false);
    }
  };

  // Re-run Audit for active statement
  const handleReRunStatementAudit = async () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setAiModalData({
        riskScore: selectedStatement.riskCategory === 'LOW' ? 780 : 590,
        overallVerdict: selectedStatement.riskCategory === 'LOW' ? 'QUALIFIED' : 'HIGH_RISK_FLAGGED',
        salaryAnalysis: {
          monthlyIncome: selectedStatement.detectedSalary,
          detectedEmployer: selectedStatement.detectedEmployer,
          salaryDate: 'Last Working Day of Month',
          stabilityConfidence: 98.4,
        },
        totalEmiObligation: selectedStatement.detectedEmiTotal,
        circularTransactionRisk: {
          detected: selectedStatement.circularTransfersCount > 0,
          score: selectedStatement.circularTransfersCount * 25,
          details: selectedStatement.circularTransfersCount > 0 ? 'Rapid round-trip transfers matched on Jan 15, 2025' : 'No circular loop detected',
        },
        bouncesAndPenalties: {
          inwardBounces: selectedStatement.bouncesCount,
          outwardBounces: 0,
          totalPenaltyFees: 0,
        },
        auditFindings: mockAuditFindings,
      });
      setAiModalTitle(`Re-Audit Output: ${selectedStatement.fileName}`);
      setIsAiModalOpen(true);
      addAuditLog('Re-Audit Executed', 'Statement Audit', `Re-ran Gemini AI audit model on ${selectedStatement.fileName}.`);
    }, 800);
  };

  // Report Generator Handler
  const handleGenerateReport = (type: string, format: 'PDF' | 'XLSX') => {
    const newRep: GeneratedReport = {
      id: `rep-${Date.now()}`,
      reportName: `${type.replace(/\s+/g, '_')}_${new Date().toISOString().substring(0, 10)}.${format.toLowerCase()}`,
      type: type as any,
      generatedBy: currentPersona.name,
      date: new Date().toISOString().substring(0, 10),
      format,
      fileSize: format === 'PDF' ? '3.6 MB' : '1.4 MB',
      status: 'Ready',
    };

    setReports([newRep, ...reports]);
    addAuditLog('Report Generated', 'Export Generated', `Generated ${format} report: ${newRep.reportName}`);
  };

  // Lender Management
  const handleAddLender = (newLender: LenderMaster) => {
    setLenders([newLender, ...lenders]);
    addAuditLog('Lender Added', 'System Setting', `Added new lender entity ${newLender.name} (${newLender.lenderCode}).`);
  };

  const handleToggleLenderActive = (id: string) => {
    setLenders((prev) =>
      prev.map((l) => (l.id === id ? { ...l, activeStatus: !l.activeStatus } : l))
    );
  };

  // Helper to append audit logs
  const addAuditLog = (action: string, category: any, details: string) => {
    const newLog: SystemAuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: currentPersona.name,
      role: currentPersona.role,
      action,
      category,
      details,
      ipAddress: '10.240.12.89',
      status: 'SUCCESS',
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Render Full Screen Sign In View if selected
  if (currentView === 'signin') {
    return (
      <SignInView
        personas={personas}
        onSelectPersona={setCurrentPersona}
        onEnterApp={() => setCurrentView('dashboard')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-indigo-500 selection:text-white">
      <div className="flex-1 flex items-start">
        {/* Left Navigation Sidebar */}
        <Sidebar
          currentView={currentView}
          onNavigate={handleNavigate}
          currentPersona={currentPersona}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 flex flex-col min-h-screen">
          {/* Header Bar */}
          <Header
            currentPersona={currentPersona}
            allPersonas={personas}
            onSelectPersona={setCurrentPersona}
            onNavigate={handleNavigate}
            onOpenQuickUpload={() => handleNavigate('statements')}
            onOpenNewLead={() => setIsNewLeadOpen(true)}
          />

          {/* View Container */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
            {currentView === 'dashboard' && (
              <DashboardView
                leads={leads}
                bankStatements={bankStatements}
                onNavigate={handleNavigate}
                onOpenQuickUpload={() => handleNavigate('statements')}
                onOpenNewLead={() => setIsNewLeadOpen(true)}
                onSelectStatement={(stmt) => setSelectedStatement(stmt)}
                onSelectLead={(lead) => {
                  const cust = customers.find((c) => c.panNumber === lead.panNumber) || customers[0];
                  setSelectedCustomer(cust);
                }}
              />
            )}

            {currentView === 'leads' && (
              <LeadsView
                leads={leads}
                onNavigate={handleNavigate}
                onOpenNewLead={() => setIsNewLeadOpen(true)}
                onSelectLead={(lead) => {
                  const cust = customers.find((c) => c.panNumber === lead.panNumber) || customers[0];
                  setSelectedCustomer(cust);
                }}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onRunAiUnderwrite={handleRunAiUnderwrite}
              />
            )}

            {currentView === 'customers' && (
              <CustomersView
                customers={customers}
                selectedCustomer={selectedCustomer}
                onSelectCustomer={setSelectedCustomer}
                onNavigate={handleNavigate}
                onOpenQuickUpload={() => handleNavigate('statements')}
              />
            )}

            {currentView === 'statements' && (
              <StatementUploadView
                bankStatements={bankStatements}
                onNavigate={handleNavigate}
                onSelectStatement={setSelectedStatement}
                onUploadNewStatement={handleUploadNewStatement}
                isUploading={isUploading}
              />
            )}

            {currentView === 'statement_detail' && (
              <StatementDetailView
                statement={selectedStatement}
                transactions={transactions}
                onNavigate={handleNavigate}
                onReRunAudit={handleReRunStatementAudit}
                isAnalyzing={isUploading}
              />
            )}

            {currentView === 'analysis' && (
              <FinancialAnalysisView
                customer={selectedCustomer}
                findings={findings}
                onNavigate={handleNavigate}
                onDownloadPdfReport={() => handleGenerateReport('Bank Statement Forensic', 'PDF')}
              />
            )}

            {currentView === 'reports' && (
              <ReportsView reports={reports} onGenerateReport={handleGenerateReport} />
            )}

            {currentView === 'lender_master' && (
              <LenderMasterView
                lenders={lenders}
                onAddLender={handleAddLender}
                onToggleActive={handleToggleLenderActive}
              />
            )}

            {currentView === 'user_management' && <UserManagementView personas={personas} />}

            {currentView === 'audit_logs' && <AuditLogsView logs={auditLogs} />}

            {currentView === 'workspace_settings' && <WorkspaceSettingsView />}
          </main>
        </div>
      </div>

      {/* Global Modals */}
      <NewLeadModal
        isOpen={isNewLeadOpen}
        onClose={() => setIsNewLeadOpen(false)}
        onAddLead={handleAddLead}
      />

      <AIAnalysisModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        data={aiModalData}
        title={aiModalTitle}
      />
    </div>
  );
}
