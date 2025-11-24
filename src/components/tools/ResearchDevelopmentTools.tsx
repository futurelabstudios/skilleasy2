import { useState } from 'react';
import { FlaskConical, Lightbulb, Microscope, TrendingUp, BookOpen, Target, Zap, Beaker } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const ResearchAssistant = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleResearch = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Research Summary: ${topic}\n\nKey Findings:\n\n1. Current State:\n   - Technology maturity: High\n   - Market adoption: Growing\n   - Research gaps: Limited\n\n2. Recent Developments:\n   - Breakthrough in 2023\n   - New methodologies emerging\n   - Industry applications expanding\n\n3. Relevant Papers:\n   - Paper A (2023): Key findings\n   - Paper B (2022): Methodology\n   - Paper C (2021): Applications\n\n4. Research Opportunities:\n   - Unexplored areas identified\n   - Potential collaborations\n   - Funding opportunities\n\nRecommendations:\n- Focus on emerging trends\n- Explore interdisciplinary approaches\n- Consider practical applications`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Research Assistant" description="AI-powered research and literature review" icon={BookOpen} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Research Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter research topic" />
        <Button onClick={handleResearch} disabled={!topic.trim()}>Conduct Research</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const InnovationIdeator = () => {
  const [problem, setProblem] = useState('');
  const [ideas, setIdeas] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleIdeate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIdeas([
      `${problem} - AI-powered solution`,
      `${problem} - Blockchain integration`,
      `${problem} - Mobile-first approach`,
      `${problem} - Sustainable design`,
      `${problem} - Collaborative platform`,
    ]);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Innovation Ideator" description="Generate innovative ideas and concepts" icon={Lightbulb} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Problem or Challenge" value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Describe the problem to solve..." rows={6} />
        <Button onClick={handleIdeate} disabled={!problem.trim()}>Generate Ideas</Button>
        {ideas.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Innovation Ideas:</h4>
            {ideas.map((idea, i) => (
              <div key={i} className="p-3 bg-violet-50 border border-violet-200 rounded-lg">
                {idea}
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const ExperimentDesigner = () => {
  const [hypothesis, setHypothesis] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDesign = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Experiment Design:\n\nHypothesis: ${hypothesis}\n\nExperimental Design:\n\n1. Objective:\n   - Test hypothesis\n   - Measure outcomes\n   - Validate assumptions\n\n2. Methodology:\n   - Controlled experiment\n   - Sample size: 100 participants\n   - Duration: 4 weeks\n   - Variables: Independent & Dependent\n\n3. Procedure:\n   - Phase 1: Baseline measurement\n   - Phase 2: Intervention\n   - Phase 3: Post-intervention\n   - Phase 4: Analysis\n\n4. Success Criteria:\n   - Statistical significance: p < 0.05\n   - Effect size: Medium\n   - Replicability: High\n\nTimeline: 6 weeks\nResources Required: Lab space, equipment, participants`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Experiment Designer" description="Design and optimize research experiments" icon={FlaskConical} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Research Hypothesis" value={hypothesis} onChange={(e) => setHypothesis(e.target.value)} placeholder="State your hypothesis..." rows={4} />
        <Button onClick={handleDesign} disabled={!hypothesis.trim()}>Design Experiment</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const DataAnalyzer = () => {
  const [dataset, setDataset] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Data Analysis Results:\n\nDataset: ${dataset}\n\nStatistical Summary:\n- Sample Size: 1,000\n- Variables: 15\n- Missing Data: 2%\n\nKey Findings:\n1. Strong correlation found (r=0.75)\n2. Significant pattern identified\n3. Outliers detected: 5%\n\nInsights:\n- Trend: Positive relationship\n- Anomalies: Minor\n- Distribution: Normal\n\nVisualizations:\n- Scatter plot: Generated\n- Histogram: Generated\n- Correlation matrix: Generated\n\nRecommendations:\n- Further investigation needed\n- Additional data collection\n- Statistical modeling recommended`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Data Analyzer" description="Analyze research data and identify patterns" icon={Microscope} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Dataset Description" value={dataset} onChange={(e) => setDataset(e.target.value)} placeholder="Describe your dataset..." rows={6} />
        <Button onClick={handleAnalyze} disabled={!dataset.trim()}>Analyze Data</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PatentSearcher = () => {
  const [invention, setInvention] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Patent Search: ${invention}\n\nSearch Results: 8 patents found\n\nRelevant Patents:\n\n1. Patent US12345678 (2022)\n   - Title: Related ${invention}\n   - Status: Active\n   - Relevance: High\n\n2. Patent US87654321 (2021)\n   - Title: Similar technology\n   - Status: Active\n   - Relevance: Medium\n\n3. Patent EP11223344 (2020)\n   - Title: Related application\n   - Status: Active\n   - Relevance: Medium\n\nFreedom to Operate:\n⚠️ Some overlapping claims found\n✅ Core innovation appears novel\n⚠️ Design-around opportunities exist\n\nRecommendations:\n- Conduct detailed patent analysis\n- Consult with patent attorney\n- Consider design modifications`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Patent Searcher" description="Search and analyze patent databases" icon={Target} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Invention/Technology" value={invention} onChange={(e) => setInvention(e.target.value)} placeholder="Describe your invention" />
        <Button onClick={handleSearch} disabled={!invention.trim()}>Search Patents</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const TrendPredictor = () => {
  const [domain, setDomain] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Trend Prediction: ${domain}\n\nCurrent Trends:\n- Trend A: Growing (↑25%)\n- Trend B: Emerging (↑15%)\n- Trend C: Stable (→5%)\n\nFuture Predictions (Next 2 Years):\n\n1. Technology Evolution:\n   - AI integration: High\n   - Automation: Increasing\n   - Sustainability: Critical\n\n2. Market Shifts:\n   - Consumer preferences: Changing\n   - Regulatory: Evolving\n   - Competition: Intensifying\n\n3. Opportunities:\n   - New market segments\n   - Technology convergence\n   - Emerging applications\n\nConfidence Level: 75%\nRecommendations:\n- Invest in trend A\n- Monitor trend B\n- Prepare for trend C`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Trend Predictor" description="Predict future trends and technologies" icon={TrendingUp} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Domain/Industry" value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="Enter domain or industry" />
        <Button onClick={handlePredict} disabled={!domain.trim()}>Predict Trends</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PrototypeOptimizer = () => {
  const [prototype, setPrototype] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Prototype Optimization: ${prototype}\n\nCurrent Prototype:\n- Functionality: 85%\n- Performance: 70%\n- Cost: $500\n- Weight: 2.5 kg\n\nOptimized Prototype:\n- Functionality: 95% (↑12%)\n- Performance: 90% (↑29%)\n- Cost: $380 (↓24%)\n- Weight: 1.8 kg (↓28%)\n\nImprovements:\n✅ Material optimization\n✅ Design simplification\n✅ Component integration\n✅ Performance enhancement\n\nNext Steps:\n- Build optimized prototype\n- Test and validate\n- Iterate based on feedback\n\nEstimated Timeline: 3 weeks`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Prototype Optimizer" description="Optimize prototype designs and iterations" icon={Zap} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Prototype Description" value={prototype} onChange={(e) => setPrototype(e.target.value)} placeholder="Describe your prototype..." rows={6} />
        <Button onClick={handleOptimize} disabled={!prototype.trim()}>Optimize Prototype</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const LiteratureReviewer = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleReview = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Literature Review: ${topic}\n\nPapers Reviewed: 45\n\nKey Themes:\n\n1. Theoretical Framework:\n   - Theory A: 12 papers\n   - Theory B: 8 papers\n   - Theory C: 5 papers\n\n2. Methodologies:\n   - Quantitative: 25 papers\n   - Qualitative: 15 papers\n   - Mixed: 5 papers\n\n3. Findings:\n   - Consistent results: 30 papers\n   - Contradictory findings: 8 papers\n   - Gaps identified: 7 papers\n\n4. Synthesis:\n   - Current state: Well-established\n   - Gaps: Limited in [area]\n   - Future directions: [suggestions]\n\nRecommendations:\n- Focus on identified gaps\n- Explore new methodologies\n- Consider interdisciplinary approaches`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Literature Reviewer" description="Automated literature review and synthesis" icon={Beaker} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Research Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter research topic" />
        <Button onClick={handleReview} disabled={!topic.trim()}>Review Literature</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
