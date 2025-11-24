import { useState } from 'react';
import { Target, Mail, Presentation, BarChart3, FileCheck, Phone, Clock, Users, Zap, MessageSquare, TrendingUp } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const LeadScorer = () => {
  const [lead, setLead] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleScore = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Lead Score: 85/100\n\nLead: ${lead}\n\nScoring Breakdown:\n- Company Size: 20 points\n- Industry Fit: 18 points\n- Budget: 15 points\n- Authority: 12 points\n- Engagement: 10 points\n- Timing: 10 points\n\nPriority: High\nRecommended Action: Immediate follow-up\n\nNext Steps:\n- Schedule demo call\n- Send personalized proposal\n- Assign to senior sales rep`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Lead Scorer" description="Score and prioritize sales leads" icon={Target} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Lead Information" value={lead} onChange={(e) => setLead(e.target.value)} placeholder="Enter lead name or company" />
        <Button onClick={handleScore} disabled={!lead.trim()}>Score Lead</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const EmailComposer = () => {
  const [recipient, setRecipient] = useState('');
  const [purpose, setPurpose] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCompose = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Email to: ${recipient}\n\nSubject: ${purpose}\n\nHi ${recipient.split('@')[0]},\n\nI hope this email finds you well. I wanted to reach out regarding ${purpose}.\n\n[Personalized content based on purpose]\n\nI'd love to schedule a brief call to discuss how we can help. Would you be available for a 15-minute conversation this week?\n\nBest regards,\n[Your Name]\n\n---\n✅ Personalized\n✅ Clear call-to-action\n✅ Professional tone`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Email Composer" description="Compose personalized sales emails" icon={Mail} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Recipient Email" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="customer@example.com" />
        <Textarea label="Email Purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="What's the purpose of this email?" rows={4} />
        <Button onClick={handleCompose} disabled={!recipient.trim() || !purpose.trim()}>Compose Email</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PitchGenerator = () => {
  const [product, setProduct] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Sales Pitch: ${product}\n\nOpening (30 seconds):\n"Imagine [benefit]. That's what ${product} delivers."\n\nProblem (1 minute):\n- Current challenges\n- Pain points\n- Cost of inaction\n\nSolution (2 minutes):\n- How ${product} solves it\n- Key features\n- Unique advantages\n\nProof (1 minute):\n- Customer success stories\n- ROI data\n- Testimonials\n\nClose (30 seconds):\n- Clear next steps\n- Call to action\n- Timeline\n\nTotal Duration: 5 minutes`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Pitch Generator" description="Generate compelling sales pitches" icon={Presentation} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Product/Service" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="What are you pitching?" />
        <Button onClick={handleGenerate} disabled={!product.trim()}>Generate Pitch</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CRMInsights = () => {
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`CRM Insights:\n\nPipeline Health:\n- Total Opportunities: $2.5M\n- Win Rate: 32%\n- Average Deal Size: $45K\n- Sales Cycle: 45 days\n\nTop Performers:\n1. Sarah Johnson: $450K (18%)\n2. Mike Chen: $380K (15%)\n3. Lisa Wang: $320K (13%)\n\nAt-Risk Deals:\n- 5 deals need attention\n- Total value: $180K\n- Action: Immediate follow-up\n\nRecommendations:\n- Focus on high-value opportunities\n- Improve follow-up timing\n- Enhance qualification process`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="CRM Insights" description="AI-powered CRM analytics and recommendations" icon={BarChart3} isLoading={isLoading}>
      <div className="space-y-4">
        <Button onClick={handleAnalyze}>Analyze CRM Data</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ContractAnalyzer = () => {
  const [contract, setContract] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Contract Analysis:\n\nKey Terms Identified:\n- Contract Value: $150,000\n- Duration: 12 months\n- Payment Terms: Net 30\n- Renewal: Auto-renewal clause\n- Termination: 30 days notice\n\nRisk Assessment:\n⚠️ Auto-renewal may need review\n✅ Payment terms are standard\n⚠️ Liability clause needs attention\n\nRecommendations:\n- Review termination clause\n- Clarify scope of work\n- Add performance metrics\n\nStatus: Ready for legal review`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Contract Analyzer" description="Analyze contracts and identify key terms" icon={FileCheck} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Contract Text" value={contract} onChange={(e) => setContract(e.target.value)} placeholder="Paste contract content..." rows={12} />
        <Button onClick={handleAnalyze} disabled={!contract.trim()}>Analyze Contract</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SalesCallAnalyzer = () => {
  const [transcript, setTranscript] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Call Analysis:\n\nDuration: 25 minutes\nSentiment: Positive (85%)\n\nKey Topics:\n- Product features: 35%\n- Pricing: 25%\n- Implementation: 20%\n- Objections: 20%\n\nObjections Handled:\n✅ Budget concerns\n✅ Timeline questions\n⚠️ Competition mentioned\n\nNext Steps Identified:\n- Send proposal by Friday\n- Schedule follow-up demo\n- Provide case studies\n\nRecommendation: High probability of close`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Sales Call Analyzer" description="Analyze sales calls and provide insights" icon={Phone} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Call Transcript" value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder="Paste call transcript..." rows={12} />
        <Button onClick={handleAnalyze} disabled={!transcript.trim()}>Analyze Call</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const FollowUpReminder = () => {
  const [lead, setLead] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSchedule = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOutput(`Follow-up Scheduled:\n\nLead: ${lead}\nNext Follow-up: Tomorrow at 2:00 PM\n\nReminder Set:\n- Email reminder: 1 hour before\n- Calendar event: Created\n- CRM updated: Yes\n\nSuggested Talking Points:\n- Address previous questions\n- Share relevant case study\n- Discuss next steps\n\nStatus: ✅ Scheduled`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Follow-Up Reminder" description="Intelligent follow-up scheduling and reminders" icon={Clock} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Lead Name" value={lead} onChange={(e) => setLead(e.target.value)} placeholder="Enter lead name" />
        <Button onClick={handleSchedule} disabled={!lead.trim()}>Schedule Follow-up</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const TerritoryPlanner = () => {
  const [region, setRegion] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePlan = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Territory Plan: ${region}\n\nTerritory Overview:\n- Total Accounts: 250\n- Target Accounts: 50\n- Current Coverage: 65%\n\nAccount Distribution:\n- Enterprise: 15 (30%)\n- Mid-market: 25 (50%)\n- SMB: 10 (20%)\n\nSales Rep Assignment:\n- Rep 1: 20 accounts\n- Rep 2: 18 accounts\n- Rep 3: 12 accounts\n\nOptimization:\n✅ Balanced workload\n✅ Geographic efficiency\n✅ Account potential matched\n\nExpected Revenue: $2.5M`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Territory Planner" description="Optimize sales territory assignments" icon={Users} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Region/Territory" value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Enter region name" />
        <Button onClick={handlePlan} disabled={!region.trim()}>Plan Territory</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ProposalGenerator = () => {
  const [client, setClient] = useState('');
  const [project, setProject] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Proposal: ${project}\n\nClient: ${client}\n\nExecutive Summary:\nThis proposal outlines our solution for ${project}, designed to deliver measurable results for ${client}.\n\nScope of Work:\n- Phase 1: Discovery and Planning\n- Phase 2: Implementation\n- Phase 3: Support and Optimization\n\nTimeline: 3 months\nInvestment: $150,000\n\nDeliverables:\n- Complete solution\n- Training and documentation\n- 6 months support\n\nNext Steps:\n- Review and approval\n- Contract signing\n- Project kickoff`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Proposal Generator" description="Generate customized sales proposals" icon={Zap} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Client Name" value={client} onChange={(e) => setClient(e.target.value)} placeholder="Enter client name" />
        <Textarea label="Project Description" value={project} onChange={(e) => setProject(e.target.value)} placeholder="Describe the project..." rows={4} />
        <Button onClick={handleGenerate} disabled={!client.trim() || !project.trim()}>Generate Proposal</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CustomerSentimentAnalyzer = () => {
  const [interaction, setInteraction] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Sentiment Analysis:\n\nOverall Sentiment: Positive (75%)\n\nEmotion Breakdown:\n- Happy: 60%\n- Neutral: 25%\n- Concerned: 10%\n- Frustrated: 5%\n\nKey Themes:\n- Product satisfaction: High\n- Support quality: Positive\n- Feature requests: Moderate\n\nAction Items:\n- Address feature requests\n- Follow up on concerns\n- Thank for positive feedback\n\nRisk Level: Low`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Customer Sentiment Analyzer" description="Analyze customer sentiment from interactions" icon={MessageSquare} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Customer Interaction" value={interaction} onChange={(e) => setInteraction(e.target.value)} placeholder="Paste customer interaction..." rows={10} />
        <Button onClick={handleAnalyze} disabled={!interaction.trim()}>Analyze Sentiment</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SalesForecast = () => {
  const [period, setPeriod] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleForecast = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Sales Forecast: ${period || 'Next Quarter'}\n\nPipeline Value: $3.2M\n\nForecast Breakdown:\n- Best Case: $3.5M (30% probability)\n- Most Likely: $2.8M (50% probability)\n- Worst Case: $2.2M (20% probability)\n\nExpected Revenue: $2.8M\n\nKey Deals:\n- Deal A: $500K (80% probability)\n- Deal B: $350K (70% probability)\n- Deal C: $250K (60% probability)\n\nConfidence Level: 75%\n\nRecommendations:\n- Focus on high-probability deals\n- Accelerate pipeline development\n- Improve conversion rates`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Sales Forecast" description="Predict sales outcomes and revenue" icon={TrendingUp} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Forecast Period" value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="e.g., Q1 2024" />
        <Button onClick={handleForecast} disabled={!period.trim()}>Generate Forecast</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
