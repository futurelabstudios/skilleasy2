import { useState } from 'react';
import { FileCheck, Users, BarChart3, Presentation, PieChart, Award, Heart, Briefcase, Calendar, TrendingUp, MessageSquare } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const ResumeScreener = () => {
  const [resume, setResume] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleScreen = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Resume Screening Results:\n\n✅ Match Score: 85/100\n\nStrengths:\n- 5+ years relevant experience\n- Strong technical skills\n- Good education background\n\nConcerns:\n- Some gaps in employment history\n- Limited leadership experience\n\nRecommendation: Proceed to interview\n\nSuggested Interview Focus:\n- Technical skills assessment\n- Leadership potential\n- Cultural fit`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Resume Screener" description="AI-powered resume screening and candidate matching" icon={FileCheck} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Resume Content" value={resume} onChange={(e) => setResume(e.target.value)} placeholder="Paste resume content here..." rows={12} />
        <Button onClick={handleScreen} disabled={!resume.trim()}>Screen Resume</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const InterviewPrepAssistant = () => {
  const [role, setRole] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Interview Questions for ${role}:\n\nTechnical Questions:\n1. Describe your experience with [key skill]\n2. How would you approach [scenario]?\n3. What challenges have you faced in [area]?\n\nBehavioral Questions:\n1. Tell me about a time you handled conflict\n2. Describe a challenging project you led\n3. How do you prioritize tasks?\n\nAssessment Criteria:\n- Technical competency (40%)\n- Problem-solving (30%)\n- Communication (20%)\n- Cultural fit (10%)\n\nDuration: 60 minutes`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Interview Prep Assistant" description="Prepare interview questions and candidate assessments" icon={Users} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Job Role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g., Senior Software Engineer" />
        <Button onClick={handleGenerate} disabled={!role.trim()}>Generate Questions</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const EmployeeInsights = () => {
  const [department, setDepartment] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Employee Insights: ${department}\n\n📊 Engagement Score: 7.8/10\n\nKey Metrics:\n- Satisfaction: 82%\n- Retention Rate: 94%\n- Productivity: Above average\n- Team Collaboration: High\n\nTrends:\n- Engagement up 12% this quarter\n- Training participation: 78%\n- Feedback response rate: 65%\n\nRecommendations:\n- Continue current initiatives\n- Focus on career development\n- Improve work-life balance programs`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Employee Insights" description="Analyze employee engagement and satisfaction" icon={BarChart3} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Department" value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Enter department name" />
        <Button onClick={handleAnalyze} disabled={!department.trim()}>Analyze Insights</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const TrainingContentGenerator = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Training Content: ${topic}\n\nModule 1: Introduction\n- Overview of ${topic}\n- Learning objectives\n- Prerequisites\n\nModule 2: Core Concepts\n- Key principles\n- Best practices\n- Common pitfalls\n\nModule 3: Practical Application\n- Hands-on exercises\n- Case studies\n- Real-world examples\n\nModule 4: Assessment\n- Quiz questions\n- Practical test\n- Certification criteria\n\nDuration: 4 hours\nFormat: Interactive workshop`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Training Content Generator" description="Create personalized training materials" icon={Presentation} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Training Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What training do you need?" />
        <Button onClick={handleGenerate} disabled={!topic.trim()}>Generate Content</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PerformanceReviewAssistant = () => {
  const [employee, setEmployee] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Performance Review: ${employee}\n\nOverall Rating: 4.2/5.0\n\nStrengths:\n- Excellent technical skills\n- Strong team collaboration\n- Proactive problem-solving\n\nAreas for Improvement:\n- Time management\n- Public speaking skills\n\nGoals for Next Quarter:\n1. Complete advanced certification\n2. Lead 2 team projects\n3. Improve presentation skills\n\nDevelopment Plan:\n- Mentorship program\n- Training courses\n- Stretch assignments`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Performance Review Assistant" description="Generate performance review reports" icon={PieChart} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Employee Name" value={employee} onChange={(e) => setEmployee(e.target.value)} placeholder="Enter employee name" />
        <Button onClick={handleGenerate} disabled={!employee.trim()}>Generate Review</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CompensationAnalyzer = () => {
  const [role, setRole] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Compensation Analysis: ${role}\n\nMarket Data:\n- 25th Percentile: $85,000\n- Median: $105,000\n- 75th Percentile: $130,000\n\nCurrent Offer: $100,000\n\nAssessment:\n✅ Competitive (within market range)\n✅ Benefits package: Above average\n✅ Total compensation: Competitive\n\nRecommendations:\n- Consider performance bonuses\n- Review equity options\n- Benchmark annually`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Compensation Analyzer" description="Analyze and benchmark compensation packages" icon={Award} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Job Role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Enter job title" />
        <Button onClick={handleAnalyze} disabled={!role.trim()}>Analyze Compensation</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const WellnessProgramPlanner = () => {
  const [focus, setFocus] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePlan = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Wellness Program: ${focus}\n\nProgram Components:\n1. Health screenings\n2. Fitness challenges\n3. Mental health resources\n4. Nutrition workshops\n5. Stress management sessions\n\nTimeline: 12 weeks\n\nExpected Outcomes:\n- 20% improvement in employee wellness\n- Reduced sick days\n- Higher job satisfaction\n\nBudget: $15,000\nROI: 3:1`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Wellness Program Planner" description="Design and optimize employee wellness programs" icon={Heart} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Program Focus" value={focus} onChange={(e) => setFocus(e.target.value)} placeholder="e.g., Mental health, Fitness, Nutrition" />
        <Button onClick={handlePlan} disabled={!focus.trim()}>Create Program</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const JobDescriptionWriter = () => {
  const [role, setRole] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Job Description: ${role}\n\nPosition Overview:\nWe are seeking a talented ${role} to join our team. This role offers an opportunity to work on exciting projects and grow your career.\n\nResponsibilities:\n- Key responsibility 1\n- Key responsibility 2\n- Key responsibility 3\n\nRequirements:\n- Bachelor's degree or equivalent\n- 3+ years experience\n- Strong communication skills\n\nBenefits:\n- Competitive salary\n- Health insurance\n- Flexible work arrangements\n- Professional development`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Job Description Writer" description="Create compelling and accurate job descriptions" icon={Briefcase} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Job Title" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Enter job title" />
        <Button onClick={handleGenerate} disabled={!role.trim()}>Generate Description</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const LeaveManagementOptimizer = () => {
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Leave Management Optimization:\n\nCurrent Status:\n- Average leave days: 12/year\n- Peak periods: Summer, Holidays\n- Coverage gaps: Minimal\n\nRecommendations:\n✅ Implement leave calendar\n✅ Set minimum staffing levels\n✅ Cross-train team members\n✅ Encourage advance planning\n\nExpected Benefits:\n- 30% reduction in coverage issues\n- Better work-life balance\n- Improved team planning`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Leave Management Optimizer" description="Optimize leave policies and scheduling" icon={Calendar} isLoading={isLoading}>
      <div className="space-y-4">
        <Button onClick={handleOptimize}>Analyze Leave Management</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CareerPathAdvisor = () => {
  const [employee, setEmployee] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAdvise = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Career Path: ${employee}\n\nCurrent Level: Mid-level\n\nRecommended Path:\n1. Next 6 months: Skill development\n   - Complete certification\n   - Lead small project\n\n2. Next 1-2 years: Senior role\n   - Take on more responsibility\n   - Mentor junior team members\n\n3. Long-term: Leadership track\n   - Management training\n   - Strategic projects\n\nSkills to Develop:\n- Leadership\n- Strategic thinking\n- Advanced technical skills\n\nResources:\n- Training programs\n- Mentorship opportunities\n- Stretch assignments`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Career Path Advisor" description="Provide personalized career development recommendations" icon={TrendingUp} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Employee Name" value={employee} onChange={(e) => setEmployee(e.target.value)} placeholder="Enter employee name" />
        <Button onClick={handleAdvise} disabled={!employee.trim()}>Generate Career Path</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const EmployeeFeedbackAnalyzer = () => {
  const [feedback, setFeedback] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Feedback Analysis:\n\nSentiment: Positive (75%)\n\nKey Themes:\n- Work-life balance: Mentioned 12 times\n- Career growth: Mentioned 8 times\n- Team collaboration: Mentioned 15 times\n\nAction Items:\n1. Improve work-life balance programs\n2. Enhance career development opportunities\n3. Strengthen team collaboration\n\nPriority: High\nTimeline: Next quarter`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Employee Feedback Analyzer" description="Analyze employee feedback and sentiment" icon={MessageSquare} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Employee Feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Paste feedback here..." rows={10} />
        <Button onClick={handleAnalyze} disabled={!feedback.trim()}>Analyze Feedback</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
