import { useState } from 'react';
import { MessageCircle, Headphones, Heart, Star, Clock, TrendingUp, FileText, Bot, Users, ThumbsUp } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const ChatbotBuilder = () => {
  const [purpose, setPurpose] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleBuild = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Chatbot Created: ${purpose}\n\nConfiguration:\n- Purpose: ${purpose}\n- Personality: Professional & Friendly\n- Language: English\n- Channels: Web, Mobile, Email\n\nCapabilities:\n✅ Answer FAQs\n✅ Route complex queries\n✅ Collect customer information\n✅ Schedule appointments\n✅ Process orders\n\nTraining Data:\n- Knowledge base: 150 articles\n- Common queries: 500+\n- Response accuracy: 92%\n\nStatus: ✅ Ready to deploy`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Chatbot Builder" description="Build and deploy intelligent customer service chatbots" icon={Bot} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Chatbot Purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="What should the chatbot help with?" rows={4} />
        <Button onClick={handleBuild} disabled={!purpose.trim()}>Build Chatbot</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SentimentAnalyzer = () => {
  const [interaction, setInteraction] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Sentiment Analysis:\n\nOverall Sentiment: Positive (78%)\n\nEmotion Breakdown:\n- Happy: 65%\n- Neutral: 20%\n- Frustrated: 10%\n- Angry: 5%\n\nKey Themes:\n- Product satisfaction: High\n- Service quality: Positive\n- Issue resolution: Good\n\nAction Required:\n- Follow up on frustrated customers\n- Thank happy customers\n- Address concerns\n\nRisk Level: Low`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Sentiment Analyzer" description="Analyze customer sentiment from interactions" icon={Heart} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Customer Interaction" value={interaction} onChange={(e) => setInteraction(e.target.value)} placeholder="Paste customer interaction..." rows={10} />
        <Button onClick={handleAnalyze} disabled={!interaction.trim()}>Analyze Sentiment</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const TicketRouter = () => {
  const [ticket, setTicket] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoute = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOutput(`Ticket Routing:\n\nTicket: ${ticket}\n\nClassification:\n- Category: Technical Support\n- Priority: Medium\n- Complexity: Standard\n\nRouting Decision:\n- Assigned To: Technical Team\n- Agent: Sarah Johnson\n- Estimated Response: 2 hours\n- SLA: 4 hours\n\nReason:\n- Matches agent expertise\n- Current workload: Low\n- Language: English\n\nStatus: ✅ Routed successfully`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Ticket Router" description="Intelligently route tickets to the right agent" icon={MessageCircle} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Ticket Description" value={ticket} onChange={(e) => setTicket(e.target.value)} placeholder="Describe the customer issue..." rows={6} />
        <Button onClick={handleRoute} disabled={!ticket.trim()}>Route Ticket</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ResponseGenerator = () => {
  const [query, setQuery] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Response Generated:\n\nQuery: ${query}\n\nSuggested Response:\n\n"Thank you for contacting us regarding ${query}. We understand your concern and are here to help.\n\n[Personalized solution based on query]\n\nIf you have any further questions, please don't hesitate to reach out. We're committed to ensuring your satisfaction.\n\nBest regards,\nCustomer Service Team"\n\nTone: Professional & Empathetic\nLength: Appropriate\nPersonalized: Yes`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Response Generator" description="Generate personalized customer service responses" icon={FileText} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Customer Query" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Enter customer question or issue..." rows={6} />
        <Button onClick={handleGenerate} disabled={!query.trim()}>Generate Response</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CustomerSatisfactionTracker = () => {
  const [period, setPeriod] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTrack = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Customer Satisfaction: ${period || 'This Month'}\n\nOverall Score: 4.6/5.0\n\nMetrics:\n- Response Time: 4.7/5\n- Resolution Quality: 4.5/5\n- Agent Friendliness: 4.8/5\n- Overall Experience: 4.6/5\n\nTrends:\n- Up 8% from last month\n- 92% satisfied customers\n- 85% would recommend\n\nFeedback Themes:\n- Fast response times\n- Helpful agents\n- Quick problem resolution\n\nAction Items:\n- Maintain current service levels\n- Address minor concerns\n- Continue training programs`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Customer Satisfaction Tracker" description="Track and analyze customer satisfaction scores" icon={Star} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Time Period" value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="e.g., This Month, Q1 2024" />
        <Button onClick={handleTrack} disabled={!period.trim()}>Track Satisfaction</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ResponseTimeOptimizer = () => {
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Response Time Optimization:\n\nCurrent Performance:\n- Average Response: 3.2 hours\n- First Response: 2.8 hours\n- Resolution Time: 18 hours\n\nTarget Performance:\n- Average Response: 2.0 hours\n- First Response: 1.5 hours\n- Resolution Time: 12 hours\n\nOptimization Strategies:\n✅ Auto-responses for common queries\n✅ Improved ticket routing\n✅ Agent workload balancing\n✅ Priority-based queuing\n\nExpected Improvements:\n- 38% faster response times\n- 33% faster resolution\n- 15% higher satisfaction\n\nStatus: Implementation in progress`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Response Time Optimizer" description="Optimize response times and SLAs" icon={Clock} isLoading={isLoading}>
      <div className="space-y-4">
        <Button onClick={handleOptimize}>Optimize Response Times</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const KnowledgeBaseGenerator = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Knowledge Base Article: ${topic}\n\nTitle: How to ${topic}\n\nIntroduction:\nThis article explains how to ${topic} and provides step-by-step instructions.\n\nSteps:\n1. First step\n2. Second step\n3. Third step\n4. Final step\n\nTroubleshooting:\n- Common issue 1: Solution\n- Common issue 2: Solution\n\nRelated Articles:\n- Article A\n- Article B\n\nTags: ${topic}, help, guide\n\nStatus: ✅ Article generated and ready for review`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Knowledge Base Generator" description="Auto-generate knowledge base articles" icon={Headphones} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Article Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What article do you need?" />
        <Button onClick={handleGenerate} disabled={!topic.trim()}>Generate Article</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CustomerJourneyMapper = () => {
  const [customer, setCustomer] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleMap = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Customer Journey Map: ${customer}\n\nJourney Stages:\n\n1. Awareness\n   - Touchpoints: Website, Ads\n   - Experience: Positive\n\n2. Consideration\n   - Touchpoints: Product pages, Reviews\n   - Experience: Good\n\n3. Purchase\n   - Touchpoints: Checkout, Payment\n   - Experience: Smooth\n\n4. Support\n   - Touchpoints: Help center, Chat\n   - Experience: Excellent\n\n5. Advocacy\n   - Touchpoints: Reviews, Referrals\n   - Experience: Positive\n\nPain Points:\n- Checkout process could be faster\n- More payment options needed\n\nOpportunities:\n- Improve checkout UX\n- Add live chat support\n- Enhance mobile experience`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Customer Journey Mapper" description="Map and optimize customer journeys" icon={TrendingUp} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Customer Segment" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Enter customer type or segment" />
        <Button onClick={handleMap} disabled={!customer.trim()}>Map Journey</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const FeedbackAnalyzer = () => {
  const [feedback, setFeedback] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Feedback Analysis:\n\nSentiment: Positive (72%)\n\nKey Themes:\n- Product quality: Mentioned 45 times\n- Customer service: Mentioned 32 times\n- Pricing: Mentioned 18 times\n\nPositive Feedback:\n- Great product quality\n- Excellent support\n- Good value for money\n\nAreas for Improvement:\n- Faster shipping\n- More product variety\n- Better mobile app\n\nAction Items:\n1. Improve shipping times\n2. Expand product range\n3. Enhance mobile experience\n\nPriority: High`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Feedback Analyzer" description="Analyze customer feedback and reviews" icon={ThumbsUp} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Customer Feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Paste customer feedback..." rows={10} />
        <Button onClick={handleAnalyze} disabled={!feedback.trim()}>Analyze Feedback</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const AgentPerformanceAnalyzer = () => {
  const [agent, setAgent] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Agent Performance: ${agent}\n\nPerformance Metrics:\n- Tickets Resolved: 245\n- Average Response Time: 1.8 hours\n- Customer Satisfaction: 4.7/5\n- First Contact Resolution: 88%\n\nStrengths:\n- Excellent communication\n- Fast problem-solving\n- High customer satisfaction\n\nAreas for Improvement:\n- Reduce average handling time\n- Increase ticket volume capacity\n\nRecommendations:\n✅ Continue current approach\n✅ Advanced training on complex issues\n✅ Mentorship opportunities\n\nOverall Rating: Excellent (4.7/5)`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Agent Performance Analyzer" description="Analyze and improve agent performance" icon={Users} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Agent Name" value={agent} onChange={(e) => setAgent(e.target.value)} placeholder="Enter agent name" />
        <Button onClick={handleAnalyze} disabled={!agent.trim()}>Analyze Performance</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
