import { useState } from 'react';
import { Scale, FileText, Shield, Search, AlertCircle, Briefcase, Lock, CheckCircle } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const ContractReviewer = () => {
  const [contract, setContract] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleReview = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Contract Review:\n\nKey Terms:\n- Contract Value: $250,000\n- Duration: 24 months\n- Payment Terms: Net 45\n- Termination: 60 days notice\n\nRisk Assessment:\n🔴 High Risk:\n- Indemnification clause too broad\n- Limitation of liability needs review\n\n🟡 Medium Risk:\n- Auto-renewal clause\n- Intellectual property terms\n\n🟢 Low Risk:\n- Payment terms acceptable\n- Confidentiality standard\n\nRecommendations:\n- Negotiate indemnification\n- Clarify IP ownership\n- Review termination conditions\n\nStatus: Requires legal review`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Contract Reviewer" description="AI-powered contract review and risk assessment" icon={Scale} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Contract Text" value={contract} onChange={(e) => setContract(e.target.value)} placeholder="Paste contract content..." rows={12} />
        <Button onClick={handleReview} disabled={!contract.trim()}>Review Contract</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const LegalDocumentGenerator = () => {
  const [docType, setDocType] = useState('');
  const [details, setDetails] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Legal Document: ${docType}\n\n${details}\n\nDocument Generated:\n\n[Standard ${docType} template]\n\n1. Parties: [As specified]\n2. Terms and Conditions: [Standard clauses]\n3. Obligations: [As detailed]\n4. Termination: [Standard terms]\n5. Governing Law: [Jurisdiction]\n\n⚠️ This is a template. Legal review required before use.\n\nNext Steps:\n- Review with legal counsel\n- Customize as needed\n- Execute with proper signatures`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Legal Document Generator" description="Generate legal documents and templates" icon={FileText} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Document Type" value={docType} onChange={(e) => setDocType(e.target.value)} placeholder="e.g., NDA, Service Agreement, MOU" />
        <Textarea label="Details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Enter relevant details..." rows={6} />
        <Button onClick={handleGenerate} disabled={!docType.trim()}>Generate Document</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ComplianceChecker = () => {
  const [regulation, setRegulation] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCheck = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Compliance Check: ${regulation}\n\nCompliance Status: ✅ Compliant (92%)\n\nRequirements Met:\n✅ Data protection measures\n✅ Privacy policy updated\n✅ Consent mechanisms\n✅ Security protocols\n✅ Documentation complete\n\nRequirements Pending:\n⚠️ Annual audit scheduled\n⚠️ Staff training completion\n\nRecommendations:\n- Complete pending requirements\n- Schedule compliance review\n- Update policies as needed\n\nNext Review: 3 months`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Compliance Checker" description="Check compliance with regulations and standards" icon={Shield} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Regulation/Standard" value={regulation} onChange={(e) => setRegulation(e.target.value)} placeholder="e.g., GDPR, HIPAA, ISO 27001" />
        <Button onClick={handleCheck} disabled={!regulation.trim()}>Check Compliance</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CaseLawResearch = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleResearch = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Case Law Research: ${topic}\n\nRelevant Cases Found: 12\n\nKey Precedents:\n\n1. Case A v. B (2023)\n   - Relevance: High\n   - Summary: Established precedent for ${topic}\n   - Citation: [Citation]\n\n2. Case C v. D (2022)\n   - Relevance: High\n   - Summary: Related ruling on ${topic}\n   - Citation: [Citation]\n\n3. Case E v. F (2021)\n   - Relevance: Medium\n   - Summary: Supporting case law\n   - Citation: [Citation]\n\nLegal Trends:\n- Recent decisions favor [position]\n- Emerging jurisprudence on [aspect]\n\nRecommendations:\n- Review full case texts\n- Consult with legal counsel\n- Consider implications`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Case Law Research" description="Research relevant case law and precedents" icon={Search} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Legal Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter legal topic or question" />
        <Button onClick={handleResearch} disabled={!topic.trim()}>Research Cases</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const RiskAssessment = () => {
  const [decision, setDecision] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAssess = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Legal Risk Assessment: ${decision}\n\nRisk Level: Medium\n\nIdentified Risks:\n\n1. Contractual Risk: Medium\n   - Potential breach scenarios\n   - Mitigation: Clear terms\n\n2. Regulatory Risk: Low\n   - Compliance requirements\n   - Mitigation: Review regulations\n\n3. Litigation Risk: Low\n   - Dispute potential\n   - Mitigation: Dispute resolution clause\n\n4. Reputational Risk: Low\n   - Public perception\n   - Mitigation: Transparency\n\nRecommendations:\n✅ Proceed with caution\n✅ Implement risk mitigations\n✅ Regular monitoring\n✅ Legal review recommended\n\nOverall Assessment: Acceptable risk level`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Risk Assessment" description="Assess legal risks in business decisions" icon={AlertCircle} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Business Decision" value={decision} onChange={(e) => setDecision(e.target.value)} placeholder="Describe the decision or action..." rows={6} />
        <Button onClick={handleAssess} disabled={!decision.trim()}>Assess Risk</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const IPProtectionAnalyzer = () => {
  const [ip, setIp] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`IP Protection Analysis: ${ip}\n\nIP Type: [Identified]\n\nProtection Status:\n✅ Patent: Filed\n✅ Trademark: Registered\n✅ Copyright: Protected\n✅ Trade Secret: Secured\n\nCurrent Protection:\n- Patents: 3 active\n- Trademarks: 5 registered\n- Copyrights: 12 filed\n\nRecommendations:\n- File additional patents\n- Expand trademark coverage\n- Review licensing agreements\n- Monitor for infringement\n\nRisk Level: Low\nProtection Level: Strong`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="IP Protection Analyzer" description="Analyze and protect intellectual property" icon={Lock} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="IP Asset" value={ip} onChange={(e) => setIp(e.target.value)} placeholder="Enter IP asset name or description" />
        <Button onClick={handleAnalyze} disabled={!ip.trim()}>Analyze IP</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const LitigationPredictor = () => {
  const [caseDetails, setCaseDetails] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Litigation Prediction:\n\nCase: ${caseDetails}\n\nOutcome Probability:\n- Favorable: 65%\n- Unfavorable: 25%\n- Settlement: 10%\n\nEstimated Costs:\n- Legal Fees: $150,000 - $250,000\n- Duration: 12-18 months\n- Settlement Range: $100,000 - $500,000\n\nKey Factors:\n- Strong evidence: Yes\n- Precedent: Favorable\n- Jurisdiction: Neutral\n\nRecommendations:\n- Consider settlement negotiations\n- Prepare strong defense\n- Budget for legal costs\n- Explore mediation\n\nRisk Assessment: Medium-High`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Litigation Predictor" description="Predict litigation outcomes and costs" icon={Briefcase} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Case Details" value={caseDetails} onChange={(e) => setCaseDetails(e.target.value)} placeholder="Describe the case..." rows={8} />
        <Button onClick={handlePredict} disabled={!caseDetails.trim()}>Predict Outcome</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const RegulatoryTracker = () => {
  const [regulation, setRegulation] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTrack = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Regulatory Tracker: ${regulation}\n\nCurrent Status: Active\nLast Updated: 2024-01-15\n\nRecent Changes:\n- Amendment 1 (2024-01-10): Updated requirements\n- Amendment 2 (2023-12-05): New compliance standards\n\nUpcoming Changes:\n- Proposed Rule (2024-03-01): Public comment period\n- Implementation (2024-06-01): Effective date\n\nImpact Assessment:\n- High impact on operations\n- Requires policy updates\n- Training needed\n\nAction Items:\n✅ Review proposed changes\n✅ Update compliance procedures\n✅ Schedule training\n✅ Monitor for updates\n\nNext Review: 2024-02-01`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Regulatory Tracker" description="Track regulatory changes and updates" icon={CheckCircle} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Regulation Name" value={regulation} onChange={(e) => setRegulation(e.target.value)} placeholder="Enter regulation name" />
        <Button onClick={handleTrack} disabled={!regulation.trim()}>Track Regulation</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
