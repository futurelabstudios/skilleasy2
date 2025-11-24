import { useState } from 'react';
import { DollarSign, TrendingUp, FileText, BarChart3, Shield, Receipt, CreditCard, Calculator, PieChart, TrendingDown, FileSearch } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const ExpenseAnalyzer = () => {
  const [expenses, setExpenses] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Expense Analysis:\n\nTotal Expenses: $45,230\n\nCategories:\n- Travel: $12,500 (28%)\n- Office Supplies: $8,200 (18%)\n- Software: $15,000 (33%)\n- Utilities: $4,530 (10%)\n- Other: $5,000 (11%)\n\nTrends:\n- Up 12% from last month\n- Software costs increased 25%\n- Travel expenses down 8%\n\nRecommendations:\n- Review software subscriptions\n- Negotiate vendor contracts\n- Optimize travel expenses`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Expense Analyzer" description="Analyze and categorize expenses automatically" icon={DollarSign} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Expense Data" value={expenses} onChange={(e) => setExpenses(e.target.value)} placeholder="Paste expense data or CSV..." rows={10} />
        <Button onClick={handleAnalyze} disabled={!expenses.trim()}>Analyze Expenses</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const FinancialForecast = () => {
  const [period, setPeriod] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleForecast = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Financial Forecast: ${period || 'Next Quarter'}\n\nRevenue Projection: $2.5M\n- Growth: 15% YoY\n- Confidence: 85%\n\nExpense Projection: $1.8M\n- Operating: $1.2M\n- Capital: $600K\n\nNet Income: $700K\n- Margin: 28%\n\nKey Assumptions:\n- Market growth: 10%\n- Customer retention: 92%\n- New customer acquisition: 150\n\nRisk Factors:\n- Economic uncertainty\n- Competition\n- Supply chain issues`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Financial Forecast" description="Generate financial forecasts and predictions" icon={TrendingUp} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Forecast Period" value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="e.g., Q1 2024, Next Year" />
        <Button onClick={handleForecast} disabled={!period.trim()}>Generate Forecast</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const InvoiceProcessor = () => {
  const [invoice, setInvoice] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleProcess = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Invoice Processed:\n\nInvoice #: INV-2024-001\nVendor: ABC Company\nAmount: $5,250.00\nDate: 2024-01-15\nDue Date: 2024-02-15\n\nLine Items:\n- Service A: $3,000\n- Service B: $2,250\n\nStatus: ✅ Approved\nPayment Method: Bank Transfer\n\nNext Steps:\n- Payment scheduled for 2024-02-10\n- Notification sent to vendor`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Invoice Processor" description="Automated invoice processing and validation" icon={FileText} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Invoice Data" value={invoice} onChange={(e) => setInvoice(e.target.value)} placeholder="Paste invoice details or upload..." rows={8} />
        <Button onClick={handleProcess} disabled={!invoice.trim()}>Process Invoice</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const BudgetPlanner = () => {
  const [department, setDepartment] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePlan = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Budget Plan: ${department}\n\nTotal Budget: $500,000\n\nAllocation:\n- Personnel: $300,000 (60%)\n- Operations: $100,000 (20%)\n- Technology: $75,000 (15%)\n- Marketing: $25,000 (5%)\n\nQuarterly Breakdown:\nQ1: $125,000\nQ2: $125,000\nQ3: $125,000\nQ4: $125,000\n\nContingency: $50,000 (10%)\n\nApproval Status: Pending`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Budget Planner" description="AI-powered budget planning and optimization" icon={BarChart3} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Department/Project" value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Enter department name" />
        <Button onClick={handlePlan} disabled={!department.trim()}>Create Budget</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const RiskAnalyzer = () => {
  const [investment, setInvestment] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Risk Analysis: ${investment}\n\nRisk Level: Medium\n\nRisk Factors:\n- Market volatility: Medium\n- Liquidity risk: Low\n- Credit risk: Low\n- Operational risk: Medium\n\nMitigation Strategies:\n- Diversification: Recommended\n- Hedging: Consider options\n- Insurance: Review coverage\n\nExpected Return: 8-12%\nRisk-Adjusted Return: 6.5%\n\nRecommendation: Proceed with caution`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Risk Analyzer" description="Analyze financial risks and opportunities" icon={Shield} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Investment/Project" value={investment} onChange={(e) => setInvestment(e.target.value)} placeholder="Describe investment or project" />
        <Button onClick={handleAnalyze} disabled={!investment.trim()}>Analyze Risk</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ReceiptOCR = () => {
  const [receipt, setReceipt] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleExtract = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Receipt Data Extracted:\n\nVendor: Coffee Shop\nDate: 2024-01-15\nTime: 14:30\n\nItems:\n- Coffee: $4.50\n- Sandwich: $8.75\n- Tax: $1.06\n\nTotal: $14.31\nPayment: Credit Card\n\nCategory: Meals & Entertainment\nStatus: ✅ Ready for reimbursement`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Receipt OCR" description="Extract data from receipts using OCR technology" icon={Receipt} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Receipt Image/Text" value={receipt} onChange={(e) => setReceipt(e.target.value)} placeholder="Upload receipt or paste text..." rows={6} />
        <Button onClick={handleExtract} disabled={!receipt.trim()}>Extract Data</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const TaxOptimizer = () => {
  const [income, setIncome] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Tax Optimization Strategy:\n\nIncome: $${income || '100,000'}\n\nDeductions Identified:\n- Business expenses: $15,000\n- Retirement contributions: $6,500\n- Health savings: $3,000\n- Charitable donations: $2,000\n\nTotal Deductions: $26,500\n\nTaxable Income: $73,500\nEstimated Tax: $14,200\n\nSavings Opportunities:\n- Maximize retirement contributions\n- Consider tax-loss harvesting\n- Review itemized deductions\n\nPotential Savings: $3,500`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Tax Optimizer" description="Optimize tax strategies and identify deductions" icon={Calculator} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Annual Income" type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="Enter annual income" />
        <Button onClick={handleOptimize} disabled={!income.trim()}>Optimize Taxes</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const FinancialReportGenerator = () => {
  const [period, setPeriod] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Financial Report: ${period || 'Q4 2023'}\n\nExecutive Summary:\n- Revenue: $2.5M (↑15%)\n- Expenses: $1.8M (↑8%)\n- Net Income: $700K (↑28%)\n\nIncome Statement:\nRevenue: $2,500,000\nCOGS: $800,000\nGross Profit: $1,700,000\nOperating Expenses: $1,000,000\nNet Income: $700,000\n\nBalance Sheet:\nAssets: $5,200,000\nLiabilities: $2,100,000\nEquity: $3,100,000\n\nCash Flow:\nOperating: $750,000\nInvesting: -$200,000\nFinancing: $50,000\n\nKey Metrics:\n- Profit Margin: 28%\n- ROE: 22.6%\n- Current Ratio: 2.1`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Financial Report Generator" description="Auto-generate comprehensive financial reports" icon={FileSearch} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Report Period" value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="e.g., Q4 2023, Annual 2023" />
        <Button onClick={handleGenerate} disabled={!period.trim()}>Generate Report</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const InvestmentAnalyzer = () => {
  const [investment, setInvestment] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Investment Analysis: ${investment}\n\nCurrent Value: $150,000\nInitial Investment: $100,000\nReturn: 50% ($50,000)\n\nPerformance:\n- 1 Year: +25%\n- 3 Year: +45%\n- 5 Year: +50%\n\nRisk Metrics:\n- Beta: 1.2\n- Sharpe Ratio: 1.8\n- Volatility: 18%\n\nRecommendation: Hold\n\nOutlook: Positive\nExpected Return: 10-15% annually`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Investment Analyzer" description="Analyze investment opportunities and portfolio performance" icon={PieChart} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Investment Name" value={investment} onChange={(e) => setInvestment(e.target.value)} placeholder="Enter investment name" />
        <Button onClick={handleAnalyze} disabled={!investment.trim()}>Analyze Investment</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CashFlowPredictor = () => {
  const [months, setMonths] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Cash Flow Forecast: Next ${months || '6'} Months\n\nMonth 1: +$50,000\nMonth 2: +$45,000\nMonth 3: +$60,000\nMonth 4: -$20,000\nMonth 5: +$55,000\nMonth 6: +$70,000\n\nTotal: +$260,000\n\nKey Events:\n- Month 4: Large payment due\n- Month 6: Seasonal peak\n\nRecommendations:\n- Build reserve for Month 4\n- Optimize payment terms\n- Consider credit line`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Cash Flow Predictor" description="Predict cash flow patterns and optimize liquidity" icon={TrendingDown} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Forecast Period (months)" type="number" value={months} onChange={(e) => setMonths(e.target.value)} placeholder="6" />
        <Button onClick={handlePredict} disabled={!months.trim()}>Predict Cash Flow</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PaymentReconciliation = () => {
  const [data, setData] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleReconcile = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Payment Reconciliation:\n\nTotal Transactions: 245\nMatched: 240 (98%)\nUnmatched: 5 (2%)\n\nMatched Payments:\n- Bank transfers: 180\n- Credit cards: 50\n- Checks: 10\n\nUnmatched Items:\n1. Payment #1234 - $500 (needs review)\n2. Payment #5678 - $250 (needs review)\n3. Payment #9012 - $1,200 (needs review)\n\nStatus: ✅ 98% reconciled\nAction Required: Review 5 unmatched items`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Payment Reconciliation" description="Automate payment matching and reconciliation" icon={CreditCard} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Payment Data" value={data} onChange={(e) => setData(e.target.value)} placeholder="Paste payment data or upload file..." rows={8} />
        <Button onClick={handleReconcile} disabled={!data.trim()}>Reconcile Payments</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
